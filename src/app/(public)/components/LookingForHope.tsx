'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';
import Link from '@/components/ui/LocalLink';
import { ArrowDown, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { CalmDownNow } from '@/components/tools/CalmDownNow';
import { CheckInTeaser } from '@/components/checkin/CheckInTeaser';
import Image from 'next/image';
import { dayOfPlan, useSavedPlan } from '@/lib/actionPlanStore';
import { useCheckIns } from '@/lib/checkIns';
import { localDay } from '@/lib/toolNotes';
import { PLAN_DAYS } from '@/lib/planBasics';
import type { FeelingLang } from '@/lib/feelingPages';
import type { PerLang } from '@/lib/i18n';
import { useLanguage } from '@/lib/languagePreference';
import { isGuidedTool, useLastTool, type GuidedTool } from '@/lib/myTool';
import { type PhotoId } from '@/lib/photos';
import { FadeImage } from '@/components/ui/FadeImage';
import { usePhotoPicker } from '@/components/ui/PhotoTurn';
import {
  START_HASH,
  closeStartMenu,
  openStartMenu,
  subscribeToHash,
} from '@/lib/startMenu';
import { LanguageSwitch } from '@/components/ui/LanguageSwitch';
import { analyticsService } from '@/services/analyticsService';
import { CrisisSentence } from '@/components/help/Crisis';
import { FOUNDERS_PATH, FOUNDERS_PHOTO, foundersAlt } from '@/lib/founders';

// Each answer opens the page written for that feeling, in the chosen language.
// French, German, Spanish and Korean link to the English page's address,
// and the link takes the reader to the page in their language when it has one.
// `next` says what opens and how long it takes, so nobody taps into the unknown.
const feelings: ({ id: string; photo: PhotoId } & PerLang<{
  label: string;
  href: string;
  next: string;
}>)[] = [
  {
    id: 'anxious',
    photo: 'anxious' as PhotoId,
    en: {
      label: 'I feel anxious',
      href: '/how-to-calm-anxiety',
      next: 'Slow breathing, 2 minutes',
    },
    tl: {
      label: 'Kinakabahan ako',
      href: '/paano-mawala-ang-anxiety',
      next: 'Mabagal na paghinga, 2 minuto',
    },
    fr: {
      label: 'J’angoisse',
      href: '/how-to-calm-anxiety',
      next: 'Respiration lente, 2 minutes',
    },
    de: {
      label: 'Ich habe Angst',
      href: '/how-to-calm-anxiety',
      next: 'Langsam atmen, 2 Minuten',
    },
    es: {
      label: 'Tengo ansiedad',
      href: '/how-to-calm-anxiety',
      next: 'Respiración lenta, 2 minutos',
    },
    ko: {
      label: '불안해요',
      href: '/how-to-calm-anxiety',
      next: '천천히 숨쉬기, 2분',
    },
  },
  {
    id: 'tired',
    photo: 'tired' as PhotoId,
    en: {
      label: "I'm tired of everything",
      href: '/tired-of-everything',
      next: 'One small thing, 2 minutes',
    },
    tl: {
      label: 'Pagod na ako',
      href: '/pagod-na-ako',
      next: 'Isang maliit na bagay, 2 minuto',
    },
    fr: {
      label: 'Tout me fatigue',
      href: '/tired-of-everything',
      next: 'Une petite chose, 2 minutes',
    },
    de: {
      label: 'Mir ist alles zu viel',
      href: '/tired-of-everything',
      next: 'Eine kleine Sache, 2 Minuten',
    },
    es: {
      label: 'Ya me cansé de todo',
      href: '/tired-of-everything',
      next: 'Una cosa pequeña, 2 minutos',
    },
    ko: {
      label: '모든 게 지쳐요',
      href: '/tired-of-everything',
      next: '작은 일 하나, 2분',
    },
  },
  {
    id: 'alone',
    photo: 'alone' as PhotoId,
    en: {
      label: 'I feel alone',
      href: '/i-feel-alone',
      next: 'Someone to talk with today',
    },
    tl: {
      label: 'Wala akong kausap',
      href: '/wala-akong-kausap',
      next: 'May makakausap ka ngayon',
    },
    fr: {
      label: 'La solitude me pèse',
      href: '/i-feel-alone',
      next: 'Quelqu’un à qui parler aujourd’hui',
    },
    de: {
      label: 'Ich fühle mich allein',
      href: '/i-feel-alone',
      next: 'Jemand, der dir heute zuhört',
    },
    es: {
      label: 'Siento que no tengo a nadie',
      href: '/i-feel-alone',
      next: 'Alguien con quien hablar hoy',
    },
    ko: {
      label: '외로워요',
      href: '/i-feel-alone',
      next: '오늘 이야기 나눌 사람',
    },
  },
  {
    id: 'sleep',
    photo: 'sleep' as PhotoId,
    en: {
      label: "I can't sleep from overthinking",
      href: '/cant-sleep-overthinking',
      next: 'Set your worries down for tonight',
    },
    tl: {
      label: 'Hindi ako makatulog sa kakaisip',
      href: '/hindi-makatulog-sa-kakaisip',
      next: 'Ibaba muna ang mga alalahanin ngayong gabi',
    },
    fr: {
      label: 'Mes pensées m’empêchent de dormir',
      href: '/cant-sleep-overthinking',
      next: 'Poser tes soucis pour la nuit',
    },
    de: {
      label: 'Ich kann vor lauter Grübeln nicht schlafen',
      href: '/cant-sleep-overthinking',
      next: 'Sorgen für heute Nacht ablegen',
    },
    es: {
      label: 'No puedo dormir de tanto pensar',
      href: '/cant-sleep-overthinking',
      next: 'Suelta tus preocupaciones por esta noche',
    },
    ko: {
      label: '생각이 많아서 잠이 안 와요',
      href: '/cant-sleep-overthinking',
      next: '오늘 밤, 걱정 내려놓기',
    },
  },
  {
    id: 'hopeless',
    photo: 'hope' as PhotoId,
    en: {
      label: "I don't have hope",
      href: '/get-started',
      next: 'Five short steps, one at a time',
    },
    tl: {
      label: 'Wala na akong pag-asa',
      href: '/get-started',
      next: 'Limang maikling hakbang, isa-isa',
    },
    fr: {
      label: 'Je n’ai plus d’espoir',
      href: '/get-started',
      next: 'Cinq petites étapes, une à la fois',
    },
    de: {
      label: 'Ich habe keine Hoffnung mehr',
      href: '/get-started',
      next: 'Fünf kurze Schritte, einer nach dem anderen',
    },
    es: {
      label: 'Ya no tengo esperanza',
      href: '/get-started',
      next: 'Cinco pasos cortos, uno a la vez',
    },
    ko: {
      label: '희망이 없어요',
      href: '/get-started',
      next: '하나씩 천천히, 다섯 걸음',
    },
  },
];

const notSure: PerLang<{ label: string; next: string }> = {
  en: {
    label: "I'm not sure what I feel",
    next: '9 quick questions, then your plan',
  },
  tl: {
    label: 'Hindi ko alam kung ano ang nararamdaman ko',
    next: '9 mabilis na tanong, tapos ang plano mo',
  },
  fr: {
    label: 'Je ne sais pas trop ce que je ressens',
    next: '9 questions rapides, puis ton plan',
  },
  de: {
    label: 'Ich weiß nicht genau, was ich fühle',
    next: '9 kurze Fragen, dann dein Plan',
  },
  es: {
    label: 'No sé bien qué siento',
    next: '9 preguntas rápidas y luego tu plan',
  },
  ko: {
    label: '제 마음이 어떤지 잘 모르겠어요',
    next: '짧은 질문 9개, 그다음 내 계획',
  },
};

interface MenuCopy {
  /** "Not okay today?", with "today" set apart. */
  notOkay: { before: string; today: string; after: string };
  /** The welcome, under "Not okay today?". */
  greeting: string;
  /** What HopeBegins is, and what happens when you tap. */
  lead: string;
  /** Three short facts that take the worry out of the first tap. */
  facts: [string, string, string];
  heading: string;
  /** The way to a person, for anyone who would rather not tap a feeling. */
  talk: string;
  /** Who started HopeBegins, on the note over the photo. */
  founders: string;
  back: string;
  welcomeBack: string;
  planDay: (day: number) => string;
  planSaved: string;
  afterSaved: string;
  openPlan: string;
  checkIn: string;
  myCheckIns: string;
  startMy: Record<GuidedTool, string>;
  ecoachTitle: string;
  ecoachText: string;
  ecoachButton: string;
  moreWays: string;
}

const menuCopy: PerLang<MenuCopy> = {
  en: {
    notOkay: { before: 'Not okay ', today: 'today', after: '?' },
    greeting: "You're safe here.",
    lead: "We're glad you came. Take a breath and tell us how you feel. In less than a minute, you'll have something to try.",
    facts: ['Free', 'No sign-up', 'Real people when you want them'],
    heading: 'How are you feeling right now?',
    back: 'Back',
    welcomeBack: 'Welcome back',
    planDay: (day: number) => `You're on day ${day} of your plan.`,
    planSaved: 'Your plan is saved on this phone.',
    afterSaved: 'Your Hope Card and monthly check-in are here.',
    openPlan: 'Open my plan',
    checkIn: 'Check in today',
    myCheckIns: 'My check-ins',
    startMy: { breathe: 'Start my breathing', ground: 'Start my 5-4-3-2-1' },
    ecoachTitle: 'I want someone to go through this with me',
    ecoachText:
      'Chat with a real person, an e-coach from Himala Everyday, on Messenger.',
    ecoachButton: 'Talk to an e-coach',
    moreWays: 'Also here:',
    talk: 'Rather talk to someone?',
    founders: 'Started by Genesis and Hope Alegata, a married couple.',
  },
  tl: {
    // The first screen stays in English on the Taglish home, as before.
    notOkay: { before: 'Not okay ', today: 'today', after: '?' },
    greeting: 'Ligtas ka rito.',
    lead: 'Buti nandito ka. Huminga muna, tapos sabihin mo kung ano ang nararamdaman mo. Sa loob ng isang minuto, may masusubukan ka na.',
    facts: ['Libre', 'Walang sign-up', 'May totoong tao kapag kailangan mo'],
    heading: 'Ano ang nararamdaman mo ngayon?',
    back: 'Bumalik',
    welcomeBack: 'Welcome back',
    planDay: (day: number) => `Day ${day} mo na sa plano mo.`,
    planSaved: 'Naka-save ang plano mo sa phone na ito.',
    afterSaved: 'Nandito ang Hope Card at monthly check-in mo.',
    openPlan: 'Buksan ang plano ko',
    checkIn: 'Mag-check in ngayon',
    myCheckIns: 'Mga check-in ko',
    startMy: {
      breathe: 'Simulan ang paghinga ko',
      ground: 'Simulan ang 5-4-3-2-1 ko',
    },
    ecoachTitle: 'Gusto ko ng kasama sa pinagdadaanan ko',
    ecoachText:
      'Mag-chat sa isang totoong tao, e-coach ng Himala Everyday, sa Messenger.',
    ecoachButton: 'Kausapin ang e-coach',
    moreWays: 'Nandito rin:',
    talk: 'Mas gusto mong may makausap?',
    founders: 'Sinimulan nina Genesis at Hope Alegata, mag-asawa.',
  },
  // No e-coaches in these languages: the button goes to free helplines.
  fr: {
    notOkay: {
      before: 'Ça ne va pas ',
      today: 'aujourd’hui',
      after: ' ?',
    },
    greeting: 'Ici, tu es en sécurité.',
    lead: 'On est contents que tu sois là. Prends une respiration et dis-nous ce que tu ressens. En moins d’une minute, tu auras quelque chose à essayer.',
    facts: [
      'Gratuit',
      'Sans inscription',
      'De vraies personnes, quand tu veux',
    ],
    heading: 'Comment te sens-tu en ce moment ?',
    back: 'Retour',
    welcomeBack: 'Te revoilà',
    planDay: (day: number) => `Tu en es au jour ${day} de ton plan.`,
    planSaved: 'Ton plan est enregistré sur ce téléphone.',
    afterSaved: 'Ta carte d’espoir et ton bilan du mois t’attendent ici.',
    openPlan: 'Ouvrir mon plan',
    checkIn: 'Faire mon bilan du jour',
    myCheckIns: 'Mes bilans',
    startMy: {
      breathe: 'Commencer ma respiration lente',
      ground: 'Commencer mon ancrage 5-4-3-2-1',
    },
    ecoachTitle: 'Je veux quelqu’un pour m’accompagner',
    ecoachText:
      'Parle à une vraie personne, sur une ligne d’écoute gratuite là où tu vis.',
    ecoachButton: 'Parler à quelqu’un',
    moreWays: 'Et aussi :',
    talk: 'Tu préfères parler à quelqu’un ?',
    founders: 'Lancé par Genesis et Hope Alegata, un couple marié.',
  },
  de: {
    notOkay: { before: '', today: 'Heute', after: ' nicht okay?' },
    greeting: 'Hier bist du gut aufgehoben.',
    lead: 'Schön, dass du da bist. Atme kurz durch und sag uns, wie es dir geht. In weniger als einer Minute hast du etwas zum Ausprobieren.',
    facts: [
      'Kostenlos',
      'Ohne Anmeldung',
      'Echte Menschen, wenn du sie brauchst',
    ],
    heading: 'Wie fühlst du dich gerade?',
    back: 'Zurück',
    welcomeBack: 'Schön, dass du wieder da bist',
    planDay: (day: number) => `Heute ist Tag ${day} deines Plans.`,
    planSaved: 'Dein Plan ist auf diesem Handy gespeichert.',
    afterSaved:
      'Deine Hoffnungskarte und dein monatlicher Check-in warten hier auf dich.',
    openPlan: 'Meinen Plan öffnen',
    checkIn: 'Heute einchecken',
    myCheckIns: 'Meine Check-ins',
    startMy: {
      breathe: 'Meine Atemübung starten',
      ground: 'Meine 5-4-3-2-1-Übung starten',
    },
    ecoachTitle: 'Ich möchte mit jemandem reden',
    ecoachText:
      'Bei einem kostenlosen Hilfetelefon in deinem Land hört dir ein echter Mensch zu.',
    ecoachButton: 'Mit jemandem reden',
    moreWays: 'Außerdem:',
    talk: 'Lieber mit jemandem reden?',
    founders: 'Gegründet von Genesis und Hope Alegata, einem Ehepaar.',
  },
  es: {
    notOkay: { before: '¿No estás bien ', today: 'hoy', after: '?' },
    greeting: 'Aquí estás a salvo.',
    lead: 'Qué bueno que llegaste. Respira hondo y cuéntanos cómo te sientes. En menos de un minuto tendrás algo para probar.',
    facts: [
      'Gratis',
      'Sin registrarte',
      'Personas reales cuando las necesites',
    ],
    heading: '¿Cómo te sientes en este momento?',
    back: 'Volver',
    welcomeBack: 'Qué bueno verte de nuevo',
    planDay: (day: number) => `Vas en el día ${day} de tu plan.`,
    planSaved: 'Tu plan está guardado en este celular.',
    afterSaved: 'Tu tarjeta de esperanza y tu chequeo mensual están aquí.',
    openPlan: 'Abrir mi plan',
    checkIn: 'Hacer el chequeo de hoy',
    myCheckIns: 'Mis chequeos',
    startMy: {
      breathe: 'Empezar mi respiración lenta',
      ground: 'Empezar mi ejercicio 5-4-3-2-1',
    },
    ecoachTitle: 'Quiero que alguien me acompañe',
    ecoachText:
      'Habla con una persona real en una línea de ayuda gratuita de tu país.',
    ecoachButton: 'Hablar con alguien',
    moreWays: 'Además:',
    talk: '¿Prefieres hablar con alguien?',
    founders: 'Lo fundaron Genesis y Hope Alegata, un matrimonio.',
  },
  ko: {
    notOkay: { before: '', today: '오늘', after: ' 괜찮지 않나요?' },
    greeting: '여기서는 안심해도 돼요.',
    lead: '와 줘서 고마워요. 숨을 한 번 고르고 지금 마음을 골라 주세요. 1분 안에 해 볼 수 있는 걸 알려 드릴게요.',
    facts: ['무료', '가입 없이', '원하면 사람과 직접 이야기'],
    heading: '지금 마음이 어때요?',
    back: '뒤로',
    welcomeBack: '다시 만나서 반가워요',
    planDay: (day: number) => `계획 ${day}일째예요.`,
    planSaved: '계획은 이 휴대폰에 저장되어 있어요.',
    afterSaved: '희망 카드와 월간 체크인이 여기 있어요.',
    openPlan: '내 계획 열기',
    checkIn: '오늘 체크인하기',
    myCheckIns: '내 체크인',
    startMy: {
      breathe: '천천히 숨쉬기 시작하기',
      ground: '5-4-3-2-1 그라운딩 시작하기',
    },
    ecoachTitle: '누군가 곁에 있어 주면 좋겠어요',
    ecoachText:
      '내가 있는 나라의 무료 상담 전화로 실제 사람과 이야기할 수 있어요.',
    ecoachButton: '누군가와 이야기하기',
    moreWays: '이런 것도 있어요:',
    talk: '누군가와 이야기하고 싶나요?',
    founders: 'Genesis와 Hope Alegata 부부가 시작했어요.',
  },
};

const morePaths: { title: PerLang<string>; href: string }[] = [
  {
    title: {
      en: 'Daily check-in',
      tl: 'Daily check-in',
      fr: 'Bilan du jour',
      de: 'Täglicher Check-in',
      es: 'Chequeo diario',
      ko: '오늘의 체크인',
    },
    href: '/check-in',
  },
  {
    title: {
      en: 'Prayer',
      tl: 'Dasal',
      fr: 'Prière',
      de: 'Gebet',
      es: 'Oración',
      ko: '기도',
    },
    href: '/prayers',
  },
  {
    title: {
      en: 'Hope AI',
      tl: 'Hope AI',
      fr: 'Hope AI',
      de: 'Hope AI',
      es: 'Hope AI',
      ko: 'Hope AI',
    },
    href: '/hope-ai',
  },
  {
    title: {
      en: 'HopeCasts',
      tl: 'HopeCasts',
      fr: 'HopeCasts',
      de: 'HopeCasts',
      es: 'HopeCasts',
      ko: 'HopeCasts',
    },
    href: '/hopecasts',
  },
  {
    title: {
      en: 'Daily Hope',
      tl: 'Daily Hope',
      fr: 'Daily Hope',
      de: 'Daily Hope',
      es: 'Daily Hope',
      ko: 'Daily Hope',
    },
    href: '/daily-hope',
  },
];

const heroSecondaryClass =
  'inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-4 font-poppins text-sm font-semibold text-[#6E5F47] transition-colors hover:bg-[#FCFDFA] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50';

function CrisisLine({
  className,
  lang = 'en',
}: {
  className?: string;
  lang?: FeelingLang;
}) {
  return (
    <p className={`text-sm leading-relaxed ${className ?? ''}`}>
      <CrisisSentence lang={lang} lead danger={false} />
    </p>
  );
}

/**
 * `about` shows under the first screen only, so the menu stays quiet.
 */
export function LookingForHope({ about }: { about?: React.ReactNode }) {
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => ''
  );
  const showPaths = hash === START_HASH;
  const lang = useLanguage();
  const t = menuCopy[lang];
  const pickPhoto = usePhotoPicker();
  const savedPlan = useSavedPlan();
  const planDay = savedPlan ? dayOfPlan(savedPlan.startedAt) + 1 : 0;
  const lastTool = useLastTool();
  const checkIns = useCheckIns();
  const hasCheckedIn = checkIns.length > 0;
  const isCheckedInToday = checkIns.some((entry) => entry.day === localDay());
  // A returning visitor's own tool: the guided one in their plan or on
  // their Hope Card, else the last one they finished on this phone.
  const myTool: GuidedTool | null =
    Object.keys(savedPlan?.commitments ?? {}).find(isGuidedTool) ??
    (isGuidedTool(savedPlan?.hopeCard?.toolId)
      ? savedPlan.hopeCard.toolId
      : null) ??
    lastTool;
  const [autoOpen, setAutoOpen] = useState<GuidedTool | undefined>();
  const pathsHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!showPaths) return;
    window.scrollTo({ top: 0 });
    pathsHeadingRef.current?.focus({ preventScroll: true });
  }, [showPaths]);

  // Straight to their tool, opened at the top of the menu.
  const startMyTool = () => {
    if (!myTool) return;
    analyticsService.recordClick(`home_my_tool_${myTool}`);
    setAutoOpen(myTool);
    openStartMenu();
  };

  // The six ways in, with the photo and the words for this language.
  const choices = [
    ...feelings.map((feeling) => ({
      id: feeling.id,
      photo: feeling.photo,
      ...feeling[lang],
    })),
    {
      id: 'unsure',
      photo: 'unsure' as PhotoId,
      href: '/action-plan',
      ...notSure[lang],
    },
  ];

  if (!showPaths) {
    const welcomePhoto = pickPhoto('welcome');
    return (
      <>
        {/*
         * The front door: a welcome, what HopeBegins is in one sentence,
         * and one question with every answer on screen, each saying what
         * opens and how long it takes. Beside it on a computer, people
         * caring for each other and who started HopeBegins.
         */}
        <section
          aria-labelledby="looking-for-hope-title"
          lang={lang}
          className="px-6 pt-8 pb-14 text-[#6E5F47] md:pt-14 md:pb-20"
        >
          <div className="mx-auto grid max-w-[64rem] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            <div>
              <h1
                id="looking-for-hope-title"
                className="hb-welcome-rise font-playfair tracking-[-0.04em]"
              >
                <span className="block text-xl italic tracking-[-0.02em] text-[#8A7D68] md:text-2xl">
                  {t.notOkay.before}
                  {t.notOkay.today}
                  {t.notOkay.after}
                </span>
                <span className="mt-2 block text-balance text-[2.6rem] leading-[1] sm:text-6xl">
                  {t.greeting}
                </span>
              </h1>
              <p className="hb-welcome-in mt-5 max-w-xl text-lg leading-relaxed [--hb-delay:80ms] md:text-xl">
                {t.lead}
              </p>
              <ul className="hb-welcome-in mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-poppins text-sm font-medium [--hb-delay:160ms]">
                {t.facts.map((fact) => (
                  <li key={fact} className="inline-flex items-center gap-1.5">
                    <Check
                      aria-hidden
                      className="h-4 w-4 shrink-0 text-[#7F9A5A]"
                    />
                    {fact}
                  </li>
                ))}
              </ul>

              {(myTool || savedPlan || hasCheckedIn) && (
                <div className="hb-welcome-in mt-6 rounded-2xl bg-[#EFF3E7] p-4 [--hb-delay:200ms]">
                  <p className="font-poppins font-semibold">
                    {t.welcomeBack}
                    {savedPlan?.name ? `, ${savedPlan.name}` : ''}.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {myTool && (
                      <button
                        type="button"
                        onClick={startMyTool}
                        className={heroSecondaryClass}
                      >
                        {t.startMy[myTool]}
                      </button>
                    )}
                    {hasCheckedIn && (
                      <TrackedLink
                        href="/check-in"
                        linkName="home_checkin"
                        className={heroSecondaryClass}
                      >
                        {isCheckedInToday ? t.myCheckIns : t.checkIn}
                      </TrackedLink>
                    )}
                    {savedPlan && (
                      <TrackedLink
                        href="/action-plan"
                        linkName="home_open_plan"
                        className={heroSecondaryClass}
                      >
                        {t.openPlan}
                      </TrackedLink>
                    )}
                  </div>
                </div>
              )}

              {/* The one question, and every answer to it. */}
              <div className="hb-welcome-in mt-8 rounded-3xl bg-[#EFF3E7] p-3 [--hb-delay:240ms] sm:p-5">
                <h2 className="px-1 pt-1 font-poppins text-lg font-semibold sm:text-xl">
                  {t.heading}
                </h2>
                <ul className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-2">
                  {choices.map((choice, index) => (
                    <li
                      key={choice.id}
                      // One after another, so the eye meets them in order.
                      className="hb-welcome-in"
                      style={
                        {
                          '--hb-delay': `${320 + index * 45}ms`,
                        } as CSSProperties
                      }
                    >
                      <TrackedLink
                        href={choice.href}
                        // Named as in the menu, so the dashboard counts both.
                        linkName={`menu_feeling_${choice.id}`}
                        className="group flex h-full min-h-[4.25rem] items-center gap-3 rounded-2xl border border-[#E2DFDA] bg-white px-4 py-3 transition-[transform,box-shadow,border-color] duration-[var(--hb-base)] ease-[var(--hb-ease-out)] hover:-translate-y-0.5 hover:border-[#AEC488] hover:shadow-[0_12px_24px_-18px_rgba(56,48,36,0.5)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block font-poppins text-[15px] font-semibold leading-snug">
                            {choice.label}
                          </span>
                          <span className="mt-0.5 block text-sm leading-snug text-[#8A7D68]">
                            {choice.next}
                          </span>
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-[#B5AC9E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#6E5F47] motion-reduce:transition-none"
                        />
                      </TrackedLink>
                    </li>
                  ))}
                </ul>
                <a
                  href="#talk"
                  className="mt-2 inline-flex min-h-11 items-center gap-2 px-1 font-poppins text-sm font-semibold underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                >
                  {t.talk}
                  <ArrowDown aria-hidden className="h-4 w-4" />
                </a>
              </div>

              <CrisisLine
                lang={lang}
                className="mt-5 max-w-xl text-[#7A6E5A]"
              />
            </div>

            {/*
             * Someone at ease, and who started HopeBegins. The glow behind
             * the photo breathes slowly, 4 seconds in and 6 out.
             */}
            <div className="relative isolate self-start lg:mt-2">
              <span
                aria-hidden
                className="hb-halo pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-[#DCE6C9] blur-2xl lg:-inset-6"
              />
              <figure className="relative overflow-hidden rounded-3xl bg-[#EFF3E7]">
                <span className="relative block aspect-[4/3] lg:aspect-[4/5]">
                  <Image
                    src={welcomePhoto.src}
                    alt={welcomePhoto.alt}
                    fill
                    // First on a computer's screen; under the question on a phone.
                    loading="eager"
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="hb-welcome-photo object-cover"
                  />
                </span>
                <figcaption className="hb-welcome-in absolute inset-x-3 bottom-3 [--hb-delay:700ms]">
                  <Link
                    href={FOUNDERS_PATH}
                    className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 text-sm leading-snug shadow-[0_8px_24px_-12px_rgba(56,48,36,0.35)] transition-colors hover:bg-[#FCFDFA] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                  >
                    <Image
                      src={FOUNDERS_PHOTO}
                      alt={foundersAlt(lang)}
                      width={44}
                      height={44}
                      className="h-11 w-11 shrink-0 rounded-full object-cover object-[50%_20%]"
                    />
                    <span className="min-w-0 flex-1">{t.founders}</span>
                    <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
                  </Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        {about}
      </>
    );
  }

  const calmDown = (
    <CalmDownNow key={autoOpen ?? 'menu'} lang={lang} autoOpen={autoOpen} />
  );

  return (
    <section
      aria-labelledby="paths-title"
      lang={lang}
      className="px-6 pt-8 pb-20 md:pt-12 hb-step-in"
    >
      <div className="max-w-5xl mx-auto">
        <div>
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={closeStartMenu}
              className="inline-flex min-h-11 items-center gap-2 -ml-3 rounded-xl px-3 text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </button>
            <LanguageSwitch />
          </div>

          {savedPlan && (
            <TrackedLink
              href="/action-plan"
              linkName="menu_welcome_back_plan"
              className="mt-6 flex max-w-2xl items-center justify-between gap-4 rounded-2xl bg-[#EFF3E7] px-5 py-4 text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
            >
              <span>
                <span className="font-poppins font-bold">
                  {t.welcomeBack}
                  {savedPlan.name ? `, ${savedPlan.name}` : ''}.
                </span>{' '}
                {savedPlan.hopeCard && planDay >= PLAN_DAYS
                  ? t.afterSaved
                  : planDay <= PLAN_DAYS
                    ? t.planDay(planDay)
                    : t.planSaved}
              </span>
              <span className="shrink-0 font-poppins font-bold underline underline-offset-4">
                {t.openPlan}
              </span>
            </TrackedLink>
          )}

          <CheckInTeaser lang={lang} className={savedPlan ? 'mt-3' : 'mt-6'} />

          <h1
            id="paths-title"
            ref={pathsHeadingRef}
            tabIndex={-1}
            className="mt-6 font-playfair text-4xl md:text-6xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em] focus:outline-none"
          >
            {t.heading}
          </h1>

          {/* Their own tool, when they came from "Start my breathing". */}
          {autoOpen && <div className="mt-6 max-w-2xl">{calmDown}</div>}

          {/* Each feeling is a real photo with its words under it. */}
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8">
            {choices.map((item) => (
              <li key={item.id}>
                <TrackedLink
                  href={item.href}
                  linkName={`menu_feeling_${item.id}`}
                  className="group block rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FCFDFA]"
                >
                  <span className="relative block aspect-square overflow-hidden rounded-xl bg-[#EFF3E7] md:aspect-[4/3]">
                    <FadeImage
                      src={pickPhoto(item.photo).src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 320px, 50vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="mt-2 block font-poppins text-[15px] font-semibold leading-snug text-[#6E5F47] md:text-[17px]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-[#8A7D68]">
                    {item.next}
                  </span>
                </TrackedLink>
              </li>
            ))}
          </ul>

          {!autoOpen && <div className="mt-8">{calmDown}</div>}

          <section
            aria-labelledby="ecoach-title"
            className="mt-10 grid gap-5 border-t border-[#E2DFDA] pt-10 md:grid-cols-2 md:items-center md:gap-8"
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-[#EFF3E7]">
              <FadeImage
                src={pickPhoto('talk').src}
                alt=""
                fill
                sizes="(min-width: 768px) 480px, 100vw"
                className="object-cover"
              />
            </span>
            <div>
              <h2
                id="ecoach-title"
                className="text-balance font-playfair text-3xl md:text-4xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
              >
                {t.ecoachTitle}
              </h2>
              <p className="mt-3 text-[#6E5F47] leading-relaxed md:text-lg">
                {t.ecoachText}
              </p>
              <EcoachLink
                linkName="ecoach_menu"
                className="mt-5 inline-flex min-h-12 items-center rounded-2xl bg-[#6E5F47] px-6 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
              >
                {t.ecoachButton}
              </EcoachLink>
            </div>
          </section>

          <p className="mt-10 leading-loose text-[#6E5F47]">
            {t.moreWays}
            {morePaths.map((path, index) => (
              <span key={path.href}>
                {' '}
                {/* The dot stays with the link after it, never alone at a line end. */}
                <span className="whitespace-nowrap">
                  {index > 0 && <span aria-hidden>· </span>}
                  <Link
                    href={path.href}
                    className="py-2.5 underline underline-offset-4 hover:text-[#5c4f3b]"
                  >
                    {path.title[lang]}
                  </Link>
                </span>
              </span>
            ))}
          </p>

          <CrisisLine
            lang={lang}
            className="mt-6 border-t border-[#E2DFDA] pt-6 text-[#6E5F47]"
          />
        </div>
      </div>
    </section>
  );
}
