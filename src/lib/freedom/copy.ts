/**
 * The words around the Freedom paths, in English and Taglish. The paths'
 * own days live in en/ and tl/.
 */
export type FreedomLang = 'en' | 'tl';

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
}

const MILESTONES_EN = {
  1: { name: 'First step', line: 'You started. Come back tomorrow for day 2.' },
  3: { name: 'Three days', line: 'Three days of practice. It is adding up.' },
  7: { name: 'One week', line: 'A whole week of small steps.' },
  14: { name: 'Two weeks', line: 'Two weeks in. Your plan is taking shape.' },
  21: { name: '21 days', line: 'All 21 days. Your plan is ready below.' },
};

const MILESTONES_TL = {
  1: {
    name: 'Unang hakbang',
    line: 'Nagsimula ka na. Balik bukas para sa day 2.',
  },
  3: {
    name: 'Tatlong araw',
    line: 'Tatlong araw ng practice. Nadadagdagan na.',
  },
  7: {
    name: 'Isang linggo',
    line: 'Isang buong linggo ng maliliit na hakbang.',
  },
  14: {
    name: 'Dalawang linggo',
    line: 'Dalawang linggo na. Nabubuo na ang plano mo.',
  },
  21: {
    name: '21 araw',
    line: 'Natapos mo ang 21 araw. Nasa ibaba ang plano mo.',
  },
};

export const FREEDOM_COPY: Record<FreedomLang, FreedomCopy> = {
  en: {
    hub: {
      title: 'Freedom',
      lead: '21 days, a few minutes a day. Pick what you want freedom from, and take one small step each day.',
      pick: 'Pick a path',
      howTitle: 'How the 21 days work',
      how: [
        {
          title: 'One small step a day',
          text: 'A short idea, one thing to try, and a line to take into your day. About five minutes.',
        },
        {
          title: 'Tap, no typing',
          text: 'Each day starts with choices you tap. What you pick builds your own plan by day 21.',
        },
        {
          title: 'Miss a day, nothing resets',
          text: 'We count days done, never days in a row. A missed day waits for you.',
        },
        {
          title: 'It stays on your phone',
          text: 'No account. What you tap stays on this phone. We only count that a day was done.',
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
    readAhead: (day) => `You can read ahead. Day ${day} is yours to do first.`,
    waits: 'Come back tomorrow for the next step.',
    allDays: 'All 21 days',
    milestones: MILESTONES_EN,
    toGo: (left) => (left === 1 ? '1 day to go' : `${left} days to go`),
    winsNone:
      'Hard moments you ride out with the button above are counted here.',
    plan: {
      title: 'My plan',
      empty: 'Nothing picked yet. Go back to',
      from: (day) => `day ${day}`,
      keep: 'Take a screenshot to keep your plan, or come back to this day anytime.',
      wins: 'Hard moments ridden out',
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
  },
  tl: {
    hub: {
      title: 'Freedom',
      lead: '21 araw, ilang minuto lang kada araw. Piliin kung saan mo gustong lumaya, at gumawa ng isang maliit na hakbang bawat araw.',
      pick: 'Pumili ng path',
      howTitle: 'Paano gumagana ang 21 araw',
      how: [
        {
          title: 'Isang maliit na hakbang kada araw',
          text: 'Isang maikling idea, isang susubukan, at isang linya na dadalhin mo sa araw mo. Mga limang minuto.',
        },
        {
          title: 'Tap lang, walang typing',
          text: 'Bawat araw, may mga pagpipilian na ita-tap mo. Ang mga pinili mo ang bubuo ng sarili mong plano sa day 21.',
        },
        {
          title: 'Na-miss ang isang araw? Walang nawawala',
          text: 'Binibilang namin ang mga araw na natapos, hindi kung sunod-sunod. Naghihintay lang ang araw na na-miss mo.',
        },
        {
          title: 'Sa phone mo lang',
          text: 'Walang account. Ang mga ta-tap mo ay nasa phone na ito lang. Ang binibilang lang namin ay may natapos na araw.',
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
    toGo: (left) => (left === 1 ? '1 araw na lang' : `${left} araw na lang`),
    winsNone:
      'Dito mabibilang ang mga mabigat na sandali na nalampasan mo gamit ang button sa itaas.',
    plan: {
      title: 'Ang plano ko',
      empty: 'Wala pang napili. Balikan ang',
      from: (day) => `day ${day}`,
      keep: 'Mag-screenshot para itago ang plano mo, o balikan ang araw na ito kahit kailan.',
      wins: 'Mga mabigat na sandaling nalampasan',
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
  },
};

export const freedomLang = (lang: string): FreedomLang =>
  lang === 'tl' ? 'tl' : 'en';
