import { type CollectedCanvases, type ToolCallView } from "./collect.ts";
export type AutoOpenOptions = {
    /** Every tool call in the session being swept. */
    calls: () => readonly ToolCallView[];
    /** The session being swept — the one whose transcript this is. */
    sessionId: () => string | undefined;
    /** Opens the canvas `id` as a tab in `sessionId`. */
    open: (sessionId: string, id: string) => void;
    /** The workspace root of that session, for listing; omit and code-written canvases are skipped. */
    cwd?: () => string | undefined;
    /** Every canvas on disk in the workspace. */
    list?: (cwd: string) => Promise<readonly string[]>;
};
/**
 * A canvas written by executed code rather than by a file tool.
 *
 * 29 canvas writes in the corpus go through `run_code`, and in 27 of them the path is built from
 * a variable — so nothing in the arguments names the canvas and `collect.ts`, which classifies by
 * argument shape, cannot see any of them. The workspace listing already knows. This predicate is
 * what says "ask it again"; without it a code-written canvas is in the file tree and nowhere else.
 */
export declare const OPAQUE_WRITE: RegExp;
/**
 * What state a canvas is in, as a short string. Equal signatures mean nothing to say.
 *
 * `"streaming"` is its own value and is never acted on: a write that is still growing would
 * otherwise open once per token, and each open bumps the tab's navigation revision, which makes
 * the body re-read the file — a fetch per frame for content that is not written yet. Opening
 * happens when the stream settles instead.
 *
 * `code.length` rather than the code, and `stale`'s count rather than a boolean: the first is
 * what moves on every frame that matters and on none that do not, and the second is already the
 * cache version `collect.ts` hands out for a patch.
 */
export declare const openSignature: (id: string, collected: CollectedCanvases) => string;
/**
 * Cheap identity for a call list, so a sweep over an unchanged transcript can skip the walk.
 *
 * Exported because `test/sweep-cost.test.ts` asserts its *shape* — and a test that re-implements
 * the key it is measuring asserts that a re-implementation agrees with itself (§6.5's
 * `compiler.test.ts` trap). Lengths rather than the bytes: a streamed argument grows, so its
 * length moves on every frame that matters and on none that do not, and comparing megabytes of
 * source per token would cost more than the walk it avoids.
 */
export declare const callsKeyOf: (views: readonly ToolCallView[]) => string;
export declare function createCanvasAutoOpen({ calls, sessionId, open, cwd, list }: AutoOpenOptions): {
    sweep: () => void;
};
export declare function startCanvasAutoOpen(options: AutoOpenOptions): () => void;
/**
 * The address of a canvas, as the tab system spells it.
 *
 * Workspace-relative rather than the absolute path a tool argument carries: `canvasIdOf` round-trips
 * it either way, the host resolves it against the named session's workspace, and an absolute path is
 * machine-specific — building the address from one is a second way to get the same address wrong.
 */
export declare const canvasAddress: (sessionId: string, id: string) => string;
