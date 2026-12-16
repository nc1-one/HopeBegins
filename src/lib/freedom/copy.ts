import { isLang, type Lang } from '@/lib/i18n';
import { COPY_DE } from './de/ui';
import { COPY_ES } from './es/ui';
import { COPY_FR } from './fr/ui';
import { COPY_KO } from './ko/ui';

/**
 * The words around the Freedom paths, in every language. English and
 * Taglish are here; French, German, Spanish and Korean are in each
 * language's ui.ts. The paths' own days live in en/, tl/ and the rest.
 */
export type FreedomLang = Lang;

export interface FreedomCopy {
  hub: {
    title: string;
    lead: string;
    pick: string;
    howTitle: string;
    how: { title: string; text: string }[];
    privacy: string;
  };
  start: string;
  continueDay: (day: number) => string;
  allDone: string;
  daysDone: (done: number) => string;
  dayOf: (day: number) => string;
  dayN: (day: number) => string;
  today: string;
  idea: string;
  tryIt: string;
  carry: string;
  open: string;
  doneToday: string;
  doneMark: string;
  nextTomorrow: (day: number) => string;
  readAhead: (day: number) => string;
  waits: string;
  allDays: string;
  milestones: Record<number, { name: string; line: string }>;
  /** Under the photo, once a day is done and its piece has flipped. */
  pieceIn: (day: number) => string;
  toGo: (left: number) => string;
  winsNone: string;
  plan: {
    title: string;
    empty: string;
    from: (day: number) => string;
    keep: string;
    wins: string;
  };
  pickHint: string;
  pickedSaved: string;
  tryHint: string;
  startOver: string;
  startOverAsk: string;
  startOverYes: string;
  cancel: string;
  otherPaths: string;
  crumb: string;
  invite: {
    eyebrow: string;
    cta: string;
  };
  mission: string;
  missionHint: string;
  missionTick: string;
  missionDone: string;
  missionAhead: string;
  photoBy: (name: string) => string;
  /** The word of hope that closes days 7, 14 and 21 (see faith.ts). */
  faith: {
    title: string;
    prayer: string;
    ask: string;
    askLink: string;
  };
  missionsDone: (count: number) => string;
  tomorrow: (title: string) => string;
  todayPanel: {
    title: string;
    progress: (count: number) => string;
    allThree: string;
    checkIn: string;
    step: string;
    openDay: (day: number) => string;
    dayDone: (day: number) => string;
    missionFirst: string;
    afterAll: string;
  };
  checkIn: {
    change: string;
    forgot: string;
    yesterday: string;
    lastDays: string;
    yes: string;
    hard: string;
    none: string;
    neverResets: string;
    hardTool: string;
  };
}

// A finished day that is also a milestone gets its own heading and line.
// Day 1 is left out: the plain "Day 2 opens tomorrow" says it already.
const MILESTONES_EN = {
  3: { name: 'Three days', line: 'Day 4 opens tomorrow.' },
  7: { name: 'One week', line: 'Two weeks to go. Day 8 opens tomorrow.' },
  14: { name: 'Two weeks', line: 'One week to go. Day 15 opens tomorrow.' },
  21: { name: 'All 21 days', line: 'Your plan is ready below.' },
};

const MILESTONES_TL = {
  3: { name: 'Tatlong araw', line: 'Bukas magbubukas ang day 4.' },
  7: {
    name: 'Isang linggo',
    line: 'Dalawang linggo pa. Bukas magbubukas ang day 8.',
  },
  14: {
    name: 'Dalawang linggo',
    line: 'Isang linggo na lang. Bukas magbubukas ang day 15.',
  },
  21: { name: 'Lahat ng 21 araw', line: 'Nasa ibaba ang plano mo.' },
};

