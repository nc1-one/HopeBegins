import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import Link from '@/components/ui/LocalLink';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { photo, photoTurn } from '@/lib/photos';
import { HopeStoriesSection } from '@/components/sections/HopeStoriesSection';
import { FOUNDERS_PATH, FOUNDERS_PHOTO, foundersAlt } from '@/lib/founders';
import { FreedomInvite } from '@/components/freedom/FreedomCards';
import { freedomCellClass } from '@/components/freedom/grid';
import { FREEDOM_SLUGS } from '@/lib/freedom/types';

interface Feeling {
  href: string;
  label: string;
  /** The label's language, on the English page, which lists both. */
  lang?: 'en' | 'tl';
}

interface AboutCopy {
  title: string;
  body: string;
  /** Where HopeBegins started and who it reaches now. */
  story: string;
  /** A second paragraph in another language: Taglish on the English page. */
  aside?: { text: string; lang: string };
  /** The guides people read most. */
  guidesTitle: string;
  guides: Feeling[];
  /**
   * On the English home, which is also the Philippines' home: the pages
   * people there search for most, most of them in Taglish.
   */
  philippines?: { title: string; pages: Feeling[] };
  numberAsk: string;
  numberLink: { href: string; label: string };
  storiesAsk: string;
  storiesLink: string;
}

/*
 * What HopeBegins is, per language. English speaks to anyone, anywhere;
 * each other language speaks to the people of its countries: France and
 * the French-speaking world, Germany, Austria and Switzerland, Mexico and
 * Latin America, Korea. All tell the same story: HopeBegins started in the
 * Philippines and now reaches them in their own language. Taglish readers
 * get the English with a Taglish paragraph and the Taglish pages (see
 * TAGLISH below). Help links go to the free lines in the reader's country.
 * Feeling links name the English pages, which open in the reader's language.
 */
