'use client';

import { DEVOTION_COPY, type DevotionLang } from '@/lib/devotions/copy';
import { nextUnread, type DayLink } from '@/lib/devotions/paths';
import { useDaysRead } from '@/lib/devotions/progress';

/** Where to pick up, once someone has read a day; nothing before that. */
export function ContinueNote({
  lang,
  slug,
  links,
}: {
  lang: DevotionLang;
  slug: string;
  links: DayLink[];
}) {
  const t = DEVOTION_COPY[lang];
  const { days } = useDaysRead(slug);
  if (days.size === 0) return null;
  const next = nextUnread(links, days);
  return (
    <span className="mt-3 block font-poppins text-sm font-semibold text-[#6E5F47]">
      {next ? t.pickUp(next.day, next.reading) : t.allRead(links.length)}
    </span>
  );
}
