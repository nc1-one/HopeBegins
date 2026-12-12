'use client';

import { ExternalLink, HandHeart } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WAR_ROOM_URL } from '@/lib/planBasics';
import { analyticsService } from '@/services/analyticsService';

const ink = 'text-[#6E5F47]';

/**
 * Prayer War Room, HopeBegins' own prayer app, on the devotions pages. A
 * tap counts as "war_room" like everywhere else, and under countAs for
 * where it came from ("devotion_luke_war_room_7" for a day).
 *
 * "line" is the short version under a day's title, seen at a glance;
 * "card" says more, after the day's prayer and on the devotionals' pages.
 */
export function WarRoom({
  countAs,
  variant = 'card',
  title = 'Pray along in Prayer War Room',
}: {
  countAs: string;
  variant?: 'line' | 'card';
  title?: string;
}) {
  const record = () => analyticsService.recordClick(countAs);

  if (variant === 'line') {
    return (
      <TrackedLink
        href={WAR_ROOM_URL}
        linkName="war_room"
        onClick={record}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-5 flex min-h-12 items-center gap-3 rounded-2xl bg-[#EFF3E7] px-4 py-3 ring-1 ring-[#AEC488] transition-colors hover:bg-[#E3EBD6] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 ${ink}`}
      >
        <HandHeart className="h-5 w-5 shrink-0" aria-hidden />
        <span className="leading-snug">
          Pray along in{' '}
          <span className="font-poppins font-semibold underline underline-offset-4">
            Prayer War Room
          </span>
          , HopeBegins’ free prayer app
        </span>
        <ExternalLink className="ml-auto h-4 w-4 shrink-0" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </TrackedLink>
    );
  }

  return (
    <aside
      aria-label="Prayer War Room"
      className={`mt-6 rounded-2xl bg-[#EFF3E7] p-5 ring-1 ring-[#AEC488] md:p-6 ${ink}`}
    >
      <p className="flex items-center gap-2 font-poppins text-sm font-semibold uppercase tracking-[0.08em] text-[#6E5F47]/85">
        <HandHeart className="h-4 w-4" aria-hidden />
        From HopeBegins
      </p>
      <h3 className="mt-1 font-playfair text-2xl leading-tight">{title}</h3>
      <p className="mt-2 leading-relaxed">
        Our free prayer app. Keep a prayer list and pray through it step by
        step, write in a private prayer journal, and pray together with family,
        friends or your Bible study group.
      </p>
      <TrackedLink
        href={WAR_ROOM_URL}
        linkName="war_room"
        onClick={record}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#6E5F47] px-6 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
      >
        Open Prayer War Room
        <ExternalLink className="h-4 w-4" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </TrackedLink>
    </aside>
  );
}
