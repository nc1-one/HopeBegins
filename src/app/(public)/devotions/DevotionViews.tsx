import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from '@/components/ui/LocalLink';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import {
  DEVOTION_COPY,
  DEVOTIONS_PATH,
  type Devotional,
  type DevotionDay,
  type DevotionLang,
  chapterOf,
  chapterUrl,
  dateOf,
  dayLinks,
  dayPath,
  devotionalPath,
  devotionalsIn,
  esvUrl,
  getDay,
  getDevotional,
  monthName,
  nasbUrl,
  passageOf,
  readingMinutes,
  readingOf,
  verseRef,
} from '@/lib/devotions';
import { isIntlLang, withLocale } from '@/lib/i18n';
import { INTL_META } from '@/lib/intlMeta';
import { hreflang } from '@/lib/hreflang';
import { pageMetadata } from '@/lib/pageMetadata';
import { devotionDayJsonLd, jsonLdHtml } from '@/lib/structuredData';
import { ContinueNote } from './ContinueNote';
import { WarRoom } from './WarRoom';
import { DayList } from './[plan]/DayList';
import { DayEnd } from './[plan]/[day]/DayEnd';
import { DayViews } from './[plan]/[day]/DayViews';
import { Passage } from './[plan]/[day]/Passage';
import { ReaderLink } from './[plan]/[day]/ReaderLink';

/*
 * The devotions pages in every language: /devotions, /devotions/luke and
 * /devotions/luke/3 in English, the same under /fr, /de, /es and /ko. The
 * English route files and the [slug] ones both render these.
 */

/** A path at its address in the page's language: /fr/devotions in French. */
const at = (lang: DevotionLang, path: string) =>
  isIntlLang(lang) ? withLocale(lang, path) : path;

const ENGLISH_TITLE =
  'Free daily devotionals: read the Bible a little each day';
const ENGLISH_DESCRIPTION =
  'Free daily devotionals from HopeBegins. Read a chapter of the Bible, then three things to learn, a reflection, questions to live it out and a prayer. No sign-up.';

const listLines = (lang: DevotionLang) =>
  isIntlLang(lang)
    ? INTL_META[DEVOTIONS_PATH][lang]
    : {
        title: ENGLISH_TITLE,
        description: ENGLISH_DESCRIPTION,
        keywords: [
          'daily devotional',
          'free devotional',
          'bible reading plan',
          'devotional online',
          'devotional for anxiety',
        ],
        crumb: 'Devotions',
      };

// The newest devotional's picture is the list's link preview.
const newest = (lang: DevotionLang) => devotionalsIn(lang)[0];

// The list's photo: calm daylight where the readers live, as on the
// devotionals' link previews.
const HERO: Record<DevotionLang, string> = {
  en: '/assets/images/photos/alone-reading-outdoors.jpg',
  fr: '/assets/images/photos/fr/dawn-gordes.jpg',
  de: '/assets/images/photos/de/dawn-bavaria.jpg',
  es: '/assets/images/photos/es/hope-field.jpg',
  ko: '/assets/images/photos/ko/dawn-han-river.jpg',
};

export function devotionsMetadata(lang: DevotionLang): Metadata {
  const lines = listLines(lang);
  return pageMetadata(
    at(lang, DEVOTIONS_PATH),
    lines.title,
    lines.description,
    {
      image: newest(lang).image,
      keywords: lines.keywords,
      lang,
      languages: hreflang(DEVOTIONS_PATH),
    }
  );
}

