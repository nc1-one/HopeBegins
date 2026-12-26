import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { FreedomPathView } from '@/components/freedom/FreedomPathView';
import {
  FREEDOM_PATH,
  FREEDOM_SLUGS,
  freedomPathOf,
  freedomPathText,
  getFreedomPath,
  isFreedomSlug,
} from '@/lib/freedom';

export const dynamicParams = false;

export function generateStaticParams() {
  return FREEDOM_SLUGS.map((path) => ({ path }));
}

type Props = { params: Promise<{ path: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path: slug } = await params;
  if (!isFreedomSlug(slug)) return {};
  const path = getFreedomPath(slug);
  const url = freedomPathOf(slug);
  return pageMetadata(url, path.metaTitle, path.metaDescription, {
    image: { url: `/og/freedom-${slug}.jpg`, alt: path.name },
    keywords: path.keywords,
    languages: hreflang(url),
  });
}

export default async function FreedomPathPage({ params }: Props) {
  const { path: slug } = await params;
  if (!isFreedomSlug(slug)) notFound();
  const path = getFreedomPath(slug);
  return (
    <>
      <PageJsonLd
        path={freedomPathOf(slug)}
        name={path.metaTitle}
        description={path.metaDescription}
        lang="en"
        image={`/og/freedom-${slug}.jpg`}
        crumb={path.name}
        trail={[{ name: 'Freedom', path: FREEDOM_PATH }]}
      />
      <FreedomPathView slug={slug} text={freedomPathText(slug, ['en', 'tl'])} />
    </>
  );
}
