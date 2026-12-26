import type { Metadata } from 'next';
import { DEVOTIONALS } from '@/lib/devotions';
import { DevotionDayView, devotionDayMetadata } from '../../DevotionViews';

type Props = { params: Promise<{ plan: string; day: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  DEVOTIONALS.flatMap((devotional) =>
    devotional.days.map((entry) => ({
      plan: devotional.slug,
      day: String(entry.day),
    }))
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { plan, day } = await params;
  return devotionDayMetadata('en', plan, Number(day));
}

export default async function DevotionDayPage({ params }: Props) {
  const { plan, day } = await params;
  return <DevotionDayView lang="en" slug={plan} day={Number(day)} />;
}
