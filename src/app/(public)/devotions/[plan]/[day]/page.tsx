import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Link from '@/components/ui/LocalLink';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import {
  DEVOTIONALS,
  dayPath,
  devotionalPath,
  esvUrl,
  getDay,
  getDevotional,
  nasbUrl,
  readingMinutes,
} from '@/lib/devotions';
import { pageMetadata } from '@/lib/pageMetadata';
import { DayEnd } from './DayEnd';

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

const describe = (book: string, chapter: number, title: string) =>
  `${book} ${chapter} devotional, “${title}”: three things to learn from the chapter, a reflection, application questions and a prayer. Free, no sign-up.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { devotional, entry } = found;
  return pageMetadata(
    dayPath(devotional.slug, entry.day),
    `${devotional.book} ${entry.chapter} devotional: ${entry.title}`,
    describe(devotional.book, entry.chapter, entry.title)
  );
}

const h2Class =
  'font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]';
const outLinkClass =
  'inline-flex min-h-12 items-center gap-2 rounded-2xl px-5 font-poppins font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50';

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
  const passage = `${book} ${entry.chapter}`;
  const path = dayPath(devotional.slug, entry.day);
  const index = devotional.days.indexOf(entry);
  const next = devotional.days[index + 1];

  return (
    <div lang="en" className="px-6 pt-6 pb-16">
      <PageJsonLd
        path={path}
        name={`${passage} devotional: ${entry.title}`}
        description={describe(book, entry.chapter, entry.title)}
        lang="en"
        crumb={passage}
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
              Day {entry.day} of {devotional.days.length} · {passage}
            </p>
            <h1 className="mt-2 text-balance font-playfair text-4xl md:text-6xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
              {entry.title}
            </h1>
          </header>

          <Step step={1} title={`Read ${passage}`}>
            <div className="mt-5 rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-5">
              <p className="leading-relaxed">{entry.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={esvUrl(devotional, String(entry.chapter))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${outLinkClass} bg-[#6E5F47] text-white hover:bg-[#5c4f3b]`}
                >
                  Read in the ESV
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  <span className="sr-only">(opens esv.org)</span>
                </a>
                <a
                  href={nasbUrl(devotional, entry.chapter)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${outLinkClass} border border-[#6E5F47]/30 bg-white text-[#6E5F47] hover:bg-[#F7F9F2]`}
                >
                  Read in the NASB
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  <span className="sr-only">(opens bible.lockman.org)</span>
                </a>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#6E5F47]/85">
                About {readingMinutes(devotional, entry)} minutes. Each opens
                the publisher’s own free Bible in a new tab. Come back here when
                you finish.
              </p>
            </div>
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
            book={book}
            total={devotional.days.length}
            allHref={devotionalPath(devotional.slug)}
            day={entry.day}
            next={
              next && {
                href: dayPath(devotional.slug, next.day),
                label: `Day ${next.day}: ${book} ${next.chapter}, ${next.title}`,
              }
            }
          />

          <p className="mt-10 text-sm leading-relaxed text-[#6E5F47]/85">
            The readings open on esv.org (ESV, Crossway) and bible.lockman.org
            (NASB, The Lockman Foundation). The thoughts, questions and prayers
            are written by HopeBegins.
          </p>
        </div>
      </article>
    </div>
  );
}