const COPY: PerLangNoTl<AboutCopy> = {
  en: {
    title: 'Free mental health support, wherever you are',
    body: 'HopeBegins is free help for anyone who feels anxious, low, tired or alone.',
    story:
      'HopeBegins started in the Philippines. Today it also reaches people in France, Germany, Austria, Switzerland, Latin America and Korea, each in their own language.',
    guidesTitle: 'Guides people read most',
    guides: [
      {
        href: '/bible-verses-when-you-feel-down',
        label: 'Bible verses for when you feel down',
      },
      { href: '/bible-verses-for-anxiety', label: 'Bible verses for anxiety' },
      {
        href: '/what-to-say-to-a-depressed-friend',
        label: 'What to say to a depressed friend',
      },
    ],
    philippines: {
      title: 'In Taglish, for the Philippines',
      // From the ten pages with the most Google searches from the
      // Philippines, October to December 2026 (Search Console), the ones
      // the footer doesn't already link: its feeling row has the rest, and
      // its "Free help" opens the Philippine guide. Look again each quarter.
      pages: [
        {
          href: '/mental-health-sa-tagalog',
          label: 'Mental health sa Tagalog',
          lang: 'tl',
        },
        {
          href: '/ano-ang-sasabihin-sa-kaibigang-depressed',
          label: 'Ano ang sasabihin sa kaibigang depressed',
          lang: 'tl',
        },
        {
          href: '/bible-verse-para-sa-anxiety',
          label: 'Bible verse para sa anxiety',
          lang: 'tl',
        },
        {
          href: '/bible-verse-para-sa-malungkot',
          label: 'Bible verse para sa malungkot',
          lang: 'tl',
        },
      ],
    },
    numberAsk: 'Need a number?',
    numberLink: {
      href: '/help',
      label: 'Free helplines in your country',
    },
    storiesAsk: 'Want to read how others got through a hard season?',
    storiesLink: 'Stories of Hope, the HopeBegins blog',
  },
  fr: {
    title: 'Un soutien gratuit pour ta santé mentale',
    body: 'HopeBegins est un soutien gratuit pour toute personne en France, en Belgique, en Suisse ou au Québec qui se sent anxieuse, à plat, épuisée ou seule.',
    story:
      'Tout a commencé aux Philippines. Aujourd’hui, HopeBegins parle aussi français pour rejoindre la France et toute la francophonie.',
    guidesTitle: 'Les guides les plus lus',
    guides: [
      {
        href: '/bible-verses-when-you-feel-down',
        label: 'Versets bibliques quand on est triste',
      },
      {
        href: '/bible-verses-for-anxiety',
        label: 'Versets bibliques contre l’anxiété',
      },
      {
        href: '/what-to-say-to-a-depressed-friend',
        label: 'Que dire à un ami en dépression',
      },
    ],
    numberAsk: 'Besoin d’un numéro ?',
    numberLink: {
      href: '/help',
      label: 'Des lignes d’écoute gratuites dans ton pays',
    },
    storiesAsk:
      'Envie de lire comment d’autres ont traversé une période difficile ?',
    storiesLink: 'Histoires d’espoir, le blog de HopeBegins',
  },
  de: {
    title: 'Kostenlose Hilfe für deine psychische Gesundheit',
    body: 'HopeBegins ist kostenlose Unterstützung für alle in Deutschland, Österreich und der Schweiz, die sich ängstlich, niedergeschlagen, erschöpft oder allein fühlen.',
    story:
      'Angefangen hat HopeBegins auf den Philippinen. Jetzt spricht es auch Deutsch, damit es Menschen in Deutschland, Österreich und der Schweiz erreicht.',
    guidesTitle: 'Die meistgelesenen Ratgeber',
    guides: [
      {
        href: '/bible-verses-when-you-feel-down',
        label: 'Bibelverse für Trost und Hoffnung',
      },
      { href: '/bible-verses-for-anxiety', label: 'Bibelverse gegen Angst' },
      {
        href: '/what-to-say-to-a-depressed-friend',
        label: 'Was man einem depressiven Menschen sagen kann',
      },
    ],
    numberAsk: 'Brauchst du eine Nummer?',
    numberLink: {
      href: '/help',
      label: 'Kostenlose Hilfetelefone in deinem Land',
    },
    storiesAsk:
      'Möchtest du lesen, wie andere durch eine schwere Zeit gekommen sind?',
    storiesLink: 'Geschichten der Hoffnung, der Blog von HopeBegins',
  },
  es: {
    title: 'Apoyo gratuito para tu salud mental',
    body: 'HopeBegins es un apoyo gratuito para cualquier persona en México y en toda Latinoamérica que sienta ansiedad, tristeza, cansancio o soledad.',
    story:
      'HopeBegins empezó en Filipinas. Hoy también habla español para llegar a México y a toda Latinoamérica.',
    guidesTitle: 'Las guías más leídas',
    guides: [
      {
        href: '/bible-verses-when-you-feel-down',
        label: 'Versículos para cuando estás triste',
      },
      {
        href: '/bible-verses-for-anxiety',
        label: 'Versículos para la ansiedad',
      },
      {
        href: '/what-to-say-to-a-depressed-friend',
        label: 'Qué decirle a alguien con depresión',
      },
    ],
    numberAsk: '¿Necesitas un número?',
    numberLink: {
      href: '/help',
      label: 'Líneas de ayuda gratuitas en tu país',
    },
    storiesAsk:
      '¿Quieres leer cómo otras personas salieron adelante en una época difícil?',
    storiesLink: 'Historias de esperanza, el blog de HopeBegins',
  },
  ko: {
    title: '누구에게나 열린 무료 마음 돌봄',
    body: 'HopeBegins는 무료 마음 돌봄이에요. 한국에서 불안하거나, 우울하거나, 지치거나, 외로운 사람 누구에게나 열려 있어요.',
    story:
      'HopeBegins는 필리핀에서 시작했어요. 지금은 프랑스, 독일, 오스트리아, 스위스, 중남미, 한국에서도 각 나라의 말로 사람들을 만나고 있어요.',
    guidesTitle: '많이 읽는 글',
    guides: [
      {
        href: '/bible-verses-when-you-feel-down',
        label: '힘들 때 성경 말씀',
      },
      { href: '/bible-verses-for-anxiety', label: '불안할 때 성경 말씀' },
      {
        href: '/what-to-say-to-a-depressed-friend',
        label: '우울한 친구에게 해줄 말',
      },
    ],
    numberAsk: '상담 전화번호가 필요한가요?',
    numberLink: { href: '/help', label: '내가 있는 나라의 무료 상담 전화' },
    storiesAsk: '다른 사람들은 힘든 시기를 어떻게 지나왔는지 읽어 보고 싶나요?',
    storiesLink: '희망 이야기, HopeBegins 블로그',
  },
};

/** Taglish readers, who are in the Philippines or Filipinos abroad. */
const TAGLISH: AboutCopy = {
  ...COPY.en,
  aside: {
    lang: 'tl',
    text: 'Libre ang HopeBegins para sa sinumang kinakabahan, malungkot, pagod, o parang mag-isa. Piliin kung ano ang nararamdaman mo, at may isang maliit na bagay kang masusubukan ngayon.',
  },
  guides: [
    {
      href: '/bible-verse-para-sa-malungkot',
      label: 'Bible verse para sa malungkot',
      lang: 'tl',
    },
    {
      href: '/bible-verse-para-sa-anxiety',
      label: 'Bible verse para sa anxiety',
      lang: 'tl',
    },
    {
      href: '/ano-ang-sasabihin-sa-kaibigang-depressed',
      label: 'Ano ang sasabihin sa kaibigang depressed',
      lang: 'tl',
    },
  ],
  philippines: undefined,
  numberLink: {
    href: '/free-mental-health-help-philippines',
    label: 'Free hotlines and counseling in the Philippines',
  },
};

interface HomeCopy {
  /** What happens after the first tap, in three steps. */
  steps: {
    title: string;
    items: [Item, Item, Item];
  };
  talk: {
    title: string;
    /** An e-coach in English and Taglish; a free local line elsewhere. */
    person: Item;
    prayer: Item;
    ai: Item;
  };
  free: {
    title: string;
    lead: string;
    rows: (Item & { href: string; takes: string })[];
  };
  /** Told where people read about us: the faith HopeBegins works from. */
  faith: {
    text: string;
    /** What HopeBegins is not, with what it is. */
    care: string;
  };
  who: {
    title: string;
    intro: string;
    hope: string;
    legal: string;
    more: string;
    give: {
      before: string;
      give: string;
      or: string;
      carry: string;
      after: string;
    };
  };
}

