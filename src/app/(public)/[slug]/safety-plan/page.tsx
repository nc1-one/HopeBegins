import { IntlPageJsonLd } from '@/components/layout/IntlPageJsonLd';
import {
  intlLang,
  intlPageMetadata,
  intlParams,
  type IntlParams,
} from '@/lib/intlMetadata';
import { SafetyPlanPage } from '../../safety-plan/SafetyPlanPage';

// /safety-plan in French, German, Spanish and Korean: /fr/safety-plan and so on.
export const dynamicParams = false;
export const generateStaticParams = intlParams;
export const generateMetadata = intlPageMetadata('/safety-plan');

export default async function Page(props: IntlParams) {
  const lang = await intlLang(props);
  return (
    <>
      <IntlPageJsonLd lang={lang} page="/safety-plan" />
      <SafetyPlanPage />
    </>
  );
}
