import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import Link from '@/components/ui/LocalLink';

const linkClass =
  'inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#5c4f3b]';
const inlineLinkClass = 'underline underline-offset-4 hover:text-[#5c4f3b]';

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
  feelingsTitle: string;
  feelings: Feeling[];
  /** The guides people search for most: Bible verses, and helping a friend. */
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
    body: 'HopeBegins is free, faith-driven support for anyone who feels anxious, low, tired or alone. Pick how you feel and get one small thing to try today, a free personal plan, calming tools, someone to pray for you, an e-coach you can message on Messenger, and the free helplines where you live.',
    story:
      'HopeBegins started in the Philippines. Today it also reaches people in France, Germany, Austria, Switzerland, Latin America and Korea, each in their own language.',
    feelingsTitle: 'Start with how you feel',
    // The feelings people search for most, in their own words.
    feelings: [
      { href: '/tired-of-everything', label: 'Tired of everything' },
      { href: '/i-feel-alone', label: 'I feel alone' },
      { href: '/i-feel-depressed', label: 'I feel depressed' },
      { href: '/how-to-calm-anxiety', label: 'How to calm anxiety' },
      {
        href: '/cant-sleep-overthinking',
        label: "Can't sleep from overthinking",
      },
      { href: '/panic-attack-what-to-do', label: 'Panic attack: what to do' },
      { href: '/i-feel-lost', label: 'I feel lost' },
      { href: '/burnout', label: 'Burnout' },
    ],
    guidesTitle: 'Bible verses, and how to help a friend',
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
      // The ten pages with the most Google searches from the Philippines,
      // October to December 2026 (Search Console). Look again each quarter.
      pages: [
        {
          href: '/paano-mawala-ang-anxiety',
          label: 'Paano mawala ang kaba at anxiety',
          lang: 'tl',
        },
        { href: '/depressed-ako', label: 'Depressed ako', lang: 'tl' },
        {
          href: '/mental-health-sa-tagalog',
          label: 'Mental health sa Tagalog',
          lang: 'tl',
        },
        {
          href: '/burnout-sa-trabaho',
          label: 'Burnout sa trabaho',
          lang: 'tl',
        },
        { href: '/pagod-na-ako', label: 'Pagod na ako', lang: 'tl' },
        {
          href: '/bible-verse-para-sa-anxiety',
          label: 'Bible verse para sa anxiety',
          lang: 'tl',
        },
        { href: '/wala-akong-kausap', label: 'Wala akong kausap', lang: 'tl' },
        {
          href: '/hindi-ko-alam-gagawin-ko-sa-buhay',
          label: 'Hindi ko alam gagawin ko sa buhay',
          lang: 'tl',
        },
        {
          href: '/bible-verse-para-sa-malungkot',
          label: 'Bible verse para sa malungkot',
          lang: 'tl',
        },
        {
          href: '/free-mental-health-help-philippines',
          label: 'Free mental health help in the Philippines',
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
    body: 'HopeBegins est un soutien gratuit, porté par la foi chrétienne, pour toute personne en France, en Belgique, en Suisse ou au Québec qui se sent anxieuse, à plat, épuisée ou seule. Choisis ce que tu ressens et reçois une petite chose à essayer aujourd’hui, un plan personnel gratuit, des outils pour t’apaiser, quelqu’un qui prie pour toi et les lignes d’écoute gratuites de ton pays.',
    story:
      'Tout a commencé aux Philippines. Aujourd’hui, HopeBegins parle aussi français pour rejoindre la France et toute la francophonie.',
    feelingsTitle: 'Commence par ce que tu ressens',
    feelings: [
      { href: '/tired-of-everything', label: 'Je suis à bout' },
      { href: '/i-feel-alone', label: 'La solitude me pèse' },
      { href: '/i-feel-depressed', label: 'Je déprime' },
      { href: '/how-to-calm-anxiety', label: 'Comment calmer l’anxiété' },
      {
        href: '/cant-sleep-overthinking',
        label: 'Je pense trop, je ne dors plus',
      },
      {
        href: '/panic-attack-what-to-do',
        label: 'Crise de panique : que faire ?',
      },
      { href: '/i-feel-lost', label: 'Je ne sais plus quoi faire de ma vie' },
      { href: '/burnout', label: 'Burn-out' },
    ],
    guidesTitle: 'Des versets bibliques, et comment aider un ami',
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
    body: 'HopeBegins ist kostenlose, christlich geprägte Unterstützung für alle in Deutschland, Österreich und der Schweiz, die sich ängstlich, niedergeschlagen, erschöpft oder allein fühlen. Wähl aus, wie es dir geht. Dann bekommst du eine kleine Sache für heute, einen kostenlosen persönlichen Plan, Übungen zur Beruhigung, jemanden, der für dich betet, und die kostenlosen Hilfetelefone in deinem Land.',
    story:
      'Angefangen hat HopeBegins auf den Philippinen. Jetzt spricht es auch Deutsch, damit es Menschen in Deutschland, Österreich und der Schweiz erreicht.',
    feelingsTitle: 'Fang bei dem an, was du fühlst',
    feelings: [
      { href: '/tired-of-everything', label: 'Mir ist alles zu viel' },
      { href: '/i-feel-alone', label: 'Ich fühle mich allein' },
      { href: '/i-feel-depressed', label: 'Ich fühle mich depressiv' },
      { href: '/how-to-calm-anxiety', label: 'Was gegen Angst hilft' },
      { href: '/cant-sleep-overthinking', label: 'Grübeln statt Schlafen' },
      { href: '/panic-attack-what-to-do', label: 'Panikattacke: was tun?' },
      { href: '/i-feel-lost', label: 'Ich fühle mich verloren' },
      { href: '/burnout', label: 'Burnout' },
    ],
    guidesTitle: 'Bibelverse und wie du anderen beistehst',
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
    body: 'HopeBegins es un apoyo gratuito y basado en la fe cristiana para cualquier persona en México y en toda Latinoamérica que sienta ansiedad, tristeza, cansancio o soledad. Elige cómo te sientes y recibe una cosa pequeña para probar hoy, un plan personal gratis, herramientas para calmarte, alguien que ore por ti y las líneas de ayuda gratuitas de tu país.',
    story:
      'HopeBegins empezó en Filipinas. Hoy también habla español para llegar a México y a toda Latinoamérica.',
    feelingsTitle: 'Empieza por cómo te sientes',
    feelings: [
      { href: '/tired-of-everything', label: 'Me cansé de todo' },
      { href: '/i-feel-alone', label: 'Siento que no tengo a nadie' },
      { href: '/i-feel-depressed', label: 'Creo que tengo depresión' },
      { href: '/how-to-calm-anxiety', label: 'Cómo calmar la ansiedad' },
      {
        href: '/cant-sleep-overthinking',
        label: 'No puedo dormir de tanto pensar',
      },
      {
        href: '/panic-attack-what-to-do',
        label: 'Ataque de pánico: qué hacer',
      },
      { href: '/i-feel-lost', label: 'No sé qué hacer con mi vida' },
      { href: '/burnout', label: 'Burnout' },
    ],
    guidesTitle: 'Versículos y cómo ayudar a alguien',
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
    body: 'HopeBegins는 기독교 신앙에 뿌리를 둔 무료 마음 돌봄이에요. 한국에서 불안하거나, 우울하거나, 지치거나, 외로운 사람 누구에게나 열려 있어요. 지금 기분을 고르면 오늘 해 볼 작은 일 하나, 무료 맞춤 계획, 마음을 가라앉히는 도구, 기도해 줄 사람, 109 같은 무료 상담 전화를 찾을 수 있어요.',
    story:
      'HopeBegins는 필리핀에서 시작했어요. 지금은 프랑스, 독일, 오스트리아, 스위스, 중남미, 한국에서도 각 나라의 말로 사람들을 만나고 있어요.',
    feelingsTitle: '지금 마음에서 시작해 보세요',
    feelings: [
      { href: '/tired-of-everything', label: '모든 게 지쳐요' },
      { href: '/i-feel-alone', label: '외로워요' },
      { href: '/i-feel-depressed', label: '우울해요' },
      { href: '/how-to-calm-anxiety', label: '불안을 가라앉히는 법' },
      { href: '/cant-sleep-overthinking', label: '생각이 많아 잠이 안 와요' },
      { href: '/panic-attack-what-to-do', label: '공황발작이 왔을 때' },
      { href: '/i-feel-lost', label: '인생이 막막해요' },
      { href: '/burnout', label: '번아웃' },
    ],
    guidesTitle: '성경 말씀과 친구를 돕는 법',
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
  feelings: [
    { href: '/pagod-na-ako', label: 'Pagod na ako', lang: 'tl' },
    { href: '/wala-akong-kausap', label: 'Wala akong kausap', lang: 'tl' },
    { href: '/depressed-ako', label: 'Depressed ako', lang: 'tl' },
    {
      href: '/paano-mawala-ang-anxiety',
      label: 'Paano mawala ang anxiety',
      lang: 'tl',
    },
    {
      href: '/hindi-makatulog-sa-kakaisip',
      label: 'Hindi makatulog sa kakaisip',
      lang: 'tl',
    },
    {
      href: '/panic-attack-ano-gagawin',
      label: 'Panic attack: ano ang gagawin',
      lang: 'tl',
    },
  ],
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

function LinkList({ links }: { links: Feeling[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => (
        <li key={link.href} lang={link.lang}>
          <Link href={link.href} className={linkClass}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Below the "Not okay today?" screen: what HopeBegins is, in plain words,
 * for anyone who scrolls on and for search engines, with the main ways in.
 */
export function HomeAbout({ lang = 'en' }: { lang?: Lang } = {}) {
  const t = lang === 'tl' ? TAGLISH : noTl(COPY, lang);
  return (
    <section
      aria-labelledby="about-title"
      className="px-6 py-16 text-[#6E5F47] md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2
            id="about-title"
            className="text-balance font-playfair text-3xl leading-[0.95] tracking-[-0.04em] md:text-4xl"
          >
            {t.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed">{t.body}</p>
          <p className="mt-4 leading-relaxed">{t.story}</p>
          {t.aside && (
            <p lang={t.aside.lang} className="mt-4 leading-relaxed">
              {t.aside.text}
            </p>
          )}
        </div>

        <h3 className="mt-10 font-poppins text-lg font-semibold">
          {t.feelingsTitle}
        </h3>
        <LinkList links={t.feelings} />

        <h3 className="mt-8 font-poppins text-lg font-semibold">
          {t.guidesTitle}
        </h3>
        <LinkList links={t.guides} />

        {t.philippines && (
          <>
            <h3 className="mt-8 font-poppins text-lg font-semibold">
              {t.philippines.title}
            </h3>
            <LinkList links={t.philippines.pages} />
          </>
        )}

        <p className="mt-8 max-w-2xl leading-relaxed">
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
    </section>
  );
}
