import { randomUUID } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { apply } from '../index.js';

export const owner = { principal: { kind: 'owner' } };
export const exec = () => ({ agent: { session: { id: 'fixture' } }, callId: randomUUID(), signal: new AbortController().signal });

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
        tools.set(definition.name, definition);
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
