import { config } from '@/config';
import { isGiftAmount, isGiftWay } from '@/lib/giving';
import { isLang } from '@/lib/i18n';
import { openWays, startGift } from '@/lib/paymongo';

// Asked for each time: the ways open now, and never a kept answer.
export const dynamic = 'force-dynamic';

const answer = (body: object, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** The ways to give that are open now. None means giving online is closed. */
export function GET() {
  return answer({ ways: openWays() });
}

/** Starts a gift: where to send the giver, or the QR code to show. */
export async function POST(request: Request) {
  // Only our own pages start gifts.
  if (request.headers.get('origin') !== new URL(config.BASE_URL).origin) {
    return answer({ error: 'not allowed' }, 403);
  }
  const asked = await request.json().catch(() => null);
  const { amount, way, lang } = (asked ?? {}) as Record<string, unknown>;
  if (!isGiftAmount(amount) || !isGiftWay(way)) {
    return answer({ error: 'not a gift' }, 400);
  }
  if (!openWays().includes(way)) return answer({ error: 'not open' }, 409);
  try {
    return answer(await startGift(amount, way, isLang(lang) ? lang : 'en'));
  } catch (error) {
    console.error('Could not start a gift.', error);
    return answer({ error: 'not available' }, 502);
  }
}
