import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Link from '@/components/ui/LocalLink';
import { ArrowLeft } from 'lucide-react';
import {
  DEVOTIONALS,
  type Devotional,
  type DevotionDay,
  dateOf,
  dayPath,
  devotionalPath,
  esvUrl,
  getDay,
  getDevotional,
  nasbUrl,
  passageOf,
  readingMinutes,
} from '@/lib/devotions';
import { pageMetadata } from '@/lib/pageMetadata';
import { devotionDayJsonLd, jsonLdHtml } from '@/lib/structuredData';
import { DayEnd } from './DayEnd';
import { DayViews } from './DayViews';
import { Passage } from './Passage';
import { WarRoom } from '../../WarRoom';

type Props = { params: Promise<{ plan: string; day: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  DEVOTIONALS.flatMap((devotional) =>
    devotional.days.map((entry) => ({
      plan: devotional.slug,
      day: String(entry.day),
    }))
  );

async function load(params: Props['params']) {
  const { plan, day } = await params;
  const devotional = getDevotional(plan);
  const entry = devotional && getDay(devotional, Number(day));
  return devotional && entry ? { devotional, entry } : undefined;
}

/**
 * The day's search title, with its date for a series read on set dates, as
 * people search for both: "Luke 1 devotional for December 1: God keeps His
 * word".
 */
function headlineOf(devotional: Devotional, entry: DevotionDay) {
  const date = dateOf(devotional, entry);
  return `${devotional.book} ${passageOf(entry)} devotional${date ? ` for ${date}` : ''}: ${entry.title}`;
}

function describe(devotional: Devotional, entry: DevotionDay) {
  const date = dateOf(devotional, entry);
  return `Day ${entry.day} of ${devotional.title}${date ? ` (${date})` : ''}: ${devotional.book} ${passageOf(entry)}, “${entry.title}”. Three things to learn, a reflection, questions to live it out and a prayer. Free, no sign-up.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { devotional, entry } = found;
  // One dated reading for someone already following the series: open to
  // readers and to Google's crawler, but out of search results, so the
  // devotional's own page is the one that ranks. Out of the sitemap too.
  return {
    ...pageMetadata(
      dayPath(devotional.slug, entry.day),
      headlineOf(devotional, entry),
      describe(devotional, entry),
      { image: devotional.image }
    ),
    robots: { index: false, follow: true },
  };
}

const h2Class =
  'font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]';

/** One of the day's five steps, numbered as on the devotional's page. */
function Step({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  const id = `step-${step}`;
  return (
    <section aria-labelledby={id} className="mt-12 text-[#6E5F47]">
      <p className="font-poppins text-sm font-semibold uppercase tracking-[0.08em] text-[#6E5F47]/85">
        Step {step} of 5
      </p>
      <h2 id={id} className={`mt-1 ${h2Class}`}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function DevotionDayPage({ params }: Props) {
  const found = await load(params);
  if (!found) notFound();
  const { devotional, entry } = found;
  const { book } = devotional;
  const passage = `${book} ${passageOf(entry)}`;
  const date = dateOf(devotional, entry);
  const path = dayPath(devotional.slug, entry.day);
  const index = devotional.days.indexOf(entry);
  const next = devotional.days[index + 1];
  // Taps on either War Room link count for the day.
  const warRoomCount = `devotion_${devotional.slug}_war_room_${entry.day}`;

  return (
    <div lang="en" className="px-6 pt-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(
          devotionDayJsonLd({
            path,
            headline: headlineOf(devotional, entry),
            description: describe(devotional, entry),
            image: devotional.image.url,
            published: devotional.published,
            day: entry.day,
            series: {
              name: devotional.title,
              path: devotionalPath(devotional.slug),
            },
            crumb: `Day ${entry.day}: ${passage}`,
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
              Day {entry.day} of {devotional.days.length}
              {date && ` · ${date}`} · {passage}
              <DayViews plan={devotional.slug} day={entry.day} />
            </p>
            <h1 className="mt-2 text-balance font-playfair text-4xl md:text-6xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
              {entry.title}
            </h1>
          </header>
          <WarRoom countAs={warRoomCount} variant="line" />

          <Step step={1} title={`Read ${passage}`}>
            <p className="mt-4 leading-relaxed">
              <span className="font-poppins font-semibold">
                {entry.passage ? 'In this passage:' : 'In this chapter:'}
              </span>{' '}
              {entry.summary}
            </p>
            <Passage
              plan={devotional.slug}
              day={entry.day}
              passage={passage}
              minutes={readingMinutes(devotional, entry)}
              esvHref={esvUrl(devotional, passageOf(entry))}
              nasbHref={nasbUrl(devotional, entry)}
            />
            <p className="mt-5 leading-relaxed">
              <span className="font-poppins font-semibold">
                A verse to hold on to:
              </span>{' '}
              <a
                href={esvUrl(
                  devotional,
                  entry.keyVerse.replace(`${book} `, '')
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#5c4f3b]"
              >
                {entry.keyVerse}
              </a>
            </p>
          </Step>

          <Step step={2} title="Three things to learn">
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
                        href={esvUrl(devotional, nugget.verses)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 hover:underline"
                      >
                        {book} {nugget.verses}
                      </a>
                    </p>
                    <p className="mt-2 leading-relaxed">{nugget.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Step>

          <Step step={3} title="Reflect">
            {entry.reflection.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </Step>

          <Step step={4} title="Apply">
            <p className="mt-4 leading-relaxed">
              Pick one to think about today, or talk it over with a friend.
            </p>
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

          <Step step={5} title="Pray">
            <p className="mt-4 leading-relaxed">
              Pray this out loud or quietly, or in your own words.
            </p>
            <blockquote className="mt-4 rounded-2xl bg-white p-5 font-playfair text-xl italic leading-snug shadow-[0_1px_0_#E2DFDA] ring-1 ring-[#E2DFDA] md:text-2xl">
              {entry.prayer}
            </blockquote>
            <WarRoom
              countAs={warRoomCount}
              title="Keep praying in Prayer War Room"
            />
            <p className="mt-4 leading-relaxed">
              Want someone to pray with you?{' '}
              <Link
                href="/prayers"
                className="font-medium underline underline-offset-4 hover:text-[#5c4f3b]"
              >
                Ask for prayer
              </Link>
              . A Hope Carrier will pray for you.
            </p>
          </Step>

          <DayEnd
            slug={devotional.slug}
            total={devotional.days.length}
            allHref={devotionalPath(devotional.slug)}
            closing={devotional.closing}
            day={entry.day}
            next={
              next && {
                href: dayPath(devotional.slug, next.day),
                label: `Day ${next.day}: ${book} ${passageOf(next)}, ${next.title}`,
              }
            }
          />

          <p className="mt-10 text-sm leading-relaxed text-[#6E5F47]/85">
            The NASB® reading is shown from bible.lockman.org, © The Lockman
            Foundation (lockman.org). The ESV® link opens esv.org, © Crossway.
            The thoughts, questions and prayers are written by HopeBegins.
          </p>
        </div>
      </article>
    </div>
  );
}
