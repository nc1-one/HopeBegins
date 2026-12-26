/**
 * Free crisis and listening lines by country, for the country the visitor's
 * phone is in (see detectLocale.ts). Each country leads with its national
 * crisis line: the one its government or health service names for a crisis
 * or for thoughts of suicide. Only official lines: each is run or named by
 * a government or health ministry, and `source` is the ministry's or the
 * service's own page, checked on the date below. Dial-test from a local
 * phone before relying on a number, and recheck yearly. This is the one
 * copy: the backend reads it from /helplines.json for its emails
 * (src/app/helplines.json/route.ts).
 *
 * Visitors anywhere else are sent to Find A Helpline (findahelpline.com),
 * the directory the International Association for Suicide Prevention points
 * to, with their local emergency number.
 */

export const HELPLINES_CHECKED = '2026-11-30';

/** The directory IASP points to, for countries not listed here. */
export const FIND_A_HELPLINE = 'https://findahelpline.com';

export interface HelpLine {
  /** The line's own name, as the service writes it. */
  name: string;
  /** The number as people there write it. */
  number: string;
  /** For tel: links. */
  tel: string;
  /** Other numbers for the same line, such as one per mobile network. */
  also?: { number: string; tel: string; label?: string }[];
  /** Open 24 hours, every day. */
  allDay: boolean;
  /** When allDay is false: opening hours, in English. */
  hours?: string;
  kind: 'crisis' | 'listening';
  /** Free to call. Lines that may cost a call are marked false. */
  free: boolean;
  /** Chat or text on the service's own channel. */
  chat?: string;
  /** The service's or ministry's own page that confirms the number. */
  source: string;
}

export interface CountryHelp {
  code: string;
  /** Police and ambulance, in immediate danger. */
  emergency: string;
  /** The crisis line first. */
  lines: HelpLine[];
}

const allDayCrisis = { allDay: true, kind: 'crisis', free: true } as const;

