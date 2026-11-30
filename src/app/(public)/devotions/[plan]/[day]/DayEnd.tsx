'use client';

import Link from '@/components/ui/LocalLink';
import { Check } from 'lucide-react';
import { useDaysRead } from '@/lib/devotions/progress';

/**
 * The end of a day: mark it read (on this device), then go on to the next
 * day. Marking is optional; the next day is always open.
 */
export function DayEnd({
  slug,
  book,
  total,
  allHref,
  day,
  next,
}: {
  slug: string;
  book: string;
  total: number;
  /** The devotional's own page, with every day. */
  allHref: string;
  day: number;
  next?: { href: string; label: string };
}) {
  const { days, setRead } = useDaysRead(slug);
  const read = days.has(day);
  const atEnd = !next && read;

  return (
    <section
      aria-label="Finish today"
      className="mt-12 border-t border-[#E2DFDA] pt-8 text-[#6E5F47]"
    >
      <button
        type="button"
        aria-pressed={read}
        onClick={() => setRead(day, !read)}
        className={`inline-flex min-h-12 items-center gap-2 rounded-2xl px-6 font-poppins font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 ${
          read
            ? 'bg-[#EFF3E7] text-[#6E5F47] ring-1 ring-[#AEC488] hover:bg-[#E3EBD6]'
            : 'bg-[#6E5F47] text-white hover:bg-[#5c4f3b]'
        }`}
      >
        {read && <Check className="h-5 w-5" aria-hidden />}
        {read ? 'Read today' : 'I read and prayed today'}
      </button>
      <p className="mt-3 text-sm text-[#6E5F47]/85" aria-live="polite">
        {read
          ? `Day ${day} is ticked on this device. Tap again to untick it.`
          : 'Ticks a day on this device, so you know where to pick up.'}
      </p>

      {atEnd && (
        <p className="mt-6 font-playfair text-2xl leading-snug">
          That is the end of the Gospel of {book}. Thank you for walking with
          Jesus all the way through.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-1">
        {next && (
          <Link
            href={next.href}
            className="inline-flex min-h-12 items-center font-poppins text-lg font-medium underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
          >
            Next: {next.label} →
          </Link>
        )}
        <Link
          href={allHref}
          className="inline-flex min-h-12 items-center font-poppins text-lg font-medium underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
        >
          All {total} days
        </Link>
      </div>
    </section>
  );
}