export function DevotionsList({ lang }: { lang: DevotionLang }) {
  const t = DEVOTION_COPY[lang];
  const lines = listLines(lang);
  return (
    <div lang={lang} className="px-6 pt-6 pb-16">
      <PageJsonLd
        path={at(lang, DEVOTIONS_PATH)}
        name={lines.title}
        description={lines.description}
        lang={lang}
        image={newest(lang).image.url}
        crumb={lines.crumb}
        translationOf={isIntlLang(lang) ? DEVOTIONS_PATH : undefined}
      />
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-xl bg-[#EFF3E7] md:aspect-[16/9]">
            <Image
              src={HERO[lang]}
              alt=""
              fill
              preload
              fetchPriority="high"
              loading="eager"
              sizes="(min-width: 768px) 672px, 100vw"
              className="object-cover"
            />
          </div>
          <OptionPageHeader title={t.devotions} subtitle={t.subtitle} />

          <section aria-labelledby="open-title" className="mt-12">
            <h2
              id="open-title"
              className="font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
            >
              {t.openNow}
            </h2>
            <ul className="mt-5 space-y-4">
              {devotionalsIn(lang).map((devotional) => (
                <li key={devotional.slug}>
                  <Link
                    href={devotionalPath(devotional.slug)}
                    className="group block rounded-2xl border border-[#DFE7CF] bg-white p-5 transition-colors hover:border-[#AEC488] hover:bg-[#F7F9F2] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                  >
                    <span className="flex items-center gap-2 font-poppins text-sm font-medium text-[#6E5F47]/85">
                      <BookOpen className="h-4 w-4" aria-hidden />
                      {devotional.month
                        ? t.datedSeries(
                            devotional.days.length,
                            monthName(devotional.month, lang)
                          )
                        : t.chapterADay(devotional.days.length)}
                    </span>
                    <span className="mt-2 block font-playfair text-2xl leading-tight text-[#6E5F47] group-hover:underline group-hover:underline-offset-4">
                      {devotional.title}
                    </span>
                    <span className="mt-2 block leading-relaxed text-[#6E5F47]">
                      {devotional.tagline}
                    </span>
                    <ContinueNote
                      lang={lang}
                      slug={devotional.slug}
                      links={dayLinks(devotional, lang)}
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#6E5F47]/85">{t.more}</p>
          </section>

          <WarRoom lang={lang} countAs="devotions_war_room" />
        </div>
      </div>
    </div>
  );
}

function found<T>(value: T | undefined): T {
  if (!value) notFound();
  return value;
}

export function devotionalMetadata(lang: DevotionLang, slug: string): Metadata {
  const devotional = getDevotional(slug, lang);
  if (!devotional) return {};
  return pageMetadata(
    at(lang, devotionalPath(slug)),
    devotional.metaTitle,
    devotional.metaDescription,
    {
      image: devotional.image,
      keywords: devotional.keywords,
      lang,
      languages: hreflang(devotionalPath(slug)),
    }
  );
}

export function DevotionalOverview({
  lang,
  slug,
}: {
  lang: DevotionLang;
  slug: string;
}) {
  const devotional = found(getDevotional(slug, lang));
  const t = DEVOTION_COPY[lang];
  return (
    <div lang={lang} className="px-6 pt-6 pb-16">
      <PageJsonLd
        path={at(lang, devotionalPath(slug))}
        name={devotional.metaTitle}
        description={devotional.metaDescription}
        lang={lang}
        image={devotional.image.url}
        crumb={devotional.title}
        trail={[{ name: t.devotions, path: at(lang, DEVOTIONS_PATH) }]}
        translationOf={isIntlLang(lang) ? devotionalPath(slug) : undefined}
      />
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <Link
            href={DEVOTIONS_PATH}
            className="mb-6 -ml-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t.devotions}
          </Link>
          <OptionPageHeader title={devotional.title} />
          {devotional.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 font-poppins text-lg text-[#6E5F47] leading-[1.4] tracking-[-0.022em]"
            >
              {paragraph}
            </p>
          ))}

          <section aria-labelledby="steps-title" className="mt-10">
            <h2
              id="steps-title"
              className="font-playfair text-2xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
            >
              {t.eachDay}
            </h2>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {t.steps.map(([step, text], index) => (
                <li
                  key={step}
                  className="flex items-baseline gap-3 rounded-xl bg-[#EFF3E7] px-4 py-3 text-[#6E5F47]"
                >
                  <span className="font-playfair text-xl">{index + 1}</span>
                  <span>
                    <span className="font-poppins font-semibold">{step}</span>{' '}
                    {text}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <WarRoom
            lang={lang}
            countAs={`devotion_${devotional.slug}_war_room`}
          />

          <DayList
            lang={lang}
            slug={devotional.slug}
            links={dayLinks(devotional, lang)}
            month={devotional.month}
          />
        </div>
      </div>
    </div>
  );
}

function load(lang: DevotionLang, slug: string, day: number) {
  const devotional = getDevotional(slug, lang);
  const entry = devotional && getDay(devotional, day);
  return devotional && entry ? { devotional, entry } : undefined;
}

/**
 * The day's search title, with its date for a series read on set dates, as
 * people search for both: "Luke 1 devotional for December 1: God keeps His
 * word".
 */
const headlineOf = (
  lang: DevotionLang,
  devotional: Devotional,
  entry: DevotionDay
) =>
  DEVOTION_COPY[lang].headline(
    readingOf(lang, devotional, entry),
    entry.title,
    dateOf(devotional, entry, lang)
  );

const describe = (
  lang: DevotionLang,
  devotional: Devotional,
  entry: DevotionDay
) =>
  DEVOTION_COPY[lang].describe(
    entry.day,
    devotional.title,
    readingOf(lang, devotional, entry),
    entry.title,
    dateOf(devotional, entry, lang)
  );

export function devotionDayMetadata(
  lang: DevotionLang,
  slug: string,
  day: number
): Metadata {
  const loaded = load(lang, slug, day);
  if (!loaded) return {};
  const { devotional, entry } = loaded;
  // One dated reading for someone already following the series: open to
  // readers and to Google's crawler, but out of search results, so the
  // devotional's own page is the one that ranks. Out of the sitemap too.
  return {
    ...pageMetadata(
      at(lang, dayPath(slug, entry.day)),
      headlineOf(lang, devotional, entry),
      describe(lang, devotional, entry),
      {
        image: devotional.image,
        lang,
        languages: hreflang(dayPath(slug, entry.day)),
      }
    ),
    robots: { index: false, follow: true },
  };
}

const h2Class =
  'font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]';

/** One of the day's five steps, numbered as on the devotional's page. */
function Step({
  step,
  label,
  title,
  children,
}: {
  step: number;
  label: string;
  title: string;
  children: ReactNode;
}) {
  const id = `step-${step}`;
  return (
    <section aria-labelledby={id} className="mt-12 text-[#6E5F47]">
      <p className="font-poppins text-sm font-semibold uppercase tracking-[0.08em] text-[#6E5F47]/85">
        {label}
      </p>
      <h2 id={id} className={`mt-1 ${h2Class}`}>
        {title}
      </h2>
      {children}
    </section>
  );
}

const refLinkClass = 'underline-offset-4 hover:underline';

export function DevotionDayView({
  lang,
  slug,
  day,
}: {
  lang: DevotionLang;
  slug: string;
  day: number;
}) {
  const { devotional, entry } = found(load(lang, slug, day));
  const t = DEVOTION_COPY[lang];
  const { book } = devotional;
  const reading = readingOf(lang, devotional, entry);
  const date = dateOf(devotional, entry, lang);
  const path = at(lang, dayPath(slug, entry.day));
  const index = devotional.days.indexOf(entry);
  const next = devotional.days[index + 1];
  // Taps on either War Room link count for the day.
  const warRoomCount = `devotion_${devotional.slug}_war_room_${entry.day}`;
  // English links each reference to the ESV; the other languages open the
  // chapter on their own reader.
  const refHref = (reference: string) =>
    lang === 'en'
      ? esvUrl(devotional, reference.replace(`${book} `, ''))
      : chapterUrl(lang, devotional, chapterOf(reference));

  return (
    <div lang={lang} className="px-6 pt-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(
          devotionDayJsonLd({
            path,
            headline: headlineOf(lang, devotional, entry),
            description: describe(lang, devotional, entry),
            image: devotional.image.url,
            published: devotional.published,
            day: entry.day,
            series: {
              name: devotional.title,
              path: at(lang, devotionalPath(devotional.slug)),
            },
            crumb: t.crumbDay(entry.day, reading),
            lang,
            devotions: { name: t.devotions, path: at(lang, DEVOTIONS_PATH) },
          })
        )}
      />
      <article className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <Link
            href={devotionalPath(devotional.slug)}
            className="mb-6 -ml-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {devotional.title}
          </Link>
          <header>
            <p className="font-poppins text-base font-medium text-[#6E5F47]/85">
              {t.dayOf(entry.day, devotional.days.length)}
              {date && ` · ${date}`} · {reading}
              <DayViews lang={lang} plan={devotional.slug} day={entry.day} />
            </p>
            <h1 className="mt-2 text-balance font-playfair text-4xl md:text-6xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
              {entry.title}
            </h1>
          </header>
          <WarRoom lang={lang} countAs={warRoomCount} variant="line" />

          <Step step={1} label={t.stepOf(1)} title={t.readTitle(reading)}>
            <p className="mt-4 leading-relaxed">
              <span className="font-poppins font-semibold">
                {entry.passage ? t.inPassage : t.inChapter}
              </span>{' '}
              {entry.summary}
            </p>
            {lang === 'en' ? (
              <Passage
                plan={devotional.slug}
                day={entry.day}
                passage={reading}
                minutes={readingMinutes(devotional, entry)}
                esvHref={esvUrl(devotional, passageOf(entry))}
                nasbHref={nasbUrl(devotional, entry)}
              />
            ) : (
              <ReaderLink
                copy={t.reader!}
                reading={reading}
                minutes={readingMinutes(devotional, entry)}
                href={chapterUrl(lang, devotional, entry.chapter)}
              />
            )}
            <p className="mt-5 leading-relaxed">
              <span className="font-poppins font-semibold">
                {t.verseToHold}
              </span>{' '}
              <a
                href={refHref(entry.keyVerse)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#5c4f3b]"
              >
                {entry.keyVerse}
              </a>
            </p>
          </Step>

          <Step step={2} label={t.stepOf(2)} title={t.learn}>
            <ol className="mt-6 space-y-8">
              {entry.nuggets.map((nugget, number) => (
                <li key={nugget.title} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF3E7] font-playfair text-xl"
                  >
                    {number + 1}
                  </span>
                  <div>
                    <h3 className="font-poppins text-lg font-semibold leading-snug">
                      {nugget.title}
                    </h3>
                    <p className="mt-1 font-poppins text-sm font-medium text-[#6E5F47]/85">
                      <a
                        href={refHref(nugget.verses)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={refLinkClass}
                      >
                        {book} {verseRef(lang, nugget.verses)}
                      </a>
                    </p>
                    <p className="mt-2 leading-relaxed">{nugget.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Step>

          <Step step={3} label={t.stepOf(3)} title={t.reflect}>
            {entry.reflection.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </Step>

          <Step step={4} label={t.stepOf(4)} title={t.apply}>
            <p className="mt-4 leading-relaxed">{t.applyIntro}</p>
            <ul className="mt-4 space-y-3">
              {entry.questions.map((question) => (
                <li
                  key={question}
                  className="border-l-4 border-[#AEC488] pl-4 font-playfair text-xl leading-snug"
                >
                  {question}
                </li>
              ))}
            </ul>
          </Step>

          <Step step={5} label={t.stepOf(5)} title={t.pray}>
            <p className="mt-4 leading-relaxed">{t.prayIntro}</p>
            <blockquote className="mt-4 rounded-2xl bg-white p-5 font-playfair text-xl italic leading-snug shadow-[0_1px_0_#E2DFDA] ring-1 ring-[#E2DFDA] md:text-2xl">
              {entry.prayer}
            </blockquote>
            <WarRoom lang={lang} countAs={warRoomCount} title={t.keepPraying} />
            <p className="mt-4 leading-relaxed">
              {t.askPrayer[0]}
              <Link
                href="/prayers"
                className="font-medium underline underline-offset-4 hover:text-[#5c4f3b]"
              >
                {t.askPrayer[1]}
              </Link>
              {t.askPrayer[2]}
            </p>
          </Step>

          <DayEnd
            lang={lang}
            slug={devotional.slug}
            total={devotional.days.length}
            allHref={devotionalPath(devotional.slug)}
            closing={devotional.closing}
            day={entry.day}
            next={
              next && {
                href: dayPath(devotional.slug, next.day),
                label: t.nextLabel(
                  next.day,
                  readingOf(lang, devotional, next),
                  next.title
                ),
              }
            }
          />

          <p className="mt-10 text-sm leading-relaxed text-[#6E5F47]/85">
            {t.credit}
          </p>
        </div>
      </article>
    </div>
  );
}
