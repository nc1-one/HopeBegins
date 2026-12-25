'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WAR_ROOM_URL } from '@/lib/planBasics';
import { analyticsService } from '@/services/analyticsService';

/**
 * The three kinds of prayer War Room keeps. `kind` is the app's own name
 * for each, so the prayer they pick is the one that opens after sign-up.
 */
const FIRST = [
  {
    kind: 'burden',
    title: 'Something heavy',
    example: 'Like Papa’s next checkup',
    dot: 'bg-[#7B66E8]',
  },
  {
    kind: 'decision',
    title: 'A big decision',
    example: 'Like taking the job in Cebu',
    dot: 'bg-[#1692AE]',
  },
  {
    kind: 'promise',
    title: 'A goal for 2027',
    example: 'Like passing the board exam',
    dot: 'bg-[#D08F0C]',
  },
] as const;

/**
 * Opens War Room's sign-up form in the browser. Without web=1 it asks
 * people to install the app first, which can't be done inside Facebook or
 * Instagram, where most of them are. After sign-up, `next` opens a new
 * prayer of the kind they picked.
 */
const signUpUrl = (kind: string) =>
  `${WAR_ROOM_URL}/auth?mode=signup&web=1&next=${encodeURIComponent(`/battles?new=1&kind=${kind}`)}`;

/** "My 2027 prayer list": where the prayer ad lands (/2027#prayer-list). */
export function PrayerList() {
  return (
    <section
      id="prayer-list"
      className="scroll-mt-16 bg-[#0B1740] px-6 py-12 text-[#F1F4FF]"
    >
      <div className="mx-auto max-w-xl">
        <h2 className="text-balance font-playfair text-4xl lining-nums leading-none tracking-[-0.02em] md:text-5xl">
          Start your 2027{' '}
          <em className="whitespace-nowrap text-[#FFC25C]">prayer list</em>
        </h2>
        <p className="mt-4 text-lg leading-snug text-[#C3CCEA]">
          Pick what goes on it first. Next December, you can read it all again.
        </p>
        <ul className="mt-6 grid gap-3">
          {FIRST.map((item) => (
            <li key={item.kind}>
              <TrackedLink
                href={signUpUrl(item.kind)}
                linkName="war_room"
                onClick={() =>
                  analyticsService.recordClick(`war_room_2027_${item.kind}`)
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-18 items-center gap-4 rounded-2xl bg-white px-5 py-4 text-[#22261A] transition-colors hover:bg-[#F1F4FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC25C]"
              >
                <span
                  aria-hidden
                  className={`h-3 w-3 shrink-0 rounded-full ${item.dot}`}
                />
                <span className="flex-1">
                  <span className="block font-poppins text-lg font-bold leading-snug">
                    {item.title}
                  </span>
                  <span className="block text-[#545340]">{item.example}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                <span className="sr-only">
                  Opens Prayer War Room in a new tab
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-4">
          <Image
            src="/assets/images/war-room-icon.png"
            alt=""
            width={52}
            height={52}
            className="shrink-0 rounded-xl"
          />
          <p className="leading-snug text-[#C3CCEA]">
            This opens Prayer War Room, our free prayer app. You’ll make an
            account so your list is saved.
          </p>
        </div>
      </div>
    </section>
  );
}
