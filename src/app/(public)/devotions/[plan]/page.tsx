import type { Metadata } from 'next';
import { DEVOTIONALS } from '@/lib/devotions';
import { DevotionalOverview, devotionalMetadata } from '../DevotionViews';

type Props = { params: Promise<{ plan: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  DEVOTIONALS.map((devotional) => ({ plan: devotional.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return devotionalMetadata('en', (await params).plan);
}

export default async function DevotionalPage({ params }: Props) {
  return <DevotionalOverview lang="en" slug={(await params).plan} />;
}
