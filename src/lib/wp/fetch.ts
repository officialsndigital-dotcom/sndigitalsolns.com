/**
 * Fetching from the WordPress REST API without mistaking an outage for "no posts".
 *
 * The build prerenders the newest 100 posts with many workers at once, and
 * WordPress (or its firewall) sometimes answers part of that burst with an
 * error or drops the connection. When those failures were read as an empty
 * result, getPost() returned null and the post was prerendered as a 404 page:
 * 30 live posts went missing that way on 6 Dec 2026. So a failed request is
 * retried, and if it still fails it throws. During a build that stops the
 * deploy and the previous version stays live; at runtime Next.js keeps serving
 * the cached page instead of caching a 404.
 */

/**
 * Rate limits, timeouts, server errors and firewall blocks (403: public REST
 * reads are never forbidden otherwise) are retried. Other 4xx answers are real
 * answers, e.g. 400 for a page number past the end.
 */
const isRetryable = (status: number) => [403, 408, 429].includes(status) || status >= 500;

/** At most this many WordPress requests in flight per process. */
const MAX_IN_FLIGHT = 3;
let inFlight = 0;
const waiting: (() => void)[] = [];
async function limited<T>(run: () => Promise<T>): Promise<T> {
  if (inFlight >= MAX_IN_FLIGHT) await new Promise<void>((r) => waiting.push(r));
  inFlight++;
  try {
    return await run();
  } finally {
    inFlight--;
    waiting.shift()?.();
  }
}

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

export async function fetchWp(
  url: string,
  { delaysMs = [1000, 3000, 8000, 15000], fetchImpl = fetch as FetchLike } = {},
): Promise<Response | null> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= delaysMs.length; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, delaysMs[attempt - 1]));
    try {
      const res = await limited(() => fetchImpl(url, { headers: { Accept: "application/json" } }));
      if (res.ok) return res;
      if (!isRetryable(res.status)) return null;
      lastError = new Error(`HTTP ${res.status}`);
    } catch (e) {
      lastError = e;
    }
  }
  throw new Error(`WordPress request failed after ${delaysMs.length + 1} attempts: ${url}`, { cause: lastError });
}
