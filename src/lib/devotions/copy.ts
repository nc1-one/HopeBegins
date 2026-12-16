import type { Lang } from '../i18n';

/**
 * The words around the devotionals, in every language they are written in.
 * Taglish pages use the English devotionals, so 'tl' reads as English.
 * The devotionals' own text is in luke/<lang>.ts.
 */
export type DevotionLang = 'en' | 'fr' | 'de' | 'es' | 'ko';

export const devotionLang = (lang: Lang): DevotionLang =>
  lang === 'tl' ? 'en' : lang;

/** Where the day's chapter is read outside English (see reader.ts). */
export interface ReaderCopy {
  /** The Bible's name: "Louis Segond 1910". */
  version: string;
  minutes: (minutes: number) => string;
  /** "Read Luke 1 on bible.com" */
  open: (reading: string) => string;
  newTab: string;
}

export interface DevotionCopy {
  devotions: string;
  /** Under the Devotions title. */
  subtitle: string;
  openNow: string;
  /** A series on set dates: "25 days · December 1 to 25". */
  datedSeries: (days: number, month: string) => string;
  chapterADay: (days: number) => string;
  more: string;
  eachDay: string;
  /** The five steps of each day: [step, what it is]. */
  steps: [string, string][];
  start: (reading: string) => string;
  continueAt: (day: number, reading: string) => string;
  readOnDevice: (read: number, total: number) => string;
  allDays: (total: number) => string;
  dayN: (day: number) => string;
  readMark: string;
  today: string;
  pickUp: (day: number, reading: string) => string;
  allRead: (total: number) => string;
  dayOf: (day: number, total: number) => string;
  stepOf: (step: number) => string;
  readTitle: (reading: string) => string;
  inPassage: string;
  inChapter: string;
  verseToHold: string;
  learn: string;
  reflect: string;
  apply: string;
  applyIntro: string;
  pray: string;
  prayIntro: string;
  keepPraying: string;
  /** "Want someone to pray with you? [Ask for prayer]. A Hope Carrier …" */
  askPrayer: [string, string, string];
  readToday: string;
  markRead: string;
  ticked: (day: number) => string;
  tickHint: string;
  next: (label: string) => string;
  finishToday: string;
  nextLabel: (day: number, reading: string, title: string) => string;
  /** Where the Bible text comes from, and who wrote the rest. */
  credit: string;
  crumbDay: (day: number, reading: string) => string;
  /** The day's search title, with its date for a dated series. */
  headline: (reading: string, title: string, date?: string) => string;
  describe: (
    day: number,
    series: string,
    reading: string,
    title: string,
    date?: string
  ) => string;
  views: (views: number) => string;
  reader?: ReaderCopy;
  warRoom: {
    /** The short line under a day's title: [before, app name, after]. */
    line: [string, string, string];
    from: string;
    title: string;
    body: string;
    open: string;
  };
  newTab: string;
}

