import type { PropsRuntime, TranslateNS } from "@deepseek-ai/dsh-client-ui-slots";
export type CanvasBrowserInjected = {
    /** The workspace root a given session reads under. */
    readonly cwdOf: (sessionId: string) => string | undefined;
};
export type CanvasBrowserProps = PropsRuntime<"sidebar.right.pane.tab"> & CanvasBrowserInjected & {
    t: TranslateNS<"ui4aCanvas">;
};
export declare function CanvasBrowser({ useTabInfo, sessionId, cwdOf, t }: CanvasBrowserProps): import("react").JSX.Element | null;
