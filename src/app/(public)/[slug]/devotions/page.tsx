import type { Metadata } from 'next';
import { intlLang, intlParams, type IntlParams } from '@/lib/intlMetadata';
import {
  DevotionsList,
  devotionsMetadata,
} from '../../devotions/DevotionViews';

// /devotions in French, German, Spanish and Korean: /fr/devotions and so on.
export const dynamicParams = false;
export const generateStaticParams = intlParams;

export async function generateMetadata(props: IntlParams): Promise<Metadata> {
  return devotionsMetadata(await intlLang(props));
}

export default async function Page(props: IntlParams) {
  return <DevotionsList lang={await intlLang(props)} />;
}
