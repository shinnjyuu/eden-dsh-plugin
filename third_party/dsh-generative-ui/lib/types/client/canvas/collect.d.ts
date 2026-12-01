/** One canvas as the transcript describes it: its id, the body the last write carried, and whether that write is still going. */
export type Canvas = {
    id: string;
    code: string;
    streaming: boolean;
};
export type ToolCallView = {
    name: string;
    argsRaw: string;
    settled: boolean;
};
/**
 * One call in the tree a `tool-call` node owns.
 *
 * A running call carries its arguments inline; a settled one wraps them in `call`. Either
 * may own `subCalls` — `run_code` dispatches the file tools as children, so a canvas
 * written from inside a code block is nested rather than top-level.
 */
export type CallBlock = {
    kind?: string;
    name?: string;
    argsRaw?: string;
    call?: {
        name?: string;
        argsRaw?: string;
    };
    subCalls?: readonly CallBlock[];
};
/**
 * Every call a `tool-call` node contains, parents before children.
 *
 * Flattening rather than reading only the root is what lets a canvas written through
 * `run_code` (or any other dispatching tool) be found: the write is a sub-call, and the
 * root's own arguments are the code that ran, not the file.
 */
export declare function toolCallsOf(data: unknown): ToolCallView[];
/**
 * Latest canvas per id, in first-seen order.
 * @param calls - every tool call in the transcript, oldest first.
 */
export type CollectedCanvases = {
    canvases: Canvas[];
    /**
     * Canvases whose newest change was a patch, mapped to how many patches they have seen.
     * The count is a cache version: the caller re-reads the file when it changes, and
     * reuses what it already has when it does not.
     */
    stale: Map<string, number>;
};
export declare function collectCanvases(calls: readonly ToolCallView[]): CollectedCanvases;
