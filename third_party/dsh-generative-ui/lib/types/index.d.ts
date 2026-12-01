/**
 * Host half — serves the @esm.sh/tsx wasm the browser half compiles TSX with.
 *
 * The shell's /plugins route hard-codes the `/client.js` and `/client.js.map`
 * suffixes and 404s everything else, and dsh-host-frontend-static owns the sole
 * fallback seat (and answers misses with index.html + 200, so dropping the wasm
 * there would fail as a confusing magic-word error). A plugin-owned webServer
 * route is the way to ship bytes; dsh-latex-tools serves MathJax the same way.
 * @module dsh-generative-ui
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Context } from "@deepseek-ai/cordis";
import z from "@deepseek-ai/schemastery";
import { type ContextFormed } from "@deepseek-ai/dsh-llm";
import { CardFailures } from "./card-failure.ts";
/**
 * The one field of the assembling agent this plugin reads: its id, which IS the session id.
 *
 * Declared here rather than by importing `@deepseek-ai/dsh-agent`, which owns the real
 * augmentation. That package also augments cordis `Context` with the HOST's `sessions` service,
 * and the augmentation is global — pulling it in retyped `ctx.sessions` inside `src/client/`,
 * where the session store is the browser runtime's and has `getSnapshot`/`binding` instead.
 * Six type errors in files this change does not touch. One optional field is the whole
 * dependency, so it is cheaper to state it than to import the package that carries it.
 */
declare module "@deepseek-ai/dsh-system-prompt" {
    interface AssembleContext {
        agent?: {
            readonly id: string;
        };
    }
}
declare module "@deepseek-ai/dsh-llm" {
    interface MessageSourceMap {
        "dsh-generative-ui": {
            kind: "dsh-generative-ui";
        } & ContextFormed;
    }
}
declare module "@deepseek-ai/cordis" {
    interface Events {
        "loader/volatile-update"(paths: readonly (readonly string[])[]): void;
    }
}
export declare const name = "dsh-generative-ui";
export declare const inject: string[];
/** The settings section this plugin owns; the key under `dsh-generative-ui:` in settings.yaml. */
export declare const SETTINGS_NAMESPACE = "dsh-generative-ui";
/**
 * Plugin settings. A schemastery schema, not a TypeScript type: the host validates the
 * `settings.yaml` section against it and builds the settings UI from it, so a plain interface
 * would be a switch nobody can find and nobody can check.
 *
 * `allowExec` is ON by default, and the trade it makes is worth stating rather than assuming.
 *
 * What it is NOT: an escape from the fence. The route resolves `ctx.sandboxPolicy` for the session
 * and hands it to `ctx.shell`, so a card's command opens nothing the agent's own bash has not
 * already opened, in a workdir pinned to a live session's workspace, killed after 15s and on the
 * reader closing the page.
 *
 * What it IS: the approval layer does not reach here. `approval.request()` needs an open turn and
 * an agent, and a card fires on a reader's keystroke long after its turn ended — so the per-command
 * fence is the sandbox policy alone. Under `workspace-write` a card can therefore delete inside the
 * workspace with nobody agreeing to it command by command. The prompt answers that where it can
 * ("observe, never change"; anything destructive belongs in a `sendMessage` the user agrees to),
 * which is guidance, not a fence.
 *
 * Turned on because the capability it gates is the ordinary case, not the exotic one: search
 * (`fd`, `rg`) that no `$dsh/fs` call expresses, `lint` / `check` / test runs whose output IS the
 * card, `git log`, and the twenty-`readdir` walks a single `ls -R` replaces. Off, a model reasoning
 * from a five-capability set writes those as file-by-file loops or does not write the card at all.
 */
export declare const Config: z<Schemastery.ObjectS<NoInfer<{
    allowExec: z<boolean, boolean, "defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    allowExec: z<boolean, boolean, "defined">;
}>>, "plain">;
export type Config = {
    allowExec: boolean | {
        get(): boolean | undefined;
    };
};
export { ASSET_PREFIX, WASM_PATH } from "./contract-assets.ts";
/**
 * An absolute path to one of the package's import maps, or undefined when it is not there.
 *
 * `existsSync` is the point. `fileURLToPath` only rejects a malformed URL — it happily returns a
 * path to a file that does not exist, which is what this used to do: installed in a shape where
 * the package root is not two levels up, the skill was handed a path that resolves to nothing
 * and told the model to pass it to `-i`. The failure then surfaces as `genui check` reporting
 * `Cannot find module "$dsh/fs"` on correct code, and the model "fixes" imports that were right.
 */
