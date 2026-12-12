import { feelingPages } from '@/lib/feelingPages';
import { isIntlLang } from '@/lib/i18n';
import { intlFeelingPages } from '@/lib/intl';
import type { FooterFeeling, HomeFeeling } from './FooterContent';

/**
 * Every feeling page's address and short label, for the footer's quiet
 * row. The pages themselves stay on the server: only these are passed on.
 */
export function footerFeelings(): {
  intlFeelings: FooterFeeling[];
  homeFeelings: HomeFeeling[];
} {
  return {
    intlFeelings: intlFeelingPages.flatMap((page) =>
      isIntlLang(page.lang)
        ? [{ lang: page.lang, slug: page.slug, label: page.label }]
        : []
    ),
    homeFeelings: feelingPages.map((page) => ({
      lang: page.lang,
      slug: page.slug,
      label: page.label,
    })),
  };
}
