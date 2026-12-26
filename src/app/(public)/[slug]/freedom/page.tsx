import type { Metadata } from 'next';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { FreedomHub } from '@/components/freedom/FreedomCards';
import { FREEDOM_PATH } from '@/lib/freedom';
import { withLocale, type IntlLang } from '@/lib/i18n';
import { INTL_META } from '@/lib/intlMeta';
import { pageMetadata } from '@/lib/pageMetadata';
import {
  hreflang,
  intlLang,
  intlParams,
  type IntlParams,
} from '@/lib/intlMetadata';

// /freedom in French, German, Spanish and Korean: /fr/freedom and so on.
export const dynamicParams = false;
export const generateStaticParams = intlParams;

/** The link preview, with the words in the page's own language. */
const CARD_ALT: Record<IntlLang, string> = {
  fr: 'Liberté : 21 jours, quelques minutes par jour',
  de: 'Freiheit: 21 Tage, ein paar Minuten am Tag',
  es: 'Libertad: 21 días, unos minutos al día',
  ko: '자유: 21일, 하루 몇 분',
};
const card = (lang: IntlLang) => `/og/freedom-${lang}.jpg`;

export async function generateMetadata(props: IntlParams): Promise<Metadata> {
  const lang = await intlLang(props);
  const meta = INTL_META[FREEDOM_PATH][lang];
  return pageMetadata(
    withLocale(lang, FREEDOM_PATH),
    meta.title,
    meta.description,
    {
      lang,
      keywords: meta.keywords,
      languages: hreflang(FREEDOM_PATH),
      image: { url: card(lang), alt: CARD_ALT[lang] },
    }
  );
}

export default async function Page(props: IntlParams) {
  const lang = await intlLang(props);
  const meta = INTL_META[FREEDOM_PATH][lang];
  return (
    <>
      <PageJsonLd
        path={withLocale(lang, FREEDOM_PATH)}
        name={meta.title}
        description={meta.description}
        lang={lang}
        image={card(lang)}
        crumb={meta.crumb}
        translationOf={FREEDOM_PATH}
      />
      <FreedomHub />
    </>
  );
}