export declare const resolvedMap: (relative: string, importMetaUrl: string) => string | undefined;
/** Exported for `test/routes.test.ts`: a prefix route that stops checking its pathname serves the whole prefix. */
export declare function serveAsset(req: IncomingMessage, res: ServerResponse, file: string): Promise<void>;
/**
 * Serves one canvas file's current contents, or — with no `id` — the ids of every canvas
 * in the workspace.
 *
 * The client could reconstruct a canvas from `write` tool arguments alone, and does while
 * a write streams — but a model routinely follows a write with several `edit` calls, whose
 * arguments carry a patch rather than the file. Reading the file is the only source that
 * stays correct across every way it can change, including edits made outside the agent.
 *
 * Confined to the canvas directory by construction — the id is a path segment and the path
 * is built from the contract — and to a live session's own workspace by the `cwd` check.
 *
 * That check is the security boundary, not a formality. This route answers any page the
 * user has open: a simple GET triggers no preflight, so without it `?cwd=/anywhere` turns
 * the plugin into a file-existence oracle for the whole disk. The client only ever sends
 * the cwd it read off the current session, so matching against live sessions costs nothing.
 */
/** Exported for `test/routes.test.ts`: the listing is the launcher's only source of truth and had no test. */
export declare function serveCanvas(liveWorkspaces: () => ReadonlySet<string>, req: IncomingMessage, res: ServerResponse): Promise<void>;
/** Context shape for the filesystem route; see the SessionStoreCtx note on why it is local. */
type FsCtx = {
    fs: {
        resolve: (path: string, opts?: {
            cwd?: string;
        }) => Promise<FsTargetLike>;
        readText: (target: FsTargetLike) => Promise<string>;
        readBytes: (target: FsTargetLike, signal: AbortSignal | undefined, maxBytes: number) => Promise<Uint8Array>;
        listDir: (target: FsTargetLike) => Promise<{
            name: string;
            type?: string;
            size?: number;
        }[]>;
        writeText: (target: FsTargetLike, content: string, expected?: undefined, signal?: AbortSignal, policy?: unknown) => Promise<unknown>;
    };
    sandboxPolicy: {
        resolve: (request?: {
            session?: unknown;
        }) => unknown;
    };
    sessions: {
        list: () => readonly {
            id?: string;
            header: {
                cwd?: string;
            };
        }[];
    };
};
type FsTargetLike = {
    targetKey: unknown;
    displayPath: string;
};
/**
 * Reads, lists, and writes on behalf of a generated card.
 *
 * Everything goes through the host's `ctx.fs` carrying the session's own
 * `ctx.sandboxPolicy`, so **a card may do exactly what the session may do** — under
 * `read-only` the write is refused by the same fence that refuses the model's, with the
 * same structured denial. Inventing a narrower boundary here would mean a second policy to
 * keep in sync with the one the user actually sees in the composer.
 *
 * The `cwd` allowlist is still required, for the reason the canvas route documents: any page
 * the user has open can call this, so without it the workspace is not the workspace.
 */
/** Exported for `test/fs-route.test.ts`. */
export declare function serveFs(ctx: FsCtx, liveWorkspaces: () => ReadonlySet<string>, req: IncomingMessage, res: ServerResponse): Promise<void>;
/** Context shape for the shell route. `resolve` fills the executor's own defaults and caps. */
type ExecResult = {
    exitCode: number | null;
    signal?: string | null;
    timedOut?: boolean;
    stdout: {
        text: string;
        truncated: boolean;
    };
    stderr: {
        text: string;
        truncated: boolean;
    };
};
type ExecCtx = {
    shell: {
        resolve: (request: {
            command: string;
            workdir?: string;
            timeoutMs?: number;
            onExpiry?: "kill";
            sandboxPolicy?: unknown;
            signal?: AbortSignal;
        }) => unknown;
    } & ({
        execute: (spec: unknown) => Promise<{
            result: () => Promise<ExecResult>;
        }>;
    } | {
        run: (spec: unknown) => Promise<ExecResult>;
    });
    sandboxPolicy: {
        resolve: (request?: {
            session?: unknown;
        }) => unknown;
    };
    sessions: {
        list: () => readonly {
            id?: string;
            header: {
                cwd?: string;
            };
        }[];
    };
};
/**
 * Runs one command on behalf of a generated card.
 *
 * The whole point is that a card can answer questions only a command can answer — git
 * history, a test run, ripgrep across a big tree — without us re-implementing each one as a
 * route. It carries the session's own sandbox policy, so this opens no door the model's own
 * bash tool does not already have open, and a read-only session gets a read-only shell.
 *
 * A non-zero exit is a RESULT, not an error: a card wants to show `git status` failing in a
 * non-repo as much as it wants to show it succeeding. Only infrastructure failures reject.
 *
 * **Why this does not go through `ctx.approval`, which is the seam for "may this action
 * proceed?".** It is the right question and dsh's own `tool-bash` asks it — but the service
 * cannot answer it here. `approval.request()` takes an `agent` and throws outright when the
 * session has no open turn: *"approval.request() outside an open turn … Ask from inside the turn
 * that needs the decision."* A card's command is the opposite of that — it fires on the reader's
 * keystroke, long after the turn that wrote the card ended, with no agent on whose behalf to ask.
 * `ctx.userQuestions.ask()` DOES work outside a turn (its `agent` is optional), so a per-command
 * prompt is buildable; what stops it is that a card runs one command per keystroke, and a dialog
 * per keystroke is not a safety feature. The setting is therefore about whether the CAPABILITY
 * exists, and the per-command fence remains the session's own sandbox policy, which this passes
 * through unchanged. Anything genuinely destructive belongs in `sendMessage`, where the user's
 * next turn — and with it the whole approval machinery — is what runs it.
 */
