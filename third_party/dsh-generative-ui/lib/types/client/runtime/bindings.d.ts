import { usePersistedState } from "./state.ts";
/** What the plugin's client half lends to generated code. Registered once, at apply. */
export type Ui4aHost = {
    /** Sends into the named owner; previews without an owner may use the current session. */
    send: (text: string, sessionId?: string) => void;
    /** Resolve the named session's current workspace; an unknown owner must return undefined. */
    cwd: (sessionId?: string) => string | undefined;
    /** The open session, so a write runs under the access mode the composer shows. */
    sessionId: () => string;
};
type Entropy = {
    uuid: (() => string) | undefined;
    random: () => number;
    define: typeof Object.defineProperty;
    create: typeof Object.create;
    entries: typeof Object.entries;
    keys: typeof Object.keys;
    values: typeof Object.values;
    objectURL: typeof URL.createObjectURL;
    blob: typeof Blob;
};
/**
 * An older build's holder has only the entropy and the two Object helpers. Minting with `undefined`
 * in place of `URL.createObjectURL` is a blank card; capturing them fresh at upgrade time would
 * mean capturing whatever a card left in the realm. So this fails closed instead: the capture
 * point is the property, and it can only happen before generated code runs. One page reload.
 */
export declare const intrinsicsReady: (holder: Partial<Entropy>) => boolean;
/** Named so the round trip can be tested against the real code rather than a copy of it. */
export declare function decodeBase64(base64: string): Uint8Array<ArrayBuffer>;
export declare function registerUi4aHost(next: Ui4aHost): () => void;
/**
 * The capability surface, one group per `$dsh/<group>` module.
 *
 * A function rather than a constant so the host can be swapped (or torn down) without the
 * already-imported blob modules going stale — they close over `bind`, not over a host.
 */
