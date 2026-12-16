'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { CrisisSentence } from '@/components/help/Crisis';
import type { Lang } from '@/lib/i18n';
import { usePageLanguage } from '@/lib/pageLanguage';
// The cards show on other pages, so they load the names, never the days.
import { FREEDOM_COPY, freedomLang } from '@/lib/freedom/copy';
import { FREEDOM_META, freedomHref, hasFreedom } from '@/lib/freedom/meta';
import { setLanguage } from '@/lib/languagePreference';
import {
  FREEDOM_DAYS,
  FREEDOM_SLUGS,
  type FreedomSlug,
} from '@/lib/freedom/types';
import { nextDay, useFreedomProgress } from '@/lib/freedom/progress';
import { analyticsService } from '@/services/analyticsService';
import { FreedomPicture } from './FreedomPicture';
import { freedomCellClass } from './grid';

/** One path as a card: its picture as it stands, its name, where they are. */
export function FreedomCard({
  slug,
  lang,
  from,
  headingLevel = 'h3',
}: {
  slug: FreedomSlug;
  lang: Lang;
  /** Where the card sits, for counting taps: freedom_card_home_anxiety. */
  from: string;
  headingLevel?: 'h2' | 'h3';
}) {
  const fl = freedomLang(lang);
  const t = FREEDOM_COPY[fl];
  const path = FREEDOM_META[fl][slug];
  const { progress } = useFreedomProgress(slug);
  const done = progress.done.length;
  const next = nextDay(progress);
  const Heading = headingLevel;
  return (
    <Link
      href={freedomHref(fl, slug)}
      onClick={() =>
        analyticsService.recordClick(
          `freedom_card_${from}_${slug.replace(/-/g, '_')}`
        )
      }
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2DFDA] bg-white text-[#6E5F47] transition-colors hover:border-[#AEC488] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
    >
      <FreedomPicture slug={slug} done={done} compact />
      <span className="flex flex-1 flex-col p-5">
        <Heading className="font-playfair text-2xl leading-tight tracking-[-0.02em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {path.name}
        </Heading>
        <span className="mt-2 block leading-snug">{path.promise}</span>
        <span className="mt-auto flex items-center justify-between gap-3 pt-4 font-poppins text-sm font-semibold">
          <span>
            {done === 0
              ? t.start
              : next === undefined
                ? t.allDone
                : t.continueDay(next)}
          </span>
          <span className="tabular-nums text-[#8A7D68]">
            {done > 0 ? `${done}/${FREEDOM_DAYS}` : ''}
          </span>
        </span>
      </span>
    </Link>
  );
}

/** Links from Taglish pages open Freedom in Taglish (?lang=tl). */
export function useLanguageFromLink() {
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'tl' || requested === 'en') setLanguage(requested);
  }, []);
}

/** The /freedom page: the paths, then how the days work. */
export function FreedomHub() {
  useLanguageFromLink();
  const lang = usePageLanguage();
  const fl = freedomLang(lang);
  const t = FREEDOM_COPY[fl];
  return (
    <div className="px-6 pb-16 pt-10 text-[#6E5F47] md:pt-14">
      <div className="mx-auto max-w-[64rem]">
        <h1 className="font-playfair text-6xl leading-[0.9] tracking-[-0.04em] md:text-7xl">
          {t.hub.title}
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed">{t.hub.lead}</p>

        <h2 className="sr-only">{t.hub.pick}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {FREEDOM_SLUGS.map((slug, index) => (
            <li key={slug} className={freedomCellClass(index)}>
              <FreedomCard slug={slug} lang={fl} from="hub" />
            </li>
          ))}
        </ul>

        <section aria-labelledby="how-title" className="mt-14">
          <h2
            id="how-title"
            className="font-playfair text-3xl leading-[0.95] tracking-[-0.04em]"
          >
            {t.hub.howTitle}
          </h2>
          <ul className="mt-6 grid gap-8 border-t-2 border-[#6E5F47] pt-6 sm:grid-cols-2 md:grid-cols-4">
            {t.hub.how.map((item) => (
              <li key={item.title}>
                <h3 className="font-poppins text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 max-w-2xl leading-relaxed">
          <CrisisSentence lang={fl} />
        </p>
      </div>
    </div>
  );
}

/**
 * A path offered on another page, such as a feeling page: one line, the
 * picture, and a way in. English and Taglish only for now.
 */
export function FreedomInvite({
  slug,
  from,
  lang: pageLang,
  inList = false,
  className = '',
}: {
  slug: FreedomSlug;
  from: string;
  /** The page's own language, when it has one; else the reader's. */
  lang?: Lang;
  /** One of the three under a heading that already says what they are. */
  inList?: boolean;
  className?: string;
}) {
  const readerLang = usePageLanguage();
  const lang = pageLang ?? readerLang;
  if (!hasFreedom(lang)) return null;
  return (
    <FreedomInviteCard
      slug={slug}
      lang={lang}
      from={from}
      inList={inList}
      className={className}
    />
  );
}

function FreedomInviteCard({
  slug,
  lang,
  from,
  inList,
  className,
}: {
  slug: FreedomSlug;
  lang: 'en' | 'tl';
  from: string;
  inList: boolean;
  className: string;
}) {
  const t = FREEDOM_COPY[lang];
  const path = FREEDOM_META[lang][slug];
  const { progress } = useFreedomProgress(slug);
  const done = progress.done.length;
  const next = nextDay(progress);
  return (
    <Link
      href={freedomHref(lang, slug)}
      onClick={() =>
        analyticsService.recordClick(
          `freedom_invite_${from}_${slug.replace(/-/g, '_')}`
        )
      }
      className={`group grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-[#DFE7CF] bg-white p-3 text-[#6E5F47] transition-colors hover:border-[#AEC488] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 sm:grid-cols-[9rem_minmax(0,1fr)] ${className}`}
    >
      <span className="overflow-hidden rounded-xl">
        <FreedomPicture slug={slug} done={done} compact />
      </span>
      <span>
        {!inList && (
          <span className="mb-1 block font-poppins text-xs font-semibold uppercase tracking-wide text-[#8A7D68]">
            {t.invite.eyebrow}
          </span>
        )}
        <span className="block font-playfair text-xl leading-tight group-hover:underline">
          {path.name}
        </span>
        <span className="mt-1 hidden text-sm leading-snug sm:block">
          {path.promise}
        </span>
        <span className="mt-2 inline-flex items-center gap-1 font-poppins text-sm font-semibold">
          {done === 0
            ? t.invite.cta
            : next === undefined
              ? t.allDone
              : t.continueDay(next)}
          <ArrowRight aria-hidden className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}
