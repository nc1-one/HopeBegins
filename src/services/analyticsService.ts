import { fetchWithAuth } from './api';
import { config } from '@/config';
import { currentLanguage } from '@/lib/pageLanguage';
import { detectCountry, ELSEWHERE } from '@/lib/detectLocale';

/**
 * Every count carries the language of the page it happened on, after two
 * underscores ("visit_tools__fr"), so the dashboard can show each language.
 * Only the language is sent, never anything about the person.
 */
const withLanguage = (linkName: string) =>
  `${linkName.slice(0, 76)}__${currentLanguage()}`;

/**
 * Where a tool was opened: a feeling page (stage 1), the menu or the home
 * page's "Start my breathing" for returning visitors (2), the plan (3), a
 * tool's own page, such as the game at /laro-muna, or the pages the New Year
 * ads open (/2027 and /hopeful2027).
 */
export type ToolSource =
  | 'feeling'
  | 'menu'
  | 'home'
  | 'plan'
  | 'page'
  | 'checkin'
  | 'freedom'
  | '2027'
  | 'hopeful2027';

const visitKey = (page: string) =>
  `hopebegins.visited.${page}.${currentLanguage()}`;

/**
 * Search engines run the page's scripts too (Googlebot renders the pages it
 * crawls, and Search Console's live test does the same), and those runs
 * aren't people. Neither is a browser driven by automation. Crawlers name
 * themselves with "bot/" and a version (Googlebot/2.1, bingbot/2.0), which
 * a phone's model name doesn't.
 */
const BOT =
  /bot\/|crawler|spider|google-inspectiontool|chrome-lighthouse|headlesschrome/i;
const isBot = () => {
  try {
    return navigator.webdriver === true || BOT.test(navigator.userAgent);
  } catch {
    return false;
  }
};

export const analyticsService = {
  recordClick: async (linkName: string): Promise<void> => {
    if (isBot()) return;
    try {
      await fetchWithAuth(`${config.API_URL}/analytics/click/`, {
        method: 'POST',
        body: JSON.stringify({ link_name: withLanguage(linkName) }),
      });
    } catch (error) {
      console.error(`Failed to record click for ${linkName}:`, error);
    }
  },
  /**
   * Counts a page visit once per browser session, with no cookies or IDs:
   * a reload or coming back to the page in the same session isn't counted
   * again.
   */
  /** Whether this browser session's visit to the page is already counted. */
  visitCounted: (page: string) => {
    try {
      return Boolean(sessionStorage.getItem(visitKey(page)));
    } catch {
      return false;
    }
  },
  recordVisit: (page: string) => {
    const key = visitKey(page);
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      // Storage blocked: count it anyway.
    }
    analyticsService.recordClick(`visit_${page}`);
  },
  /**
   * Counts something seen, such as a word of hope scrolled into view, once
   * per browser session, the way a page visit is counted.
   */
  recordSeen: (name: string) => {
    const key = `hopebegins.seen.${name}.${currentLanguage()}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      // Storage blocked: count it anyway.
    }
    analyticsService.recordClick(name);
  },
  /**
   * Counts a visit's country once per browser session ("country_kr"), by
   * the phone's time zone; "country_other" when it's somewhere the site has
   * no lines for or doesn't say. Nothing else about the person is sent.
   */
  recordCountry: () => {
    const key = 'hopebegins.visited.country';
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      // Storage blocked: count it anyway.
    }
    const country = detectCountry() ?? ELSEWHERE;
    analyticsService.recordClick(
      country === ELSEWHERE
        ? 'country_other'
        : `country_${country.toLowerCase()}`
    );
  },
};
