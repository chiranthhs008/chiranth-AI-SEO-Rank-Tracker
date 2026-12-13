const SERPER_API_URL = 'https://google.serper.dev/search';
const SERPAPI_API_URL = 'https://serpapi.com/search';

function extractPositionFromSerper(results, domain) {
  const organic = results.organic || [];
  const host = new URL(`https://${domain}`).hostname.replace(/^www\./, '');
  for (let i = 0; i < organic.length; i++) {
    const url = organic[i].link || '';
    try {
      const linkHost = new URL(url).hostname.replace(/^www\./, '');
      if (linkHost === host) return i + 1;
    } catch {
      // ignore malformed link
    }
  }
  return null;
}

function extractPositionFromSerpApi(results, domain) {
  const organic = results.organic_results || [];
  const host = new URL(`https://${domain}`).hostname.replace(/^www\./, '');
  for (let i = 0; i < organic.length; i++) {
    const url = organic[i].link || '';
    try {
      const linkHost = new URL(url).hostname.replace(/^www\./, '');
      if (linkHost === host) return i + 1;
    } catch {
      // ignore malformed link
    }
  }
  return null;
}

export async function checkSerper(keyword, country, device, domain) {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) return null;

  const params = new URLSearchParams({
    q: keyword,
    gl: country.toLowerCase(),
    num: 100,
  });
  if (device === 'mobile') params.set('device', 'mobile');

  const response = await fetch(`${SERPER_API_URL}?${params}`, {
    headers: { 'X-API-KEY': apiKey },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Serper API error: ${response.status} ${text}`);
  }

  const data = await response.json();
  return extractPositionFromSerper(data, domain);
}

export async function checkSerpApi(keyword, country, device, domain) {
  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey) return null;

  const params = new URLSearchParams({
    q: keyword,
    gl: country.toUpperCase(),
    num: 100,
    api_key: apiKey,
  });
  if (device === 'mobile') params.set('device', 'mobile');

  const response = await fetch(`${SERPAPI_API_URL}?${params}`, {
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`SerpApi error: ${response.status} ${text}`);
  }

  const data = await response.json();
  return extractPositionFromSerpApi(data, domain);
}

export async function checkSERP(keyword, country, device, domain) {
  const provider = (process.env.SERP_PROVIDER || 'serper').toLowerCase();

  if (provider === 'serpapi') {
    const position = await checkSerpApi(keyword, country, device, domain);
    if (position !== null) return position;
  }

  if (provider === 'serper') {
    const position = await checkSerper(keyword, country, device, domain);
    if (position !== null) return position;
  }

  // Fallback: try the other provider if one is configured
  if (provider !== 'serpapi') {
    const fallback = await checkSerpApi(keyword, country, device, domain);
    if (fallback !== null) return fallback;
  }
  if (provider !== 'serper') {
    const fallback = await checkSerper(keyword, country, device, domain);
    if (fallback !== null) return fallback;
  }

  return null; // no provider configured or domain not found
}
