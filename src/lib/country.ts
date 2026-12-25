'use client';

import { useSyncExternalStore } from 'react';
import { detectCountry } from './detectLocale';
import { COUNTRY_HELP } from './helplines';
import { LANG_INFO, type Lang } from './i18n';

/**
 * The country whose helplines to show: the one the visitor picked on the
 * help page, or else the one their phone's time zone is in (see
 * useCountry). Remembered in this browser only.
 */
const KEY = 'hopebegins.country';
const CHANGE_EVENT = 'hopebegins-country-change';

let memory: string | null = null;

function savedCountry(): string | null {
  try {
    const saved = localStorage.getItem(KEY);
    return saved && saved in COUNTRY_HELP ? saved : null;
  } catch {
    return memory;
  }
}

// "" means the phone doesn't say where it is.
const UNKNOWN = '';
let detected: string | undefined;
function phoneCountry() {
  detected ??= detectCountry() ?? UNKNOWN;
  return detected;
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/**
 * The country whose lines a page shows. Where the visitor is wins: the
 * country picked on the help page, or else the one their phone's time zone
 * is in. A Korean page read in Manila shows the Philippines' lines, and an
 * English page read in Seoul shows Korea's. A phone in a country the site
 * has no lines for gives ELSEWHERE, which isn't in COUNTRY_HELP, so the page
 * shows Find A Helpline: another country's number is no use there.
 *
 * When the phone doesn't say where it is, the page language's usual country
 * (LANG_INFO): the Philippines for English and Taglish, France, Germany,
 * Mexico and Korea for the others. That is also the answer on the server,
 * before the phone is asked.
 */
export function useCountry(lang: Lang): string {
  return useSyncExternalStore(
    subscribe,
    () => savedCountry() ?? (phoneCountry() || LANG_INFO[lang].country),
    () => LANG_INFO[lang].country
  );
}

export function setCountry(code: string) {
  memory = code;
  try {
    localStorage.setItem(KEY, code);
  } catch {
    // Storage blocked: keep the choice in memory for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
