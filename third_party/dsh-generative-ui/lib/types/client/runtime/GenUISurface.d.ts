export type GenUISurfaceProps = {
    /** The owning session, independent of the currently selected conversation. */
    sessionId?: string;
    /** Full source when settled; the growing prefix while streaming. */
    code: string;
    /** True while `code` is still a prefix, so partial frames get normalized before compiling. */
    streaming?: boolean;
    /**
     * Keep React state across recompiles, by rendering through partial-react's stable slot
     * wrapper so hooks stay on the same fiber. Off, every recompile renders a freshly
     * compiled function type, which React remounts — a running timer restarts at zero.
     *
     * It does NOT risk dropping an edit: the renderer's two reuse branches only fire in
     * `push` mode, so a whole-file replacement always renders.
     */
    preserveState?: boolean;
    /** Real compile diagnostics. A streaming frame never reaches this — see `errorAction`. */
    onError?: (error: Error, phase: "transform" | "compile" | "render") => void;
    /** Fires whenever a frame actually painted. Use it to clear a previously shown error. */
    onRendered?: (restored: boolean) => void;
    className?: string;
};
/** Paired with `disposeCompiler`: the shared instance must go with the wasm behind it. */
export declare const dropSharedCompiler: () => void;
export declare const compiler: () => import("./compiler.ts").TsxCompiler;
/**
 * A dependency that failed to arrive, not code that is wrong. esm.sh cold-starts and the
 * network drops, and the symptom is identical to a broken component — a blank surface — so
 * it is worth a few retries before anyone concludes the model wrote something wrong.
 */
/** Exported for `test/transient.test.ts`. */
export declare const TRANSIENT_LOAD: RegExp;
/**
 * Whether a reported error is worth another attempt.
 *
 * Extracted because it is the whole of the decision and none of the React: three conditions,
 * each of which sends the reader somewhere different when it is wrong. Exported for
 * `test/retry.test.ts`.
 */
export declare const shouldRetry: (message: string, phase: string, streaming: boolean, attempts: number) => boolean;
/**
 * What to do with a frame, given what the surface already holds.
 *
 * `pushCode` APPENDS but a session event carries the whole prefix so far, so the difference
 * between these four answers is the difference between a correct surface and one whose buffer
 * doubles on every frame. Pure, because the decision is, and because a state machine that only
 * runs inside an effect with three refs is one nothing ever checks.
 *
 * - `nothing`   the frame adds no text, or a settled frame re-delivers what is already painted
 * - `replace`   settled: render the whole thing outright
 * - `append`    streaming and the buffer is a prefix of this frame: push only the delta
 * - `restart`   the prefix was rewritten (a re-delivered history page, or an edit)
 */
export type Delivery = {
    do: "nothing";
} | {
    do: "replace";
    code: string;
} | {
    do: "append";
    delta: string;
} | {
    do: "restart";
    code: string;
};
export declare const deliveryFor: (code: string, delivered: string, streaming: boolean) => Delivery;
/**
 * Route a `Delivery` to the renderer. Returns whether anything was delivered, which is what tells
 * the caller to advance its `delivered` marker.
 *
 * Split from the effect so the three calls can be constrained: `render` replaces the buffer,
 * `pushCode` appends to it, and `clear({ preserveVisualState: true })` starts over WITHOUT
 * blanking what is on screen. Getting `render` and `pushCode` the wrong way round doubles the
 * buffer on every streamed frame, and the difference is one word inside an effect.
 */
export declare const deliver: (renderer: RendererCalls, delivery: Delivery) => boolean;
/**
 * What the card imports, as one string — the key the import-map probe is cached against.
 *
 * Compared by value rather than by set, so re-ordering the same imports re-probes. That is
 * deliberate: the probe is cheap and cached downstream, and a set comparison here would be more
 * code to get wrong than the re-probe costs.
 */
export declare const importSignature: (code: string) => string;
/**
 * Whether a failure suppressed during streaming still has to be told to someone.
 *
 * The hole this closes: `errorAction` ignores every streaming frame (a truncated one is not a
 * broken card), and `deliveryFor` answers `nothing` when the settled frame is byte-identical to
 * the last streamed one. Both are right on their own, and together they mean a card that really
 * is broken recompiles never and reports never.
 *
 * Pure, and exported, because it is three conditions and each one is a distinct bug when wrong:
 * without `!streaming` it fires mid-stream and undoes the fix it belongs to; without `stranded`
 * it reports nothing; without the `reportedFor` guard a settled card re-rendered by every later
 * frame of the transcript reports on each one.
 */
