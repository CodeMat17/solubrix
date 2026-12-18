/**
 * Where a visitor came from, for the "Source" line in quote emails.
 * Kept in sessionStorage for the current visit only: no cookies, nothing sent anywhere
 * until the visitor submits the quote form themselves.
 */

const SOURCE_KEY = "sbx:source";
const LAST_PAGE_KEY = "sbx:last-page";

const knownSources: [RegExp, string][] = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\.com$/, "Yahoo"],
  [/(^|\.)(whatsapp\.com|wa\.me|wl\.co)$/, "WhatsApp"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "Facebook"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "X"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
];

function read(key: string) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null; // storage blocked (private mode, strict settings)
  }
}

function write(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {}
}

function sourceFromLanding(): string {
  const params = new URLSearchParams(window.location.search);
  const utm = params.get("utm_source");
  if (utm) {
    const campaign = params.get("utm_campaign");
    return campaign ? `${utm} (${campaign})` : utm;
  }
  if (!document.referrer) return "Direct";
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    if (host === window.location.hostname.replace(/^www\./, "")) return "Direct";
    return knownSources.find(([re]) => re.test(host))?.[1] ?? host;
  } catch {
    return "Direct";
  }
}

/** Call on every route change. Records the landing source once per visit and the last page read. */
export function recordVisit(pathname: string) {
  if (!read(SOURCE_KEY)) write(SOURCE_KEY, sourceFromLanding());
  if (pathname !== "/contact") write(LAST_PAGE_KEY, pathname);
}

/** e.g. "Google → /solutions/clinics". Empty string when nothing is known. */
export function visitSummary() {
  const source = read(SOURCE_KEY) ?? sourceFromLanding();
  const lastPage = read(LAST_PAGE_KEY);
  return [source, lastPage].filter(Boolean).join(" → ");
}
