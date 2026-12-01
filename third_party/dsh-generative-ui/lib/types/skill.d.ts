/** The checker, from pkg.pr.new: @genui/cli is a private workspace package and not on npm. Exported for `scripts/site.ts`, which builds the landing page with the same CLI. */
export declare const CLI_URL = "https://pkg.pr.new/MindLab-Research/macaron-genui-demo/@genui/cli@main";
export declare const SKILL_NAME = "generative-ui";
export declare const SKILL_DESCRIPTION = "Always load this skill first when a request might need an interface for any editable value, adjustable calculations, or unit conversion (including \u201C5 \u82F1\u91CC\u662F\u591A\u5C11\u516C\u91CC\u201D and \u201C98\u00B0F \u662F\u591A\u5C11\u6444\u6C0F\u5EA6\u201D), a calculator or threshold such as BMI or mortgage, recommendations or option requests, a learning plan or checklist, or anything to save, reuse, or edit later, including saved checklists, reusable templates (\u201C\u5B58\u4E0B\u6765\u201D, \u201C\u4E4B\u540E\u6BCF\u6B21\u590D\u7528\u201D, \u201C\u6539\u6539\u518D\u7528\u201D), or an expression to explore (cron, glob, regex, chmod). Use it even when the user asks for one number or expects prose, and without saying \u201Ccanvas\u201D. Do not load it for a fixed factual lookup such as \u201CHTTP \u72B6\u6001\u7801 418 \u662F\u4EC0\u4E48\u610F\u601D\u201D or \u201C\u4ECA\u5929\u661F\u671F\u51E0\u201D unless the user explicitly asks for an interface. Choose one inline ui4a/tsx block, canvas file, or plain prose. Load it once before deciding; after it returns, read the needed reference, write the Canvas or emit the card, and do not call it again this turn.";
/**
 * Checker map notes added to the entrypoint at runtime.
 *
 * A function of the import-map path because that path is only known at runtime — the plugin
 * lives wherever the profile installed it, and the model runs the checker from the workspace.
 * Without the map, `check` reports `Cannot find module "$dsh/chat"` on every card that uses
 * one, and a false error is worse than no check: the model goes and "fixes" it.
 */
/**
 * The paragraph about which import map serves which command.
 *
 * Built here rather than inline: nesting one template interpolation inside another inside the
 * body is how this file broke twice, and the two maps have genuinely different lifetimes —
 * the type one may exist while the stub one does not.
 */
/** The checker paths are only known after the package is installed. */
export declare function mapNotes(typesMap: string | undefined, standaloneMap: string | undefined): string;
/**
 * The directory is beside both src/skill.ts and lib/index.js. dsh includes this base in the
 * skill tool result, so relative references resolve against the installed package.
 */
export declare const skillResourceBase: {
    readonly kind: "directory";
    readonly path: string;
};
export declare const skillPath: string;
import { type Capabilities } from "./capabilities.ts";
/** Only this entrypoint is sent by the skill tool; topic references stay on disk until needed. */
export declare function skillEntry(typesMap: string | undefined, standaloneMap: string | undefined, capabilities?: Capabilities): string;
/** Complete text for consistency checks; production registers only skillEntry(). */
export declare function skillBody(typesMap: string | undefined, standaloneMap: string | undefined, capabilities?: Capabilities): string;
