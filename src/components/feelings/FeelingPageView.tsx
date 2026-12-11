import { Fragment } from 'react';
import Image from 'next/image';
import Link from '@/components/ui/LocalLink';
import { Languages } from 'lucide-react';
import { CrisisSentence } from '@/components/help/Crisis';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { ReviewedBy } from '@/components/people/ReviewedBy';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { Reveal } from '@/components/ui/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { StoriesLikeThis } from '@/components/blog/StoriesLikeThis';
import { ExerciseLauncher } from '@/components/tools/ExerciseLauncher';
import { MessageSomeone } from '@/components/tools/MessageSomeone';
import { WorryNote } from '@/components/tools/WorryNote';
import { optionClass, primaryClass } from '@/components/tools/toolStyles';
import {
  feelingUi,
  getFeelingPage,
  type FeelingPage,
} from '@/lib/feelingPages';
import { isReviewed } from '@/lib/founders';
import { getGuide } from '@/lib/guidePages';
import { isIntlLang, withLocale } from '@/lib/i18n';
import { intlPageFor } from '@/lib/intl';
import { englishPathOf } from '@/lib/intlRoutes';
import { photo, photoTurn } from '@/lib/photos';
import { jsonLdHtml, webPageJsonLd } from '@/lib/structuredData';
import { pathIn } from '@/lib/taglishTwins';

// Next steps read as plain links: no boxes, no icons.
const nextLinkClass =
  'inline-flex min-h-12 items-center font-poppins text-lg font-medium text-[#6E5F47] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none';
// The choices after the first tool fill the row, like a tool's own choices.
const choiceClass = `${optionClass} flex flex-col justify-center`;

/**
 * A feeling page in any language. French, German, Spanish and Korean pages
 * live at /xx/slug, have no e-coach (EcoachLink sends them to local help)
 * and name their English page in `pair`.
 */
