export class HttpError extends Error {
    status;
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}
export async function fetchJson(url, options, signal) {
    const res = await request(url, options, signal);
    return res.json();
}
export async function fetchBytes(url, options, signal) {
    const res = await request(url, options, signal);
    const buf = Buffer.from(await res.arrayBuffer());
    return { body: buf, contentType: res.headers.get('content-type') || 'application/octet-stream' };
}
async function request(url, options, signal) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), options.timeoutMs);
    const onAbort = () => ctrl.abort();
    signal?.addEventListener('abort', onAbort, { once: true });
    try {
        const res = await fetch(url, {
            signal: ctrl.signal,
            headers: { 'user-agent': options.userAgent, accept: '*/*' },
            redirect: 'follow',
        });
        if (!res.ok)
            throw new HttpError(`HTTP ${res.status} ${url}`, res.status);
        return res;
    }
    catch (err) {
        if (err instanceof HttpError)
            throw err;
        const name = err instanceof Error ? err.name : '';
        if (name === 'AbortError')
            throw new HttpError(`timeout ${options.timeoutMs}ms ${url}`);
        throw new HttpError(err instanceof Error ? err.message : String(err));
    }
    finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
    }
}