export declare const reportStranded: (streaming: boolean, stranded: unknown, code: string, reportedFor: string) => boolean;
/** Only what `deliver` touches — the real renderer has far more. */
export type RendererCalls = {
    render: (code: string) => void;
    pushCode: (delta: string) => void;
    clear: (options: {
        preserveVisualState: boolean;
    }) => void;
};
/**
 * What to do about an error the renderer reported.
 *
 * - `ignore`  the stream is not finished; the next frame supersedes this
 * - `retry`   a dependency failed to arrive, and busting the import URLs is the fix
 * - `report`  tell the reader
 *
 * **A streaming frame is never reported, whatever it says.** This used to test the message
 * against `TRANSIENT` (`No default export found`, unexpected EOF) and report anything else, on
 * the theory that a truncated frame fails to parse. It does not have to: a cut that lands
 * mid-identifier leaves valid syntax and throws at module evaluation instead. Measured on one
 * real session — five consecutive reports, five regenerations, and every final card was fine:
 * `Mouse is not defined` from a card whose only such name is `MousePointer2`, `type is not
 * defined` from `type ToolGroup =`, and `icon is not defined` from a card containing no `icon` at
 * all. The frame, not the card, was broken. There is no message that distinguishes the two, so
 * the phase does it: only a settled surface has anything worth saying about.
 */
export declare const errorAction: (message: string, phase: string, streaming: boolean, attempts: number) => "ignore" | "retry" | "report";
/**
 * What `onError` DOES with the three outcomes, separated from where they come from. The decision
 * was already a pure function; the dispatch was not, and the mutation audit could not constrain
 * it — swapping `ignore` for `retry` survived every test, because the only caller lives inside a
 * `GenUIRenderer.create` callback that needs a DOM to reach.
 *
 * Each branch is one line and each is load-bearing: `ignore` must not touch the counter (a
 * streaming frame is not a failed attempt), `retry` must increment BEFORE scheduling (the delay
 * is a function of the count), and `report` must not increment at all.
 */
/**
 * What to do when an import probe settles. Three outcomes and every one is a bug if wrong:
 *
 * - **stale** — a later frame's probe won the race. Applying this one reverts the map to an
 *   older import set, and the newer frame's packages go missing.
 * - **redeliver** — nothing else is going to apply the map. Always true of a settled surface,
 *   and true while streaming too when no frame has been delivered since the probe fired:
 *   `setImportMap` only stores, so that buffer stays compiled against a map without these
 *   entries — and an unresolvable bare specifier kills the whole module graph, so the card is
 *   blank rather than wrong. Measured 2026-08-27 on a card importing `@radix-ui/react-tabs`:
 *   one delivery with `streaming: true` renders 0 characters **for good**, while the identical
 *   code with `streaming: false` renders. The error is swallowed on top of it — `errorAction`
 *   answers `ignore` while streaming, so the reader gets an empty card and the model gets no
 *   report. A cold probe is 1.0s and the import behind it another 2.4s, so the window this
 *   covers is seconds wide, not a frame.
 * - **store** — a newer frame has already been delivered, and it will apply the map itself.
 *   Re-delivering here instead would replace the buffer with the prefix that was current when
 *   the probe fired, truncating the stream mid-flight.
 *
 * `redeliver` renders `deliveredRef.current`, which is read at SETTLE time — the newest buffer,
 * not the captured one — so the append the next frame computes still lines up.
 *
 * The `delivered !== ""` part is not defensive: re-rendering an empty buffer clears the surface.
 */
export declare const probeOutcome: (signature: string, current: string, streaming: boolean, delivered: string, probed: string) => "stale" | "redeliver" | "store";
export declare const dispatchError: (action: "ignore" | "retry" | "report", effects: {
    attempts: () => number;
    setAttempts: (n: number) => void;
    schedule: (ms: number) => void;
    report: () => void;
}) => void;
/**
 * The same import map with a fresh query on every fetched entry.
 *
 * Only `https://esm.sh/` URLs are touched. Local blob URLs are minted per render and already
 * fresh, and appending a query to a `blob:` URL makes it unresolvable — which would break every
 * card rather than fixing one.
 */
/**
 * The same import map with `bundle`/`external` dropped from every esm.sh entry.
 *
 * esm.sh serves two different builds and only one of them can fail: `?bundle` runs esbuild over
 * the package's whole tree, and a version skew anywhere in it is a hard 500. Measured on
 * `mermaid`, three attempts, deterministic — `?bundle&target=es2022&external=react,react-dom,scheduler`
 * answers **500 `esbuild: No matching export in "node_modules/d3/src/index.js" for import
 * "curveBumpX"`**, while the plain `https://esm.sh/mermaid?target=es2022` answers 200 and the
 * module imports fine. The card meanwhile renders **completely blank with nothing in the
 * console**, because an unresolvable import kills the whole module graph.
 *
 * So the retry that only busts the query re-requests the same broken build. Unbundling is a
 * genuinely different artefact on esm.sh's side, which is what makes it a second chance rather
 * than a second identical failure. It is not the first choice — the bundled build is one request
 * instead of a waterfall — which is why this is on the retry path and not on the happy one.
 */
export declare const unbundleFetchedImports: (imports: Record<string, string>) => Record<string, string>;
export declare const bustFetchedImports: (imports: Record<string, string>, attempt: number) => Record<string, string>;
export declare function GenUISurface(props: GenUISurfaceProps): import("react").JSX.Element;
