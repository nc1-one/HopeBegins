import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEVOTIONALS } from '@/lib/devotions';
import { INTL_LANGS, isIntlLang } from '@/lib/i18n';
import {
  DevotionDayView,
  devotionDayMetadata,
} from '../../../../devotions/DevotionViews';

type Props = { params: Promise<{ slug: string; plan: string; day: string }> };

// A devotional's day in French, German, Spanish and Korean:
// /fr/devotions/luke/3.
export const dynamicParams = false;
export const generateStaticParams = () =>
  INTL_LANGS.flatMap((slug) =>
    DEVOTIONALS.flatMap((devotional) =>
      devotional.days.map((entry) => ({
        slug,
        plan: devotional.slug,
        day: String(entry.day),
      }))
    )
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, plan, day } = await params;
  return isIntlLang(slug) ? devotionDayMetadata(slug, plan, Number(day)) : {};
}

export default async function Page({ params }: Props) {
  const { slug, plan, day } = await params;
  if (!isIntlLang(slug)) notFound();
  return <DevotionDayView lang={slug} slug={plan} day={Number(day)} />;
}
