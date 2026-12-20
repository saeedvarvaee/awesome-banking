const FALLBACK_STATUSES = new Set([400, 403, 404, 405, 410, 429]);

export async function fetchLinkResponse(url, {
  fetchImpl = globalThis.fetch,
  timeoutMs = 12_000,
} = {}) {
  const host = new URL(url).hostname.toLowerCase();
  const isGitHubHtml = host === 'github.com' || host === 'www.github.com';
  const headers = {
    'User-Agent': 'Awesome-Banking-Markdown-Link-Audit/1.0 (+https://github.com/saeedvarvaee/awesome-banking)',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  };

  let response = await fetchImpl(url, {
    method: isGitHubHtml ? 'GET' : 'HEAD',
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
    headers,
  });

  if (!isGitHubHtml && FALLBACK_STATUSES.has(response.status)) {
    // Use a normal GET. Range requests can be rejected independently of the
    // actual page, producing false 404s for otherwise accessible resources.
    await response.body?.cancel().catch(() => {});
    response = await fetchImpl(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Markdown-Link-Audit/1.0)',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });

    // A single 404 can be a transient edge/CDN response. Confirm it once more
    // after a short pause before classifying a source as definitively broken.
    if (response.status === 404 || response.status === 410) {
      await response.body?.cancel().catch(() => {});
      await new Promise(resolve => setTimeout(resolve, 750));
      response = await fetchImpl(url, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Markdown-Link-Audit/1.0)',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
    }
  }

  return response;
}


export async function fetchResourceLinkResponse(url, {
  fetchImpl = globalThis.fetch,
  timeoutMs = 18_000,
  isImage = false,
} = {}) {
  const headers = {
    'User-Agent': 'Awesome-Banking-Link-Monitor/2.0 (+https://github.com/saeedvarvaee/awesome-banking)',
  };
  let response = await fetchImpl(url, {
    method: 'HEAD',
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
    headers,
  });

  if (FALLBACK_STATUSES.has(response.status)
    || (isImage && !response.headers.get('content-type')?.startsWith('image/'))) {
    response = await fetchImpl(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: { ...headers, Range: 'bytes=0-1023' },
    });

    if (FALLBACK_STATUSES.has(response.status)) {
      await response.body?.cancel().catch(() => {});
      response = await fetchImpl(url, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
        headers,
      });
    }
  }

  return response;
}
