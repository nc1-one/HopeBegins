import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/ui/LocalLink';
import { ArrowLeft } from 'lucide-react';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import {
  DEVOTIONALS,
  DEVOTIONS_PATH,
  dayLinks,
  devotionalPath,
  getDevotional,
} from '@/lib/devotions';
import { pageMetadata } from '@/lib/pageMetadata';
import { DayList } from './DayList';
import { WarRoom } from '../WarRoom';

type Props = { params: Promise<{ plan: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  DEVOTIONALS.map((devotional) => ({ plan: devotional.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const devotional = getDevotional((await params).plan);
  if (!devotional) return {};
  return pageMetadata(
    devotionalPath(devotional.slug),
    devotional.metaTitle,
    devotional.metaDescription,
    { image: devotional.image, keywords: devotional.keywords }
  );
}

// The same five steps every day, as the day's page lays them out.
const STEPS = [
  ['Read', 'the day’s chapter, in the ESV or the NASB'],
  ['Learn', 'three things from the passage'],
  ['Reflect', 'on what it means for you'],
  ['Apply', 'with three questions to live it out'],
  ['Pray', 'a prayer to take into your day'],
];

export default async function DevotionalPage({ params }: Props) {
  const devotional = getDevotional((await params).plan);
  if (!devotional) notFound();

  return (
    <div lang="en" className="px-6 pt-6 pb-16">
      <PageJsonLd
        path={devotionalPath(devotional.slug)}
        name={devotional.metaTitle}
        description={devotional.metaDescription}
        lang="en"
        image={devotional.image.url}
        crumb={devotional.title}
        trail={[{ name: 'Devotions', path: DEVOTIONS_PATH }]}
      />
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <Link
            href={DEVOTIONS_PATH}
            className="mb-6 -ml-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Devotions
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
              Each day, about 15 minutes
            </h2>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {STEPS.map(([step, text], index) => (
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

          <WarRoom countAs={`devotion_${devotional.slug}_war_room`} />

          <DayList
            slug={devotional.slug}
            book={devotional.book}
            links={dayLinks(devotional)}
            month={devotional.month}
          />
        </div>
      </div>
    </div>
  );
}
