import { config } from '@/config';
import {
  isGiftId,
  QR_SECONDS,
  type GiftState,
  type GiftWay,
} from '@/lib/giving';
import type { Lang } from '@/lib/i18n';
import type { StartedGift } from '@/lib/paymongo';
import { fetchWithAuth } from './api';

/** That they know whose GCash it is, and that they give freely. */
export type GiverTick = 'whose' | 'freely';

/** What a giver sends after a gift to the founder's GCash. */
export interface Receipt {
  picture: Blob;
  amount: number;
  name: string;
  email: string;
  /** Left empty by people; filled in by spam bots. */
  website: string;
}

/** A QR code being paid, and how many seconds it has left. */
export interface OpenCode {
  id: string;
  qr: string;
  amount: number;
  seconds: number;
}

// Kept in this tab only. PayMongo's card page can't bring the gift's id
// back in the address, so the thank-you page finds it here. A QR code stays
// too: phones often reload a page after a visit to another app.
const CARD = 'hopebegins.gift.card';
const CODE = 'hopebegins.gift.code';
const TICK = 'hopebegins.gift.tick.';

const keep = (key: string, value: string | null) => {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {
    // Storage blocked: the gift still works, it just isn't remembered.
  }
};
const kept = (key: string) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

/** So a stalled connection ends in "try again", not in a wait for good. */
const within = (seconds: number) => AbortSignal.timeout?.(seconds * 1000);

export const givingService = {
  /** The ways open now; an empty list when giving online is closed. */
  async openWays(): Promise<GiftWay[]> {
    const response = await fetch('/api/give', {
      cache: 'no-store',
      signal: within(10),
    });
    if (!response.ok) throw new Error('ways');
    return (await response.json()).ways;
  },

  async start(amount: number, way: GiftWay, lang: Lang): Promise<StartedGift> {
    const response = await fetch('/api/give', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, way, lang }),
      // Longer than the server itself waits for PayMongo.
      signal: within(40),
    });
    if (!response.ok) throw new Error('start');
    const gift: StartedGift = await response.json();
    if (way === 'card') keep(CARD, gift.id);
    if ('qr' in gift) {
      keep(CODE, JSON.stringify({ ...gift, amount, at: Date.now() }));
    }
    return gift;
  },

  async state(id: string): Promise<GiftState> {
    const response = await fetch(
      `/api/give/status?gift=${encodeURIComponent(id)}`,
      { cache: 'no-store', signal: within(10) }
    );
    if (!response.ok) throw new Error('state');
    return (await response.json()).state;
  },

  /** The gift in the address, or the card gift last started in this tab. */
  current(): string | null {
    const named = new URLSearchParams(window.location.search).get('gift');
    if (isGiftId(named)) return named;
    const card = kept(CARD);
    return isGiftId(card) ? card : null;
  },

  /** The QR code left open in this tab, while it can still be paid. */
  openCode(): OpenCode | null {
    try {
      const { id, qr, amount, at } = JSON.parse(kept(CODE) ?? 'null') ?? {};
      const seconds = Math.round(QR_SECONDS - (Date.now() - at) / 1000);
      // A minute more, to see a gift paid in the code's last moments.
      if (!isGiftId(id) || !(seconds > -60)) return null;
      return { id, qr, amount, seconds: Math.max(seconds, 0) };
    } catch {
      return null;
    }
  },

  closeCode() {
    keep(CODE, null);
  },

  /** What the giver ticked in this tab before the founder's code shows. */
  ticked: (what: GiverTick) => kept(TICK + what) === 'yes',
  keepTick: (what: GiverTick, on: boolean) =>
    keep(TICK + what, on ? 'yes' : null),

  /** Throws with words for the giver. Sending the same one again is safe. */
  async sendReceipt({ picture, amount, ...rest }: Receipt): Promise<void> {
    const body = new FormData();
    body.append('picture', picture, 'receipt.jpg');
    body.append('amount', String(amount));
    for (const [key, value] of Object.entries(rest)) body.append(key, value);
    try {
      await fetchWithAuth(`${config.API_URL}/donations/proofs/`, {
        method: 'POST',
        body,
        signal: within(60),
      });
    } catch (error) {
      const status = (error as { status?: number }).status;
      throw new Error(
        status === 429
          ? 'Too many receipts came from your connection. Try again in an hour.'
          : status === 400
            ? (error as Error).message
            : status
              ? 'We can’t take receipts right now. Your gift isn’t affected. Try again later.'
              : 'Your receipt didn’t send. Your gift isn’t affected. Check your connection and try again.'
      );
    }
  },
};