interface Item {
  title: string;
  text: string;
}

/*
 * The sections under the first screen. The facts come from the pages they
 * link to and say nothing those pages don't: the prayer promise, the plan's
 * 9 questions, the 20-second check-in, the 21 days of Daily Hope. The
 * founders' lines are the ones on /our-approach. Faith and care wording
 * follows "How we write and check our pages" there.
 */
const HOME: PerLangNoTl<HomeCopy> = {
  en: {
    steps: {
      title: 'How HopeBegins helps',
      items: [
        {
          title: 'Tell us how you feel',
          text: 'Tap the feeling closest to yours. No account, nothing to type.',
        },
        {
          title: 'Try one small thing',
          text: 'A short exercise made for that feeling, like slow breathing. About two minutes.',
        },
        {
          title: 'Keep going at your own pace',
          text: 'Come back for a daily check-in, get a free plan, ask for prayer or talk to someone.',
        },
      ],
    },
    talk: {
      title: 'Rather talk to someone?',
      person: {
        title: 'Message an e-coach',
        text: 'A real person from Himala Everyday, on Messenger.',
      },
      prayer: {
        title: 'Ask for prayer',
        text: 'A Hope Carrier will pray for you within 24 hours.',
      },
      ai: {
        title: 'Chat with Hope AI',
        text: 'An AI assistant for when you need to talk it through, day or night.',
      },
    },
    free: {
      title: 'Everything here is free',
      lead: 'No account and no fee. Your plan and your check-ins are saved on your phone.',
      rows: [
        {
          href: '/tools',
          title: 'Calming tools',
          text: 'Slow breathing, 5-4-3-2-1 grounding, worry time and games.',
          takes: '2 min',
        },
        {
          href: '/check-in',
          title: 'Daily check-in',
          text: 'Tap the weather closest to your mood. A sampaguita grows each day you come back.',
          takes: '20 sec',
        },
        {
          href: '/action-plan',
          title: 'Your plan',
          text: 'Answer 9 quick questions and get small steps made for you.',
          takes: '9 questions',
        },
        {
          href: '/prayers',
          title: 'Prayer',
          text: 'Tell us what to pray for, and a Hope Carrier prays for you.',
          takes: '24 hours',
        },
        {
          href: '/daily-hope',
          title: 'Daily Hope',
          text: 'A short, encouraging email every day.',
          takes: '21 days',
        },
      ],
    },
    faith: {
      text: "HopeBegins is Christian. Prayer and the Bible are part of how we help, next to steps from CBT, a common talk therapy. You're welcome here, whatever you believe.",
      care: 'HopeBegins helps in the moment and points you to people. It does not diagnose, and it does not replace a doctor, counselor or therapist.',
    },
    who: {
      title: 'Who runs HopeBegins',
      intro:
        'HopeBegins was founded by Genesis and Hope Alegata, a married couple. Together, our mission is simple: help in less than a minute.',
      hope: 'Hope is a registered psychometrician (RPm) and a certified CBT coach, and reviewed our English and Taglish feeling and guide pages.',
      legal:
        'The organization behind HopeBegins is HopeBegins Today Inc., registered with the Securities and Exchange Commission (SEC) of the Philippines.',
      more: 'How we work',
      give: {
        before: 'HopeBegins stays free because people give. ',
        give: 'Give',
        or: ', or ',
        carry: 'pray for others as a Hope Carrier',
        after: '.',
      },
    },
  },
  fr: {
    steps: {
      title: 'Comment HopeBegins t’aide',
      items: [
        {
          title: 'Dis-nous ce que tu ressens',
          text: 'Touche ce qui te ressemble le plus. Sans compte, rien à écrire.',
        },
        {
          title: 'Essaie une petite chose',
          text: 'Un court exercice pensé pour ce que tu ressens, comme une respiration lente. Environ deux minutes.',
        },
        {
          title: 'Continue à ton rythme',
          text: 'Reviens pour ton bilan du jour, fais ton plan gratuit, demande une prière ou parle à quelqu’un.',
        },
      ],
    },
    talk: {
      title: 'Tu préfères parler à quelqu’un ?',
      person: {
        title: 'Appeler une ligne d’écoute',
        text: 'Une vraie personne, sur une ligne gratuite de ton pays.',
      },
      prayer: {
        title: 'Demander une prière',
        text: 'Un Hope Carrier va prier pour toi dans les 24 heures.',
      },
      ai: {
        title: 'Parler avec Hope AI',
        text: 'Un assistant IA pour en parler, de jour comme de nuit.',
      },
    },
    free: {
      title: 'Ici, tout est gratuit',
      lead: 'Pas de compte, rien à payer. Ton plan et tes bilans sont enregistrés sur ton téléphone.',
      rows: [
        {
          href: '/tools',
          title: 'Des outils pour t’apaiser',
          text: 'Respiration lente, ancrage 5-4-3-2-1, le quart d’heure des soucis et des jeux.',
          takes: '2 min',
        },
        {
          href: '/check-in',
          title: 'Bilan du jour',
          text: 'Touche la météo qui ressemble à ton humeur. Ton jasmin grandit chaque jour où tu reviens.',
          takes: '20 s',
        },
        {
          href: '/action-plan',
          title: 'Ton plan',
          text: 'Réponds à 9 questions rapides et reçois de petites étapes pensées pour toi.',
          takes: '9 questions',
        },
        {
          href: '/prayers',
          title: 'Prière',
          text: 'Dis-nous pour quoi prier, et un Hope Carrier prie pour toi.',
          takes: '24 h',
        },
        {
          href: '/daily-hope',
          title: 'Daily Hope',
          text: 'Un court e-mail d’encouragement chaque jour.',
          takes: '21 jours',
        },
      ],
    },
    faith: {
      text: 'HopeBegins est chrétien. La prière et la Bible font partie de notre façon d’aider, à côté d’étapes tirées de la TCC, une forme de psychothérapie très courante. Tout le monde est le bienvenu ici, quelles que soient ses croyances.',
      care: 'HopeBegins aide sur le moment et t’oriente vers des personnes. Il ne pose pas de diagnostic et ne remplace pas un médecin, un conseiller ou un thérapeute.',
    },
    who: {
      title: 'Qui est derrière HopeBegins',
      intro:
        'HopeBegins a été fondé par Genesis et Hope Alegata, un couple marié. Ensemble, notre mission est simple : de l’aide en moins d’une minute.',
      hope: 'Hope Alegata, RPm, psychométricienne agréée aux Philippines et coach certifiée en TCC, a relu les pages en anglais. Les pages en français sont rédigées à partir de ces pages relues.',
      legal:
        'La structure derrière HopeBegins est HopeBegins Today Inc., enregistrée auprès de la Securities and Exchange Commission (SEC) des Philippines.',
      more: 'Notre façon de travailler',
      give: {
        before: 'HopeBegins reste gratuit grâce aux dons. ',
        give: 'Fais un don',
        or: ', ou ',
        carry: 'prie pour les autres en devenant Hope Carrier',
        after: '.',
      },
    },
  },
  de: {
    steps: {
      title: 'So hilft dir HopeBegins',
      items: [
        {
          title: 'Sag uns, wie es dir geht',
          text: 'Tippe an, was am ehesten passt. Ohne Konto, ohne etwas zu schreiben.',
        },
        {
          title: 'Probier eine kleine Sache aus',
          text: 'Eine kurze Übung für genau dieses Gefühl, etwa langsames Atmen. Ungefähr zwei Minuten.',
        },
        {
          title: 'Mach in deinem Tempo weiter',
          text: 'Komm zum täglichen Check-in wieder, hol dir deinen kostenlosen Plan, bitte um Gebet oder sprich mit jemandem.',
        },
      ],
    },
    talk: {
      title: 'Lieber mit jemandem reden?',
      person: {
        title: 'Ein Hilfetelefon anrufen',
        text: 'Ein echter Mensch, bei einem kostenlosen Hilfetelefon in deinem Land.',
      },
      prayer: {
        title: 'Um Gebet bitten',
        text: 'Ein Hope Carrier betet innerhalb von 24 Stunden für dich.',
      },
      ai: {
        title: 'Mit Hope AI schreiben',
        text: 'Ein KI-Assistent, mit dem du Tag und Nacht darüber reden kannst.',
      },
    },
    free: {
      title: 'Alles hier ist kostenlos',
      lead: 'Kein Konto, keine Kosten. Dein Plan und deine Check-ins werden auf deinem Handy gespeichert.',
      rows: [
        {
          href: '/tools',
          title: 'Übungen zur Beruhigung',
          text: 'Langsam atmen, 5-4-3-2-1, Sorgenzeit und Spiele.',
          takes: '2 Min.',
        },
        {
          href: '/check-in',
          title: 'Täglicher Check-in',
          text: 'Tipp das Wetter an, das zu deiner Stimmung passt. Dein Jasmin wächst mit jedem Tag, an dem du wiederkommst.',
          takes: '20 Sek.',
        },
        {
          href: '/action-plan',
          title: 'Dein Plan',
          text: 'Beantworte 9 kurze Fragen und bekomm kleine Schritte, die zu dir passen.',
          takes: '9 Fragen',
        },
        {
          href: '/prayers',
          title: 'Gebet',
          text: 'Sag uns, wofür wir beten sollen, und ein Hope Carrier betet für dich.',
          takes: '24 Std.',
        },
        {
          href: '/daily-hope',
          title: 'Daily Hope',
          text: 'Jeden Tag eine kurze, ermutigende E-Mail.',
          takes: '21 Tage',
        },
      ],
    },
    faith: {
      text: 'HopeBegins ist christlich. Gebet und die Bibel gehören dazu, wie wir helfen, neben Schritten aus der KVT, einer verbreiteten Gesprächstherapie. Du bist hier willkommen, egal woran du glaubst.',
      care: 'HopeBegins hilft im Moment und bringt dich zu Menschen. Es stellt keine Diagnose und ersetzt keine Ärztin, keinen Arzt, keine Beratung und keine Therapie.',
    },
    who: {
      title: 'Wer hinter HopeBegins steht',
      intro:
        'HopeBegins wurde von Genesis und Hope Alegata gegründet, einem Ehepaar. Gemeinsam haben wir eine einfache Mission: Hilfe in weniger als einer Minute.',
      hope: 'Hope Alegata, RPm, mit Zulassung als Psychometrikerin auf den Philippinen und Zertifikat als KVT-Coach, hat die englischen Seiten geprüft. Die deutschen Seiten sind auf Grundlage dieser geprüften Seiten geschrieben.',
      legal:
        'Hinter HopeBegins steht die HopeBegins Today Inc., eingetragen bei der philippinischen Wertpapier- und Börsenaufsicht (SEC).',
      more: 'So arbeiten wir',
      give: {
        before: 'HopeBegins bleibt kostenlos, weil Menschen spenden. ',
        give: 'Spende',
        or: ' oder ',
        carry: 'bete als Hope Carrier für andere',
        after: '.',
      },
    },
  },
  es: {
    steps: {
      title: 'Cómo te ayuda HopeBegins',
      items: [
        {
          title: 'Cuéntanos cómo te sientes',
          text: 'Toca lo que más se parezca a lo que sientes. Sin cuenta y sin escribir nada.',
        },
        {
          title: 'Prueba algo pequeño',
          text: 'Un ejercicio corto pensado para lo que sientes, como respirar despacio. Unos dos minutos.',
        },
        {
          title: 'Sigue a tu ritmo',
          text: 'Vuelve para tu chequeo diario, arma tu plan gratis, pide oración o habla con alguien.',
        },
      ],
    },
    talk: {
      title: '¿Prefieres hablar con alguien?',
      person: {
        title: 'Llamar a una línea de ayuda',
        text: 'Una persona real, en una línea gratuita de tu país.',
      },
      prayer: {
        title: 'Pedir oración',
        text: 'Un Hope Carrier va a orar por ti en menos de 24 horas.',
      },
      ai: {
        title: 'Hablar con Hope AI',
        text: 'Un asistente de IA para desahogarte, de día o de noche.',
      },
    },
    free: {
      title: 'Todo aquí es gratis',
      lead: 'Sin cuenta y sin pagar nada. Tu plan y tus chequeos se guardan en tu celular.',
      rows: [
        {
          href: '/tools',
          title: 'Herramientas para calmarte',
          text: 'Respiración lenta, ejercicio 5-4-3-2-1, tiempo para preocuparte y juegos.',
          takes: '2 min',
        },
        {
          href: '/check-in',
          title: 'Chequeo diario',
          text: 'Toca el clima que más se parece a tu ánimo. Tu jazmín crece cada día que vuelves.',
          takes: '20 s',
        },
        {
          href: '/action-plan',
          title: 'Tu plan',
          text: 'Responde 9 preguntas rápidas y recibe pasos pequeños hechos para ti.',
          takes: '9 preguntas',
        },
        {
          href: '/prayers',
          title: 'Oración',
          text: 'Cuéntanos por qué orar, y un Hope Carrier ora por ti.',
          takes: '24 h',
        },
        {
          href: '/daily-hope',
          title: 'Daily Hope',
          text: 'Un correo corto y alentador cada día.',
          takes: '21 días',
        },
      ],
    },
    faith: {
      text: 'HopeBegins es cristiano. La oración y la Biblia son parte de cómo ayudamos, junto a pasos de la TCC, una terapia psicológica muy común. Aquí hay lugar para ti, creas lo que creas.',
      care: 'HopeBegins ayuda en el momento y te acerca a personas. No da diagnósticos y no reemplaza a un médico, consejero o terapeuta.',
    },
    who: {
      title: 'Quién está detrás de HopeBegins',
      intro:
        'HopeBegins lo fundaron Genesis y Hope Alegata, un matrimonio. Nuestra misión es sencilla: ayuda en menos de un minuto.',
      hope: 'Hope Alegata, RPm, psicometrista con licencia en Filipinas y coach certificada en TCC, revisó las páginas en inglés. Las páginas en español están escritas a partir de esas páginas revisadas.',
      legal:
        'Detrás de HopeBegins está HopeBegins Today Inc., registrada ante la Comisión de Bolsa y Valores (SEC) de Filipinas.',
      more: 'Cómo trabajamos',
      give: {
        before: 'HopeBegins sigue siendo gratis gracias a quienes donan. ',
        give: 'Dona',
        or: ' u ',
        carry: 'ora por otros como Hope Carrier',
        after: '.',
      },
    },
  },
  ko: {
    steps: {
      title: 'HopeBegins가 돕는 방법',
      items: [
        {
          title: '지금 마음을 골라요',
          text: '가장 가까운 걸 눌러 주세요. 가입도, 글쓰기도 필요 없어요.',
        },
        {
          title: '작은 것 하나를 해 봐요',
          text: '그 마음에 맞춘 짧은 연습이에요. 천천히 숨쉬기 같은 거예요. 2분쯤 걸려요.',
        },
        {
          title: '내 속도로 이어 가요',
          text: '오늘의 체크인을 하고, 무료 계획을 받고, 기도를 부탁하거나 누군가와 이야기해요.',
        },
      ],
    },
    talk: {
      title: '누군가와 이야기하고 싶나요?',
      person: {
        title: '상담 전화하기',
        text: '내가 있는 나라의 무료 상담 전화에서 실제 사람과 이야기해요.',
      },
      prayer: {
        title: '기도 부탁하기',
        text: '24시간 안에 Hope Carrier가 기도해 줄 거예요.',
      },
      ai: {
        title: 'Hope AI와 이야기하기',
        text: '밤이든 낮이든 이야기를 들어 주는 AI 도우미예요.',
      },
    },
    free: {
      title: '여기 있는 건 모두 무료예요',
      lead: '계정도, 비용도 없어요. 내 계획과 체크인은 내 휴대폰에 저장돼요.',
      rows: [
        {
          href: '/tools',
          title: '마음을 가라앉히는 도구',
          text: '천천히 숨쉬기, 5-4-3-2-1 그라운딩, 걱정 시간, 게임이 있어요.',
          takes: '2분',
        },
        {
          href: '/check-in',
          title: '오늘의 체크인',
          text: '지금 기분과 닮은 날씨를 눌러요. 다시 올 때마다 재스민이 자라요.',
          takes: '20초',
        },
        {
          href: '/action-plan',
          title: '내 계획',
          text: '짧은 질문 9개에 답하면 나에게 맞는 작은 단계가 나와요.',
          takes: '질문 9개',
        },
        {
          href: '/prayers',
          title: '기도',
          text: '기도 제목을 알려 주면 Hope Carrier가 기도해 줘요.',
          takes: '24시간',
        },
        {
          href: '/daily-hope',
          title: 'Daily Hope',
          text: '매일 짧은 격려 이메일이 와요.',
          takes: '21일',
        },
      ],
    },
    faith: {
      text: 'HopeBegins는 기독교 신앙에 뿌리를 두고 있어요. 기도와 성경은 저희가 돕는 방법의 하나이고, 널리 쓰이는 심리치료인 인지행동치료(CBT)의 단계와 함께해요. 무엇을 믿든 누구나 환영해요.',
      care: 'HopeBegins는 힘든 순간에 돕고, 도와줄 사람에게 이어 줘요. 진단을 내리지 않고, 의사나 상담사, 치료사를 대신하지 않아요.',
    },
    who: {
      title: 'HopeBegins를 만든 사람들',
      intro:
        'HopeBegins는 부부인 Genesis와 Hope Alegata가 세웠어요. 저희의 사명은 단순해요. 1분 안에 도움이 닿게 하는 거예요.',
      hope: '필리핀 공인 심리측정사이자 인증받은 CBT 코치인 Hope Alegata, RPm이 영어 페이지를 검토했어요. 한국어 페이지는 검토를 거친 영어 페이지를 바탕으로 썼어요.',
      legal:
        'HopeBegins는 필리핀 증권거래위원회(SEC)에 등록된 HopeBegins Today Inc.가 운영해요.',
      more: '저희가 일하는 방식',
      give: {
        before: 'HopeBegins는 후원 덕분에 무료로 운영돼요. ',
        give: '후원하기',
        or: ' 또는 ',
        carry: 'Hope Carrier로 함께 기도하기',
        after: '',
      },
    },
  },
};