/** Exported for `test/exec-route.test.ts`. */
export declare function serveExec(ctx: ExecCtx, liveWorkspaces: () => ReadonlySet<string>, req: IncomingMessage, res: ServerResponse): Promise<void>;
/** Context shape for the search route. Only the two methods it calls, so a fake in a test is small. */
type WebCtx = {
    web: {
        search: (request: {
            query: string;
            maxResults?: number;
        }, signal?: AbortSignal) => Promise<{
            content?: string;
            sources: readonly {
                url: string;
                title?: string;
                snippet?: string;
                publishedAt?: string;
            }[];
            truncated: boolean;
        }>;
    };
};
/**
 * Runs one web search on behalf of a generated card.
 *
 * A card that wants live information — a price, a release date, what a package exports — otherwise
 * has nothing: `fetch` from inside the surface is not the shape (no credentials, no CORS, no
 * provider selection), and routing the question through `$dsh/ai` asks a model to recall rather
 * than to look. `ctx.web` already owns provider selection, the result shape, and the truncation
 * bound, so this forwards and does not re-decide any of it.
 *
 * SEARCH ONLY — see `WEB_SEARCH_PATH` for why `fetch` is not forwarded.
 *
 * `WebError` carries a `code` and the seam's own contract calls that set OPEN: a provider may
 * raise a code this build has never seen. So the error is passed through as text rather than
 * matched on, and the card decides what to show.
 */
/** Exported for `test/web-search-route.test.ts`. */
export declare function serveWebSearch(ctx: WebCtx, liveWorkspaces: () => ReadonlySet<string>, req: IncomingMessage, res: ServerResponse): Promise<void>;
/** Context shape for the two services the AI route needs; see the SessionStoreCtx note. */
type LlmCtx = {
    llm: {
        stream: (options: {
            provider: string;
            model: string;
            messages: readonly unknown[];
            system?: string;
            signal?: AbortSignal;
        }) => AsyncIterable<{
            type: string;
            text?: string;
            reason?: {
                kind: string;
                failure?: {
                    message?: string;
                };
            };
        }>;
    };
    agentDefaultModel: {
        currentSelection: () => {
            provider: string;
            model: string;
        };
    };
};
/**
 * Streams one model call on behalf of a generated card.
 *
 * The card cannot call a provider itself — it has no credentials and should never be given
 * any. `ctx.llm` already owns the adapter registry, the retry policy and the keys, and
 * `agentDefaultModel` owns which model the app is set to, so this route is a forwarder:
 * it converts a small JSON request into `llm.stream` and pipes the text deltas back.
 *
 * Same `cwd` allowlist as the canvas route, and for the same reason: any page the user has
 * open can POST here, so without it this is an open model proxy for anything on the machine.
 */
/** Exported for `test/ai-route.test.ts`. */
export declare function serveAi(ctx: LlmCtx, liveWorkspaces: () => ReadonlySet<string>, req: IncomingMessage, res: ServerResponse): Promise<void>;
export declare function apply(ctx: Context, config?: Config): void;
/**
 * Record or clear one session's failing card, and wake the model when the failure is news.
 *
 * `POST ?session=<id>` with `{message, phase}` to set it and `{}` to clear it. The detail never
 * comes back as a chat message — it becomes the `ui4a:card-failure` runtime context, which the
 * assembly re-reads each step. See `card-failure.ts` for why the two halves are split.
 *
 * The wake is looked up per request rather than captured: the agent registry is scoped, so the
 * function it hands out can go away while this route stays up, and a stale capture would call
 * into a disposed fiber.
 *
 * Exported for `test/card-error-route.test.ts`.
 */
export declare function serveCardError(failures: CardFailures, wake: () => ((session: string) => void) | null, req: IncomingMessage, res: ServerResponse): Promise<void>;
