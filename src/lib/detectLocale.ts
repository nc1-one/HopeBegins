import { LANG_INFO, type Lang } from './i18n';

/*
 * The visitor's language and country, read from the phone's own settings:
 * its languages and its time zone. Nothing is looked up online. Only the
 * country leaves the phone, as one anonymous count per visit
 * (analyticsService.recordCountry) and with an email someone asks for.
 */

const BY_LANGUAGE: Record<string, Lang> = {
  en: 'en',
  fil: 'tl',
  tl: 'tl',
  fr: 'fr',
  de: 'de',
  es: 'es',
  ko: 'ko',
};

// Time zones of the countries with helplines in helplines.ts. A name ending
// in "/" covers every zone under it. List every zone a country's line
// serves, under the older names browsers still use too (Chrome says
// "America/Indianapolis"): a place that isn't here gets Find A Helpline.
const ZONES: Record<string, string[]> = {
  PH: ['Asia/Manila'],
  US: [
    'America/New_York',
    'America/Detroit',
    'America/Kentucky/',
    'America/Louisville',
    'America/Indiana/',
    'America/Indianapolis',
    'America/Chicago',
    'America/Menominee',
    'America/North_Dakota/',
    'America/Denver',
    'America/Boise',
    'America/Phoenix',
    'America/Los_Angeles',
    'America/Anchorage',
    'America/Juneau',
    'America/Sitka',
    'America/Metlakatla',
    'America/Yakutat',
    'America/Nome',
    'America/Adak',
    'Pacific/Honolulu',
    // 988 covers the five territories too:
    // https://gbhwc.guam.gov/services/988-lifeline
    'America/Puerto_Rico',
    'America/St_Thomas',
    'Pacific/Guam',
    'Pacific/Saipan',
    'Pacific/Pago_Pago',
  ],
  CA: [
    'America/Toronto',
    'America/Montreal',
    'America/Vancouver',
    'America/Edmonton',
    'America/Winnipeg',
    'America/Regina',
    'America/Halifax',
    'America/St_Johns',
    'America/Moncton',
    'America/Whitehorse',
    'America/Yellowknife',
    'America/Iqaluit',
    'America/Atikokan',
    'America/Coral_Harbour',
    'America/Blanc-Sablon',
    'America/Cambridge_Bay',
    'America/Creston',
    'America/Dawson',
    'America/Dawson_Creek',
    'America/Fort_Nelson',
    'America/Glace_Bay',
    'America/Goose_Bay',
    'America/Inuvik',
    'America/Rankin_Inlet',
    'America/Resolute',
    'America/Swift_Current',
  ],
  GB: ['Europe/London'],
  IE: ['Europe/Dublin'],
  AU: ['Australia/', 'Antarctica/Macquarie'],
  NZ: ['Pacific/Auckland', 'Pacific/Chatham'],
  SG: ['Asia/Singapore'],
  HK: ['Asia/Hong_Kong'],
  JP: ['Asia/Tokyo'],
  FR: [
    'Europe/Paris',
    // 3114 is for the overseas departments too: https://3114.fr/
    'America/Guadeloupe',
    'America/Martinique',
    'America/Cayenne',
    'Indian/Reunion',
    'Indian/Mayotte',
  ],
  BE: ['Europe/Brussels'],
  CH: ['Europe/Zurich'],
  LU: ['Europe/Luxembourg'],
  DE: ['Europe/Berlin', 'Europe/Busingen'],
  AT: ['Europe/Vienna'],
  ES: ['Europe/Madrid', 'Africa/Ceuta', 'Atlantic/Canary'],
  MX: [
    'America/Mexico_City',
    'America/Cancun',
    'America/Merida',
    'America/Monterrey',
    'America/Matamoros',
    'America/Chihuahua',
    'America/Ciudad_Juarez',
    'America/Ojinaga',
    'America/Mazatlan',
    'America/Bahia_Banderas',
    'America/Hermosillo',
    'America/Tijuana',
  ],
  CO: ['America/Bogota'],
  AR: [
    'America/Argentina/',
    'America/Buenos_Aires',
    'America/Catamarca',
    'America/Cordoba',
    'America/Jujuy',
    'America/Mendoza',
  ],
  CL: [
    'America/Santiago',
    'America/Punta_Arenas',
    'America/Coyhaique',
    'Pacific/Easter',
  ],
  PE: ['America/Lima'],
  EC: ['America/Guayaquil', 'Pacific/Galapagos'],
  KR: ['Asia/Seoul'],
};

/** For a phone in a language the site doesn't speak: the country's language. */
const LANG_BY_COUNTRY: Record<string, Lang> = {
  FR: 'fr',
  BE: 'fr',
  LU: 'fr',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  ES: 'es',
  MX: 'es',
  CO: 'es',
  AR: 'es',
  CL: 'es',
  PE: 'es',
  EC: 'es',
  KR: 'ko',
};

function phoneLanguages(): readonly string[] {
  if (typeof navigator === 'undefined') return [];
  return navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
}

/**
 * The phone is somewhere the site has no helplines for. The code Unicode
 * gives an unknown region, so it can be sent wherever a country is.
 */
export const ELSEWHERE = 'ZZ';

function phoneZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  } catch {
    return '';
  }
}

/** The country with helplines that a time zone is in. */
const countryOfZone = (zone: string) =>
  Object.keys(ZONES).find((country) =>
    ZONES[country].some((name) =>
      name.endsWith('/') ? zone.startsWith(name) : zone === name
    )
  );

/** The country with helplines in the phone's language setting ("es-MX"). */
function countryOfLanguage(): string | undefined {
  for (const tag of phoneLanguages()) {
    const region = tag.split('-')[1]?.toUpperCase();
    if (region && region in ZONES) return region;
  }
  return undefined;
}

// "Asia/Dubai" names a place. "UTC" and "Etc/GMT+8" don't.
const namesPlace = (zone: string) =>
  zone.includes('/') && !zone.startsWith('Etc/');

/**
 * The country the phone is in, by its time zone, or ELSEWHERE when that zone
 * is somewhere the site has no helplines for. The language setting never
 * overrules the zone: phones everywhere are set to "en-US". It counts only
 * when the zone names no place. Undefined when neither says.
 */
export function detectCountry(): string | undefined {
  const zone = phoneZone();
  return (
    countryOfZone(zone) ?? (namesPlace(zone) ? ELSEWHERE : countryOfLanguage())
  );
}

/**
 * The first language the phone is set to that the site speaks. A phone set
 * only to other languages gets its country's language, or English.
 */
export function detectLanguage(): Lang {
  for (const tag of phoneLanguages()) {
    const lang = BY_LANGUAGE[tag.toLowerCase().split('-')[0]];
    if (lang) return lang;
  }
  const country = countryOfZone(phoneZone()) ?? countryOfLanguage();
  return LANG_BY_COUNTRY[country ?? ''] ?? 'en';
}

/** The country to assume for a language before the phone is asked. */
export const defaultCountry = (lang: Lang) => LANG_INFO[lang].country;
