/**
 * `$dsh/state` — the one capability the model asks for without being told it exists.
 *
 * Three runs of a habit-tracker prompt each wrote `import { usePersistedState } from "$dsh/state"`
 * against a module that did not exist, which does not degrade: the browser refuses the module and
 * the card renders blank. Rewording the skill to deny it did not help — the prior survives the
 * denial. So the module exists now, with the signature all three runs assumed.
 *
 * Unlike the other capabilities this needs nothing from the host: `localStorage` and React are
 * both already there. That is also why it is worth having — the alternative the skill used to
 * prescribe is fifteen lines of try/catch that every card rewrites and half of them skip.
 */
import * as React from "react";
/**
 * `useState`, except the value survives a reload — and, more often, survives the remount that
 * every canvas revision and every inline transcript re-render causes.
 */
export declare function usePersistedState<T>(key: string, initial: T | (() => T)): [T, React.Dispatch<React.SetStateAction<T>>];