function LinkList({ links }: { links: Feeling[] }) {
  return (
    <ul className="mt-3 divide-y divide-[#ECE8E1] border-y border-[#ECE8E1]">
      {links.map((link) => (
        <li key={link.href} lang={link.lang}>
          <Link href={link.href} className={rowLinkClass}>
            <span>{link.label}</span>
            <ArrowRight aria-hidden className={rowArrowClass} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const rowLinkClass =
  'group flex min-h-11 items-center justify-between gap-4 py-2.5 transition-colors hover:text-[#5c4f3b] focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4';
const rowArrowClass =
  'h-4 w-4 shrink-0 text-[#B5AC9E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#6E5F47] motion-reduce:transition-none';
// The Freedom section on the home page, in the two languages it has.
const FREEDOM_HOME: Record<Lang, { title: string; lead: string }> = {
  en: {
    title: 'Freedom, a few minutes a day',
    lead: 'Five 21-day paths: anxiety, overthinking, guilt and shame, unforgiveness, and porn. About five minutes a day, all on your phone. Miss a day or slip, and you carry on from where you stopped.',
  },
  tl: {
    title: 'Freedom, ilang minuto bawat araw',
    lead: 'Limang 21-araw na path: anxiety, overthinking, guilt at hiya, sama ng loob, at porn. Mga limang minuto kada araw, at nasa phone mo lang ang lahat. Kapag may na-miss kang araw o nag-slip ka, ituloy mo lang kung saan ka huminto.',
  },
  fr: {
    title: 'Liberté, quelques minutes par jour',
    lead: 'Cinq programmes de 21\u00a0jours\u00a0: l’anxiété, les ruminations, la culpabilité et la honte, la rancune, le porno. Environ cinq minutes par jour, tout sur ton téléphone. Un jour manqué ou un écart, et tu reprends là où tu en étais.',
  },
  de: {
    title: 'Freiheit, ein paar Minuten am Tag',
    lead: 'Fünf 21-Tage-Programme: Angst, Grübeln, Schuld und Scham, Groll und Pornos. Etwa fünf Minuten am Tag, alles auf deinem Handy. Einen Tag verpasst oder einen Ausrutscher gehabt? Du machst da weiter, wo du aufgehört hast.',
  },
  es: {
    title: 'Libertad, unos minutos al día',
    lead: 'Cinco programas de 21 días: la ansiedad, pensar de más, la culpa y la vergüenza, el rencor y el porno. Unos cinco minutos al día, todo en tu celular. Si te saltas un día o tienes un tropiezo, sigues desde donde te quedaste.',
  },
  ko: {
    title: '자유, 하루 몇 분이면 돼요',
    lead: '불안, 생각 과잉, 죄책감과 수치심, 원망, 포르노에서 벗어나는 21일 과정 다섯 가지예요. 하루 5분 정도, 모두 휴대폰 안에서 해요. 하루를 놓치거나 실수해도 멈춘 곳에서 다시 이어 가면 돼요.',
  },
};

const sectionTitleClass =
  'text-balance font-playfair text-[2rem] leading-[1] tracking-[-0.03em] md:text-5xl';
const inlineLinkClass =
  'underline underline-offset-4 transition-colors hover:text-[#5c4f3b]';

/**
 * Everything under the "Not okay today?" screen, for anyone who scrolls on
 * and for search engines: someone to talk to, what's here and how long it
 * takes, people's stories, who runs HopeBegins (and the faith we work from,
 * told only there), and the pages people search for most.
 */
export function HomeAbout({ lang = 'en' }: { lang?: Lang } = {}) {
  const t = lang === 'tl' ? TAGLISH : noTl(COPY, lang);
  const home = noTl(HOME, lang);
  const talkPhoto = photo('talk', photoTurn(), 0, lang);

  return (
    <div className="text-[#6E5F47]">
      {/* What happens after the first tap, so nobody taps into the unknown. */}
      <section
        aria-labelledby="steps-title"
        className="border-t border-[#E2DFDA] bg-white px-6 py-14 md:py-16"
      >
        <div className="mx-auto max-w-[64rem]">
          <h2 id="steps-title" className={sectionTitleClass}>
            {home.steps.title}
          </h2>
          <ol className="mt-8 grid gap-8 md:mt-10 md:grid-cols-3 md:gap-10">
            {home.steps.items.map((step, index) => (
              <li
                key={step.title}
                className="hb-scroll-in border-t-2 border-[#6E5F47] pt-4"
              >
                <span
                  aria-hidden
                  className="font-playfair text-4xl leading-none text-[#AEC488]"
                >
                  {index + 1}
                </span>
                <h3 className="mt-3 font-poppins text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Someone to talk to: a person, prayer, or Hope AI. */}
      <section
        id="talk"
        aria-labelledby="talk-title"
        className="scroll-mt-24 border-t border-[#E2DFDA] px-6 py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-[64rem] gap-8 md:grid-cols-2 md:items-center md:gap-14">
          <span className="hb-scroll-in relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFF3E7]">
            <Image
              src={talkPhoto.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 480px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </span>
          <div>
            <h2 id="talk-title" className={sectionTitleClass}>
              {home.talk.title}
            </h2>
            <ul className="hb-scroll-in mt-6 divide-y divide-[#E2DFDA] border-y border-[#E2DFDA]">
              <li>
                <EcoachLink linkName="ecoach_home" className={talkRowClass}>
                  <TalkRow item={home.talk.person} />
                </EcoachLink>
              </li>
              <li>
                <Link href="/prayers" className={talkRowClass}>
                  <TalkRow item={home.talk.prayer} />
                </Link>
              </li>
              <li>
                <Link href="/hope-ai" className={talkRowClass}>
                  <TalkRow item={home.talk.ai} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/*
       * What's here, as a timetable: each thing, what it is, and what it
       * takes. "Help in less than a minute" holds because the numbers do.
       */}
      <section
        aria-labelledby="free-title"
        className="border-t border-[#E2DFDA] bg-white px-6 py-14 md:py-20"
      >
        <div className="mx-auto max-w-[64rem]">
          <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-14">
            <h2 id="free-title" className={sectionTitleClass}>
              {home.free.title}
            </h2>
            <p className="max-w-md text-lg leading-relaxed">{home.free.lead}</p>
          </div>
          <ul className="hb-scroll-in mt-8 border-t-2 border-[#6E5F47] md:mt-10">
            {home.free.rows.map((row) => (
              <li key={row.href} className="border-b border-[#E2DFDA]">
                <Link
                  href={row.href}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 py-5 transition-colors hover:bg-[#FCFDFA] focus-visible:bg-[#FCFDFA] focus-visible:outline-none md:grid-cols-[16rem_minmax(0,1fr)_7rem] md:items-baseline md:px-2"
                >
                  <span className="font-playfair text-2xl leading-tight tracking-[-0.02em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 group-focus-visible:underline">
                    {row.title}
                  </span>
                  <span className="col-span-2 row-start-2 leading-relaxed md:col-span-1 md:col-start-2 md:row-start-1">
                    {row.text}
                  </span>
                  <span className="col-start-2 row-start-1 text-right font-poppins text-sm font-semibold tabular-nums text-[#8A7D68] md:col-start-3">
                    {row.takes}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Freedom: the 21-day paths. */}
      <section
        aria-labelledby="freedom-title"
        className="border-t border-[#E2DFDA] px-6 py-14 md:py-20"
      >
        <div className="mx-auto max-w-[64rem]">
          <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-14">
            <h2 id="freedom-title" className={sectionTitleClass}>
              {FREEDOM_HOME[lang].title}
            </h2>
            <p className="max-w-md text-lg leading-relaxed">
              {FREEDOM_HOME[lang].lead}
            </p>
          </div>
          <ul className="hb-scroll-in mt-8 grid gap-3 sm:grid-cols-2 md:mt-10 lg:grid-cols-6">
            {FREEDOM_SLUGS.map((slug, index) => (
              <li key={slug} className={freedomCellClass(index)}>
                <FreedomInvite
                  slug={slug}
                  lang={lang}
                  from="home"
                  inList
                  className="h-full"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Real people's stories, one at a time, and a way to add one. */}
      <HopeStoriesSection lang={lang} className="px-6 py-14 md:py-20" />

      {/* The people who run HopeBegins. */}
      <section
        aria-labelledby="who-title"
        className="border-t border-[#E2DFDA] px-6 py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-[64rem] gap-8 md:grid-cols-2 md:items-center md:gap-16">
          <Image
            src={FOUNDERS_PHOTO}
            alt={foundersAlt(lang)}
            placeholder="blur"
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 45vw, 100vw"
            className="hb-scroll-in aspect-[4/3] w-full rounded-2xl object-cover object-[50%_10%]"
          />
          <div>
            <h2 id="who-title" className={sectionTitleClass}>
              {home.who.title}
            </h2>
            <p className="mt-5 leading-relaxed">{home.who.intro}</p>
            <p className="mt-3 leading-relaxed">{home.who.hope}</p>
            <p className="mt-3 leading-relaxed">{home.faith.text}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#7A6E5A]">
              {home.who.legal}
            </p>
            <Link
              href={FOUNDERS_PATH}
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-poppins font-semibold underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {home.who.more}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <p className="mt-6 border-t border-[#E2DFDA] pt-6 leading-relaxed">
              {home.who.give.before}
              <Link href="/give-hope" className={inlineLinkClass}>
                {home.who.give.give}
              </Link>
              {home.who.give.or}
              <Link href="/be-carrier" className={inlineLinkClass}>
                {home.who.give.carry}
              </Link>
              {home.who.give.after}
            </p>
          </div>
        </div>
      </section>

      {/*
       * What HopeBegins is, and the guides people search for most. The
       * feeling pages aren't listed here: the six choices at the top open
       * them, and the footer links every one of them on every page.
       */}
      <section
        aria-labelledby="about-title"
        className="border-t border-[#E2DFDA] px-6 py-14 md:py-20"
      >
        <div className="mx-auto grid max-w-[64rem] gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16">
          <div>
            <h2 id="about-title" className={sectionTitleClass}>
              {t.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              {t.body} {t.story}
            </p>
            <p className="mt-4 leading-relaxed">{home.faith.care}</p>
            {t.aside && (
              <p lang={t.aside.lang} className="mt-4 leading-relaxed">
                {t.aside.text}
              </p>
            )}
            <p className="mt-6 leading-relaxed">
              {t.numberAsk}{' '}
              <Link href={t.numberLink.href} className={inlineLinkClass}>
                {t.numberLink.label}
              </Link>
              . {t.storiesAsk}{' '}
              <Link href="/blog" className={inlineLinkClass}>
                {t.storiesLink}
              </Link>
              .
            </p>
          </div>

          <div className="grid content-start gap-8 md:pt-3">
            <div>
              <h3 className={listTitleClass}>{t.guidesTitle}</h3>
              <LinkList links={t.guides} />
            </div>
            {t.philippines && (
              <div>
                <h3 className={listTitleClass}>{t.philippines.title}</h3>
                <LinkList links={t.philippines.pages} />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

const listTitleClass =
  'font-poppins text-sm font-semibold uppercase tracking-[0.08em] text-[#8A7D68]';

const talkRowClass =
  'group flex min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:text-[#5c4f3b] focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4';

function TalkRow({ item }: { item: Item }) {
  return (
    <>
      <span>
        <span className="block font-poppins text-lg font-semibold">
          {item.title}
        </span>
        <span className="mt-0.5 block leading-relaxed">{item.text}</span>
      </span>
      <ArrowRight aria-hidden className={rowArrowClass} />
    </>
  );
}