export const FREEDOM_COPY: Record<FreedomLang, FreedomCopy> = {
  fr: COPY_FR,
  de: COPY_DE,
  es: COPY_ES,
  ko: COPY_KO,
  en: {
    hub: {
      title: 'Freedom',
      lead: 'Pick what you want freedom from. Each path takes 21 days, about five minutes a day, and each day ends with something to do in your real life, away from the phone.',
      pick: 'Pick a path',
      howTitle: 'How the 21 days work',
      how: [
        {
          title: 'An idea and a mission',
          text: "Each day gives you one idea about what you're up against, something to tap, and a mission for later today. About five minutes.",
        },
        {
          title: 'Check in every day',
          text: 'One tap to say how today went. Good days add to your total, and it never goes down.',
        },
        {
          title: 'Miss a day, nothing resets',
          text: 'There are no streaks to break. Miss a day or slip, and you pick up where you stopped with your total as it was.',
        },
        {
          title: 'It stays on your phone',
          text: 'No account. What you tap stays on this phone. We only count that something was done, never what you picked.',
        },
      ],
      privacy: 'No account. What you tap stays on this phone.',
    },
    start: 'Start day 1',
    continueDay: (day) => `Continue with day ${day}`,
    allDone: 'All 21 days done',
    daysDone: (done) => `${done} of 21 days done`,
    dayOf: (day) => `Day ${day} of 21`,
    dayN: (day) => `Day ${day}`,
    today: 'Today',
    idea: "Today's idea",
    tryIt: 'Try it',
    carry: 'Take this with you',
    open: 'Start',
    doneToday: 'Done for today',
    doneMark: 'Done',
    nextTomorrow: (day) =>
      `Day ${day} opens tomorrow. If you miss a day, it waits for you.`,
    readAhead: (day) => `You can read ahead. Day ${day} comes first.`,
    waits: 'Come back tomorrow for the next step.',
    allDays: 'All 21 days',
    milestones: MILESTONES_EN,
    pieceIn: (day) =>
      day === 1
        ? 'Day 1 done. Each day you finish turns one more piece of this photo to colour.'
        : day === 21
          ? 'Day 21 done. The whole photo is in colour now.'
          : `Day ${day} done. One more piece is in colour.`,
    toGo: (left) => (left === 1 ? '1 day to go' : `${left} days to go`),
    winsNone:
      'Hard moments you ride out with the button above are counted here.',
    plan: {
      title: 'My plan',
      empty: 'Nothing picked yet. Go back to',
      from: (day) => `day ${day}`,
      keep: 'Take a screenshot to keep your plan, or come back to this day anytime.',
      wins: 'What you did',
    },
    pickHint: 'Tap as many as fit.',
    pickedSaved: 'Saved on this phone for your plan on day 21.',
    tryHint: 'Pick one for today.',
    startOver: 'Start over from day 1',
    startOverAsk: 'Clear your ticks and picks for this path on this phone?',
    startOverYes: 'Yes, start over',
    cancel: 'Keep my progress',
    otherPaths: 'Other paths',
    crumb: 'Freedom',
    invite: {
      eyebrow: '21 days, a few minutes a day',
      cta: 'See the 21 days',
    },
    mission: "Today's mission",
    missionHint: 'Do it later today, then come back and tick it.',
    missionTick: 'I did it',
    missionDone: 'Mission done',
    missionAhead: 'This mission opens on its day.',
    photoBy: (name) => `Photo: ${name}, Pexels`,
    faith: {
      title: 'A word of hope',
      prayer: 'A short prayer',
      ask: 'Would you like someone to pray for you?',
      askLink: 'Send a prayer request',
    },
    missionsDone: (count) =>
      count === 1 ? '1 mission done' : `${count} missions done`,
    tomorrow: (title) => `Tomorrow: ${title}`,
    todayPanel: {
      title: 'Today',
      progress: (count) => `${count} of 3 done today`,
      allThree: 'All three done today. See you tomorrow.',
      checkIn: 'Check in',
      step: "Today's step",
      openDay: (day) => `Open day ${day}`,
      dayDone: (day) => `Day ${day} done`,
      missionFirst: "Do today's step to get your mission.",
      afterAll:
        'All 21 days are done. Keep checking in, and reread your plan on day 21 when you need it.',
    },
    checkIn: {
      change: 'You can change it anytime today.',
      forgot: 'Forgot to check in yesterday?',
      yesterday: 'Yesterday',
      lastDays: 'The last 14 days',
      yes: 'Yes',
      hard: 'Hard day',
      none: 'No check-in',
      neverResets: 'This total never goes down.',
      hardTool: 'Use it now',
    },
  },
  tl: {
    hub: {
      title: 'Freedom',
      lead: 'Piliin kung saan mo gustong lumaya. 21 araw ang bawat path, mga limang minuto kada araw, at bawat araw may gagawin ka sa totoong buhay, malayo sa phone.',
      pick: 'Pumili ng path',
      howTitle: 'Paano gumagana ang 21 araw',
      how: [
        {
          title: 'Idea at mission',
          text: 'Bawat araw may isang idea tungkol sa kinakaharap mo, isang ita-tap mo, at isang mission para mamaya. Mga limang minuto.',
        },
        {
          title: 'Mag-check in araw-araw',
          text: 'Isang tap para sabihin kung kumusta ang araw mo. Ang magagandang araw ay nadadagdag sa total na hindi kailanman bababa.',
        },
        {
          title: 'Na-miss ang isang araw? Walang nawawala',
          text: 'Walang streak na mapuputol. Kapag may na-miss kang araw o nag-slip ka, ituloy mo lang kung saan ka huminto. Hindi nababawasan ang total mo.',
        },
        {
          title: 'Sa phone mo lang',
          text: 'Walang account. Ang mga ta-tap mo ay nasa phone na ito lang. Binibilang lang namin na may nagawa, hindi kung ano ang pinili mo.',
        },
      ],
      privacy: 'Walang account. Nasa phone na ito lang ang mga ta-tap mo.',
    },
    start: 'Simulan ang day 1',
    continueDay: (day) => `Ituloy ang day ${day}`,
    allDone: 'Tapos na ang 21 araw',
    daysDone: (done) => `${done} sa 21 araw ang tapos`,
    dayOf: (day) => `Day ${day} sa 21`,
    dayN: (day) => `Day ${day}`,
    today: 'Ngayon',
    idea: 'Idea ngayong araw',
    tryIt: 'Subukan',
    carry: 'Dalhin mo ito',
    open: 'Simulan',
    doneToday: 'Tapos na ako ngayong araw',
    doneMark: 'Tapos',
    nextTomorrow: (day) =>
      `Bukas magbubukas ang day ${day}. Kung ma-miss mo, naghihintay lang ito.`,
    readAhead: (day) =>
      `Puwede kang magbasa nang maaga. Unahin muna ang day ${day}.`,
    waits: 'Balik bukas para sa susunod na hakbang.',
    allDays: 'Lahat ng 21 araw',
    milestones: MILESTONES_TL,
    pieceIn: (day) =>
      day === 1
        ? 'Tapos ang day 1. Bawat araw na matatapos mo, may isa pang piraso ng larawang ito na nagkakakulay.'
        : day === 21
          ? 'Tapos ang day 21. Buo na ang kulay ng larawan.'
          : `Tapos ang day ${day}. May isa pang pirasong may kulay na.`,
    toGo: (left) => (left === 1 ? '1 araw na lang' : `${left} araw na lang`),
    winsNone:
      'Dito mabibilang ang mga mabigat na sandali na nalampasan mo gamit ang button sa itaas.',
    plan: {
      title: 'Ang plano ko',
      empty: 'Wala pang napili. Balikan ang',
      from: (day) => `day ${day}`,
      keep: 'Mag-screenshot para itago ang plano mo, o balikan ang araw na ito kahit kailan.',
      wins: 'Ang mga nagawa mo',
    },
    pickHint: 'I-tap lahat ng tugma.',
    pickedSaved: 'Naka-save sa phone na ito para sa plano mo sa day 21.',
    tryHint: 'Pumili ng isa para ngayong araw.',
    startOver: 'Magsimula ulit sa day 1',
    startOverAsk:
      'Burahin ang mga tick at pinili mo sa path na ito sa phone na ito?',
    startOverYes: 'Oo, magsimula ulit',
    cancel: 'Huwag na',
    otherPaths: 'Iba pang path',
    crumb: 'Freedom',
    invite: {
      eyebrow: '21 araw, ilang minuto kada araw',
      cta: 'Tingnan ang 21 araw',
    },
    mission: 'Mission ngayong araw',
    missionHint: 'Gawin mo mamaya, tapos bumalik dito at i-tick.',
    missionTick: 'Nagawa ko',
    missionDone: 'Tapos ang mission',
    missionAhead: 'Magbubukas ang mission na ito sa araw nito.',
    photoBy: (name) => `Larawan: ${name}, Pexels`,
    faith: {
      title: 'Salitang may pag-asa',
      prayer: 'Maikling dasal',
      ask: 'Gusto mo bang may magdasal para sa iyo?',
      askLink: 'Magpadala ng prayer request',
    },
    missionsDone: (count) => `${count} mission ang nagawa`,
    tomorrow: (title) => `Bukas: ${title}`,
    todayPanel: {
      title: 'Ngayong araw',
      progress: (count) => `${count} sa 3 ang tapos ngayon`,
      allThree: 'Tapos lahat ng tatlo ngayon. Kita tayo bukas.',
      checkIn: 'Mag-check in',
      step: 'Hakbang ngayon',
      openDay: (day) => `Buksan ang day ${day}`,
      dayDone: (day) => `Tapos ang day ${day}`,
      missionFirst: 'Tapusin ang hakbang ngayon para makuha ang mission mo.',
      afterAll:
        'Tapos na ang 21 araw. Ituloy ang check-in, at balikan ang plano mo sa day 21 kapag kailangan mo.',
    },
    checkIn: {
      change: 'Puwede mo itong palitan ngayong araw.',
      forgot: 'Nakalimutang mag-check in kahapon?',
      yesterday: 'Kahapon',
      lastDays: 'Huling 14 na araw',
      yes: 'Oo',
      hard: 'Mabigat na araw',
      none: 'Walang check-in',
      neverResets: 'Hindi kailanman bababa ang total na ito.',
      hardTool: 'Gamitin ngayon',
    },
  },
};

export const freedomLang = (lang: string): FreedomLang =>
  isLang(lang) ? lang : 'en';
