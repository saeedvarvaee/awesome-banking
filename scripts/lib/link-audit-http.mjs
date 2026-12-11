const FALLBACK_STATUSES = new Set([400, 403, 404, 405, 410, 429]);
const CONFIRMED_MISSING_STATUSES = new Set([404, 410]);
const TRANSIENT_STATUSES = new Set([408, 429]);

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const transient = (status) => TRANSIENT_STATUSES.has(status) || status >= 500;

async function requestWithRetry(fetchImpl, url, init, attempts = 3) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetchImpl(url, init);
      if (!transient(response.status) || attempt === attempts - 1) return response;
      await response.body?.cancel().catch(() => {});
      await pause(300 * (2 ** attempt));
    } catch (error) {
      lastError = error;
      if (attempt === attempts - 1) throw error;
      await pause(300 * (2 ** attempt));
    }
  }
  throw lastError ?? new Error('HTTP request failed after retries.');
}

/**
 * A 404/410 is considered confirmed only after two independent, uncached GET
 * requests agree. A successful or inconclusive confirmation supersedes the
 * first response, preventing transient CDN/WAF/HEAD behaviour from becoming
 * a false broken-link result.
 */
async function confirmMissing(fetchImpl, url, response, timeoutMs, userAgent) {
  if (!CONFIRMED_MISSING_STATUSES.has(response.status)) return response;
  await response.body?.cancel().catch(() => {});
  let lastConfirmation = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    await pause(350 * (attempt + 1));
    try {
      lastConfirmation = await requestWithRetry(fetchImpl, url, {
        method: 'GET',
        redirect: 'follow',
        cache: 'no-store',
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          'User-Agent': userAgent,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Cache-Control': 'no-cache, no-store, max-age=0',
          Pragma: 'no-cache',
        },
      });
    } catch {
      return new Response(null, { status: 503, statusText: 'Unable to independently confirm 404/410' });
    }
    if (!CONFIRMED_MISSING_STATUSES.has(lastConfirmation.status)) return lastConfirmation;
    if (attempt === 0) await lastConfirmation.body?.cancel().catch(() => {});
  }
  return lastConfirmation ?? response;
}

export async function fetchLinkResponse(url, {
  fetchImpl = globalThis.fetch,
  timeoutMs = 12_000,
} = {}) {
  const host = new URL(url).hostname.toLowerCase();
  const isGitHubHtml = host === 'github.com' || host === 'www.github.com';
  const userAgent = 'Awesome-Banking-Markdown-Link-Audit/2.0 (+https://github.com/saeedvarvaee/awesome-banking)';
  const headers = {
    'User-Agent': userAgent,
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  };

  let response = await requestWithRetry(fetchImpl, url, {
    method: isGitHubHtml ? 'GET' : 'HEAD',
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
    headers,
  });

  if (!isGitHubHtml && FALLBACK_STATUSES.has(response.status)) {
    await response.body?.cancel().catch(() => {});
    response = await requestWithRetry(fetchImpl, url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Markdown-Link-Audit/2.0)',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
  }

  return confirmMissing(fetchImpl, url, response, timeoutMs, userAgent);
}

export async function fetchResourceLinkResponse(url, {
  fetchImpl = globalThis.fetch,
  timeoutMs = 18_000,
  isImage = false,
} = {}) {
  const userAgent = 'Awesome-Banking-Link-Monitor/3.0 (+https://github.com/saeedvarvaee/awesome-banking)';
  const headers = { 'User-Agent': userAgent };
  let response = await requestWithRetry(fetchImpl, url, {
    method: 'HEAD',
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
    headers,
  });

  if (FALLBACK_STATUSES.has(response.status)
    || (isImage && !response.headers.get('content-type')?.startsWith('image/'))) {
    await response.body?.cancel().catch(() => {});
    response = await requestWithRetry(fetchImpl, url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: { ...headers, Range: 'bytes=0-1023' },
    });

    if (FALLBACK_STATUSES.has(response.status)) {
      await response.body?.cancel().catch(() => {});
      response = await requestWithRetry(fetchImpl, url, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
        headers,
      });
    }
  }

  return confirmMissing(fetchImpl, url, response, timeoutMs, userAgent);
}
