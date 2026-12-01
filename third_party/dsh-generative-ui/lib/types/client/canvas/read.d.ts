/** Every canvas in the workspace, including ones this session never wrote. */
export declare function listCanvasIds(cwd: string): Promise<readonly string[]>;
export declare function readCanvasFile(cwd: string, id: string): Promise<string | null>;
/**
 * Reads one of a canvas's sub-page files, named by the relative specifier as written in the
 * canvas source. The server resolves it through the contract; anything outside this canvas's
 * own child directory comes back 400 and reads here as null.
 */
export declare function readCanvasChild(cwd: string, id: string, specifier: string, from: string): Promise<{
    source: string;
    filename: string;
} | null>;