export const DEVOTION_COPY: Record<DevotionLang, DevotionCopy> = {
  en: {
    devotions: 'Devotions',
    subtitle:
      'Read the Bible a little each day, with a few thoughts and a prayer to take with you. Free, no sign-up.',
    openNow: 'Open now',
    datedSeries: (days, month) => `${days} days · ${month} 1 to ${days}`,
    chapterADay: (days) => `${days} days · one chapter a day`,
    more: 'More devotionals are on the way.',
    eachDay: 'Each day, about 15 minutes',
    steps: [
      ['Read', 'the day’s chapter, in the ESV or the NASB'],
      ['Learn', 'three things from the passage'],
      ['Reflect', 'on what it means for you'],
      ['Apply', 'with three questions to live it out'],
      ['Pray', 'a prayer to take into your day'],
    ],
    start: (reading) => `Start Day 1: ${reading}`,
    continueAt: (day, reading) => `Continue: Day ${day}, ${reading}`,
    readOnDevice: (read, total) =>
      `${read} of ${total} days read on this device.`,
    allDays: (total) => `All ${total} days`,
    dayN: (day) => `Day ${day}`,
    readMark: ' (read)',
    today: 'Today',
    pickUp: (day, reading) => `Pick up at Day ${day}: ${reading}`,
    allRead: (total) => `You read all ${total} days`,
    dayOf: (day, total) => `Day ${day} of ${total}`,
    stepOf: (step) => `Step ${step} of 5`,
    readTitle: (reading) => `Read ${reading}`,
    inPassage: 'In this passage:',
    inChapter: 'In this chapter:',
    verseToHold: 'A verse to hold on to:',
    learn: 'Three things to learn',
    reflect: 'Reflect',
    apply: 'Apply',
    applyIntro: 'Pick one to think about today, or talk it over with a friend.',
    pray: 'Pray',
    prayIntro: 'Pray this out loud or quietly, or in your own words.',
    keepPraying: 'Keep praying in Prayer War Room',
    askPrayer: [
      'Want someone to pray with you? ',
      'Ask for prayer',
      '. A Hope Carrier will pray for you.',
    ],
    readToday: 'Read today',
    markRead: 'I read and prayed today',
    ticked: (day) =>
      `Day ${day} is ticked on this device. Tap again to untick it.`,
    tickHint: 'Ticks a day on this device, so you know where to pick up.',
    next: (label) => `Next: ${label} →`,
    finishToday: 'Finish today',
    nextLabel: (day, reading, title) => `Day ${day}: ${reading}, ${title}`,
    credit:
      'The NASB® reading is shown from bible.lockman.org, © The Lockman Foundation (lockman.org). The ESV® link opens esv.org, © Crossway. The thoughts, questions and prayers are written by HopeBegins.',
    crumbDay: (day, reading) => `Day ${day}: ${reading}`,
    headline: (reading, title, date) =>
      `${reading} devotional${date ? ` for ${date}` : ''}: ${title}`,
    describe: (day, series, reading, title, date) =>
      `Day ${day} of ${series}${date ? ` (${date})` : ''}: ${reading}, “${title}”. Three things to learn, a reflection, questions to live it out and a prayer. Free, no sign-up.`,
    views: (views) =>
      `${views.toLocaleString('en')} ${views === 1 ? 'view' : 'views'}`,
    warRoom: {
      line: [
        'Pray along in ',
        'Prayer War Room',
        ', HopeBegins’ free prayer app',
      ],
      from: 'From HopeBegins',
      title: 'Pray along in Prayer War Room',
      body: 'Our free prayer app. Keep a prayer list and pray through it step by step, write in a private prayer journal, and pray together with family, friends or your Bible study group.',
      open: 'Open Prayer War Room',
    },
    newTab: '(opens in a new tab)',
  },
  fr: {
    devotions: 'Méditations',
    subtitle:
      'Lis la Bible un peu chaque jour, avec quelques pensées et une prière à emporter. Gratuit, sans inscription.',
    openNow: 'Disponibles maintenant',
    datedSeries: (days, month) => `${days} jours · du 1er au ${days} ${month}`,
    chapterADay: (days) => `${days} jours · un chapitre par jour`,
    more: 'D’autres méditations arrivent bientôt.',
    eachDay: 'Chaque jour, environ 15 minutes',
    steps: [
      ['Lire', 'le chapitre du jour, dans la Bible Louis Segond'],
      ['Retenir', 'trois choses du passage'],
      ['Réfléchir', 'à ce que cela veut dire pour toi'],
      ['Vivre', 'avec trois questions pour le mettre en pratique'],
      ['Prier', 'une prière à emporter dans ta journée'],
    ],
    start: (reading) => `Commencer le jour 1 : ${reading}`,
    continueAt: (day, reading) => `Reprendre : jour ${day}, ${reading}`,
    readOnDevice: (read, total) =>
      `${read} jours sur ${total} lus sur cet appareil.`,
    allDays: (total) => `Les ${total} jours`,
    dayN: (day) => `Jour ${day}`,
    readMark: ' (lu)',
    today: 'Aujourd’hui',
    pickUp: (day, reading) => `Reprendre au jour ${day} : ${reading}`,
    allRead: (total) => `Tu as lu les ${total} jours`,
    dayOf: (day, total) => `Jour ${day} sur ${total}`,
    stepOf: (step) => `Étape ${step} sur 5`,
    readTitle: (reading) => `Lire ${reading}`,
    inPassage: 'Dans ce passage :',
    inChapter: 'Dans ce chapitre :',
    verseToHold: 'Un verset à garder :',
    learn: 'Trois choses à retenir',
    reflect: 'Réfléchir',
    apply: 'Vivre',
    applyIntro:
      'Choisis-en une pour y penser aujourd’hui, ou parles-en avec un ami.',
    pray: 'Prier',
    prayIntro: 'Prie-la à voix haute ou en silence, ou avec tes propres mots.',
    keepPraying: 'Continuer à prier dans Prayer War Room',
    askPrayer: [
      'Tu veux que quelqu’un prie avec toi ? ',
      'Demande une prière',
      '. Un Hope Carrier priera pour toi.',
    ],
    readToday: 'Lu aujourd’hui',
    markRead: 'J’ai lu et prié aujourd’hui',
    ticked: (day) =>
      `Le jour ${day} est coché sur cet appareil. Touche encore pour le décocher.`,
    tickHint: 'Coche le jour sur cet appareil, pour savoir où reprendre.',
    next: (label) => `Suivant : ${label} →`,
    finishToday: 'Terminer la journée',
    nextLabel: (day, reading, title) => `Jour ${day} : ${reading}, ${title}`,
    credit:
      'Le texte biblique s’ouvre sur bible.com, dans la Bible Louis Segond 1910. Les pensées, les questions et les prières sont écrites par HopeBegins.',
    crumbDay: (day, reading) => `Jour ${day} : ${reading}`,
    headline: (reading, title, date) =>
      `Méditation sur ${reading}${date ? ` pour le ${date}` : ''} : ${title}`,
    describe: (day, series, reading, title, date) =>
      `Jour ${day} de ${series}${date ? ` (${date})` : ''} : ${reading}, « ${title} ». Trois choses à retenir, une réflexion, des questions pour le vivre et une prière. Gratuit, sans inscription.`,
    views: (views) =>
      `${views.toLocaleString('fr')} ${views === 1 ? 'lecture' : 'lectures'}`,
    reader: {
      version: 'Louis Segond 1910',
      minutes: (minutes) => `environ ${minutes} minutes`,
      open: (reading) => `Lire ${reading} sur bible.com`,
      newTab: 'S’ouvre dans un nouvel onglet.',
    },
    warRoom: {
      line: [
        'Prie avec ',
        'Prayer War Room',
        ', l’appli de prière gratuite de HopeBegins, en anglais',
      ],
      from: 'De la part de HopeBegins',
      title: 'Prie avec Prayer War Room',
      body: 'Notre appli de prière gratuite, en anglais. Garde une liste de prière et prie pour chaque sujet pas à pas, écris dans un journal de prière privé, et prie avec ta famille, tes amis ou ton groupe biblique.',
      open: 'Ouvrir Prayer War Room',
    },
    newTab: '(s’ouvre dans un nouvel onglet)',
  },
  de: {
    devotions: 'Andachten',
    subtitle:
      'Lies jeden Tag ein Stück Bibel, mit ein paar Gedanken und einem Gebet für deinen Tag. Kostenlos, ohne Anmeldung.',
    openNow: 'Jetzt verfügbar',
    datedSeries: (days, month) => `${days} Tage · 1. bis ${days}. ${month}`,
    chapterADay: (days) => `${days} Tage · ein Kapitel pro Tag`,
    more: 'Weitere Andachten folgen bald.',
    eachDay: 'Jeden Tag etwa 15 Minuten',
    steps: [
      ['Lesen', 'das Kapitel des Tages, in der Lutherbibel 2017'],
      ['Lernen', 'drei Gedanken aus dem Text'],
      ['Nachdenken', 'was es für dich bedeutet'],
      ['Umsetzen', 'mit drei Fragen für deinen Alltag'],
      ['Beten', 'ein Gebet für deinen Tag'],
    ],
    start: (reading) => `Tag 1 beginnen: ${reading}`,
    continueAt: (day, reading) => `Weiterlesen: Tag ${day}, ${reading}`,
    readOnDevice: (read, total) =>
      `${read} von ${total} Tagen auf diesem Gerät gelesen.`,
    allDays: (total) => `Alle ${total} Tage`,
    dayN: (day) => `Tag ${day}`,
    readMark: ' (gelesen)',
    today: 'Heute',
    pickUp: (day, reading) => `Weiter mit Tag ${day}: ${reading}`,
    allRead: (total) => `Du hast alle ${total} Tage gelesen`,
    dayOf: (day, total) => `Tag ${day} von ${total}`,
    stepOf: (step) => `Schritt ${step} von 5`,
    readTitle: (reading) => `${reading} lesen`,
    inPassage: 'In diesem Abschnitt:',
    inChapter: 'In diesem Kapitel:',
    verseToHold: 'Ein Vers zum Festhalten:',
    learn: 'Drei Gedanken zum Mitnehmen',
    reflect: 'Nachdenken',
    apply: 'Umsetzen',
    applyIntro:
      'Nimm dir heute eine Frage vor, oder sprich mit einem Freund darüber.',
    pray: 'Beten',
    prayIntro: 'Bete es laut oder leise, oder mit deinen eigenen Worten.',
    keepPraying: 'Weiterbeten in Prayer War Room',
    askPrayer: [
      'Möchtest du, dass jemand mit dir betet? ',
      'Bitte um Gebet',
      '. Ein Hope Carrier betet für dich.',
    ],
    readToday: 'Heute gelesen',
    markRead: 'Ich habe heute gelesen und gebetet',
    ticked: (day) =>
      `Tag ${day} ist auf diesem Gerät abgehakt. Tipp noch einmal, um den Haken zu entfernen.`,
    tickHint:
      'Hakt den Tag auf diesem Gerät ab, damit du weißt, wo du weitermachst.',
    next: (label) => `Weiter: ${label} →`,
    finishToday: 'Den Tag abschließen',
    nextLabel: (day, reading, title) => `Tag ${day}: ${reading}, ${title}`,
    credit:
      'Der Bibeltext öffnet sich auf die-bibel.de, in der Lutherbibel 2017 der Deutschen Bibelgesellschaft. Die Gedanken, Fragen und Gebete hat HopeBegins geschrieben.',
    crumbDay: (day, reading) => `Tag ${day}: ${reading}`,
    headline: (reading, title, date) =>
      `Andacht zu ${reading}${date ? ` am ${date}` : ''}: ${title}`,
    describe: (day, series, reading, title, date) =>
      `Tag ${day} von ${series}${date ? ` (${date})` : ''}: ${reading}, „${title}“. Drei Gedanken zum Mitnehmen, eine Betrachtung, Fragen für den Alltag und ein Gebet. Kostenlos, ohne Anmeldung.`,
    views: (views) => `${views.toLocaleString('de')} Mal gelesen`,
    reader: {
      version: 'Lutherbibel 2017',
      minutes: (minutes) => `etwa ${minutes} Minuten`,
      open: (reading) => `${reading} auf die-bibel.de lesen`,
      newTab: 'Öffnet sich in einem neuen Tab.',
    },
    warRoom: {
      line: [
        'Bete mit in ',
        'Prayer War Room',
        ', der kostenlosen Gebets-App von HopeBegins, auf Englisch',
      ],
      from: 'Von HopeBegins',
      title: 'Bete mit in Prayer War Room',
      body: 'Unsere kostenlose Gebets-App, auf Englisch. Führe eine Gebetsliste und bete sie Schritt für Schritt durch, schreib in ein privates Gebetstagebuch und bete zusammen mit Familie, Freunden oder deinem Hauskreis.',
      open: 'Prayer War Room öffnen',
    },
    newTab: '(öffnet sich in einem neuen Tab)',
  },
  es: {
    devotions: 'Devocionales',
    subtitle:
      'Lee la Biblia un poco cada día, con algunas ideas y una oración para llevar contigo. Gratis, sin registrarte.',
    openNow: 'Disponibles ahora',
    datedSeries: (days, month) => `${days} días · del 1 al ${days} de ${month}`,
    chapterADay: (days) => `${days} días · un capítulo al día`,
    more: 'Pronto habrá más devocionales.',
    eachDay: 'Cada día, unos 15 minutos',
    steps: [
      ['Lee', 'el capítulo del día, en la Reina-Valera 1960'],
      ['Aprende', 'tres cosas del pasaje'],
      ['Reflexiona', 'sobre lo que significa para ti'],
      ['Aplica', 'con tres preguntas para vivirlo'],
      ['Ora', 'con una oración para llevar a tu día'],
    ],
    start: (reading) => `Empezar el día 1: ${reading}`,
    continueAt: (day, reading) => `Continuar: día ${day}, ${reading}`,
    readOnDevice: (read, total) =>
      `${read} de ${total} días leídos en este dispositivo.`,
    allDays: (total) => `Los ${total} días`,
    dayN: (day) => `Día ${day}`,
    readMark: ' (leído)',
    today: 'Hoy',
    pickUp: (day, reading) => `Sigue en el día ${day}: ${reading}`,
    allRead: (total) => `Leíste los ${total} días`,
    dayOf: (day, total) => `Día ${day} de ${total}`,
    stepOf: (step) => `Paso ${step} de 5`,
    readTitle: (reading) => `Lee ${reading}`,
    inPassage: 'En este pasaje:',
    inChapter: 'En este capítulo:',
    verseToHold: 'Un versículo para guardar:',
    learn: 'Tres cosas para aprender',
    reflect: 'Reflexiona',
    apply: 'Aplica',
    applyIntro:
      'Elige una para pensar hoy, o conversa sobre ella con un amigo.',
    pray: 'Ora',
    prayIntro: 'Ora en voz alta o en silencio, o con tus propias palabras.',
    keepPraying: 'Sigue orando en Prayer War Room',
    askPrayer: [
      '¿Quieres que alguien ore contigo? ',
      'Pide oración',
      '. Un Hope Carrier va a orar por ti.',
    ],
    readToday: 'Leído hoy',
    markRead: 'Hoy leí y oré',
    ticked: (day) =>
      `El día ${day} está marcado en este dispositivo. Toca otra vez para desmarcarlo.`,
    tickHint: 'Marca el día en este dispositivo, para que sepas dónde seguir.',
    next: (label) => `Siguiente: ${label} →`,
    finishToday: 'Terminar el día',
    nextLabel: (day, reading, title) => `Día ${day}: ${reading}, ${title}`,
    credit:
      'El texto bíblico se abre en bible.com, en la Reina-Valera 1960. Las ideas, las preguntas y las oraciones las escribe HopeBegins.',
    crumbDay: (day, reading) => `Día ${day}: ${reading}`,
    headline: (reading, title, date) =>
      `Devocional de ${reading}${date ? ` para el ${date}` : ''}: ${title}`,
    describe: (day, series, reading, title, date) =>
      `Día ${day} de ${series}${date ? ` (${date})` : ''}: ${reading}, “${title}”. Tres cosas para aprender, una reflexión, preguntas para vivirlo y una oración. Gratis, sin registrarte.`,
    views: (views) =>
      `${views.toLocaleString('es')} ${views === 1 ? 'lectura' : 'lecturas'}`,
    reader: {
      version: 'Reina-Valera 1960',
      minutes: (minutes) => `unos ${minutes} minutos`,
      open: (reading) => `Leer ${reading} en bible.com`,
      newTab: 'Se abre en una pestaña nueva.',
    },
    warRoom: {
      line: [
        'Ora con ',
        'Prayer War Room',
        ', la app de oración gratis de HopeBegins, en inglés',
      ],
      from: 'De HopeBegins',
      title: 'Ora con Prayer War Room',
      body: 'Nuestra app de oración gratis, en inglés. Lleva una lista de oración y ora por cada motivo paso a paso, escribe en un diario de oración privado y ora junto con tu familia, tus amigos o tu grupo de estudio bíblico.',
      open: 'Abrir Prayer War Room',
    },
    newTab: '(se abre en una pestaña nueva)',
  },
  ko: {
    devotions: '묵상',
    subtitle:
      '매일 조금씩 성경을 읽고, 하루를 함께할 생각 몇 가지와 기도를 가져가요. 무료이고 가입 없이 바로 해요.',
    openNow: '지금 읽을 수 있어요',
    datedSeries: (days, month) => `${days}일 · ${month} 1일부터 ${days}일까지`,
    chapterADay: (days) => `${days}일 · 하루 한 장`,
    more: '다른 묵상도 곧 올라와요.',
    eachDay: '하루 15분 정도',
    steps: [
      ['읽기', '오늘의 본문을 개역개정 성경으로'],
      ['배우기', '본문에서 배울 점 세 가지'],
      ['묵상하기', '나에게 어떤 의미인지'],
      ['적용하기', '삶에 옮길 질문 세 가지'],
      ['기도하기', '하루를 함께할 기도'],
    ],
    start: (reading) => `1일 차 시작하기: ${reading}`,
    continueAt: (day, reading) => `이어서 읽기: ${day}일 차, ${reading}`,
    readOnDevice: (read, total) =>
      `이 기기에서 ${total}일 중 ${read}일을 읽었어요.`,
    allDays: (total) => `전체 ${total}일`,
    dayN: (day) => `${day}일 차`,
    readMark: ' (읽음)',
    today: '오늘',
    pickUp: (day, reading) => `${day}일 차부터 이어서: ${reading}`,
    allRead: (total) => `${total}일을 모두 읽었어요`,
    dayOf: (day, total) => `${total}일 중 ${day}일 차`,
    stepOf: (step) => `5단계 중 ${step}단계`,
    readTitle: (reading) => `${reading} 읽기`,
    inPassage: '이 본문에서는:',
    inChapter: '이 장에서는:',
    verseToHold: '마음에 새길 말씀:',
    learn: '배울 점 세 가지',
    reflect: '묵상하기',
    apply: '적용하기',
    applyIntro:
      '오늘 생각해 볼 질문을 하나 고르거나, 친구와 함께 이야기해 보세요.',
    pray: '기도하기',
    prayIntro: '소리 내어, 또는 조용히 기도해 보세요. 내 말로 기도해도 좋아요.',
    keepPraying: 'Prayer War Room에서 기도 이어가기',
    askPrayer: [
      '함께 기도해 줄 사람이 필요한가요? ',
      '기도 부탁하기',
      '. Hope Carrier가 기도해 드릴게요.',
    ],
    readToday: '오늘 읽었어요',
    markRead: '오늘 읽고 기도했어요',
    ticked: (day) =>
      `이 기기에 ${day}일 차를 표시했어요. 다시 누르면 표시가 지워져요.`,
    tickHint: '이 기기에 오늘을 표시해 두면 어디서 이어 읽을지 알 수 있어요.',
    next: (label) => `다음: ${label} →`,
    finishToday: '오늘 마치기',
    nextLabel: (day, reading, title) => `${day}일 차: ${reading}, ${title}`,
    credit:
      '성경 본문은 대한성서공회 홈페이지의 개역개정으로 열려요. 생각과 질문, 기도는 HopeBegins가 썼어요.',
    crumbDay: (day, reading) => `${day}일 차: ${reading}`,
    headline: (reading, title, date) =>
      `${date ? `${date} ` : ''}${reading} 묵상: ${title}`,
    describe: (day, series, reading, title, date) =>
      `${series} ${day}일 차${date ? `(${date})` : ''}: ${reading}, ‘${title}’. 배울 점 세 가지와 묵상, 적용 질문, 기도가 있어요. 무료이고 가입 없이 읽어요.`,
    views: (views) => `조회 ${views.toLocaleString('ko')}회`,
    reader: {
      version: '개역개정',
      minutes: (minutes) => `약 ${minutes}분`,
      open: (reading) => `대한성서공회에서 ${reading} 읽기`,
      newTab: '새 탭에서 열려요.',
    },
    warRoom: {
      line: [
        '',
        'Prayer War Room',
        '에서 함께 기도해요. HopeBegins의 무료 기도 앱이에요(영어).',
      ],
      from: 'HopeBegins에서',
      title: 'Prayer War Room에서 함께 기도해요',
      body: 'HopeBegins의 무료 기도 앱이에요. 영어로 되어 있어요. 기도 목록을 만들어 하나씩 기도하고, 나만 보는 기도 일기를 쓰고, 가족이나 친구, 성경 공부 모임과 함께 기도할 수 있어요.',
      open: 'Prayer War Room 열기',
    },
    newTab: '(새 탭에서 열려요)',
  },
};
