'use client';

import Link from '@/components/ui/LocalLink';
import { useEffect, useRef } from 'react';
import {
  FREEDOM_VERSES,
  VERSE_ATTRIBUTION,
  VERSES,
  type FreedomVerseKey,
  type VerseKey,
} from '@/lib/blog/verses';
import type { FreedomCopy, FreedomLang } from '@/lib/freedom/copy';
import type { FreedomFaith } from '@/lib/freedom/faith';
import { analyticsService } from '@/services/analyticsService';

/** A word of hope's verse, from either list in verses.ts. */
const faithVerse = (key: FreedomFaith['verse'], lang: FreedomLang) =>
  key in FREEDOM_VERSES
    ? FREEDOM_VERSES[key as FreedomVerseKey][lang]
    : VERSES[key as VerseKey][lang];

/**
 * Closes days 7, 14 and 21: a reflection tied to the week's work, a verse and
 * a prayer to borrow, then a way to ask a Hope Carrier to pray. It comes
 * after the mission, so the day's help stands on its own before it.
 */
export function WordOfHope({
  faith,
  lang,
  copy,
  clickName,
  viewName,
}: {
  faith: FreedomFaith;
  lang: FreedomLang;
  copy: FreedomCopy['faith'];
  /** Counted when someone opens the prayer request page. */
  clickName: string;
  /** Counted once per visit, when half of the card is on screen. */
  viewName: string;
}) {
  const verse = faithVerse(faith.verse, lang);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const card = ref.current;
    if (!card || typeof IntersectionObserver === 'undefined') return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        analyticsService.recordSeen(viewName);
      },
      { threshold: 0.5 }
    );
    watch.observe(card);
    return () => watch.disconnect();
  }, [viewName]);
  return (
    <section
      ref={ref}
      aria-labelledby="hope-title"
      className="mt-8 rounded-2xl bg-[#EEF4F3] p-5 md:p-8"
    >
      <p className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#4A6964]">
        {copy.title}
      </p>
      <h3
        id="hope-title"
        className="mt-1 text-balance font-playfair text-3xl leading-tight tracking-[-0.03em]"
      >
        {faith.title}
      </h3>
      <div className="mt-4 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10">
        <div className="space-y-3">
          {faith.body.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div>
          <figure className="border-l-4 border-[#91AFAA] pl-4">
            <blockquote className="font-playfair text-lg leading-snug md:text-xl">
              {verse.text}
            </blockquote>
            <figcaption className="mt-2 font-poppins text-sm font-semibold text-[#4A6964]">
              {verse.reference}
            </figcaption>
          </figure>
          <h4 className="mt-6 font-poppins text-sm font-semibold uppercase tracking-wide text-[#4A6964]">
            {copy.prayer}
          </h4>
          <p className="mt-1 italic leading-relaxed">{faith.prayer}</p>
        </div>
      </div>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-[#D3E2DF] pt-4">
        <span>{copy.ask}</span>
        <Link
          href="/prayers"
          onClick={() => analyticsService.recordClick(clickName)}
          className="font-semibold underline underline-offset-4 hover:decoration-2"
        >
          {copy.askLink}
        </Link>
      </p>
      <p className="mt-2 text-xs text-[#5C5244]">{VERSE_ATTRIBUTION[lang]}</p>
    </section>
  );
}
