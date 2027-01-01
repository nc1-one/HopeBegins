import { isGiftId } from '@/lib/giving';
import { giftState } from '@/lib/paymongo';

export const dynamic = 'force-dynamic';

/**
 * Whether a gift was paid, asked from PayMongo itself. It says nothing else
 * about the gift, and only to someone holding its id.
 */
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('gift');
  const headers = { 'Cache-Control': 'no-store' };
  if (!isGiftId(id)) {
    return Response.json({ error: 'not a gift' }, { status: 400, headers });
  }
  try {
    return Response.json({ state: await giftState(id) }, { headers });
  } catch (error) {
    console.error('Could not check a gift.', error);
    return Response.json({ error: 'not available' }, { status: 502, headers });
  }
}
