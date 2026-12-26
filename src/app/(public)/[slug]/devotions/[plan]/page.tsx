import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEVOTIONALS } from '@/lib/devotions';
import { INTL_LANGS, isIntlLang } from '@/lib/i18n';
import {
  DevotionalOverview,
  devotionalMetadata,
} from '../../../devotions/DevotionViews';

type Props = { params: Promise<{ slug: string; plan: string }> };

// A devotional in French, German, Spanish and Korean: /fr/devotions/luke.
export const dynamicParams = false;
export const generateStaticParams = () =>
  INTL_LANGS.flatMap((slug) =>
    DEVOTIONALS.map((devotional) => ({ slug, plan: devotional.slug }))
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, plan } = await params;
  return isIntlLang(slug) ? devotionalMetadata(slug, plan) : {};
}

export default async function Page({ params }: Props) {
  const { slug, plan } = await params;
  if (!isIntlLang(slug)) notFound();
  return <DevotionalOverview lang={slug} slug={plan} />;
}
