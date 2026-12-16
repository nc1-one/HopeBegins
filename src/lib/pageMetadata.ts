import type { Metadata } from 'next';
import type { FeelingLang } from './feelingPages';
import { LANG_INFO } from './i18n';
import { brandName } from './brand';
import { hreflang } from './hreflang';
import { isTwinReady, type TaglishTwin } from './taglishTwins';

const ENGLISH_IMAGE = {
  url: '/og/hopebegins.jpg',
  alt: 'Not okay today? HopeBegins',
};

/**
 * The link preview for a page without a picture of its own: "Not okay
 * today?" in the page's language, over the home page's photo for that part
 * of the world. Taglish pages share the English card, as the Taglish home's
 * first screen is in English.
 */
const DEFAULT_IMAGES: Record<FeelingLang, { url: string; alt: string }> = {
  en: ENGLISH_IMAGE,
  tl: ENGLISH_IMAGE,
  fr: {
    url: '/og/hopebegins-fr.jpg',
    alt: 'Ça ne va pas aujourd’hui ? HopeBegins',
  },
  de: { url: '/og/hopebegins-de.jpg', alt: 'Heute nicht okay? HopeBegins' },
  es: { url: '/og/hopebegins-es.jpg', alt: '¿No estás bien hoy? HopeBegins' },
  ko: { url: '/og/hopebegins-ko.jpg', alt: '오늘 괜찮지 않나요? HopeBegins' },
};

/**
 * Google shows about 600 pixels of a title, some 60 letters, or 30 Korean
 * syllables, which are twice as wide.
 */
const TITLE_ROOM = 60;
const titleWidth = (text: string) =>
  [...text].reduce(
    (width, char) =>
      width + (/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/.test(char) ? 2 : 1),
    0
  );

/**
 * A page's title as search results and link previews show it: with
 * " | HopeBegins" at the end when there is room for it, and without when
 * the title already names HopeBegins or the ending would only be cut off
 * (the site's name shows above each result anyway).
 */
export function siteTitle(title: string) {
  const withName = `${title} | HopeBegins`;
  return title.includes('HopeBegins') || titleWidth(withName) > TITLE_ROOM
    ? title
    : withName;
}

/**
 * Title, description, keywords, canonical address and link preview for a
 * page. A page's openGraph and twitter settings replace the root ones
 * entirely, so every page sets its image here instead of relying on the
 * root layout. `path` is the page's own address, such as '/action-plan'; it
 * tells Google which URL is the main one when the page is reachable at more
 * than one. `lang` is the language the page is written in, for the preview,
 * and `languages` names the page's versions in each language (hreflang).
 */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  {
    image,
    keywords,
    lang = 'en',
    languages,
  }: {
    image?: { url: string; alt: string };
    /** Words people search for that the page answers. */
    keywords?: string[];
    lang?: FeelingLang;
    languages?: Record<string, string>;
  } = {}
): Metadata {
  const shareTitle = siteTitle(title);
  const shareImage = image ?? DEFAULT_IMAGES[lang];
  return {
    // The root layout adds " | HopeBegins"; absolute leaves it off.
    title: shareTitle === title ? { absolute: title } : title,
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: path, ...(languages && { languages }) },
    openGraph: {
      type: 'website',
      siteName: brandName(lang),
      locale: LANG_INFO[lang].ogLocale,
      url: path,
      title: shareTitle,
      description,
      images: [{ ...shareImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: [shareImage.url],
    },
  };
}

/**
 * Metadata for a core page's Taglish address. Until the team writes its
 * search lines in taglishTwins.ts, the tab shows the page's own Taglish
 * heading and the page stays out of search results.
 */
export function twinMetadata(
  twin: TaglishTwin,
  heading: { title: string; description: string },
  image?: { url: string; alt: string }
): Metadata {
  return {
    ...pageMetadata(
      twin.tl,
      twin.title ?? heading.title,
      twin.description ?? heading.description,
      {
        image,
        keywords: twin.keywords.length ? twin.keywords : undefined,
        lang: 'tl',
        languages: hreflang(twin.en),
      }
    ),
    ...(!isTwinReady(twin) && { robots: { index: false } }),
  };
}
