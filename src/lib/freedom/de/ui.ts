import type { FreedomCopy } from '../copy';

/*
 * Die Wörter rund um die Programme von Freiheit auf Deutsch (Deutschland zuerst,
 * lesbar in Österreich und der Schweiz). Die Tage selbst stehen in den
 * Dateien der einzelnen Programme.
 */

// A finished day that is also a milestone gets its own heading and line.
const MILESTONES_DE = {
  3: { name: 'Drei Tage', line: 'Morgen ist Tag 4 dran.' },
  7: { name: 'Eine Woche', line: 'Noch zwei Wochen. Morgen ist Tag 8 dran.' },
  14: {
    name: 'Zwei Wochen',
    line: 'Noch eine Woche. Morgen ist Tag 15 dran.',
  },
  21: { name: 'Alle 21 Tage', line: 'Dein Plan steht unten für dich bereit.' },
};

export const COPY_DE: FreedomCopy = {
  hub: {
    title: 'Freiheit',
    lead: 'Such dir aus, wovon du frei werden willst. Jedes Programm dauert 21 Tage, etwa fünf Minuten am Tag, und jeder Tag endet mit etwas, das du im echten Leben tust, weg vom Handy.',
    pick: 'Wähl ein Programm',
    howTitle: 'So laufen die 21 Tage',
    how: [
      {
        title: 'Ein Gedanke und eine Mission',
        text: 'Jeden Tag bekommst du einen Gedanken zu dem, womit du kämpfst, etwas zum Antippen und eine Mission für später. Etwa fünf Minuten.',
      },
      {
        title: 'Jeden Tag kurz einchecken',
        text: 'Ein Tippen, und du sagst, wie dein Tag war. Gute Tage kommen zu deiner Gesamtzahl dazu, und die wird nie kleiner.',
      },
      {
        title: 'Tag verpasst? Nichts geht verloren',
        text: 'Hier zählen keine Tage am Stück. Verpasst du einen Tag oder hast einen Ausrutscher, machst du da weiter, wo du warst, und deine Gesamtzahl bleibt, wie sie war.',
      },
      {
        title: 'Alles bleibt auf deinem Handy',
        text: 'Kein Konto. Was du antippst, bleibt auf diesem Handy. Wir zählen nur, dass etwas gemacht wurde, nie, was du ausgewählt hast.',
      },
    ],
    privacy: 'Kein Konto. Was du antippst, bleibt auf diesem Handy.',
  },
  start: 'Mit Tag 1 anfangen',
  continueDay: (day) => `Weiter mit Tag ${day}`,
  allDone: 'Alle 21 Tage geschafft',
  daysDone: (done) => `${done} von 21 Tagen geschafft`,
  dayOf: (day) => `Tag ${day} von 21`,
  dayN: (day) => `Tag ${day}`,
  today: 'Heute',
  idea: 'Der Gedanke für heute',
  tryIt: 'Probier es aus',
  carry: 'Nimm das mit',
  open: 'Starten',
  doneToday: 'Für heute fertig',
  doneMark: 'Erledigt',
  nextTomorrow: (day) =>
    `Morgen ist Tag ${day} dran. Wenn du einen Tag verpasst, wartet er auf dich.`,
  readAhead: (day) =>
    `Du kannst schon weiterlesen. Dran ist aber zuerst Tag ${day}.`,
  waits: 'Komm morgen wieder, dann geht es weiter.',
  allDays: 'Alle 21 Tage',
  milestones: MILESTONES_DE,
  pieceIn: (day) =>
    day === 1
      ? 'Tag 1 geschafft. Mit jedem Tag, den du abschließt, bekommt ein weiteres Stück dieses Fotos Farbe.'
      : day === 21
        ? 'Tag 21 geschafft. Jetzt ist das ganze Foto in Farbe.'
        : `Tag ${day} geschafft. Wieder hat ein Stück Farbe bekommen.`,
  toGo: (left) => (left === 1 ? 'Noch 1 Tag' : `Noch ${left} Tage`),
  winsNone:
    'Schwere Momente, die du mit dem Button oben durchstehst, werden hier gezählt.',
  plan: {
    title: 'Mein Plan',
    empty: 'Noch nichts ausgewählt. Geh zurück zu',
    from: (day) => `Tag ${day}`,
    keep: 'Mach einen Screenshot, um deinen Plan zu behalten, oder komm jederzeit zu diesem Tag zurück.',
    wins: 'Was du geschafft hast',
  },
  pickHint: 'Tippe alles an, was passt.',
  pickedSaved: 'Auf diesem Handy gespeichert, für deinen Plan an Tag 21.',
  tryHint: 'Wähl eins für heute aus.',
  startOver: 'Mit Tag 1 neu anfangen',
  startOverAsk:
    'Deine Häkchen und deine Auswahl für dieses Programm auf diesem Handy löschen?',
  startOverYes: 'Ja, neu anfangen',
  cancel: 'Fortschritt behalten',
  otherPaths: 'Andere Programme',
  crumb: 'Freiheit',
  invite: {
    eyebrow: '21 Tage, ein paar Minuten am Tag',
    cta: 'Die 21 Tage ansehen',
  },
  mission: 'Deine Mission für heute',
  missionHint: 'Mach es später am Tag, dann komm zurück und hak es ab.',
  missionTick: 'Hab ich gemacht',
  missionDone: 'Mission erledigt',
  missionAhead: 'Diese Mission wird an ihrem Tag freigeschaltet.',
  photoBy: (name) => `Foto: ${name}, Pexels`,
  faith: {
    title: 'Ein Wort der Hoffnung',
    prayer: 'Ein kurzes Gebet',
    ask: 'Möchtest du, dass jemand für dich betet?',
    askLink: 'Ein Gebetsanliegen schicken',
  },
  missionsDone: (count) =>
    count === 1 ? '1 Mission erledigt' : `${count} Missionen erledigt`,
  tomorrow: (title) => `Morgen: ${title}`,
  todayPanel: {
    title: 'Heute',
    progress: (count) => `${count} von 3 heute erledigt`,
    allThree: 'Alle drei für heute erledigt. Bis morgen.',
    checkIn: 'Einchecken',
    step: 'Dein Schritt für heute',
    openDay: (day) => `Tag ${day} öffnen`,
    dayDone: (day) => `Tag ${day} geschafft`,
    missionFirst:
      'Mach zuerst deinen Schritt für heute, dann bekommst du deine Mission.',
    afterAll:
      'Alle 21 Tage sind geschafft. Check weiter jeden Tag ein, und lies deinen Plan an Tag 21 noch mal, wenn du ihn brauchst.',
  },
  checkIn: {
    change: 'Du kannst es heute jederzeit ändern.',
    forgot: 'Gestern vergessen einzuchecken?',
    yesterday: 'Gestern',
    lastDays: 'Die letzten 14 Tage',
    yes: 'Ja',
    hard: 'Schwerer Tag',
    none: 'Kein Check-in',
    neverResets: 'Diese Zahl wird nie kleiner.',
    hardTool: 'Jetzt nutzen',
  },
};
