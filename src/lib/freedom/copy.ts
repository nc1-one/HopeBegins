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
  /** "Migo's story". */
  story: (name: string) => string;
  meet: (name: string) => string;
  madeUp: (name: string) => string;
  mission: string;
  missionHint: string;
  missionTick: string;
  missionDone: string;
  missionAhead: string;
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
      lead: "21 days, a few minutes a day. Pick what you want freedom from, follow one person's story, and take one small step each day.",
      pick: 'Pick a path',
      howTitle: 'How the 21 days work',
      how: [
        {
          title: 'A story and a step',
          text: "Each day: a scene from one person's 21 days, one idea, something to tap, and a mission for later. About five minutes.",
        },
        {
          title: 'Check in every day',
          text: 'One tap says how today went. Good days add to a total that never goes down.',
        },
        {
          title: 'Miss a day, nothing resets',
          text: 'We count what you do, never days in a row. A missed day or a slip waits for you, and your total stays.',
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
    story: (name) => `${name}'s story`,
    meet: (name) => `Meet ${name}`,
    madeUp: (name) =>
      `${name} is made up, from what many people go through. You follow along one day at a time.`,
    mission: "Today's mission",
    missionHint: 'Do it later today, then come back and tick it.',
    missionTick: 'I did it',
    missionDone: 'Mission done',
    missionAhead: 'This mission opens on its day.',
    faith: {
      title: 'A word of hope',
      prayer: 'A prayer you can borrow',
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
      lead: '21 araw, ilang minuto lang kada araw. Piliin kung saan mo gustong lumaya, sabayan ang kuwento ng isang tao, at gumawa ng isang maliit na hakbang bawat araw.',
      pick: 'Pumili ng path',
      howTitle: 'Paano gumagana ang 21 araw',
      how: [
        {
          title: 'Kuwento at hakbang',
          text: 'Bawat araw: isang eksena sa 21 araw ng isang tao, isang idea, isang ita-tap mo, at isang mission para mamaya. Mga limang minuto.',
        },
        {
          title: 'Mag-check in araw-araw',
          text: 'Isang tap para sabihin kung kumusta ang araw mo. Ang magagandang araw ay nadadagdag sa total na hindi kailanman bababa.',
        },
        {
          title: 'Na-miss ang isang araw? Walang nawawala',
          text: 'Binibilang namin ang nagawa mo, hindi kung sunod-sunod. Naghihintay lang ang araw na na-miss mo, at nandiyan pa rin ang total mo.',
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
    story: (name) => `Kuwento ni ${name}`,
    meet: (name) => `Kilalanin si ${name}`,
    madeUp: (name) =>
      `Gawa-gawa lang si ${name}, mula sa pinagdadaanan ng maraming tao. Sasabayan mo siya araw-araw.`,
    mission: 'Mission ngayong araw',
    missionHint: 'Gawin mo mamaya, tapos bumalik dito at i-tick.',
    missionTick: 'Nagawa ko',
    missionDone: 'Tapos ang mission',
    missionAhead: 'Magbubukas ang mission na ito sa araw nito.',
    faith: {
      title: 'Salitang may pag-asa',
      prayer: 'Dasal na puwede mong hiramin',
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
  lang === 'tl' ? 'tl' : 'en';
