import type { Lang } from './i18n';

/**
 * What HopeBegins is called wherever it names itself: browser tabs and
 * search results for the home pages, link previews, the home-screen app and
 * the footer. "HopeBegins - Free Mental Health Support", with the second
 * half in the reader's language. It says what the site is for everyone;
 * the faith HopeBegins works from is told where people read about us.
 */
export const BRAND_LINE: Record<Lang, string> = {
  en: 'Free Mental Health Support',
  tl: 'Free Mental Health Support',
  fr: 'Soutien gratuit en santé mentale',
  de: 'Kostenlose Hilfe für die psychische Gesundheit',
  es: 'Apoyo gratuito en salud mental',
  ko: '무료 마음 건강 지원',
};

/** "HopeBegins - Free Mental Health Support", in the reader's language. */
export const brandName = (lang: Lang = 'en') =>
  `HopeBegins - ${BRAND_LINE[lang]}`;
