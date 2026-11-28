import { IntlPageJsonLd } from '@/components/layout/IntlPageJsonLd';
import {
  intlLang,
  intlPageMetadata,
  intlParams,
  type IntlParams,
} from '@/lib/intlMetadata';
import { Kwentuhan } from '../../kwentuhan/Kwentuhan';

// /kwentuhan in French, German, Spanish and Korean: /fr/kwentuhan and so on.
export const dynamicParams = false;
export const generateStaticParams = intlParams;
export const generateMetadata = intlPageMetadata('/kwentuhan');

export default async function Page(props: IntlParams) {
  const lang = await intlLang(props);
  return (
    <>
      <IntlPageJsonLd lang={lang} page="/kwentuhan" />
      <Kwentuhan />
    </>
  );
}
