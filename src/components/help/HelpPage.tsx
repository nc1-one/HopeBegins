'use client';

import { ArrowRight } from 'lucide-react';
import Link from '@/components/ui/LocalLink';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { CrisisSentence } from '@/components/help/Crisis';
import { setCountry, useCountry } from '@/lib/country';
import {
  COUNTRY_HELP,
  FIND_A_HELPLINE,
  HELPLINES_CHECKED,
  type HelpLine,
} from '@/lib/helplines';
import { LANG_INFO, type Lang, type PerLang } from '@/lib/i18n';
import { analyticsService } from '@/services/analyticsService';

const copy: PerLang<{
  title: string;
  intro: string;
  country: string;
  pick: string;
  crisisHeading: string;
  listeningHeading: string;
  allDay: string;
  hours: string;
  free: string;
  emergency: (n: string) => string;
  safetyPlanTitle: string;
  safetyPlanNote: string;
  elsewhere: string;
  chat: string;
  moreHeading: string;
  ecoach?: string;
  aiTitle: string;
  aiText: string;
  prayerTitle: string;
  checked: (date: string) => string;
}> = {
  en: {
    title: 'Someone to talk to, free',
    intro:
      "Free lines where a real person listens. If the country isn't yours, pick yours.",
    country: 'Country',
    pick: 'Pick a country',
    crisisHeading: 'If you are in crisis',
    listeningHeading: 'If you need someone to listen',
    allDay: 'Open 24/7',
    hours: 'Hours:',
    free: 'Free',
    emergency: (n) => `In immediate danger, call ${n}.`,
    safetyPlanTitle: 'Make your safety plan',
    safetyPlanNote: 'Six steps for hard moments, saved on your phone.',
    elsewhere: 'Your country not here? Find a free helpline:',
    chat: 'Chat or text',
    moreHeading: 'More ways to talk',
    ecoach: 'Message an e-coach on Messenger',
    aiTitle: 'Talk to Hope AI',
    aiText:
      "An AI assistant you can message any time. It can't counsel you or help in an emergency.",
    prayerTitle: 'Ask someone to pray for you',
    checked: (date) => `Numbers checked on ${date}.`,
  },
  tl: {
    title: 'May makakausap ka, libre',
    intro:
      'Mga libreng linya kung saan may totoong taong nakikinig. Kung hindi ito ang bansa mo, piliin ang sa iyo.',
    country: 'Bansa',
    pick: 'Pumili ng bansa',
    crisisHeading: 'Kung nasa crisis ka',
    listeningHeading: 'Kung kailangan mo ng makikinig',
    allDay: 'Bukas 24/7',
    hours: 'Oras:',
    free: 'Libre',
    emergency: (n) => `Kung nasa panganib ka ngayon, tumawag sa ${n}.`,
    safetyPlanTitle: 'Gumawa ng safety plan mo',
    safetyPlanNote:
      'Anim na hakbang para sa mabibigat na sandali, naka-save sa phone mo.',
    elsewhere: 'Wala rito ang bansa mo? Maghanap ng libreng helpline:',
    chat: 'Mag-chat o mag-text',
    moreHeading: 'Iba pang puwedeng kausapin',
    ecoach: 'Mag-message sa isang e-coach sa Messenger',
    aiTitle: 'Kausapin si Hope AI',
    aiText:
      'AI assistant na puwede mong i-message anumang oras. Hindi siya makakapag-counsel o makakatulong sa emergency.',
    prayerTitle: 'Magpadasal',
    checked: (date) => `Huling sinuri ang mga numero noong ${date}.`,
  },
  fr: {
    title: 'Quelqu’un à qui parler, gratuitement',
    intro:
      'Des lignes gratuites où une vraie personne t’écoute. Si ce n’est pas ton pays, choisis le tien.',
    country: 'Pays',
    pick: 'Choisis un pays',
    crisisHeading: 'En cas de crise',
    listeningHeading: 'Si tu as besoin qu’on t’écoute',
    allDay: 'Ouvert 24h/24, 7j/7',
    hours: 'Horaires :',
    free: 'Gratuit',
    emergency: (n) => `En cas de danger immédiat, appelle le ${n}.`,
    safetyPlanTitle: 'Fais ton plan de sécurité',
    safetyPlanNote:
      'Six étapes pour les moments difficiles, gardées sur ton téléphone.',
    elsewhere: 'Ton pays n’est pas là ? Trouve une ligne d’écoute gratuite :',
    chat: 'Discuter ou écrire',
    moreHeading: 'D’autres façons de parler',
    aiTitle: 'Parler à Hope AI',
    aiText:
      'Un assistant IA à qui écrire à toute heure. Il ne peut pas t’accompagner comme un thérapeute ni t’aider en cas d’urgence.',
    prayerTitle: 'Demander qu’on prie pour toi',
    checked: (date) => `Numéros vérifiés le ${date}.`,
  },
  de: {
    title: 'Jemand zum Reden, kostenlos',
    intro:
      'Kostenlose Hilfetelefone, bei denen ein echter Mensch zuhört. Ist das nicht dein Land, wähl deins aus.',
    country: 'Land',
    pick: 'Land wählen',
    crisisHeading: 'Wenn du in einer Krise bist',
    listeningHeading: 'Wenn du jemanden zum Zuhören brauchst',
    allDay: 'Rund um die Uhr erreichbar',
    hours: 'Erreichbar:',
    free: 'Kostenlos',
    emergency: (n) => `Bei akuter Gefahr ruf die ${n} an.`,
    safetyPlanTitle: 'Mach deinen Sicherheitsplan',
    safetyPlanNote:
      'Sechs Schritte für schwere Momente, gespeichert auf deinem Handy.',
    elsewhere: 'Dein Land fehlt? Hier findest du ein kostenloses Hilfetelefon:',
    chat: 'Chatten oder schreiben',
    moreHeading: 'Weitere Wege zum Reden',
    aiTitle: 'Mit Hope AI reden',
    aiText:
      'Ein KI-Assistent, dem du jederzeit schreiben kannst. Er ersetzt keine Beratung und hilft nicht im Notfall.',
    prayerTitle: 'Jemanden bitten, für dich zu beten',
    checked: (date) => `Nummern geprüft am ${date}.`,
  },
  es: {
    title: 'Alguien con quien hablar, gratis',
    intro:
      'Líneas gratuitas donde una persona real te escucha. Si este no es tu país, elige el tuyo.',
    country: 'País',
    pick: 'Elige un país',
    crisisHeading: 'Si estás en crisis',
    listeningHeading: 'Si necesitas que alguien te escuche',
    allDay: 'Abierta las 24 horas',
    hours: 'Horario:',
    free: 'Gratis',
    emergency: (n) => `Si estás en peligro inmediato, llama al ${n}.`,
    safetyPlanTitle: 'Haz tu plan de seguridad',
    safetyPlanNote:
      'Seis pasos para los momentos difíciles, guardados en tu celular.',
    elsewhere: '¿Tu país no aparece? Encuentra una línea gratuita:',
    chat: 'Chatear o escribir',
    moreHeading: 'Otras formas de hablar',
    aiTitle: 'Hablar con Hope AI',
    aiText:
      'Un asistente de IA al que puedes escribir a cualquier hora. No puede darte terapia ni ayudarte en una emergencia.',
    prayerTitle: 'Pedir que oren por ti',
    checked: (date) => `Números revisados el ${date}.`,
  },
  ko: {
    title: '무료로 이야기할 수 있는 곳',
    intro:
      '실제 사람이 들어 주는 무료 상담 전화예요. 표시된 나라가 내 나라가 아니면 바꿔 주세요.',
    country: '나라',
    pick: '나라 선택',
    crisisHeading: '위기 상황이라면',
    listeningHeading: '누군가 들어 주길 바란다면',
    allDay: '24시간 운영',
    hours: '운영 시간:',
    free: '무료',
    emergency: (n) => `지금 위험하다면 ${n}에 전화하세요.`,
    safetyPlanTitle: '내 안전 계획 만들기',
    safetyPlanNote: '힘든 순간을 위한 여섯 단계, 내 휴대폰에 저장돼요.',
    elsewhere: '목록에 내 나라가 없나요? 무료 상담 전화 찾기:',
    chat: '채팅이나 문자로 상담하기',
    moreHeading: '이야기할 수 있는 다른 방법',
    aiTitle: 'Hope AI와 이야기하기',
    aiText:
      '언제든 메시지를 보낼 수 있는 AI 도우미예요. 상담을 대신하거나 응급 상황을 도울 수는 없어요.',
    prayerTitle: '기도 부탁하기',
    checked: (date) => `${date}에 번호를 확인했어요.`,
  },
};

