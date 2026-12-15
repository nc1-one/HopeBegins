'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import { storiesIn, type Testimonial } from '@/lib/hopeStories';

export type { Testimonial };

const copy: PerLangNoTl<{
  /** The quotation marks around a story, as each language writes them. */
  quote: [string, string];
  more: string;
  less: string;
  list: string;
  previous: string;
  next: string;
  /** "Story 2 of 3", for screen readers. */
  slide: (index: number, count: number) => string;
}> = {
  en: {
    quote: ['“', '”'],
    more: 'Read their whole story',
    less: 'Show less',
    list: 'Stories of hope',
    previous: 'Previous story',
    next: 'Next story',
    slide: (index, count) => `Story ${index} of ${count}`,
  },
  fr: {
    quote: ['« ', ' »'],
    more: 'Lire toute son histoire',
    less: 'Voir moins',
    list: 'Histoires d’espoir',
    previous: 'Histoire précédente',
    next: 'Histoire suivante',
    slide: (index, count) => `Histoire ${index} sur ${count}`,
  },
  de: {
    quote: ['„', '“'],
    more: 'Die ganze Geschichte lesen',
    less: 'Weniger anzeigen',
    list: 'Geschichten der Hoffnung',
    previous: 'Vorherige Geschichte',
    next: 'Nächste Geschichte',
    slide: (index, count) => `Geschichte ${index} von ${count}`,
  },
  es: {
    quote: ['“', '”'],
    more: 'Leer toda su historia',
    less: 'Ver menos',
    list: 'Historias de esperanza',
    previous: 'Historia anterior',
    next: 'Historia siguiente',
    slide: (index, count) => `Historia ${index} de ${count}`,
  },
  ko: {
    quote: ['“', '”'],
    more: '이야기 전체 읽기',
    less: '접기',
    list: '희망 이야기',
    previous: '이전 이야기',
    next: '다음 이야기',
    slide: (index, count) => `이야기 ${count}개 중 ${index}번째`,
  },
};

/** The first sentence or two of a story sent in through the site. */
const firstLines = (text: string) => {
  const sentences = text.match(/[^.!?]+[.!?]+["”’]?\s*/g) ?? [text];
  let excerpt = '';
  for (const sentence of sentences) {
    if (excerpt && excerpt.length + sentence.length > 180) break;
    excerpt += sentence;
  }
  return excerpt.trim();
};

/** One story: a line in their words, and the rest when they ask for it. */
export function StoryQuote({
  testimonial,
  lang,
  className = '',
  large = false,
}: {
  testimonial: Testimonial;
  lang: Lang;
  className?: string;
  /** One story at a time, as in the carousel: the quote set bigger. */
  large?: boolean;
}) {
  const t = noTl(copy, lang);
  const [isOpen, setIsOpen] = useState(false);
  const excerpt = testimonial.excerpt ?? firstLines(testimonial.content);
  const hasMore = excerpt.length < testimonial.content.length;

  return (
    <figure className={`flex flex-col text-[#6E5F47] ${className}`}>
      <blockquote>
        <p
          className={`text-pretty font-playfair tracking-[-0.02em] ${
            large
              ? 'text-[1.6rem] leading-[1.25] md:text-[2.25rem] md:leading-[1.2]'
              : 'text-2xl leading-[1.2] md:text-[1.7rem]'
          }`}
        >
          {t.quote[0]}
          {excerpt}
          {t.quote[1]}
        </p>
        {isOpen && (
          <p className="mt-4 leading-relaxed hb-step-in">
            {testimonial.content}
          </p>
        )}
      </blockquote>
      {hasMore && (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="mt-3 inline-flex min-h-11 w-fit items-center font-poppins text-sm font-medium underline underline-offset-4 hover:text-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
        >
          {isOpen ? t.less : t.more}
        </button>
      )}
      <figcaption className="mt-4 flex items-center gap-3">
        {testimonial.avatar ? (
          <span
            className={`relative shrink-0 overflow-hidden rounded-full bg-[#EFF3E7] ${
              large ? 'h-14 w-14' : 'h-12 w-12'
            }`}
          >
            <Image
              src={testimonial.avatar}
              alt=""
              fill
              sizes={large ? '56px' : '48px'}
              className="object-cover"
            />
          </span>
        ) : null}
        <span>
          <span className="block font-poppins font-medium">
            {testimonial.name}
          </span>
          {testimonial.role && (
            <span className="block text-sm text-[#6E5F47]/80">
              {testimonial.role}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * The stories, one at a time: swipe on a phone, or use the buttons. It
 * never moves on its own, so nobody loses their place while reading.
 */
export function TestimonialCarousel({
  testimonials: sentIn,
  lang,
}: {
  /** Stories sent in through the site; the ones it started with otherwise. */
  testimonials?: Testimonial[];
  lang: Lang;
}) {
  const t = noTl(copy, lang);
  const testimonials = sentIn ?? storiesIn(lang);
  const count = testimonials.length;
  const rowRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  // Where a button just sent the row, so a second quick tap counts on
  // from there and not from wherever the scroll has got to.
  const heading = useRef<{ index: number; at: number } | null>(null);
  const isHeading = () =>
    heading.current !== null && Date.now() - heading.current.at < 700;

  // Which story is in view, however the row moved: a swipe, the arrow
  // keys or the buttons.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const onScroll = () => {
      if (isHeading()) return;
      const index = Math.round(row.scrollLeft / row.clientWidth);
      setActive(Math.min(count - 1, Math.max(0, index)));
    };
    row.addEventListener('scroll', onScroll, { passive: true });
    return () => row.removeEventListener('scroll', onScroll);
  }, [count]);

  // One story on or back, round from the last to the first.
  const go = (step: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const from = isHeading()
      ? heading.current!.index
      : Math.round(row.scrollLeft / row.clientWidth);
    const target = (from + step + count) % count;
    heading.current = { index: target, at: Date.now() };
    setActive(target);
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    row.scrollTo({
      left: target * row.clientWidth,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={t.list}>
      <ul
        ref={rowRef}
        tabIndex={0}
        className="-mx-1 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40 [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((testimonial, index) => (
          <li
            key={testimonial.id}
            role="group"
            aria-roledescription="slide"
            aria-label={t.slide(index + 1, count)}
            className="w-full shrink-0 snap-start px-1"
          >
            <StoryQuote
              testimonial={testimonial}
              lang={lang}
              large
              className="max-w-3xl"
            />
          </li>
        ))}
      </ul>

      {count > 1 && (
        <div className="mt-6 flex items-center gap-4 border-t border-[#E2DFDA] pt-4">
          <p
            aria-hidden
            className="font-poppins text-sm font-semibold tabular-nums text-[#8A7D68]"
          >
            {active + 1} / {count}
          </p>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.previous}
              className={arrowClass}
            >
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.next}
              className={arrowClass}
            >
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const arrowClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFE7CF] bg-white text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40';
