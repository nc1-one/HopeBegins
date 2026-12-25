'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { feelingPaths } from '@/lib/pagePaths';
import { BLOG_PATH, storySlugAt } from '@/lib/blog/meta';
import { englishPathOf } from '@/lib/intlRoutes';
import { analyticsService } from '@/services/analyticsService';
import { FREEDOM_PATH, freedomKey, freedomPathOf } from '@/lib/freedom/meta';
import { FREEDOM_SLUGS } from '@/lib/freedom/types';

// Pages whose visits show on the admin dashboard, by the name they are
// counted under. The same page in another language counts under its
// English page's name; the language goes with the count (analyticsService).
const TRACKED: Record<string, string> = {
  '/': 'home',
  '/action-plan': 'action_plan',
  '/get-started': 'get_started',
  '/prayers': 'prayers',
  '/hope-ai': 'hope_ai',
  '/hopecasts': 'hopecasts',
  '/daily-hope': 'daily_hope',
  '/give-hope': 'give_hope',
  '/our-approach': 'our_approach',
  '/laro-muna': 'laro_muna',
  '/fliptalk': 'fliptalk',
  '/devotions': 'devotions',
  // Freedom and its paths: freedom, freedom_anxiety and so on.
  [FREEDOM_PATH]: 'freedom',
  ...Object.fromEntries(
    FREEDOM_SLUGS.map((slug) => [freedomPathOf(slug), freedomKey(slug)])
  ),
  '/tools': 'tools',
  '/check-in': 'check_in',
  '/help': 'help',
  '/safety-plan': 'safety_plan',
  // Where the New Year ads land.
  '/2027': '2027',
  '/hopeful2027': 'hopeful2027',
  [BLOG_PATH]: 'blog',
  ...Object.fromEntries(
    feelingPaths.map((path) => [path, `feeling_${path.slice(1)}`])
  ),
};

/**
 * A devotional's page ("devotions_luke") or one of its days, each counted
 * on its own ("devotions_luke_day_3").
 */
function devotionVisit(path: string) {
  const [, slug, day] =
    path.match(/^\/devotions\/([a-z-]+)(?:\/(\d+))?$/) ?? [];
  return slug && `devotions_${slug}${day ? `_day_${day}` : ''}`;
}

/**
 * Counts one visit per page per browser session, and the visit's country
 * once. Nothing personal is sent.
 */
export function PageVisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const english = englishPathOf(pathname ?? '/');
    const story = storySlugAt(english);
    const page =
      TRACKED[english] ?? (story && `story_${story}`) ?? devotionVisit(english);
    if (page) analyticsService.recordVisit(page);
    // Once per visit, on whichever page it starts.
    analyticsService.recordCountry();
  }, [pathname]);

  return null;
}