/** What a synthesized shim imports. A handle it was minted with; anything else is refused. */
export declare function bindOwner(capability: string): {
    chat: {
        /**
         * Drives the next turn from inside a card. The text is what the user would have typed:
         * it lands in the transcript as their message, because a turn nobody can see arriving
         * reads as the app talking to itself.
         */
        sendMessage: (text: string) => void;
    };
    ai: {
        /**
         * Streams text from the app's own model, one piece per network chunk.
         *
         * Nothing here holds a credential: the Node half forwards to `ctx.llm`, which owns the
         * provider route and the keys. Reach for it when the *content* is the variable part —
         * the recipe, the five candidate names — and skip it when the data is genuinely fixed.
         */
        streamText: (options: Ui4aStreamOptions | string) => AsyncIterable<string>;
    };
    fs: {
        /** The file's text. Throws when it does not exist or the session may not read it. */
        readFile: (path: string) => Promise<string>;
        /**
         * Directory entries: the name, whether it is a file or a directory, and a file's size.
         *
         * An array of objects rather than of names, because without `type` a card cannot draw a
         * tree — it would have to probe every entry with a second call to find out whether it
         * can be descended into. The host has all three already; we used to drop two of them.
         */
        readdir: (path: string) => Promise<Ui4aDirEntry[]>;
        /**
         * The file's bytes, for anything that is not text.
         *
         * `readFile` decodes as UTF-8, so a .mid, a wav or a png read that way comes back with
         * every byte above 0x7f replaced by U+FFFD — corrupt, and silently so. Anything handed to
         * `decodeAudioData`, a MIDI parser or an image decoder has to come through here.
         */
        readBytes: (path: string) => Promise<Uint8Array<ArrayBuffer>>;
        /**
         * Writes the file, subject to the session's own access mode.
         *
         * Under `Read Only` this rejects exactly as the model's own `write` would — the fence
         * is the host's, not ours, so what a card may do never diverges from what the composer
         * says the session may do.
         */
        writeFile: (path: string, content: string) => Promise<void>;
    };
    exec: {
        /**
         * Runs one command in the workspace and resolves with its output.
         *
         * A non-zero exit resolves rather than rejects: `git status` failing outside a repo is
         * something a card wants to show, not an outage. Only a failure to run at all rejects.
         * The session's own sandbox mode applies, so this is no wider than the model's own bash.
         */
        bash: (command: string, options?: {
            signal?: AbortSignal;
        }) => Promise<Ui4aExecResult>;
    };
    web: {
        /**
         * One web search, through whichever provider the host composed.
         *
         * Search only: `ctx.web` also does `fetch`, and this deployment turns that off for its own
         * tools because the local backend can reach private-network addresses. A card wanting a page
         * body should ask the user for it or search for a quotable source instead.
         */
        search: (query: string, options?: {
            maxResults?: number;
            signal?: AbortSignal;
        }) => Promise<Ui4aSearchResult>;
    };
    state: {
        usePersistedState: typeof usePersistedState;
    };
};
export declare function bind(sessionId?: string): {
    chat: {
        /**
         * Drives the next turn from inside a card. The text is what the user would have typed:
         * it lands in the transcript as their message, because a turn nobody can see arriving
         * reads as the app talking to itself.
         */
        sendMessage: (text: string) => void;
    };
    ai: {
        /**
         * Streams text from the app's own model, one piece per network chunk.
         *
         * Nothing here holds a credential: the Node half forwards to `ctx.llm`, which owns the
         * provider route and the keys. Reach for it when the *content* is the variable part —
         * the recipe, the five candidate names — and skip it when the data is genuinely fixed.
         */
        streamText: (options: Ui4aStreamOptions | string) => AsyncIterable<string>;
    };
    fs: {
        /** The file's text. Throws when it does not exist or the session may not read it. */
        readFile: (path: string) => Promise<string>;
        /**
         * Directory entries: the name, whether it is a file or a directory, and a file's size.
         *
         * An array of objects rather than of names, because without `type` a card cannot draw a
         * tree — it would have to probe every entry with a second call to find out whether it
         * can be descended into. The host has all three already; we used to drop two of them.
         */
        readdir: (path: string) => Promise<Ui4aDirEntry[]>;
        /**
         * The file's bytes, for anything that is not text.
         *
         * `readFile` decodes as UTF-8, so a .mid, a wav or a png read that way comes back with
         * every byte above 0x7f replaced by U+FFFD — corrupt, and silently so. Anything handed to
         * `decodeAudioData`, a MIDI parser or an image decoder has to come through here.
         */
        readBytes: (path: string) => Promise<Uint8Array<ArrayBuffer>>;
        /**
         * Writes the file, subject to the session's own access mode.
         *
         * Under `Read Only` this rejects exactly as the model's own `write` would — the fence
         * is the host's, not ours, so what a card may do never diverges from what the composer
         * says the session may do.
         */
        writeFile: (path: string, content: string) => Promise<void>;
    };
    exec: {
        /**
         * Runs one command in the workspace and resolves with its output.
         *
         * A non-zero exit resolves rather than rejects: `git status` failing outside a repo is
         * something a card wants to show, not an outage. Only a failure to run at all rejects.
         * The session's own sandbox mode applies, so this is no wider than the model's own bash.
         */
        bash: (command: string, options?: {
            signal?: AbortSignal;
        }) => Promise<Ui4aExecResult>;
    };
    web: {
        /**
         * One web search, through whichever provider the host composed.
         *
         * Search only: `ctx.web` also does `fetch`, and this deployment turns that off for its own
         * tools because the local backend can reach private-network addresses. A card wanting a page
         * body should ask the user for it or search for a quotable source instead.
         */
        search: (query: string, options?: {
            maxResults?: number;
            signal?: AbortSignal;
        }) => Promise<Ui4aSearchResult>;
    };
    state: {
        usePersistedState: typeof usePersistedState;
    };
};
/** What one search returns. Mirrors the seam's `WebSearchResult`, which is what the route forwards. */
export type Ui4aSearchResult = {
    /** A provider-generated answer or summary, when the provider makes one (Exa and DeepSeek do not). */
    content?: string;
    sources: readonly {
        url: string;
        title?: string;
        snippet?: string;
        publishedAt?: string;
    }[];
    /** True when the seam cut `sources` down to the requested bound. */
    truncated: boolean;
};
/** What a command left behind. `truncated` means the output was cut, not that it failed. */
export type Ui4aExecResult = {
    stdout: string;
    stderr: string;
    exitCode: number | null;
    signal: string | null;
    truncated: {
        stdout: boolean;
        stderr: boolean;
    };
    timedOut: boolean;
};
/** One entry of a directory listing. `size` is absent for directories. */
export type Ui4aDirEntry = {
    name: string;
    type?: "file" | "directory";
    size?: number;
};
/** One user turn plus an optional system prompt — see the route's note on why not more. */
export type Ui4aStreamOptions = {
    prompt: string;
    system?: string;
    signal?: AbortSignal;
};
export declare function bindingImports(sessionId?: string): Record<string, string>;
export declare function releaseBindings(): void;
/**
 * Every module generated code can import without reaching the network: the shell's React
 * family, plus the `$dsh/*` capabilities.
 *
 * Exported from the plugin's client entry as well, so `bun run smoke` can build the blob
 * modules and parse them. They are synthesized strings that nothing type-checks, and a
 * syntax error in one fails the way an unresolvable import does — the whole module graph
 * dies and the card renders blank with no console error.
 */
export declare function localImports(sessionId?: string): Record<string, string>;
export {};
