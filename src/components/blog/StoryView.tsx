import Image from 'next/image';
import Link from '@/components/ui/LocalLink';
import { ArrowLeft } from 'lucide-react';
import { DailyHopeLink } from '@/components/ui/DailyHopeLink';
import { Reveal } from '@/components/ui/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { BLOG_COPY } from '@/components/blog/BlogIndex';
import { StoryCard } from '@/components/blog/StoryCard';
import { distinctPhotos } from '@/lib/photos';
import { StoryLanguageLink } from '@/components/blog/StoryLanguageLink';
import { StoryText } from '@/components/blog/StoryText';
import {
  BLOG_PATH,
  moreStories,
  pairOf,
  readingMinutes,
  stories,
  storyImage,
  storyPath,
  storyUi,
  storyWordCount,
  THEMES,
  VERSE_ATTRIBUTION,
  VERSES,
  type Story,
  type StoryPart,
} from '@/lib/blog';
import { feelingUi } from '@/lib/feelingPages';
import { isIntlLang, withLocale } from '@/lib/i18n';
import { intlStories, sitePage } from '@/lib/intl';
import { englishPathOf } from '@/lib/intlRoutes';
import { pathIn } from '@/lib/taglishTwins';
import { jsonLdHtml, storyJsonLd } from '@/lib/structuredData';
import { KeepItFree } from '@/components/ui/KeepItFree';
import { KEEP_IT_FREE, giveGiftHref } from '@/lib/keepItFree';

const eyebrowClass =
  'font-poppins text-xs font-semibold uppercase tracking-[0.12em] text-[#6E5F47]/75';
const h2Class =
  'mt-2 text-balance font-playfair text-3xl leading-[0.95] tracking-[-0.04em] md:text-4xl';
const paragraphClass = 'mt-5 text-lg leading-[1.75]';
const nextLinkClass =
  'inline-flex min-h-12 items-center font-poppins text-lg font-medium underline underline-offset-4 hover:text-[#5c4f3b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]';
const dropCapClass =
  'first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-playfair first-letter:text-[4.25rem] first-letter:leading-[0.8]';

/** A verse that starts mid-sentence gets the ellipsis the guides use. */
const verseText = (text: string) => (/^[a-z]/.test(text) ? `…${text}` : text);

function Part({
  part,
  label,
  first,
}: {
  part: StoryPart;
  label: string;
  first: boolean;
}) {
  // The pull quote sits after the paragraph it comes from.
  const quoteAfter = part.pullQuote
    ? Math.max(
        0,
        part.paragraphs.findIndex((paragraph) =>
          paragraph.includes(part.pullQuote!)
        )
      )
    : -1;

  return (
    // Plain text sections: reading should never wait on an animation.
    <section className="mt-14">
      <p className={eyebrowClass}>{label}</p>
      <h2 className={h2Class}>{part.heading}</h2>
      {part.paragraphs.map((paragraph, index) => (
        <div key={index}>
          <p
            className={`${paragraphClass} ${
              first && index === 0 ? dropCapClass : ''
            }`}
          >
            <StoryText text={paragraph} />
          </p>
          {index === quoteAfter && (
            // Repeats a line from the text, so screen readers skip it.
            <blockquote
              aria-hidden
              className="my-10 border-l-4 border-[#AEC488] pl-5 font-playfair text-2xl italic leading-tight tracking-[-0.02em] md:text-3xl"
            >
              {part.pullQuote}
            </blockquote>
          )}
        </div>
      ))}
    </section>
  );
}

/**
 * A story in any language. French, German, Spanish and Korean stories live
 * at /xx/blog/slug and link to the other stories in their language.
 */
