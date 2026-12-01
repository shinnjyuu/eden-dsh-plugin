/**
 * Reading the current session's chat nodes.
 *
 * Both consumers — inline fences and canvases — need the same unwrap, and both run it on
 * every frame while a reply streams. Sharing it keeps the guards in one place, and lets
 * the per-node work be cached against a node's identity rather than redone per frame.
 */
import type { Context as ClientContext } from "@deepseek-ai/cordis";
import type { ISessions } from "@deepseek-ai/dsh-api-session-controller/client";
/**
 * `key` is the identity the host also writes onto the transcript DOM as `data-chat-node-key`
 * (`chatNode()` returns `key: context.key` and the flow item carries the same string). Optional
 * because older hosts may not expose it; every caller treats a missing key as "no anchor", never
 * as a mismatch.
 */
export type ChatNodeView = {
    readonly key?: string;
    readonly kind: string;
    readonly data: unknown;
    readonly anchorSeq: number;
};
type SessionId = Parameters<ISessions["binding"]>[0];
/** Use the UI selection on current hosts; older hosts kept it on the session list. */
export declare function selectedSessionId(ctx: ClientContext): SessionId | undefined;
/** The current session's chat nodes, or an empty list when no session is open. */
export declare function chatNodes(ctx: ClientContext): readonly ChatNodeView[];
/**
 * Derives a value per chat node, reusing the previous result when the node has not changed.
 *
 * A sweep runs on every frame of a streaming reply, but only the tail node is actually
 * growing — re-deriving finished nodes means re-scanning the whole transcript dozens of
 * times a second, which grows with session length rather than with what changed.
 *
 * @param key - identity of a node's current content; equal keys must mean equal results.
 * @param derive - the per-node work to memoize.
 */
export declare function perNode<T>(key: (node: ChatNodeView) => string, derive: (node: ChatNodeView) => T): (nodes: readonly ChatNodeView[]) => T[];
export {};
