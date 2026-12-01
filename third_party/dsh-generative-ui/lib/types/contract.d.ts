/**
 * The ui4a path contract — the single place that decides what counts as a canvas.
 * Shared by both halves; never re-derive these patterns with an inline regex.
 */
/**
 * Where generated files live, under the workspace's own dsh directory.
 *
 * `.dsh/` is the harness's project convention, not ours — `dsh-skill-filesystem` reads
 * `join(projectRoot, ".dsh/skills")` and labels that source `project-dsh`. Sitting beside
 * it keeps a plain `ls` of the user's repo clean and puts our files where they would look
 * for anything dsh wrote. `ui4a` beneath it names the format, which is the honest nesting:
 * this is a dsh plugin writing ui4a files, not a ui4a project with a dsh corner.
 */
export declare const UI4A_DIR = ".dsh/ui4a";
export declare const CANVAS_DIR = ".dsh/ui4a/canvases";
export declare const CANVAS_SUFFIX = ".ui4a.tsx";
/**
 * Info string of an inline fence, as the model writes it. Slash, not dash — matches
 * ui4a-playground. Note the host's markdown renderer truncates it at the first
 * non-identifier character, so it reaches the DOM as `ui4a`; nothing matches on it.
 */
export declare const FENCE_LANG = "ui4a/tsx";
/**
 * Import prefix for the capabilities the plugin lends to generated code.
 *
 * `$dsh/`, not `$ui4a/`: what these expose is the harness — the conversation, its model,
 * its filesystem — and none of it is part of the ui4a rendering contract that `FENCE_LANG`
 * and the canvas paths above define. A card written against them only runs inside dsh.
 */
export declare const CAPABILITY_PREFIX = "$dsh";
export declare const capabilityModule: (group: string) => string;
export declare const isCanvasId: (id: string) => boolean;
export declare const canvasPath: (id: string) => string;
export declare const canvasChildDir: (id: string) => string;
/**
 * Resolves a relative specifier written inside a canvas to a workspace path.
 *
 * `from` is the path the specifier was written in — the canvas file itself, or one of its
 * children — because **a relative specifier is relative to its importer, not to the canvas
 * root**. The entry writes `./<id>/board`; a child of that entry writes `./types` for its
 * sibling, and resolving both against the canvases directory sends the second one nowhere.
 * Measured on a real split: the model produced 7 files whose cross-imports are all sibling
 * form, and every one of them resolved to null before `from` existed.
 *
 * Every segment goes through the same exclusion test as an id, and the result must stay
 * inside `canvasChildDir(id)` — `..` is rejected outright rather than normalised, so there
 * is no arithmetic that could walk out.
 *
 * Returns null for anything outside that shape rather than throwing: the caller is a route
 * answering an arbitrary page, and a bad specifier is a 400, not a crash.
 */
export declare function canvasChildPath(id: string, specifier: string, from?: string): string | null;
/** The canvas id of an entry path, or null when the path is not a canvas entry. */
export declare function canvasIdOf(path: string): string | null;
/** The owning canvas of any path under the contract — entry file or child module. */
export declare function owningCanvasIdOf(path: string): string | null;
