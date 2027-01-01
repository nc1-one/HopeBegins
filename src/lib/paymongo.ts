import { config } from '@/config';
import { isIntlLang, withLocale, type Lang } from './i18n';
import { GIFT_WAYS, QR_SECONDS, type GiftState, type GiftWay } from './giving';

/*
 * Gifts through PayMongo: GCash, Maya, QR Ph and cards. Server only: the
 * key never reaches the browser.
 *
 * Settings, read on the server only:
 * They belong in the FRONTEND_ENV secret on GitHub: each deploy writes the
 * server's .env from it, over anything added there by hand.
 *   PAYMONGO_SECRET_KEY  the secret key. Without it the page says that
 *                        giving online isn't open, instead of showing a
 *                        form that can't take a gift.
 *   PAYMONGO_WAYS        the ways PayMongo has approved, such as
 *                        "gcash,qrph". All of them when it isn't set.
 *   PAYMONGO_API_URL     another address, for testing without PayMongo.
 */

const API = () => process.env.PAYMONGO_API_URL || 'https://api.paymongo.com/v1';

let warned = false;

/** The live site never takes a test key: those gifts would not be real. */
const secretKey = () => {
  const key = process.env.PAYMONGO_SECRET_KEY?.trim();
  if (process.env.NODE_ENV !== 'production') return key || null;
  if (key?.startsWith('sk_live_')) return key;
  if (!warned) {
    warned = true;
    console.warn(
      `Giving online is closed: PAYMONGO_SECRET_KEY is ${key ? 'not a live key' : 'not set'}.`
    );
  }
  return null;
};

export function openWays(): GiftWay[] {
  if (!secretKey()) return [];
  const approved = process.env.PAYMONGO_WAYS?.trim();
  if (!approved) return [...GIFT_WAYS];
  const names = approved.split(',').map((name) => name.trim());
  return GIFT_WAYS.filter((way) => names.includes(way));
}

type Json = Record<string, unknown>;
interface Resource {
  id: string;
  attributes: Json;
}

async function paymongo(path: string, attributes?: Json): Promise<Resource> {
  const response = await fetch(`${API()}${path}`, {
    method: attributes ? 'POST' : 'GET',
    headers: {
      Authorization: `Basic ${Buffer.from(`${secretKey()}:`).toString('base64')}`,
      ...(attributes && { 'Content-Type': 'application/json' }),
    },
    body: attributes && JSON.stringify({ data: { attributes } }),
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    // PayMongo's reason, for the server's log. It holds no giver details.
    const reason = await response.text().catch(() => '');
    throw new Error(
      `PayMongo ${response.status} on ${path.split('/')[1]}: ${reason.slice(0, 300)}`
    );
  }
  const { data } = (await response.json()) as { data?: Resource };
  if (!data?.id || !data.attributes) throw new Error('PayMongo: no data');
  return data;
}

const at = (value: unknown, ...keys: string[]): unknown =>
  keys.reduce<unknown>((held, key) => (held as Json | null)?.[key], value);

/** Only ever sends a giver to a web address. */
const webAddress = (value: unknown): string => {
  if (typeof value !== 'string' || !/^https?:\/\//.test(value)) {
    throw new Error('PayMongo: no address to send the giver to');
  }
  return value;
};

/** PayMongo's docs say Base64 and not whether "data:" comes with it. */
const qrPicture = (value: unknown): string => {
  const picture = typeof value === 'string' ? value : '';
  const base64 = picture.replace(/^data:image\/png;base64,/, '');
  if (!/^[A-Za-z0-9+/\s]{100,}={0,2}\s*$/.test(base64)) {
    throw new Error('PayMongo: no QR code');
  }
  return `data:image/png;base64,${base64}`;
};

const NAME = 'Gift to HopeBegins';

export type StartedGift =
  | { id: string; url: string }
  | { id: string; qr: string };

export async function startGift(
  pesos: number,
  way: GiftWay,
  lang: Lang
): Promise<StartedGift> {
  const amount = pesos * 100;
  const thanks = `${config.BASE_URL}/give-hope/success`;

  // Cards are typed on PayMongo's own page, never on ours.
  if (way === 'card') {
    const page = await paymongo('/checkout_sessions', {
      line_items: [{ name: NAME, amount, currency: 'PHP', quantity: 1 }],
      payment_method_types: ['card'],
      description: NAME,
      send_email_receipt: true,
      success_url: thanks,
      cancel_url: `${config.BASE_URL}${isIntlLang(lang) ? withLocale(lang, '/give-hope') : '/give-hope'}`,
    });
    return { id: page.id, url: webAddress(page.attributes.checkout_url) };
  }

  const [payment, method] = await Promise.all([
    paymongo('/payment_intents', {
      amount,
      currency: 'PHP',
      payment_method_allowed: [way],
      capture_type: 'automatic',
      description: NAME,
      statement_descriptor: 'HopeBegins',
    }),
    paymongo('/payment_methods', {
      type: way,
      ...(way === 'qrph' && { expiry_seconds: QR_SECONDS }),
    }),
  ]);
  const { attributes } = await paymongo(
    `/payment_intents/${payment.id}/attach`,
    {
      payment_method: method.id,
      ...(way !== 'qrph' && { return_url: `${thanks}?gift=${payment.id}` }),
    }
  );
  return way === 'qrph'
    ? {
        id: payment.id,
        qr: qrPicture(at(attributes, 'next_action', 'code', 'image_url')),
      }
    : {
        id: payment.id,
        url: webAddress(at(attributes, 'next_action', 'redirect', 'url')),
      };
}

const PAYMENT_STATES: Record<string, GiftState> = {
  succeeded: 'paid',
  processing: 'waiting',
  awaiting_next_action: 'waiting',
  // Back to the start: the giver said no, or it ran out of time.
  awaiting_payment_method: 'unpaid',
  cancelled: 'unpaid',
};

export async function giftState(id: string): Promise<GiftState> {
  if (!secretKey()) throw new Error('PayMongo: no key');
  if (id.startsWith('cs_')) {
    const { attributes } = await paymongo(`/checkout_sessions/${id}`);
    const payments = attributes.payments;
    const paid =
      at(attributes, 'payment_intent', 'attributes', 'status') ===
        'succeeded' ||
      (Array.isArray(payments) &&
        payments.some((one) => at(one, 'attributes', 'status') === 'paid'));
    if (paid) return 'paid';
    return attributes.status === 'expired' ? 'unpaid' : 'waiting';
  }
  const { attributes } = await paymongo(`/payment_intents/${id}`);
  return PAYMENT_STATES[String(attributes.status)] ?? 'waiting';
}
