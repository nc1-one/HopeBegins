'use client';

import Link from '@/components/ui/LocalLink';
import { Check } from 'lucide-react';
import { dayPath, nextUnread, type DayLink } from '@/lib/devotions/paths';
import { useDaysRead } from '@/lib/devotions/progress';

/**
 * Every day of the devotional, with the ones read on this device ticked,
 * and a button to where to pick up.
 */
export function DayList({
  slug,
  book,
  links,
}: {
  slug: string;
  book: string;
  links: DayLink[];
}) {
  const { days } = useDaysRead(slug);
  const next = nextUnread(links, days) ?? links[0];
  const started = days.size > 0;

  return (
    <section aria-labelledby="days-title" className="mt-12">
      <Link
        href={dayPath(slug, next.day)}
        className="inline-flex min-h-12 items-center rounded-2xl bg-[#6E5F47] px-6 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
      >
        {started
          ? `Continue: Day ${next.day}, ${book} ${next.chapter}`
          : `Start Day 1: ${book} 1`}
      </Link>
      {started && (
        <p className="mt-3 text-sm text-[#6E5F47]/85">
          {days.size} of {links.length} days read on this device.
        </p>
      )}

      <h2
        id="days-title"
        className="mt-10 font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
      >
        All {links.length} days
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
                    Day {entry.day} · {book} {entry.chapter}
                    {read && <span className="sr-only"> (read)</span>}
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
