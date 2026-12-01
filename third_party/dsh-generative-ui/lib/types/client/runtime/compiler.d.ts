import { type RendererImportMap } from "partial-react/import-map";
export type CompileOptions = {
    importMap?: RendererImportMap;
    partial?: boolean;
    previousCode?: string;
    filename?: string;
};
export type CompileResult = {
    code: string;
    source: string;
    changed: boolean;
};
export type TsxCompiler = {
    compile: (code: string, options?: CompileOptions) => Promise<CompileResult>;
};
/**
 * Starts loading the 2.6 MB wasm file so it is warm before the first real frame (a cold init
 * costs 400-500 ms). The *file* is 2.6 MB; an instantiated compiler costs roughly 16 MB of
 * heap, which is why `disposeCompiler` exists — the two numbers have been confused before.
 *
 * Never throws: `apply()` calls this and nothing else awaits it, so a
 * synchronous failure inside `initTsx` — an unfetchable wasm path, say — would otherwise
 * take the whole plugin's registration down with it and leave the shell loading forever.
 * A cold compile on the first card is a far better outcome than no plugin at all.
 */
export declare const warmCompiler: () => Promise<unknown>;
/**
 * Drops the wasm instance so GC can take it. `@esm.sh/tsx` exports no dispose — only
 * `init`/`initSync`/`transform` — so releasing the reference is the whole of what we can do.
 * Measured 2026-08-23: an instance costs ~16MB, and each HMR round made a fresh one while the
 * previous stayed reachable through this module-level promise. Dev-only, but a dozen reloads
 * is 200MB.
 */
export declare function disposeCompiler(): void;
export declare function createBrowserTsxCompiler(): TsxCompiler;
