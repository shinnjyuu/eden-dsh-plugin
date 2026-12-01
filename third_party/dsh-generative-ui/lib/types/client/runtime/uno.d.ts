/**
 * Runtime UnoCSS for generated cards.
 *
 * A build-time pass would scan OUR source, and the classes a card is written with do not exist
 * there — they are typed by the model seconds ago. Responsive is where that shows worst: not one
 * `@container` breakpoint would be generated, so every card would be single-column at any width.
 * The CSS therefore has to be produced in the browser, as the code streams in.
 *
 * Accumulate rather than replace: several cards share one document, and each one's classes must
 * stay in the sheet after another card is added.
 */
/**
 * The class every generated rule is prefixed with, and the one the surface carries.
 *
 * Named after the contract rather than after this plugin: the same class exists in
 * `ui4a-playground` under the same constant name, so the two runtimes can be diffed line for
 * line. It is also the only marker on the surface node — a second `data-*` hook naming the same
 * thing was removed because nothing read it.
 */
export declare const UI4A_ROOT_CLASS = "ui4a-root";
/**
 * Per frame this does the two cheap things only: EXTRACT the class names out of the code
 * (no CSS generated), and generate CSS for the ones not seen before.
 *
 * The expensive spellings, both measured in the playground this is ported from:
 * `uno.generate(code)` regenerates every class in the file each time — 119s of main thread over
 * one streaming canvas; and regenerating the whole accumulated token set on each new class costs
 * more the longer the file gets. Throttling does not help when a single call is what is
 * expensive.
 *
 * Appended rules sort after existing ones, so two same-priority utilities can resolve differently
 * than a single authoritative pass would. Once the stream settles we regenerate the whole set to
 * restore that order.
 */
export declare function ensureUnoStyles(code: string, streaming?: boolean): Promise<void>;
/**
 * Split a rule whose selector list mixes vendor pseudo-elements into one rule per vendor.
 *
 * UnoCSS merges selectors that share a declaration, so a card styling a slider for both engines
 * gets `…::-moz-range-thumb, …::-webkit-slider-thumb { height: … }` as ONE rule — and Chromium
 * drops the whole rule because it does not recognise the `-moz-` half. Measured: the browser
 * parsed 75 of the 87 rules in a real card's sheet, the slider came out `height: 0px`, and the
 * card shipped three invisible controls. Order does not matter and neither does which vendor is
 * first; one unknown pseudo-element poisons the list.
 *
 * The model is doing the right thing by writing both prefixes, so the fix belongs here.
 */
export declare function splitVendorRules(css: string): string;
/** Drops the sheet and the generator. HMR reloads the module; the old sheet must not survive it. */
export declare function disposeUnoStyles(): void;
