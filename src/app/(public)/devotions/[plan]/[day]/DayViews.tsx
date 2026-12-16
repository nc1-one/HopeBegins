'use client';

import { DEVOTION_COPY, type DevotionLang } from '@/lib/devotions/copy';
import { useEffect, useState } from 'react';
import { config } from '@/config';
import { analyticsService } from '@/services/analyticsService';

/**
 * How many times this day has been read, from the site's anonymous visit
 * counts (each page once per visit, every language together). Nothing
 * shows until the number arrives, or if it doesn't.
 */
export function DayViews({
  lang,
  plan,
  day,
}: {
  lang: DevotionLang;
  plan: string;
  day: number;
}) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    // This runs before the visit is counted (PageVisitTracker is in the
    // layout, whose effects run after the page's), so a visit that is
    // about to be counted is added here.
    const counting = !analyticsService.visitCounted(
      `devotions_${plan}_day_${day}`
    );
    const controller = new AbortController();
    fetch(`${config.API_URL}/analytics/devotion-views/${plan}/${day}/`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      // The API's replies come as { status, message, data }.
      .then((body: { data?: { views?: unknown } } | null) => {
        const count = body?.data?.views;
        if (typeof count === 'number') setViews(count + (counting ? 1 : 0));
      })
      .catch(() => {
        // No number: the line stays as it is.
      });
    return () => controller.abort();
  }, [plan, day]);

  if (!views) return null;
  return <span> · {DEVOTION_COPY[lang].views(views)}</span>;
}