export const COUNTRY_HELP: Record<string, CountryHelp> = {
  PH: {
    code: 'PH',
    emergency: '911',
    lines: [
      {
        // The mobile numbers are charged as normal calls.
        name: 'NCMH Crisis Hotline',
        number: '1553',
        tel: '1553',
        also: [
          { number: '0917 899 8727', tel: '+639178998727', label: 'Globe/TM' },
          { number: '0966 351 4518', tel: '+639663514518', label: 'Globe/TM' },
          { number: '0919 057 1553', tel: '+639190571553', label: 'Smart/TNT' },
          { number: '1800 1888 1553', tel: '180018881553' },
        ],
        ...allDayCrisis,
        source: 'https://ncmh.gov.ph/contact-us/',
      },
    ],
  },
  US: {
    code: 'US',
    emergency: '911',
    lines: [
      {
        // In Spanish too: press 2, or text AYUDA to 988.
        name: '988 Suicide & Crisis Lifeline',
        number: '988',
        tel: '988',
        ...allDayCrisis,
        chat: 'https://chat.988lifeline.org/',
        source: 'https://988lifeline.org/',
      },
    ],
  },
  CA: {
    code: 'CA',
    emergency: '911',
    lines: [
      {
        name: '9-8-8: Suicide Crisis Helpline',
        number: '988',
        tel: '988',
        ...allDayCrisis,
        chat: 'sms:988',
        source: 'https://988.ca/',
      },
    ],
  },
  GB: {
    code: 'GB',
    emergency: '999',
    lines: [
      {
        // The NHS's route for a mental health crisis in England, Scotland
        // (NHS 24) and Wales. Not every area numbers the option 2, so the
        // name says to choose it rather than which key to press.
        name: 'NHS 111, choose the mental health option',
        number: '111',
        tel: '111',
        ...allDayCrisis,
        source:
          'https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/',
      },
      {
        // The one free 24/7 line for all of the UK, Northern Ireland too.
        name: 'Samaritans',
        number: '116 123',
        tel: '116123',
        ...allDayCrisis,
        source: 'https://www.samaritans.org/how-we-can-help/contact-samaritan/',
      },
      {
        // 111 isn't the route in Northern Ireland; nidirect names Lifeline.
        name: 'Lifeline (Northern Ireland)',
        number: '0808 808 8000',
        tel: '+448088088000',
        ...allDayCrisis,
        source: 'https://www.nidirect.gov.uk/contacts/lifeline',
      },
    ],
  },
  IE: {
    code: 'IE',
    emergency: '112',
    lines: [
      {
        // Ireland has no state-run crisis line; the HSE names Samaritans
        // first, then Pieta, for thoughts of suicide.
        name: 'Samaritans',
        number: '116 123',
        tel: '116123',
        ...allDayCrisis,
        source: 'https://www2.hse.ie/mental-health/services-support/suicide/',
      },
      {
        // Irish 1800 numbers only work dialled from within Ireland.
        name: 'Pieta 24-Hour Crisis Helpline',
        number: '1800 247 247',
        tel: '1800247247',
        ...allDayCrisis,
        source: 'https://www.pieta.ie/',
      },
    ],
  },
  AU: {
    code: 'AU',
    emergency: '000',
    lines: [
      {
        // Free from mobiles; landlines may pay their usual rate. Text 0477
        // 13 11 14. healthdirect (government-funded) names it for a crisis.
        name: 'Lifeline',
        number: '13 11 14',
        tel: '131114',
        ...allDayCrisis,
        chat: 'https://www.lifeline.org.au/crisis-chat/',
        source: 'https://www.healthdirect.gov.au/mental-health-helplines',
      },
    ],
  },
  NZ: {
    code: 'NZ',
    emergency: '111',
    lines: [
      {
        name: '1737 Need to talk?',
        number: '1737',
        tel: '1737',
        // For phones that can't dial short numbers.
        also: [{ number: '0800 1737 1737', tel: '+6480017371737' }],
        ...allDayCrisis,
        chat: 'sms:1737',
        source:
          'https://www.healthnz.govt.nz/health-topics/mental-health/where-to-get-help',
      },
      {
        name: 'Depression Helpline',
        number: '0800 111 757',
        tel: '+64800111757',
        allDay: true,
        kind: 'listening',
        free: true,
        chat: 'sms:4202',
        source: 'https://depression.org.nz/get-help/',
      },
    ],
  },
  SG: {
    code: 'SG',
    emergency: '995',
    lines: [
      {
        name: 'Samaritans of Singapore (SOS)',
        number: '1767',
        tel: '1767',
        ...allDayCrisis,
        chat: 'https://wa.me/6591511767',
        source:
          'https://www.moh.gov.sg/seeking-healthcare/find-a-facility-or-service/mental-health-services/',
      },
      {
        // Singapore's national mental health helpline, from MOH, since June
        // 2025. No official page says calls are free.
        name: 'national mindline 1771',
        number: '1771',
        tel: '1771',
        allDay: true,
        kind: 'listening',
        free: false,
        chat: 'https://wa.me/6566691771',
        source:
          'https://www.moh.gov.sg/newsroom/national-mindline-1771-to-provide--round-the-clock-support-for-mental-health/',
      },
    ],
  },
  HK: {
    code: 'HK',
    // https://www.hkengage.gov.hk/en/essentials/basics/emergency-ambulance-services
    emergency: '999',
    lines: [
      {
        // The government's own line, first among its emergency helplines. In
        // 12 languages, Tagalog too, since November 2025:
        // https://www.info.gov.hk/gia/general/202511/04/P2025110400499.htm
        // No official page says calls are free. Checked 25 December 2026.
        name: '18111 Mental Health Support Hotline',
        number: '18111',
        tel: '18111',
        allDay: true,
        kind: 'crisis',
        free: false,
        chat: 'https://wa.me/message/2OWMUU4HTTVQC1?src=qr',
        source:
          'https://www.shallwetalk.hk/en/get-help/mental-health-support-hotline-18111/',
      },
    ],
  },
  JP: {
    code: 'JP',
    // Ambulance and fire; the police are 110:
    // https://www.jnto.go.jp/emergency/eng/mi_guide.html
    emergency: '119',
    lines: [
      {
        // On the health ministry's list of suicide prevention lines, free
        // and open 24 hours. Checked 25 December 2026, like the two below.
        name: 'Yorisoi Hotline',
        number: '0120-279-338',
        tel: '0120279338',
        ...allDayCrisis,
        source:
          'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/jisatsu/soudan_tel.html',
      },
      {
        // The same number's service in other languages, which has its own
        // hours. Which languages are answered depends on the time.
        name: 'Yorisoi Hotline, press 2 for English or Tagalog',
        number: '0120-279-338',
        tel: '0120279338',
        allDay: false,
        hours: 'Every day, 10:00 to 22:00',
        kind: 'crisis',
        free: true,
        source: 'https://www.since2011.net/yorisoi/en/',
      },
      {
        // The ministry gives callers in Fukushima their own number.
        name: 'Yorisoi Hotline (from Fukushima)',
        number: '0120-279-226',
        tel: '0120279226',
        ...allDayCrisis,
        source:
          'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/jisatsu/soudan_tel.html',
      },
    ],
  },
  FR: {
    code: 'FR',
    emergency: '112',
    lines: [
      {
        name: 'Numéro national de prévention du suicide',
        number: '3114',
        tel: '3114',
        ...allDayCrisis,
        // Run for the health ministry.
        source:
          'https://www.sante.fr/le-numero-national-de-prevention-du-suicide-0',
      },
    ],
  },
  BE: {
    code: 'BE',
    emergency: '112',
    lines: [
      {
        name: 'Centre de Prévention du Suicide',
        number: '0800 32 123',
        tel: '+3280032123',
        ...allDayCrisis,
        source:
          'https://centredecrise.be/fr/que-pouvez-vous-faire/prenez-soin-de-vous/lignes-decoute',
      },
      {
        // Flanders' line, in Dutch, named by the Flemish government.
        name: 'Zelfmoordlijn 1813 (in Dutch)',
        number: '1813',
        tel: '1813',
        ...allDayCrisis,
        chat: 'https://www.zelfmoord1813.be/chat',
        source: 'https://www.vlaanderen.be/psychische-gezondheid',
      },
      {
        name: 'Télé-Accueil',
        number: '107',
        tel: '107',
        allDay: true,
        kind: 'listening',
        free: true,
        chat: 'https://tele-accueil.be/quelquun-a-qui-parler#parler-chat',
        source: 'https://tele-accueil.be/quelquun-a-qui-parler',
      },
    ],
  },
  CH: {
    code: 'CH',
    emergency: '144',
    lines: [
      {
        // The conversation is free; phone companies may charge for the
        // call. The Federal Office of Public Health names 143.
        name: 'La Main Tendue / Die Dargebotene Hand',
        number: '143',
        tel: '143',
        allDay: true,
        kind: 'crisis',
        free: false,
        chat: 'https://www.143.ch/fr/chat-suisse-romandie/',
        source: 'https://www.bag.admin.ch/de/suizidpraevention',
      },
    ],
  },
  LU: {
    code: 'LU',
    emergency: '112',
    lines: [
      {
        // Luxembourg has no 24/7 line; this is the one the ministry's
        // suicide prevention site points to. Normal call rates may apply.
        name: 'SOS Détresse',
        number: '45 45 45',
        tel: '+352454545',
        allDay: false,
        hours: 'Every day, 11:00 to 23:00 (Fri and Sat until 3:00)',
        kind: 'crisis',
        free: false,
        source:
          'https://www.prevention-suicide.lu/en/i-need-help/i-am-thinking-of-suicide/',
      },
    ],
  },
  DE: {
    code: 'DE',
    emergency: '112',
    lines: [
      {
        name: 'TelefonSeelsorge',
        number: '0800 111 0 111',
        tel: '+498001110111',
        also: [
          { number: '0800 111 0 222', tel: '+498001110222' },
          { number: '116 123', tel: '116123' },
        ],
        ...allDayCrisis,
        chat: 'https://www.telefonseelsorge.de/chat/',
        // Germany has no state crisis line yet; the federal government
        // names TelefonSeelsorge.
        source:
          'https://www.bundesregierung.de/breg-de/aktuelles/hilfs-und-krisentelefone-2009712',
      },
    ],
  },
  AT: {
    code: 'AT',
    emergency: '144',
    lines: [
      {
        name: 'Telefonseelsorge, Notruf 142',
        number: '142',
        tel: '142',
        ...allDayCrisis,
        chat: 'https://chat.onlineberatung-telefonseelsorge.at/hc/de/p/chat',
        source:
          'https://www.gesundheit.gv.at/leben/suizidpraevention/betroffene/krisentelefonnummern',
      },
      {
        name: 'Ö3-Kummernummer',
        number: '116 123',
        tel: '116123',
        allDay: false,
        hours: 'Every day, 16:00 to 24:00',
        kind: 'listening',
        free: true,
        source:
          'https://www.roteskreuz.at/wien/ich-brauche-hilfe/telefonische-beratung',
      },
    ],
  },
  MX: {
    code: 'MX',
    emergency: '911',
    lines: [
      {
        name: 'Línea de la Vida',
        number: '800 911 2000',
        tel: '+528009112000',
        ...allDayCrisis,
        source:
          'https://www.gob.mx/conasama/articulos/linea-de-la-vida-800-911-2000',
      },
    ],
  },
  CO: {
    code: 'CO',
    emergency: '123',
    lines: [
      {
        // The ministry's national line; some cities and departments, such as
        // Bogotá, answer 106 with their own team.
        name: 'Línea Nacional de Teleorientación en Salud Mental',
        number: '106',
        tel: '106',
        ...allDayCrisis,
        source:
          'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/VS/PP/ET/directorio-salud-mental-prevencion-suicidio-minsalud.pdf',
      },
    ],
  },
  AR: {
    code: 'AR',
    emergency: '911',
    lines: [
      {
        name: 'Línea Nacional de Orientación y Apoyo en la Urgencia de Salud Mental',
        number: '0800 999 0091',
        // Argentine 0800 numbers often don't connect in +54 form.
        tel: '08009990091',
        ...allDayCrisis,
        source: 'https://www.argentina.gob.ar/dispositivo-0800',
      },
    ],
  },
  CL: {
    code: 'CL',
    emergency: '131',
    lines: [
      {
        // From mobiles only. iPhones won't dial * from a link, so the
        // number always shows as text too.
        name: 'Línea de Prevención del Suicidio *4141',
        number: '*4141',
        tel: '*4141',
        ...allDayCrisis,
        source:
          'https://www.minsal.cl/linea-de-atencion-4141-no-estas-solo-no-estas-sola/',
      },
    ],
  },
  PE: {
    code: 'PE',
    emergency: '106',
    lines: [
      {
        name: 'Línea 113 Salud, opción 5 (salud mental)',
        number: '113',
        tel: '113',
        ...allDayCrisis,
        source:
          'https://www.gob.pe/555-linea-113-salud-recibir-orientacion-e-informacion-en-salud',
      },
    ],
  },
  EC: {
    code: 'EC',
    emergency: '911',
    lines: [
      {
        // The ministry's only statement of the hours; recheck yearly. Outside
        // them, 911.
        name: 'Línea 171, opción 6 (salud mental)',
        number: '171',
        tel: '171',
        allDay: false,
        hours: 'Every day, 7:00 to 20:00',
        kind: 'crisis',
        free: true,
        source:
          'https://www.salud.gob.ec/a-traves-de-la-linea-171-msp-ofrece-atencion-en-salud-mental/',
      },
    ],
  },
  ES: {
    code: 'ES',
    emergency: '112',
    lines: [
      {
        name: '024. Línea de atención a la conducta suicida',
        number: '024',
        tel: '024',
        ...allDayCrisis,
        chat: 'https://www2.cruzroja.es/web/cruzroja/chat-linea024',
        source: 'https://www.sanidad.gob.es/linea024/home.htm',
      },
    ],
  },
  KR: {
    code: 'KR',
    emergency: '119',
    lines: [
      {
        name: '자살예방상담전화',
        number: '109',
        tel: '109',
        ...allDayCrisis,
        chat: 'https://www.129.go.kr/etc/madlan',
        source: 'https://www.129.go.kr/109',
      },
      {
        // The Ministry's mental health crisis line, answered day and night
        // by the nearest mental health welfare center. 1577 numbers are
        // charged as normal calls.
        name: '정신건강 위기상담전화',
        number: '1577-0199',
        tel: '15770199',
        allDay: true,
        kind: 'crisis',
        free: false,
        source: 'https://www.mohw.go.kr/menu.es?mid=a10706040100',
      },
    ],
  },
};

/** The free crisis line for a country, if the site has one for it. */
export const crisisLineIn = (country: string | null | undefined) =>
  country
    ? COUNTRY_HELP[country]?.lines.find((line) => line.kind === 'crisis')
    : undefined;
