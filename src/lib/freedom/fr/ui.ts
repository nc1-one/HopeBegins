import type { FreedomCopy } from '../copy';

/** The words around the Freedom programmes, in French. */

const MILESTONES_FR = {
  3: { name: 'Trois jours', line: 'Le jour 4 s’ouvre demain.' },
  7: {
    name: 'Une semaine',
    line: 'Encore deux semaines. Le jour 8 s’ouvre demain.',
  },
  14: {
    name: 'Deux semaines',
    line: 'Plus qu’une semaine. Le jour 15 s’ouvre demain.',
  },
  21: { name: 'Les 21 jours', line: 'Ton plan est prêt, juste en dessous.' },
};

export const COPY_FR: FreedomCopy = {
  hub: {
    title: 'Liberté',
    lead: 'Choisis ce dont tu veux te libérer. Chaque programme dure 21 jours, environ cinq minutes par jour, et chaque jour se termine par une chose à faire dans ta vraie vie, loin du téléphone.',
    pick: 'Choisis un programme',
    howTitle: 'Comment se passent les 21 jours',
    how: [
      {
        title: 'Une idée et une mission',
        text: 'Chaque jour, une idée sur ce contre quoi tu luttes, un exercice à faire en quelques touches, et une mission pour plus tard dans la journée. Environ cinq minutes.',
      },
      {
        title: 'Un bilan chaque jour',
        text: 'Une touche pour dire comment s’est passée ta journée. Les bons jours s’ajoutent à ton total, et il ne baisse jamais.',
      },
      {
        title: 'Un jour manqué, rien ne repart à zéro',
        text: 'Pas de jours d’affilée à tenir. Tu manques un jour ou tu fais un écart ? Tu reprends là où tu en étais, et ton total reste le même.',
      },
      {
        title: 'Tout reste sur ton téléphone',
        text: 'Pas de compte. Tes choix restent sur ce téléphone. On compte seulement qu’une étape a été faite, jamais ce que tu as choisi.',
      },
    ],
    privacy: 'Pas de compte. Tes choix restent sur ce téléphone.',
  },
  start: 'Commencer le jour 1',
  continueDay: (day) => `Reprendre au jour ${day}`,
  allDone: 'Les 21 jours sont faits',
  daysDone: (done) =>
    done > 1 ? `${done} jours faits sur 21` : `${done} jour fait sur 21`,
  dayOf: (day) => `Jour ${day} sur 21`,
  dayN: (day) => `Jour ${day}`,
  today: 'Aujourd’hui',
  idea: 'L’idée du jour',
  tryIt: 'Essaie',
  carry: 'À garder en tête',
  open: 'Commencer',
  doneToday: 'Fini pour aujourd’hui',
  doneMark: 'Fait',
  nextTomorrow: (day) =>
    `Le jour ${day} s’ouvre demain. Si tu manques un jour, il t’attend.`,
  readAhead: (day) => `Tu peux lire la suite. Le jour ${day} passe en premier.`,
  waits: 'Reviens demain pour l’étape suivante.',
  allDays: 'Les 21 jours',
  milestones: MILESTONES_FR,
  pieceIn: (day) =>
    day === 1
      ? 'Jour 1 fait. Chaque jour terminé redonne sa couleur à un morceau de cette photo.'
      : day === 21
        ? 'Jour 21 fait. La photo a retrouvé toutes ses couleurs.'
        : `Jour ${day} fait. Un morceau de plus est en couleur.`,
  toGo: (left) => (left === 1 ? 'Encore 1 jour' : `Encore ${left} jours`),
  winsNone:
    'Les moments durs que tu surmontes avec le bouton ci-dessus sont comptés ici.',
  plan: {
    title: 'Mon plan',
    empty: 'Rien de choisi pour l’instant. Retourne au',
    from: (day) => `jour ${day}`,
    keep: 'Fais une capture d’écran pour garder ton plan, ou reviens sur ce jour quand tu veux.',
    wins: 'Ce que tu as fait',
  },
  pickHint: 'Touche tout ce qui te correspond.',
  pickedSaved: 'Enregistré sur ce téléphone pour ton plan du jour 21.',
  tryHint: 'Choisis-en une pour aujourd’hui.',
  startOver: 'Recommencer au jour 1',
  startOverAsk:
    'Effacer tes coches et tes choix pour ce programme sur ce téléphone ?',
  startOverYes: 'Oui, recommencer',
  cancel: 'Garder ma progression',
  otherPaths: 'Autres programmes',
  crumb: 'Liberté',
  invite: {
    eyebrow: '21 jours, quelques minutes par jour',
    cta: 'Voir les 21 jours',
  },
  mission: 'La mission du jour',
  missionHint: 'Fais-la plus tard dans la journée, puis reviens la cocher.',
  missionTick: 'C’est fait',
  missionDone: 'Mission accomplie',
  missionAhead: 'Cette mission s’ouvre le jour venu.',
  photoBy: (name) => `Photo : ${name}, Pexels`,
  faith: {
    title: 'Une parole d’espérance',
    prayer: 'Une courte prière',
    ask: 'Veux-tu qu’on prie pour toi ?',
    askLink: 'Envoyer une demande de prière',
  },
  missionsDone: (count) =>
    count > 1 ? `${count} missions faites` : `${count} mission faite`,
  tomorrow: (title) => `Demain : ${title}`,
  todayPanel: {
    title: 'Aujourd’hui',
    progress: (count) =>
      count > 1
        ? `${count} sur 3 faits aujourd’hui`
        : `${count} sur 3 fait aujourd’hui`,
    allThree: 'Les trois sont faits pour aujourd’hui. À demain.',
    checkIn: 'Faire mon bilan',
    step: 'L’étape du jour',
    openDay: (day) => `Ouvrir le jour ${day}`,
    dayDone: (day) => `Jour ${day} fait`,
    missionFirst: 'Fais l’étape du jour pour recevoir ta mission.',
    afterAll:
      'Les 21 jours sont faits. Continue ton bilan du jour, et relis ton plan du jour 21 quand tu en as besoin.',
  },
  checkIn: {
    change: 'Tu peux le changer à tout moment aujourd’hui.',
    forgot: 'Tu as oublié ton bilan hier ?',
    yesterday: 'Hier',
    lastDays: 'Les 14 derniers jours',
    yes: 'Oui',
    hard: 'Journée difficile',
    none: 'Pas de bilan',
    neverResets: 'Ce total ne baisse jamais.',
    hardTool: 'L’utiliser maintenant',
  },
};