export function FeelingPageView({ page }: { page: FeelingPage }) {
  const intl = isIntlLang(page.lang) ? page.lang : undefined;
  const ui = feelingUi[page.lang];
  const path = intl ? withLocale(intl, `/${page.slug}`) : `/${page.slug}`;
  const topPhoto = photo(page.photo, photoTurn(), 0, page.lang);
  // Related pages can be other feelings or guides, named by their English
  // slug on the French, German, Spanish and Korean pages.
  const related = (page.related ?? [])
    .map((slug) =>
      intl ? intlPageFor(intl, slug) : (getFeelingPage(slug) ?? getGuide(slug))
    )
    .filter((other) => other !== undefined);
  const hrefOf = (other: { slug: string }) =>
    intl ? withLocale(intl, `/${other.slug}`) : `/${other.slug}`;

  const ecoach = (
    <EcoachLink
      key="ecoach"
      linkName={`ecoach_feeling_${page.slug}`}
      className={nextLinkClass}
    >
      {ui.ecoachTitle}
    </EcoachLink>
  );
  const plan = (
    <Link
      key="plan"
      href={pathIn('/action-plan', page.lang)}
      className={nextLinkClass}
    >
      {ui.planTitle}
    </Link>
  );
  const prayer = (
    <Link key="prayer" href="/prayers" className={nextLinkClass}>
      {ui.prayerTitle}
    </Link>
  );
  const reviewed = isReviewed(page.lang);
  // Taps count under the English slug, so one page counts as one in every
  // language: next_step_plan_tired-of-everything.
  const english = englishPathOf(path).slice(1);
  // A person, prayer or the plan, right after the first tool: the step
  // after a moment of relief, before the reader leaves.
  const nextStep = (
    <aside
      aria-labelledby="next-step-title"
      className="rounded-2xl bg-[#EFF3E7] p-6 text-[#6E5F47]"
    >
      <h3
        id="next-step-title"
        className="font-poppins text-lg font-semibold text-[#6E5F47]"
      >
        {ui.nextStepHeading}
      </h3>
      <ul className="mt-3 space-y-2">
        <li>
          <EcoachLink
            linkName={`next_step_person_${english}`}
            className={choiceClass}
          >
            <span className="font-semibold">{ui.talkNow}</span>
            <span className="text-sm font-normal">{ui.ecoachText}</span>
          </EcoachLink>
        </li>
        <li>
          <TrackedLink
            href="/prayers"
            linkName={`next_step_prayer_${english}`}
            className={choiceClass}
          >
            <span className="font-semibold">{ui.askPrayer}</span>
            <span className="text-sm font-normal">{ui.prayerText}</span>
          </TrackedLink>
        </li>
        <li>
          <TrackedLink
            href={pathIn('/action-plan', page.lang)}
            linkName={`next_step_plan_${english}`}
            className={choiceClass}
          >
            <span className="font-semibold">{ui.startPlan}</span>
            <span className="text-sm font-normal">{ui.planText}</span>
          </TrackedLink>
        </li>
      </ul>
    </aside>
  );
  const nextSteps = (
    page.firstStep === 'ecoach'
      ? [ecoach, plan, prayer]
      : [plan, ecoach, prayer]
  ).map((step) => <li key={step.key}>{step}</li>);

  const structuredData = webPageJsonLd({
    path,
    name: page.metaTitle,
    description: page.metaDescription,
    lang: page.lang,
    image: `/og/feelings/${intl ? page.pair : page.slug}.jpg`,
    crumb: page.heading.replace(/^¿/, '').replace(/[\s\u00a0]*[.?]$/, ''),
    faq: page.faq,
    reviewed,
  });

  return (
    <div lang={ui.htmlLang} className="px-6 pt-6 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(structuredData)}
      />
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          {!intl && (
            <Link
              href={`/${page.pair}`}
              hrefLang={page.lang === 'tl' ? 'en' : 'tl'}
              className="mb-6 inline-flex min-h-11 items-center gap-2 -ml-3 rounded-xl px-3 text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
            >
              <Languages className="h-4 w-4" />
              {ui.switchLabel}
            </Link>
          )}
          <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-xl bg-[#EFF3E7] md:aspect-[16/9]">
            <Image
              src={topPhoto.src}
              alt=""
              fill
              // The page's first picture: fetched first and never lazy.
              preload
              fetchPriority="high"
              loading="eager"
              sizes="(min-width: 768px) 672px, 100vw"
              className="object-cover"
            />
          </div>
          <OptionPageHeader title={page.heading} subtitle={page.intro} />

          {page.talkNow && (
            <EcoachLink
              linkName={`ecoach_feeling_${page.slug}_top`}
              className={`mt-8 ${primaryClass}`}
            >
              {ui.talkNow}
            </EcoachLink>
          )}

          {page.medicalNote && (
            <p
              role="note"
              className="mt-8 rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-5 text-[#6E5F47]"
            >
              {page.medicalNote}
            </p>
          )}

          {page.safetyFirst && (
            <div className="mt-8 rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-5 text-[#6E5F47]">
              <p>{page.safetyFirst}</p>
              <p className="mt-2">
                <CrisisSentence lang={page.lang} />
              </p>
            </div>
          )}

          <Reveal as="section" aria-labelledby="tools-title" className="mt-10">
            <h2
              id="tools-title"
              className="font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
            >
              {page.toolsHeading}
            </h2>
            <div className="mt-5 space-y-4">
              {page.tools.map((tool, index) => (
                <Fragment key={tool}>
                  {tool === 'message' ? (
                    <MessageSomeone lang={page.lang} />
                  ) : tool === 'worry-note' ? (
                    <WorryNote lang={page.lang} />
                  ) : (
                    <ExerciseLauncher kind={tool} lang={page.lang} />
                  )}
                  {index === 0 && nextStep}
                </Fragment>
              ))}
            </div>
          </Reveal>

          {page.explain && (
            <Reveal
              as="section"
              aria-labelledby="explain-title"
              className="mt-12"
            >
              <h2
                id="explain-title"
                className="font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
              >
                {page.explain.title}
              </h2>
              <p className="mt-4 text-[#6E5F47] leading-relaxed">
                {page.explain.intro}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[#6E5F47] leading-relaxed marker:text-[#AEC488]">
                {page.explain.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-4 text-[#6E5F47] leading-relaxed">
                {page.explain.note}
              </p>
            </Reveal>
          )}

          {page.tip && (
            <Reveal
              as="section"
              className="mt-8 border-l-4 border-[#AEC488] pl-5"
            >
              <h2 className="font-playfair text-2xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
                {page.tip.title}
              </h2>
              <p className="mt-2 text-[#6E5F47] leading-relaxed">
                {page.tip.body}
              </p>
              {page.tip.hopeAi && (
                <Link
                  href="/hope-ai"
                  className="mt-2 inline-flex min-h-11 items-center font-poppins font-medium text-[#6E5F47] underline underline-offset-4 hover:text-[#5c4f3b]"
                >
                  {ui.hopeAi}
                </Link>
              )}
            </Reveal>
          )}
          {page.faq && (
            <Reveal as="section" aria-labelledby="faq-title" className="mt-12">
              <h2
                id="faq-title"
                className="font-playfair text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
              >
                {ui.faqHeading}
              </h2>
              <div className="mt-5 space-y-6">
                {page.faq.map((item) => (
                  <div key={item.q}>
                    <h3 className="font-poppins text-lg font-semibold text-[#6E5F47]">
                      {item.q}
                    </h3>
                    <p className="mt-1 text-[#6E5F47] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
          <StoriesLikeThis
            pageSlug={intl ? page.pair : page.slug}
            lang={page.lang}
          />
        </div>

        <Reveal
          as="section"
          aria-labelledby="next-title"
          className="mt-12 max-w-2xl border-t border-[#E2DFDA] pt-10"
        >
          <h2
            id="next-title"
            className="font-playfair text-2xl md:text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
          >
            {ui.nextHeading}
          </h2>
          <ul className="mt-3">{nextSteps}</ul>
          {related.length > 0 && (
            <p className="mt-4 leading-loose text-[#6E5F47]">
              {ui.alsoRead}
              {related.map((other, index) => (
                <span key={other.slug}>
                  {' '}
                  <span className="whitespace-nowrap">
                    {index > 0 && <span aria-hidden>· </span>}
                    <Link
                      href={hrefOf(other)}
                      className="py-2.5 underline underline-offset-4 hover:text-[#5c4f3b]"
                    >
                      {other.label}
                    </Link>
                  </span>
                </span>
              ))}
            </p>
          )}
          {(reviewed || page.sources) && (
            <div className="mt-6 space-y-2 text-sm text-[#6E5F47]/85 leading-relaxed">
              <ReviewedBy lang={page.lang} />
              {page.sources && (
                <p>
                  {ui.sources}{' '}
                  {page.sources.map((source, index) => (
                    <span key={source.href}>
                      {index > 0 && '; '}
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#5c4f3b]"
                      >
                        {source.label}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </div>
  );
}
