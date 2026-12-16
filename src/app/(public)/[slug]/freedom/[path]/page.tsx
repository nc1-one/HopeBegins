import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { FreedomPathView } from '@/components/freedom/FreedomPathView';
import { INTL_LANGS, isIntlLang, withLocale } from '@/lib/i18n';
import { INTL_META } from '@/lib/intlMeta';
import {
  FREEDOM_PATH,
  FREEDOM_SLUGS,
  freedomPathOf,
  freedomPathText,
  getFreedomPath,
  isFreedomSlug,
} from '@/lib/freedom';

// A Freedom path in French, German, Spanish and Korean: /fr/freedom/anxiety.
export const dynamicParams = false;
export const generateStaticParams = () =>
  INTL_LANGS.flatMap((slug) => FREEDOM_SLUGS.map((path) => ({ slug, path })));

type Props = { params: Promise<{ slug: string; path: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: lang, path: slug } = await params;
  if (!isIntlLang(lang) || !isFreedomSlug(slug)) return {};
  const path = getFreedomPath(slug, lang);
  const url = freedomPathOf(slug);
  // The link preview is the path's card with its words in this language.
  return pageMetadata(
    withLocale(lang, url),
    path.metaTitle,
    path.metaDescription,
    {
      lang,
      keywords: path.keywords,
      languages: hreflang(url),
      image: { url: `/og/freedom-${slug}-${lang}.jpg`, alt: path.name },
    }
  );
}

export default async function FreedomPathPage({ params }: Props) {
  const { slug: lang, path: slug } = await params;
  if (!isIntlLang(lang) || !isFreedomSlug(slug)) notFound();
  const path = getFreedomPath(slug, lang);
  return (
    <>
      <PageJsonLd
        path={withLocale(lang, freedomPathOf(slug))}
        name={path.metaTitle}
        description={path.metaDescription}
        lang={lang}
        image={`/og/freedom-${slug}-${lang}.jpg`}
        crumb={path.name}
        trail={[
          {
            name: INTL_META[FREEDOM_PATH][lang].crumb,
            path: withLocale(lang, FREEDOM_PATH),
          },
        ]}
        translationOf={freedomPathOf(slug)}
      />
      <FreedomPathView slug={slug} text={freedomPathText(slug, [lang])} />
    </>
  );
}
