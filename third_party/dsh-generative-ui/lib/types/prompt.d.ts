export declare const PROMPT_SECTION_NAME = "dsh-generative-ui:inline";
/** After tool guidance (100–199): this describes an output format, not the harness identity. */
export declare const PROMPT_SECTION_ORDER = 210;
/**
 * The section, built for the capabilities this host actually exposes.
 *
 * `allowExec` is not cosmetic here. The closed-set sentence below ("these are the whole set") is
 * load-bearing — it is what stops the model reasoning its way to a plausible sixth import — so it
 * has to name the set that EXISTS. Documenting `$dsh/exec` on a host where the route is not
 * registered teaches the model to write cards whose import fails, and a failed import takes the
 * whole module down: the reader gets a blank card with nothing on screen naming the cause.
 */
export declare const inlinePrompt: (capabilities?: Capabilities) => string;
/**
 * Which of the host-backed capabilities this host actually mounted.
 *
 * `chat` and `state` need no service, so they are always present. The other four are only there
 * when the route behind them is: documenting one that is not teaches the model to write cards
 * whose import fails, and a failed import takes the whole module down.
 */
export type { Capabilities } from "./capabilities.ts";
export { DEFAULT_CAPABILITIES } from "./capabilities.ts";
import { type Capabilities } from "./capabilities.ts";
