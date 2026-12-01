import type { Canvas } from "./collect.ts";
/**
 * Whether the card imports a sibling at all — the cheap question `useSubPages` asks before
 * paying for a resolve pass. It had its own copy of the regex, identical but for the `g` flag;
 * a widening applied to one and not the other means the panel never calls `inlineSubPages` and
 * the card silently renders without its sub-pages. Sharing one pattern fixed that and introduced
 * the `lastIndex` bug above — hence two derived regexes rather than two literals.
 */
export declare const importsSibling: (code: string) => boolean;
/**
 * @param read fetches one child by its specifier, returning its source and the real filename
 * it was found under — the compiler picks its syntax from the extension, and a specifier is
 * written without one, so passing the specifier makes a `.ts` file fail to parse.
 * @param compile turns one child's TSX into JS. Children go through the same compiler as the
 * card, so a sub-page may be TSX and may itself import a sibling.
 * @param urls collects every blob created, so the caller can revoke them with the surface.
 */
export declare function inlineSubPages(code: string, entry: string, read: (specifier: string, from: string) => Promise<{
    source: string;
    filename: string;
} | null>, compile: (filename: string, source: string) => Promise<string>, urls: string[]): Promise<string>;
/**
 * Whether this canvas needs the sub-page pass at all. Extracted from the effect because the
 * mutation audit could not constrain it there — flipping `streaming` or dropping the
 * `importsSibling` check survived every test, and both are load-bearing: resolving mid-stream
 * inlines a prefix that the next frame supersedes, and a canvas with no sibling imports would
 * pay a compile per frame to produce the code it already had.
 *
 * The `undefined` checks stay in the effect: a type predicate narrows only one parameter, and
 * moving them here would cost the compiler its knowledge that `cwd` and `id` are strings after.
 */
export declare const needsResolve: (code: string, streaming: boolean | undefined) => boolean;
/**
 * Revoke every blob URL in a list, exactly once each.
 *
 * Both callers hand it the SAME array — the disposer, and the resolve that lands after it. The
 * array is filled by `inlineSubPages` as it goes, so the two can see different lengths, and a
 * URL revoked twice is harmless while one revoked never is a leak per edit. Emptying the list
 * as it goes makes the pair idempotent regardless of which runs first or what arrived between.
 */
export declare const revokeAll: (urls: string[]) => void;
/**
 * Rewrites a canvas's relative sub-page imports into blob URLs before it is compiled.
 *
 * Only for a settled canvas: mid-stream the sibling files are usually not written yet, and a
 * canvas does not stream under the default PTC mode anyway (see CLAUDE.md §3.6). Until the
 * rewrite lands the original source is rendered, which fails exactly as it does today rather
 * than blanking a canvas that was working.
 */
type ResolvedSubPages = {
    cwd: string;
    id: string;
    source: string;
    code: string;
};
/**
 * Whether a rewrite is still the answer for what is being rendered.
 *
 * Matched by workspace and exact source, so equal-length edits never reuse an older rewrite.
 */
export declare const resolvedSubPageCode: (resolved: ResolvedSubPages | null, cwd: string | undefined, id: string, source: string) => string;
export declare function useSubPages(cwd: string | undefined, canvas: Canvas | undefined, sessionId?: string): string;
export {};