export function StoryView({ story }: { story: Story }) {
  const intl = isIntlLang(story.lang) ? story.lang : undefined;
  // The stories at the end never repeat this story's photo or each other's.
  const more = moreStories(story, 3, intl ? intlStories : stories);
  const morePhotos = distinctPhotos(
    more.map((other) => other.photo),
    story.lang,
    [story.photo.src]
  );
  const ui = storyUi[story.lang];
  const twin = intl ? undefined : pairOf(story);
  const verse = VERSES[story.verse][story.lang];
  const minutes = readingMinutes(story);
  // A Taglish story links back to the blog's Taglish list.
  const blogPath = intl
    ? withLocale(intl, BLOG_PATH)
    : pathIn(BLOG_PATH, story.lang);
  // Everything up to the reader's part, then the small step and the verse.
  const hopeAt = story.parts.findIndex((part) => part.kind === 'hope');
  const beforeHope = hopeAt === -1 ? story.parts : story.parts.slice(0, hopeAt);
  const hopeParts = hopeAt === -1 ? [] : story.parts.slice(hopeAt);
  // The feeling page or guide the story fits, in the story's language.
  const page = sitePage(story.related, story.lang);
  // Taps count under the English story's slug, as visits do.
  const english = englishPathOf(storyPath(story)).slice(BLOG_PATH.length + 1);
  const structuredData = storyJsonLd({
    path: storyPath(story),
    blogPath,
    blogName: BLOG_COPY[story.lang].title,
    headline: story.title,
    description: story.metaDescription,
    lang: story.lang,
    image: storyImage(story),
    published: story.published,
    keywords: story.keywords,
    section: THEMES[story.lang][story.theme],
    wordCount: storyWordCount(story),
    faq: story.faq,
  });

  return (
    <article lang={ui.htmlLang} className="px-6 pt-6 pb-16 text-[#6E5F47]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(structuredData)}
      />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={blogPath}
            className="-ml-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-poppins text-sm font-medium transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {ui.back}
          </Link>
          {twin && (
            <StoryLanguageLink
              href={storyPath(twin)}
              lang={twin.lang}
              label={ui.switchLabel}
            />
          )}
        </div>

        <header className="mt-6 max-w-3xl">
          <p className={eyebrowClass}>{THEMES[story.lang][story.theme]}</p>
          <h1 className="mt-3 text-balance font-playfair text-4xl leading-[0.95] tracking-[-0.04em] md:text-6xl">
            {story.title}
          </h1>
          <p className="mt-5 max-w-2xl font-poppins text-lg leading-[1.4] tracking-[-0.022em] md:text-xl">
            {story.dek}
          </p>
          <p className="mt-5 flex flex-wrap gap-x-2 gap-y-1 font-poppins text-sm text-[#6E5F47]/85">
            <span>{ui.byline}</span>
            <span aria-hidden>·</span>
            <span>{story.who}</span>
            <span aria-hidden>·</span>
            <span>{ui.minRead(minutes)}</span>
          </p>
        </header>

        <div className="relative mt-8 aspect-[4/3] max-w-4xl overflow-hidden rounded-2xl bg-[#EFF3E7] md:aspect-[16/9]">
          <Image
            src={story.photo.src}
            alt={story.photo.alt}
            fill
            preload
            fetchPriority="high"
            loading="eager"
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
        </div>
        <p className="mt-3 max-w-4xl text-sm text-[#6E5F47]/80">
          {ui.composite}
        </p>

        <div className="max-w-2xl">
          {beforeHope.map((part, index) => (
            <Part
              key={part.heading}
              part={part}
              label={ui.kinds[part.kind]}
              first={index === 0}
            />
          ))}

          <Reveal
            as="section"
            aria-labelledby="try-title"
            className="mt-14 rounded-2xl bg-[#EFF3E7] p-6 md:p-8"
          >
            <p className={eyebrowClass}>{ui.tryThis}</p>
            <h2
              id="try-title"
              className="mt-2 text-balance font-playfair text-2xl leading-[0.95] tracking-[-0.04em] md:text-3xl"
            >
              {story.tryThis.title}
            </h2>
            <ol className="mt-6 space-y-4">
              {story.tryThis.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] font-poppins text-sm font-bold"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-1 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal
            as="section"
            aria-labelledby="verse-title"
            className="mt-14 border-y border-[#E2DFDA] py-10 text-center"
          >
            <h2 id="verse-title" className={eyebrowClass}>
              {ui.verse}
            </h2>
            <blockquote className="mx-auto mt-5 max-w-xl text-balance font-playfair text-2xl italic leading-snug md:text-3xl">
              {/* As published: some verses carry their own quotation marks. */}
              {verseText(verse.text)}
            </blockquote>
            <p className="mt-4 font-poppins text-sm font-medium">
              {verse.reference}
            </p>
          </Reveal>

          {hopeParts.map((part) => (
            <Part
              key={part.heading}
              part={part}
              label={ui.kinds[part.kind]}
              first={false}
            />
          ))}

          <Reveal
            as="section"
            aria-labelledby="next-title"
            className="mt-14 border-t border-[#E2DFDA] pt-10"
          >
            <h2
              id="next-title"
              className="text-balance font-playfair text-2xl leading-[0.95] tracking-[-0.04em] md:text-3xl"
            >
              {ui.nextTitle}
            </h2>
            <ul className="mt-3">
              {page && (
                <li>
                  <TrackedLink
                    href={page.href}
                    linkName={`story_next_page_${english}`}
                    className={nextLinkClass}
                  >
                    {page.label}
                  </TrackedLink>
                </li>
              )}
              <li>
                <TrackedLink
                  href={pathIn('/action-plan', story.lang)}
                  linkName={`story_next_plan_${english}`}
                  className={nextLinkClass}
                >
                  {feelingUi[story.lang].startPlan}
                </TrackedLink>
              </li>
            </ul>
            <p className="mt-2">
              <DailyHopeLink
                lang={story.lang}
                linkName={`story_daily_hope_${english}`}
                className="inline-flex min-h-11 items-center font-poppins font-medium underline underline-offset-4 hover:text-[#5c4f3b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
              />
            </p>
          </Reveal>

          <Reveal
            as="section"
            aria-labelledby="start-title"
            className="mt-14 rounded-3xl bg-[#6E5F47] p-8 text-white md:p-10"
          >
            <h2
              id="start-title"
              lang={intl ? undefined : 'en'}
              className="font-playfair text-4xl leading-[0.95] tracking-[-0.04em] md:text-5xl"
            >
              {ui.ctaTitle}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">
              {ui.ctaText}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <TrackedLink
                href="/#start"
                linkName="story_thats_me"
                lang={intl ? undefined : 'en'}
                className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-7 font-poppins font-bold text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
              >
                {ui.ctaButton}
              </TrackedLink>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center font-poppins font-medium text-white underline underline-offset-4 hover:text-[#EFF3E7]"
              >
                {ui.ctaHome}
              </Link>
            </div>
          </Reveal>

          <Reveal as="section" aria-labelledby="faq-title" className="mt-14">
            <h2
              id="faq-title"
              className="font-playfair text-3xl leading-[0.95] tracking-[-0.04em]"
            >
              {ui.faq}
            </h2>
            <div className="mt-6 space-y-6">
              {story.faq.map((item) => (
                <div key={item.q}>
                  <h3 className="font-poppins text-lg font-semibold">
                    {item.q}
                  </h3>
                  <p className="mt-1 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* A story read to the end: a quiet line about keeping it free. */}
          <KeepItFree
            className="mt-14"
            lead={KEEP_IT_FREE[story.lang].story}
            cta={KEEP_IT_FREE[story.lang].cta}
            href={giveGiftHref(story.lang)}
            linkName={`keep_free_story_${english}`}
          />

          <p className="mt-12 text-sm leading-relaxed text-[#6E5F47]/85">
            {VERSE_ATTRIBUTION[story.lang]}
          </p>
        </div>

        <section
          aria-labelledby="more-title"
          className="mt-20 border-t border-[#E2DFDA] pt-12"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="more-title"
              className="font-playfair text-3xl leading-[0.95] tracking-[-0.04em] md:text-4xl"
            >
              {ui.more}
            </h2>
            <Link
              href={blogPath}
              className="inline-flex min-h-11 items-center font-poppins font-medium underline-offset-4 hover:underline"
            >
              {ui.allStories}
            </Link>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((other, index) => (
              <li key={other.slug}>
                <StoryCard story={other} photo={morePhotos[index]} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
