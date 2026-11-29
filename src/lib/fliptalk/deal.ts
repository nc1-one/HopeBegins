import { localeAt } from '../i18n';
import {
  CARDS,
  DECK_IDS,
  ROUNDS,
  type CardId,
  type DeckId,
  type Round,
} from './cards';

/** A short random code for a deck, so friends on a call share one order. */
export const newDeckCode = () => Math.random().toString(36).slice(2, 8);
export const isDeckCode = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-z0-9]{4,12}$/.test(value);
export const isDeckId = (value: unknown): value is DeckId =>
  DECK_IDS.includes(value as DeckId);

// A string hash and a small seeded random generator: the same code always
// shuffles the cards the same way, on every phone.
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], key: string): T[] {
  const random = seeded(hash(key));
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const ALL_IDS = Object.keys(CARDS) as CardId[];

/** A deck's cards for one round, in the order they were written. */
export const cardsOf = (deck: DeckId, round: Round) =>
  ALL_IDS.filter((id) => CARDS[id].deck === deck && CARDS[id].round === round);

/**
 * The whole deck in play order: each round shuffled by the code, rounds one
 * to three. A round always opens on a question, and the deck always ends on
 * its closing prayer.
 */
export function dealDeck(deck: DeckId, code: string): CardId[] {
  return ROUNDS.flatMap((round) => {
    const cards = shuffled(cardsOf(deck, round), `${code}:${deck}:${round}`);
    const first = cards.findIndex((id) => CARDS[id].kind === 'ask');
    if (first > 0) [cards[0], cards[first]] = [cards[first], cards[0]];
    const last = cards.findIndex((id) => 'last' in CARDS[id]);
    if (last >= 0) cards.push(...cards.splice(last, 1));
    return cards;
  });
}

/**
 * The short address for the cards; next.config.ts sends it to /fliptalk
 * on the main site (and /fr to /fr/fliptalk), keeping the query.
 */
export const SHORT_HOST = 'fliptalk.hopebegins.today';
const SITE_HOSTS = ['hopebegins.today', 'www.hopebegins.today'];

/**
 * The link that opens this deck for a friend, in the same order and
 * language. On the live site it is the short address
 * (fliptalk.hopebegins.today/fr?deck=…&set=youth); anywhere else, such as
 * a preview, it is the page's own address, which works there too.
 */
export function deckLink(
  page: { hostname: string; origin: string; pathname: string },
  deck: { code: string; deck: DeckId; taglish: boolean }
): string {
  const params = new URLSearchParams({ deck: deck.code });
  if (deck.deck !== 'all') params.set('set', deck.deck);
  if (deck.taglish) params.set('lang', 'tl');
  if (!SITE_HOSTS.includes(page.hostname)) {
    return `${page.origin}${page.pathname}?${params}`;
  }
  return `https://${SHORT_HOST}/${localeAt(page.pathname) ?? ''}?${params}`;
}