const h2Class =
  'font-playfair text-2xl md:text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]';
const linkClass =
  'inline-flex min-h-11 items-center font-poppins text-lg font-medium text-[#6E5F47] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none';

function LineCard({ line, lang }: { line: HelpLine; lang: Lang }) {
  const t = copy[lang];
  const numbers = [line, ...(line.also ?? [])];
  return (
    <li className="py-5">
      <p className="font-poppins text-lg font-semibold text-[#6E5F47]">
        {line.name}
      </p>
      <p className="mt-1 text-sm text-[#6E5F47]/85">
        {[
          line.allDay ? t.allDay : `${t.hours} ${line.hours}`,
          line.free && t.free,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {numbers.map((number) => (
          <a
            key={number.tel}
            href={`tel:${number.tel}`}
            onClick={() => analyticsService.recordClick('help_call')}
            className="inline-flex min-h-11 items-center whitespace-nowrap text-lg font-bold text-[#6E5F47] underline underline-offset-4"
          >
            {number.number}
            {'label' in number && number.label && (
              <span className="ml-1 text-sm font-normal">({number.label})</span>
            )}
          </a>
        ))}
      </p>
      {line.chat && (
        <a
          href={line.chat}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-11 items-center text-[#6E5F47] underline underline-offset-4"
        >
          {t.chat}
        </a>
      )}
    </li>
  );
}

/**
 * Free lines in the visitor's country, picked from their phone's time zone
 * and changeable here. On French, German, Spanish and Korean pages, every
 * e-coach link comes here instead.
 */
export function HelpPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const country = useCountry(lang);
  // Undefined when the phone is somewhere the site has no lines for.
  const help = country in COUNTRY_HELP ? COUNTRY_HELP[country] : undefined;
  const locale = LANG_INFO[lang].locale;
  const names = new Intl.DisplayNames([locale], { type: 'region' });
  const shortNames = new Intl.DisplayNames([locale], {
    type: 'region',
    style: 'short',
  });
  // Hong Kong's long name isn't the same on the server and in Chrome, which
  // would make the page render twice. Its short one is.
  const nameOf = (code: string) =>
    (code === 'HK' ? shortNames : names).of(code) ?? code;
  const countries = Object.keys(COUNTRY_HELP).sort((a, b) =>
    nameOf(a).localeCompare(nameOf(b), locale)
  );
  const crisis = help?.lines.filter((line) => line.kind === 'crisis') ?? [];
  const listening =
    help?.lines.filter((line) => line.kind === 'listening') ?? [];
  const checked = new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
  }).format(new Date(`${HELPLINES_CHECKED}T00:00:00`));

  return (
    <div lang={LANG_INFO[lang].htmlLang} className="px-6 pt-6 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl text-[#6E5F47]">
          <OptionPageHeader title={t.title} subtitle={t.intro} />

          <label className="mt-8 flex flex-col gap-2">
            <span className="font-poppins text-sm font-bold">{t.country}</span>
            <select
              value={help ? country : ''}
              onChange={(event) => setCountry(event.target.value)}
              className="min-h-12 w-full max-w-sm rounded-2xl border border-[#DFE7CF] bg-white px-4 font-poppins text-[#6E5F47] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
            >
              {!help && <option value="">{t.pick}</option>}
              {countries.map((code) => (
                <option key={code} value={code}>
                  {nameOf(code)}
                </option>
              ))}
            </select>
          </label>

          {(crisis.length > 0 || !help) && (
            <section
              aria-labelledby="crisis-title"
              className="mt-10 rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-5"
            >
              <h2 id="crisis-title" className={h2Class}>
                {t.crisisHeading}
              </h2>
              {help ? (
                <>
                  <ul className="mt-2 divide-y divide-[#DFE7CF]">
                    {crisis.map((line) => (
                      <LineCard key={line.name} line={line} lang={lang} />
                    ))}
                  </ul>
                  <p className="mt-2 font-bold">
                    {t.emergency(help.emergency)}
                  </p>
                </>
              ) : (
                <p className="mt-3 text-lg leading-relaxed">
                  <CrisisSentence lang={lang} />
                </p>
              )}
            </section>
          )}

          {/* A next step after the numbers, whatever the country. */}
          <Link
            href="/safety-plan"
            className="group mt-6 flex min-h-11 items-center gap-3 rounded-2xl border border-[#DFE7CF] bg-white px-5 py-4 transition-colors hover:border-[#AEC488] hover:bg-[#F6F8F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-poppins text-lg font-semibold">
                {t.safetyPlanTitle}
              </span>
              <span className="block text-sm text-[#6E5F47]/85">
                {t.safetyPlanNote}
              </span>
            </span>
            <ArrowRight
              aria-hidden
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          {listening.length > 0 && (
            <section aria-labelledby="listening-title" className="mt-10">
              <h2 id="listening-title" className={h2Class}>
                {t.listeningHeading}
              </h2>
              <ul className="mt-2 divide-y divide-[#E2DFDA] border-b border-[#E2DFDA]">
                {listening.map((line) => (
                  <LineCard key={line.name} line={line} lang={lang} />
                ))}
              </ul>
            </section>
          )}

          {help && (
            <p className="mt-8 leading-relaxed">
              {t.elsewhere}{' '}
              <a
                href={FIND_A_HELPLINE}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-4"
              >
                findahelpline.com
              </a>
            </p>
          )}

          <section
            aria-labelledby="more-title"
            className="mt-12 border-t border-[#E2DFDA] pt-10"
          >
            <h2 id="more-title" className={h2Class}>
              {t.moreHeading}
            </h2>
            <ul className="mt-3">
              {/* Also where the site has no lines: Messenger works anywhere. */}
              {t.ecoach && (country === 'PH' || !help) && (
                <li>
                  <EcoachLink linkName="ecoach_help" className={linkClass}>
                    {t.ecoach}
                  </EcoachLink>
                </li>
              )}
              <li>
                <Link href="/hope-ai" className={linkClass}>
                  {t.aiTitle}
                </Link>
                <p className="text-sm leading-relaxed">{t.aiText}</p>
              </li>
              <li className="mt-2">
                <Link href="/prayers" className={linkClass}>
                  {t.prayerTitle}
                </Link>
              </li>
            </ul>
          </section>

          {help && (
            <p className="mt-10 text-sm text-[#6E5F47]/85">
              {t.checked(checked)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
