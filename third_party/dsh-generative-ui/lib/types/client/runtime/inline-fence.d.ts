import type { ReactElement } from "react";
import { type Fence, type Ui4aSegment } from "./segments.ts";
/**
 * How long a claimed card gets to paint before its source preview is rendered.
 *
 * The preview is not free: shiki tokenizes synchronously during React's render, and on a 7–8KB card
 * that was a 310ms long task — measured on a session switch, where the cards themselves paint
 * 20–25ms after mount. Rendering it eagerly made the reader watch source for exactly as long as the
 * highlighting took. A warm card beats this delay and never shows source; a cold one still does.
 */
export declare const PREVIEW_DELAY_MS = 300;
/** Split out from `hasPainted` so the rule can be tested without a DOM. */
export declare const isPaintedText: (text: string) => boolean;
export declare const hasPainted: (mount: HTMLElement) => boolean;
/** CodeBlock trims one trailing newline for display, so compare on trimmed ends. */
export declare const sameCode: (a: string, b: string) => boolean;
/**
 * The segment a rendered block belongs to.
 *
 * Mid-stream the block shows a prefix of its segment; once settled the two are equal. So a PREFIX
 * only ever belongs to a segment that is still growing: a settled segment that opens with a shorter
 * block is not that block's card.
 *
 * Measured in a real session, where the newest card kept showing its source while every older card
 * rendered: the model had pasted a 162-character excerpt of that card into its own prose, the sweep
 * met the excerpt first (DOM order) and handed it the card's 8,156-character segment, and `taken`
 * then kept the real block from ever matching — a 6 KB card starved by a snippet of itself. Exact
 * match is tried across the whole list first, so a settled card still wins over a growing one that
 * happens to share its opening.
 */
export declare const matchSegment: (segments: readonly Ui4aSegment[], rendered: string) => Ui4aSegment | undefined;
export type InlineFenceOptions = {
    /** Every ui4a segment currently in the transcript, in document order. */
    segments: () => readonly Ui4aSegment[];
    /** 每条消息的 fence 列表，按宿主写进 DOM 的 node key 索引；缺省或查不到时退回纯内容匹配。 */
    fences?: () => ReadonlyMap<string, readonly Fence[]>;
    /** `last` answers whether this card is still the transcript's newest — asked at report time, not render time. */
    render: (props: {
        code: string;
        streaming: boolean;
        last: () => boolean;
    }) => ReactElement;
    /** 在预览渲染时读取当前语言，而不是捕获挂载时的翻译。 */
    t: (key: "copy" | "copied") => string;
    /** 语言或字典变化只刷新源码预览，不重新挂载卡片。 */
    subscribeLocale: (refresh: () => void) => () => void;
    /** 当前会话。内容未变的卡片也必须随会话切换重渲染，否则能力仍绑在上一个会话。 */
    owner: () => string | undefined;
    /**
     * 会话切换本身不会改动 transcript DOM，`observeTranscript` 因此不会跑 sweep；宿主用它
     * 订阅选择变化，在 React 复用同一组节点时也能重画未变的卡片。
     */
    subscribeOwner?: (refresh: () => void) => () => void;
    scope?: HTMLElement;
};
/**
 * Whether this card's code is the last ui4a segment in the transcript.
 *
 * **Only the last block's failure is worth telling the model about.** An earlier card that cannot
 * render stays in the transcript and re-renders on every later frame, so it fails again, and
 * again, for the rest of the session — measured on a real one where the model wrote a card
 * importing `Github` from `lucide-react` (removed upstream), was told, fixed it to `GitBranch` in
 * the very next reply, and the failure notice kept coming back from the reply it had already
 * superseded. The model cannot act on it: editing a message it already sent is not a thing it
 * can do.
 *
 * Evaluated when the report is about to be SENT, not when the error is raised. A card is the last
 * one at the moment it breaks and stops being so as soon as the next card appears, which is
 * exactly the second in between.
 *
 * **Segments, not mounts.** Comparing DOM nodes was wrong three separate ways, all of them
 * silent: `release` calls `claim.mount.remove()` on every markdown re-render, so a broken card
 * followed by any trailing prose compared a detached node and dropped its own report; `defer`
 * parks a far-offscreen block without ever creating a mount, so a reader scrolled up while the fix
 * streams left an older card holding the last mount and reporting as though it were newest; and an
 * empty node list has to mean false, since a session switch inside the settle window empties it
 * while `sendToModel` reads `currentSession()` at send time — session A's error into session B's
 * store. The segment list is the transcript's own order and survives all three.
 */
export declare const isLastSegment: (segments: readonly Ui4aSegment[], code: string) => boolean;
export declare function claimInlineFences({ segments, fences, render, t, subscribeLocale, owner, subscribeOwner, scope }: InlineFenceOptions): () => void;
