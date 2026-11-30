'use client';

import { nextUnread, type DayLink } from '@/lib/devotions/paths';
import { useDaysRead } from '@/lib/devotions/progress';

/** Where to pick up, once someone has read a day; nothing before that. */
export function ContinueNote({
  slug,
  book,
  links,
}: {
  slug: string;
  book: string;
  links: DayLink[];
}) {
  const { days } = useDaysRead(slug);
  if (days.size === 0) return null;
  const next = nextUnread(links, days);
  return (
    <span className="mt-3 block font-poppins text-sm font-semibold text-[#6E5F47]">
      {next
        ? `Pick up at Day ${next.day}: ${book} ${next.chapter}`
        : `You read all ${links.length} days`}
    </span>
  );
}
