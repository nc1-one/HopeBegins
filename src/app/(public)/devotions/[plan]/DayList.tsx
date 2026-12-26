'use client';

import { useSyncExternalStore } from 'react';
import Link from '@/components/ui/LocalLink';
import { Check } from 'lucide-react';
import { DEVOTION_COPY, type DevotionLang } from '@/lib/devotions/copy';
import { dayPath, nextUnread, type DayLink } from '@/lib/devotions/paths';
import { useDaysRead } from '@/lib/devotions/progress';

/**
 * Every day of the devotional, with the ones read on this device ticked,
 * and a button to where to pick up.
 */
const noSubscribe = () => () => {};
const todayIn = (month: string) => {
  const now = new Date();
  return now.toLocaleString('en-US', { month: 'long' }) === month
    ? now.getDate()
    : 0;
};

export function DayList({
  lang,
  slug,
  links,
  month,
}: {
  lang: DevotionLang;
  slug: string;
  links: DayLink[];
  /** For a series on set dates: marks today's day, by the phone's date. */
  month?: string;
}) {
  const t = DEVOTION_COPY[lang];
  const { days } = useDaysRead(slug);
  const today = useSyncExternalStore(
    noSubscribe,
    () => (month ? todayIn(month) : 0),
    () => 0
  );
  const next = nextUnread(links, days) ?? links[0];
  const started = days.size > 0;

  return (
    <section aria-labelledby="days-title" className="mt-12">
      <Link
        href={dayPath(slug, next.day)}
        className="inline-flex min-h-12 items-center rounded-2xl bg-[#6E5F47] px-6 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
      >
        {started
          ? t.continueAt(next.day, next.reading)
          : t.start(links[0].reading)}
      </Link>
      {started && (
        <p className="mt-3 text-sm text-[#6E5F47]/85">
          {t.readOnDevice(days.size, links.length)}
        </p>
      )}

      <h2
        id="days-title"
        className="mt-10 font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
      >
        {t.allDays(links.length)}
      </h2>
      <ol className="mt-4 divide-y divide-[#E2DFDA] border-y border-[#E2DFDA]">
        {links.map((entry) => {
          const read = days.has(entry.day);
          return (
            <li key={entry.day}>
              <Link
                href={dayPath(slug, entry.day)}
                className="group flex min-h-14 items-center gap-4 py-3 text-[#6E5F47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-poppins text-sm font-semibold ${
                    read
                      ? 'bg-[#6E5F47] text-white'
                      : 'bg-[#EFF3E7] text-[#6E5F47]'
                  }`}
                >
                  {read ? <Check className="h-4 w-4" aria-hidden /> : entry.day}
                </span>
                <span className="min-w-0">
                  <span className="block font-poppins text-sm text-[#6E5F47]/85">
                    {t.dayN(entry.day)}
                    {entry.date && ` · ${entry.date}`} · {entry.reading}
                    {read && <span className="sr-only">{t.readMark}</span>}
                    {entry.day === today && (
                      <span className="ml-2 rounded-full bg-[#EFF3E7] px-2 py-0.5 text-xs font-semibold text-[#6E5F47] ring-1 ring-[#AEC488]">
                        {t.today}
                      </span>
                    )}
                  </span>
                  <span className="block font-medium group-hover:underline group-hover:underline-offset-4">
                    {entry.title}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
