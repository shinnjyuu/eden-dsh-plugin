import type { SidebarRightTabDefinition } from "@deepseek-ai/dsh-client-ui-sidebar-right/client";
import type { CanvasKey } from "./locales.ts";
/** What `openTab` would name; canvases are opened by address, so this is only a discriminator. */
export declare const CANVAS_KIND = "ui4a-canvas";
/**
 * This implementation's identity in the tab system — and the key the body registers under in
 * the `sidebar.right.pane.tab` seat. The package name is the natural value, and it is the
 * convention every shipped tab type uses.
 */
export declare const CANVAS_TAB_ID = "dsh-generative-ui";
/**
 * The canvas id a `dsh-resource://file/…` address names, or null when it names none.
 *
 * **Always decode before matching.** `sessionFileAddress` percent-encodes each segment, so
 * `背单词.ui4a.tsx` travels as `%E8%83%8C%E5%8D%95%E8%AF%8D.ui4a.tsx` — and running the
 * contract's `canvasIdOf` on the raw URI returns that encoded string, which passes `isCanvasId`
 * (it is all ASCII) and then names a file that does not exist. The chip would show the
 * mojibake and every read would 404. `parseFileAddress` decodes; go through it.
 */
export declare function canvasIdOfAddress(address: string): string | null;
/**
 * A `dsh-resource://file/…` address names a canvas entry file exactly when the contract says
 * its decoded path is one.
 *
 * Both halves matter. `patterns` is a suffix match, so it would happily claim
 * `notes.ui4a.tsx` sitting outside `ui4a/canvases/`; and an `absolute`-scope address has no
 * session, so the body could not resolve a cwd to read it with (the route allowlists against
 * each session's `header.cwd`). The registry treats a `canOpen` veto as ordinary — a type is
 * allowed to decline an address its globs matched.
 */
export declare function isCanvasAddress(address: string): boolean;
export declare const canvasTabDefinition: SidebarRightTabDefinition;
/**
 * The canvas browser: a *page* type, which is a different thing from the file type above.
 *
 * A type is either a resource type (`patterns` — it recognizes addresses) or a page type (no
 * `patterns` — it is opened by kind), and a guide capsule always opens its contributor **by kind**
 * at `sidebar://<kind>`. So a capsule cannot point at the file type: its address would never match
 * `*.ui4a.tsx`, and `openResource` on an address no type claims is a wiring mistake that throws.
 * Hence a second type whose job is the list, and which opens a canvas through `openResource` when
 * one is picked.
 */
export declare const CANVAS_BROWSER_KIND = "ui4a-canvases";
/** Distinct from `CANVAS_TAB_ID`: the seat key is the definition's `id`, so two types need two. */
export declare const CANVAS_BROWSER_ID = "dsh-generative-ui/canvases";
/**
 * @param t - namespace-bound translate, read fresh on every label call so a language change
 *   reaches the capsule without a re-registration.
 * @returns the definition to register.
 */
export declare const canvasBrowserDefinition: (t: (key: CanvasKey) => string) => SidebarRightTabDefinition;
