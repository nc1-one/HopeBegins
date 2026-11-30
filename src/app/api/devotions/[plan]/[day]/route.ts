import { getDay, getDevotional, passageOf } from '@/lib/devotions';
import { esvChapter, esvConfigured } from '@/lib/devotions/esv';

// Asked for each time: the passage is never kept in the page cache.
export const dynamic = 'force-dynamic';

/**
 * The ESV text of a devotional day's chapter, for the day's page. Only the
 * chapters of our own devotionals, so this can't be used to fetch anything
 * else. 404 when the ESV isn't set up here; the page then shows the links
 * to the publishers' readers instead.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ plan: string; day: string }> }
) {
  const { plan, day } = await params;
  const devotional = getDevotional(plan);
  const entry = devotional && getDay(devotional, Number(day));
  if (!devotional || !entry || !esvConfigured()) {
    return Response.json({ error: 'not available' }, { status: 404 });
  }
  const html = await esvChapter(devotional.esvBook, passageOf(entry));
  if (!html) {
    return Response.json({ error: 'not available' }, { status: 503 });
  }
  return Response.json(
    { html },
    // The reader's own browser may keep it for the day; shared caches may not.
    { headers: { 'Cache-Control': 'private, max-age=86400' } }
  );
}
