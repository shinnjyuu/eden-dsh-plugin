import type { PropsRuntime, TranslateNS } from "@deepseek-ai/dsh-client-ui-slots";
/**
 * The registrant's business face, bound per tab occurrence.
 *
 * `inject` is a factory: the framework resolves the session and hands it over, so `cwdOf` is
 * asked for a specific session rather than reaching for "whichever one is on screen". Several
 * sessions share a workspace and a tab may belong to one the reader is not looking at — the
 * read route allowlists `cwd` against each session's `header.cwd`, so getting this wrong runs
 * the read under a stranger's allowlist (§3.65 hit the same shape on `$dsh/fs`).
 */
export type CanvasInjected = {
    /** The workspace root a given session reads under. */
    readonly cwdOf: (sessionId: string) => string | undefined;
    /** A canvas that failed to compile; see `runtime/report-error.ts`. */
    readonly onCardError: (message: string, phase: string) => void;
    /** A canvas that painted; see `runtime/report-error.ts`. */
    readonly onCardRendered: (restored: boolean) => void;
};
export type CanvasBodyProps = PropsRuntime<"sidebar.right.pane.tab"> & CanvasInjected & {
    t: TranslateNS<"ui4aCanvas">;
};
export declare function CanvasBody({ useTabInfo, cwdOf, onCardError, onCardRendered, t }: CanvasBodyProps): import("react").JSX.Element | null;
