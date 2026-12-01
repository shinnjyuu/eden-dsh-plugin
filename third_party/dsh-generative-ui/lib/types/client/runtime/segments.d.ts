export type Ui4aSegment = {
    code: string;
    complete: boolean;
};
/**
 * Tool-call markup the model leaked into its own prose. The reply ends mid-fence with the
 * closing tags glued to the last line of TSX, so the body reaches the compiler with those tags
 * in it and fails to parse — the whole card is lost, not just the closing fence.
 *
 * Two spellings, and the rarer one was found first: `</parameter></invoke>` appeared once in
 * the corpus, while the model's own `</｜｜DSML｜｜parameter>` form accounts for three more and
 * was invisible to a regex written from that single sample. Those full-width bars are U+FF5C,
 * not ASCII `|`. Only stripped at the very end of an unterminated body, where nothing
 * legitimate can follow — which is true of a closed fence too: the model leaks the tags and then
 * still writes the closing fence, and stripping only the unterminated case loses that card outright.
 */
export declare const TOOL_CALL_MARKUP: RegExp;
export declare function parseUi4aSegments(text: string): Ui4aSegment[];
export type Fence = {
    lang: string;
    code: string;
    complete: boolean;
};
/**
 * Every fenced block in markdown order, with its language and body.
 *
 * Inline rendering matches a DOM code block to a card by content, and a shorter block that happens
 * to share the card's opening can take that card's segment — measured: a 162-character excerpt the
 * model pasted into prose held an 8 KB card out of the transcript for good. The only thing that
 * tells the two apart is the fence each came from, and `parseUi4aSegments` cannot answer for the
 * other one: it only recognises its own language, by design. This is the fence list that can.
 *
 * Deliberately simpler than the ui4a parser: it exists to decide WHICH LANGUAGE a block came from,
 * and a block that cannot be matched to its fence is handled by the caller falling back to content
 * matching, not by this function guessing better.
 */
export declare function parseFences(text: string): Fence[];
