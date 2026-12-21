import { randomUUID } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { apply } from '../index.js';

export const owner = { principal: { kind: 'owner' } };
export const exec = () => ({ agent: { session: { id: 'fixture' } }, callId: randomUUID(), signal: new AbortController().signal });

export function assertLosslessJson(value, path = '$', ancestors = new Set()) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return;
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || Object.is(value, -0)) {
      throw new TypeError(`${path} is not a lossless JSON number`);
    }
    return;
  }
  if (typeof value !== 'object') {
    throw new TypeError(`${path} has non-JSON value (${typeof value})`);
  }
  if (ancestors.has(value)) throw new TypeError(`${path} contains a cyclic reference`);
  ancestors.add(value);
  try {
    if (Array.isArray(value)) {
      if (Object.getOwnPropertySymbols(value).length > 0 || Object.keys(value).length !== value.length) {
        throw new TypeError(`${path} is a sparse or decorated array`);
      }
      for (let i = 0; i < value.length; i++) {
        if (!Object.hasOwn(value, i)) throw new TypeError(`${path}[${i}] is a sparse array hole`);
        assertLosslessJson(value[i], `${path}[${i}]`, ancestors);
      }
      return;
    }
    const proto = Object.getPrototypeOf(value);
    if (proto !== null && proto !== Object.prototype) {
      throw new TypeError(`${path} is not a plain object`);
    }
    if (Object.getOwnPropertySymbols(value).length > 0) {
      throw new TypeError(`${path} has symbol properties`);
    }
    for (const key of Reflect.ownKeys(value)) {
      const desc = Object.getOwnPropertyDescriptor(value, key);
      if (!desc || !desc.enumerable || !('value' in desc)) {
        throw new TypeError(`${path}.${String(key)} is not an enumerable data property`);
      }
      assertLosslessJson(desc.value, `${path}.${String(key)}`, ancestors);
    }
  } finally {
    ancestors.delete(value);
  }
}

export function host(credentials, approval = { request: async () => 'denied' }) {
  const tools = new Map();
  const commands = new Map();
  const sections = [];
  let route;
  apply({
    effect: fn => fn(),
    inject: (_names, callback) => callback({
      effect: fn => fn(),
      systemPrompt: {
        section(section) {
          sections.push(section);
          return () => {};
        },
      },
    }),
    skills: { register(skill) { sections.push(skill); } },
    credentials,
    approval,
    webServer: {
      register(value) {
        route = value;
        return () => {};
      },
    },
    tools: {
      register(definition) {
        tools.set(definition.name, {
          ...definition,
          async execute(input, execContext) {
            const value = await definition.execute(input, execContext);
            assertLosslessJson(value, definition.name);
            return value;
          },
        });
        return () => {};
      },
    },
    commands: {
      register(definition) {
        commands.set(definition.name, definition);
        return () => {};
      },
    },
  });
  return {
    tools,
    commands,
    sections,
    route,
    auth: route.auth,
    async request(action, args = {}, peer = owner) {
      const request = Readable.from([Buffer.from(JSON.stringify({ action, args }))]);
      request.method = 'POST';
      request.headers = { 'content-type': 'application/json' };
      const response = new EventEmitter();
      response.setHeader = () => {};
      response.end = value => {
        response.body = JSON.parse(value);
        response.writableFinished = true;
      };
      await route.handler(request, response, peer);
      return { status: response.statusCode, ...response.body };
    },
  };
}

export function memoryStore() {
  const records = new Map();
  return {
    get stored() { return records.get('dev-zhoubao/sources'); },
    readRecord: key => records.get(key),
    modifyRecord: async (key, mutate) => records.set(key, await mutate(records.get(key))),
    deleteRecord: key => records.delete(key),
  };
}
