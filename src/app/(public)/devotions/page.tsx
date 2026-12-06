import Image from 'next/image';
import Link from '@/components/ui/LocalLink';
import { BookOpen } from 'lucide-react';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import {
  DEVOTIONALS,
  DEVOTIONS_PATH,
  dayLinks,
  devotionalPath,
} from '@/lib/devotions';
import { pageMetadata } from '@/lib/pageMetadata';
import { ContinueNote } from './ContinueNote';
import { WarRoom } from './WarRoom';

const TITLE = 'Free daily devotionals: read the Bible a little each day';
const DESCRIPTION =
  'Free daily devotionals from HopeBegins. Read a chapter of the Bible, then three things to learn, a reflection, questions to live it out and a prayer. No sign-up.';

// The newest devotional's picture is the page's link preview.
const IMAGE = DEVOTIONALS[0].image;

export const metadata = pageMetadata(DEVOTIONS_PATH, TITLE, DESCRIPTION, {
  image: IMAGE,
  keywords: [
    'daily devotional',
    'free devotional',
    'bible reading plan',
    'christian devotional online',
    'devotional for anxiety',
  ],
});

export default function DevotionsPage() {
  return (
    <div lang="en" className="px-6 pt-6 pb-16">
      <PageJsonLd
        path={DEVOTIONS_PATH}
        name={TITLE}
        description={DESCRIPTION}
        lang="en"
        image={IMAGE.url}
        crumb="Devotions"
      />
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-xl bg-[#EFF3E7] md:aspect-[16/9]">
            <Image
              src="/assets/images/photos/alone-reading-outdoors.jpg"
              alt=""
              fill
              preload
              fetchPriority="high"
              loading="eager"
              sizes="(min-width: 768px) 672px, 100vw"
              className="object-cover"
            />
          </div>
          <OptionPageHeader
            title="Devotions"
            subtitle="Read the Bible a little each day, with a few thoughts and a prayer to take with you. Free, no sign-up."
          />

          <section aria-labelledby="open-title" className="mt-12">
            <h2
              id="open-title"
              className="font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
            >
              Open now
            </h2>
            <ul className="mt-5 space-y-4">
              {DEVOTIONALS.map((devotional) => (
                <li key={devotional.slug}>
                  <Link
                    href={devotionalPath(devotional.slug)}
                    className="group block rounded-2xl border border-[#DFE7CF] bg-white p-5 transition-colors hover:border-[#AEC488] hover:bg-[#F7F9F2] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                  >
                    <span className="flex items-center gap-2 font-poppins text-sm font-medium text-[#6E5F47]/85">
                      <BookOpen className="h-4 w-4" aria-hidden />
                      {devotional.month
                        ? `${devotional.days.length} days · ${devotional.month} 1 to ${devotional.days.length}`
                        : `${devotional.days.length} days · one chapter a day`}
                    </span>
                    <span className="mt-2 block font-playfair text-2xl leading-tight text-[#6E5F47] group-hover:underline group-hover:underline-offset-4">
                      {devotional.title}
                    </span>
                    <span className="mt-2 block leading-relaxed text-[#6E5F47]">
                      {devotional.tagline}
                    </span>
                    <ContinueNote
                      slug={devotional.slug}
                      book={devotional.book}
                      links={dayLinks(devotional)}
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#6E5F47]/85">
              More devotionals are on the way.
            </p>
          </section>

          <WarRoom countAs="devotions_war_room" />
        </div>
      </div>
    </div>
  );
}
