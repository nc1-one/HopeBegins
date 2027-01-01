import type { Lang } from './i18n';

/** What the gift form and the server that starts a gift agree on. */

/** PayMongo's own names for them, in the order most people here use them. */
export const GIFT_WAYS = ['gcash', 'paymaya', 'qrph', 'card'] as const;
export type GiftWay = (typeof GIFT_WAYS)[number];
export const isGiftWay = (value: unknown): value is GiftWay =>
  GIFT_WAYS.includes(value as GiftWay);

/** Suggestions only: any amount can be typed. In pesos. */
export const GIFT_AMOUNTS = [100, 300, 500, 1000] as const;
export const FIRST_AMOUNT = 300;

/** The least and the most GCash and Maya take in one payment. */
export const LEAST_GIFT = 1;
export const MOST_GIFT = 100_000;
export const isGiftAmount = (value: unknown): value is number =>
  Number.isInteger(value) &&
  (value as number) >= LEAST_GIFT &&
  (value as number) <= MOST_GIFT;

/**
 * "1,500", "1.500", "₱ 1 500" or "1500" as 1500; null when it isn't whole
 * pesos. A comma, point or space counts only before three digits: "300,00"
 * is 300 pesos to a French or German reader, never 30,000.
 */
export function readPesos(typed: string): number | null {
  const text = typed.replace('₱', '').trim();
  return /^(\d{1,9}|\d{1,3}([.,\s]\d{3})+)$/.test(text)
    ? Number(text.replace(/\D/g, ''))
    : null;
}

/**
 * The amount as a receipt shows it: "300", "300.00" or "₱1,500.50". For the
 * English receipt form only, so a point always comes before centavos. Null
 * when it isn't an amount.
 */
export function readReceiptAmount(typed: string): number | null {
  const text = typed.replace(/₱|PHP/gi, '').trim();
  if (!/^(\d{1,9}|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(text)) return null;
  const amount = Number(text.replace(/,/g, ''));
  return amount >= LEAST_GIFT && amount <= MOST_GIFT ? amount : null;
}

/** Between thousands: "1,000" reads as one to a French or German reader. */
const THOUSANDS: Partial<Record<Lang, string>> = {
  de: '.',
  fr: '\u00a0',
  es: '\u00a0',
};
export const pesos = (amount: number, lang: Lang) =>
  `₱${amount.toLocaleString('en-PH').replace(/,/g, THOUSANDS[lang] ?? ',')}`;

/** How long a QR Ph code can be paid, in seconds. */
export const QR_SECONDS = 30 * 60;

/**
 * Where a gift stands. "waiting" is still being paid or confirmed;
 * "unpaid" ended without a payment.
 */
export type GiftState = 'paid' | 'waiting' | 'unpaid';

/** A gift's id, from PayMongo: a payment (pi_) or a card page (cs_). */
export const isGiftId = (value: unknown): value is string =>
  typeof value === 'string' && /^(pi|cs)_[A-Za-z0-9_]{6,80}$/.test(value);

/**
 * The DSWD public solicitation permit. Its rules ask every page that asks
 * for gifts to show the number, how long it is valid and where it covers.
 * Fill this in only from the permit itself; until then nothing is shown.
 */
export const SOLICITATION_PERMIT: {
  number: string;
  validUntil: string;
  area: string;
} | null = null;

/**
 * Genesis's own GCash QR code, for gifts until HopeBegins has its account.
 * The picture goes in public/images/give/. Null hides this way to give, and
 * it also steps aside once PayMongo is open (src/lib/paymongo.ts).
 */
export const FOUNDER_QR: {
  src: string;
  width: number;
  height: number;
} | null = { src: '/images/give/gcash-qr.png', width: 960, height: 960 };
