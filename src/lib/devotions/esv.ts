/**
 * The day's chapter from Crossway's ESV API, for showing on the day's page.
 * Server only: the key (ESV_API_KEY) never reaches the browser.
 *
 * Crossway's terms: the API is free for non-commercial sites, and nobody
 * may keep more than 500 consecutive verses or half a book. So nothing is
 * written to disk or the page cache. A chapter is asked for when someone
 * opens the day, and only the last few are held in memory for an hour, to
 * go easy on the API. Luke's four longest chapters are 269 verses together,
 * well under both limits. The notice Crossway asks for comes with the text
 * (include-copyright).
 */

const API = process.env.ESV_API_URL ?? 'https://api.esv.org/v3/passage/html/';
const KEEP = 4;
const HOUR = 60 * 60 * 1000;
const held = new Map<string, { html: string; at: number }>();

const PARAMS = {
  'include-passage-references': 'false',
  'include-chapter-numbers': 'false',
  'include-first-verse-numbers': 'true',
  'include-verse-numbers': 'true',
  'include-headings': 'true',
  'include-subheadings': 'true',
  'include-footnotes': 'false',
  'include-crossrefs': 'false',
  'include-audio-link': 'false',
  'include-short-copyright': 'false',
  'include-copyright': 'true',
  'include-css-link': 'false',
  'inline-styles': 'false',
  'wrapping-div': 'false',
};

export const esvConfigured = () => Boolean(process.env.ESV_API_KEY);

/**
 * Crossway's HTML, with anything that could run code taken out. The API is
 * trusted; this is only so a fault upstream can never put a script on our
 * page.
 */
export function cleanPassageHtml(html: string): string {
  return html
    .replace(
      /<(script|style|iframe|object|embed|form|button|template)\b[\s\S]*?<\/\1\s*>/gi,
      ''
    )
    .replace(
      /<\/?(script|style|iframe|object|embed|form|button|template|input|link|meta|base)\b[^>]*>/gi,
      ''
    )
    .replace(/\s(on\w+|style|srcdoc)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(
      /\s(href|src)\s*=\s*("|')\s*(javascript|data|vbscript):[^"']*\2/gi,
      ''
    );
}

/** The passage's HTML ("15" or "2:1-20"), or null if the API isn't set up or doesn't answer. */
export async function esvChapter(
  book: string,
  passage: string
): Promise<string | null> {
  const key = process.env.ESV_API_KEY;
  if (!key) return null;
  const query = `${book} ${passage}`;
  const saved = held.get(query);
  if (saved && Date.now() - saved.at < HOUR) return saved.html;

  const url = new URL(API);
  url.searchParams.set('q', query);
  for (const [name, value] of Object.entries(PARAMS)) {
    url.searchParams.set(name, value);
  }
  try {
    const response = await fetch(url, {
      headers: { Authorization: `Token ${key}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`ESV API: ${response.status} for ${query}`);
      return null;
    }
    const data: { passages?: unknown } = await response.json();
    const passage = Array.isArray(data.passages) ? data.passages[0] : null;
    if (typeof passage !== 'string' || !passage.trim()) return null;
    const html = cleanPassageHtml(passage);
    held.delete(query);
    held.set(query, { html, at: Date.now() });
    while (held.size > KEEP) held.delete(held.keys().next().value!);
    return html;
  } catch (error) {
    console.error(`ESV API: no answer for ${query}`, error);
    return null;
  }
}
