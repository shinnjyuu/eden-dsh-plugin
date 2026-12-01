/** Exported for `test/registry.test.ts`: it generates code, so a bug here is a blank card with an empty console. */
export declare function buildModuleSource(specifier: string): string;
export declare function registerModules(modules: Record<string, Record<string, unknown>>): void;
export declare function moduleUrl(specifier: string): string;
export declare const registryImports: () => Record<string, string>;
/** Drops every synthesized blob. The plugin's dispose path must call this or each HMR round leaks one URL per specifier. */
export declare function disposeRegistry(): void;
