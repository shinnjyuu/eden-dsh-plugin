import type { Context as ClientContext } from "@deepseek-ai/cordis";
import { localImports } from "./runtime/bindings.ts";
import { type ChatNodeView } from "./session.ts";
export declare const inject: string[];
/** Re-exported so `bun run smoke` can build the synthesized blob modules and parse them. */
export { localImports };
export declare function apply(ctx: ClientContext): void;
/** All assistant prose in one node, concatenated; empty for every other node kind. */
export declare function textOf(node: ChatNodeView): string;
/**
 * Cache key for a `tool-call` node: how far its arguments have streamed, plus which calls
 * have settled. Read straight off the node rather than through `toolCallsOf`, so computing
 * the key does not repeat the work the cache exists to avoid.
 *
 * The settled flags are part of the key, not a detail: a call's `argsRaw` is already
 * complete when `tool-result` arrives, so a length-only key would never invalidate and the
 * cached view would claim `streaming` forever — a canvas that never stops pulsing and an
 * `edit` that never marks it stale.
 */
export declare function callsKeyOf(node: ChatNodeView): string;
