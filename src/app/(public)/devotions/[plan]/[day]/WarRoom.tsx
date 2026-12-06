'use client';

import { ExternalLink } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WAR_ROOM_URL } from '@/lib/actionPlan';
import { analyticsService } from '@/services/analyticsService';

/**
 * Prayer War Room, HopeBegins' own prayer app, at the end of each day's
 * prayer: somewhere to keep praying after the page. A tap counts as
 * "war_room" like everywhere else, and for the day it came from.
 */
export function WarRoom({ slug, day }: { slug: string; day: number }) {
  return (
    <aside
      aria-labelledby="war-room"
      className="mt-6 rounded-2xl bg-[#EFF3E7] p-5 ring-1 ring-[#AEC488] md:p-6"
    >
      <p className="font-poppins text-sm font-semibold uppercase tracking-[0.08em] text-[#6E5F47]/85">
        From HopeBegins
      </p>
      <h3
        id="war-room"
        className="mt-1 font-playfair text-2xl leading-tight text-[#6E5F47]"
      >
        Keep praying in Prayer War Room
      </h3>
      <p className="mt-2 leading-relaxed">
        Our free prayer app. Add what you prayed today to your prayer list, pray
        through it step by step, and keep a private prayer journal. You can pray
        together with family, friends or your Bible study group too.
      </p>
      <TrackedLink
        href={WAR_ROOM_URL}
        linkName="war_room"
        onClick={() =>
          analyticsService.recordClick(`devotion_${slug}_war_room_${day}`)
        }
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
