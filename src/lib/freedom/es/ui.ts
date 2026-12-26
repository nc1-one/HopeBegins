import type { FreedomCopy } from '../copy';

/**
 * Las palabras alrededor de los programas de Libertad, en español neutro
 * de Latinoamérica (tú). Los días de cada programa viven en sus archivos.
 */

const MILESTONES_ES = {
  3: { name: 'Tres días', line: 'El día 4 se abre mañana.' },
  7: {
    name: 'Una semana',
    line: 'Faltan dos semanas. El día 8 se abre mañana.',
  },
  14: {
    name: 'Dos semanas',
    line: 'Falta una semana. El día 15 se abre mañana.',
  },
  21: { name: 'Los 21 días', line: 'Tu plan ya está listo aquí abajo.' },
};

export const COPY_ES: FreedomCopy = {
  hub: {
    title: 'Libertad',
    lead: 'Elige de qué te quieres liberar. Cada programa dura 21 días, unos cinco minutos al día, y cada día termina con algo para hacer en tu vida real, lejos del celular.',
    pick: 'Elige un programa',
    howTitle: 'Cómo funcionan los 21 días',
    how: [
      {
        title: 'Una idea y una misión',
        text: 'Cada día te da una idea sobre lo que estás enfrentando, algo para tocar y una misión para más tarde. Unos cinco minutos.',
      },
      {
        title: 'Haz tu chequeo cada día',
        text: 'Un toque para decir cómo te fue hoy. Los días buenos se suman a tu total, y ese total nunca baja.',
      },
      {
        title: 'Si faltas un día, nada se reinicia',
        text: 'Aquí no se cuentan días seguidos. Si faltas un día o tienes un tropiezo, sigues donde te quedaste y tu total queda como estaba.',
      },
      {
        title: 'Todo se queda en tu celular',
        text: 'Sin cuenta. Lo que tocas se queda en este celular. Solo contamos que se hizo algo, nunca lo que elegiste.',
      },
    ],
    privacy: 'Sin cuenta. Lo que tocas se queda en este celular.',
  },
  start: 'Empezar el día 1',
  continueDay: (day) => `Seguir con el día ${day}`,
  allDone: 'Terminaste los 21 días',
  daysDone: (done) => `${done} de 21 días terminados`,
  dayOf: (day) => `Día ${day} de 21`,
  dayN: (day) => `Día ${day}`,
  today: 'Hoy',
  idea: 'La idea de hoy',
  tryIt: 'Pruébalo',
  carry: 'Llévate esto',
  open: 'Empezar',
  doneToday: 'Listo por hoy',
  doneMark: 'Hecho',
  nextTomorrow: (day) =>
    `El día ${day} se abre mañana. Si faltas un día, te espera.`,
  readAhead: (day) => `Puedes leer lo que sigue. Primero va el día ${day}.`,
  waits: 'Vuelve mañana para el siguiente paso.',
  allDays: 'Los 21 días',
  milestones: MILESTONES_ES,
  pieceIn: (day) =>
    day === 1
      ? 'Día 1 terminado. Cada día que terminas le da color a una pieza más de esta foto.'
      : day === 21
        ? 'Día 21 terminado. Ahora toda la foto tiene color.'
        : `Día ${day} terminado. Una pieza más ya tiene color.`,
  toGo: (left) => (left === 1 ? 'Falta 1 día' : `Faltan ${left} días`),
  winsNone:
    'Aquí se cuentan los momentos difíciles que superas con el botón de arriba.',
  plan: {
    title: 'Mi plan',
    empty: 'Todavía no elegiste nada. Vuelve al',
    from: (day) => `día ${day}`,
    keep: 'Toma una captura de pantalla para guardar tu plan, o vuelve a este día cuando quieras.',
    wins: 'Lo que hiciste',
  },
  pickHint: 'Toca todas las que encajen.',
  pickedSaved: 'Se guarda en este celular para tu plan del día 21.',
  tryHint: 'Elige una para hoy.',
  startOver: 'Empezar de nuevo desde el día 1',
  startOverAsk:
    '¿Borrar lo que marcaste y elegiste en este programa, en este celular?',
  startOverYes: 'Sí, empezar de nuevo',
  cancel: 'Conservar mi avance',
  otherPaths: 'Otros programas',
  crumb: 'Libertad',
  invite: {
    eyebrow: '21 días, unos minutos al día',
    cta: 'Ver los 21 días',
  },
  mission: 'La misión de hoy',
  missionHint: 'Hazla hoy más tarde, y luego vuelve aquí y márcala.',
  missionTick: 'Lo hice',
  missionDone: 'Misión cumplida',
  missionAhead: 'Esta misión se abre en su día.',
  photoBy: (name) => `Foto: ${name}, Pexels`,
  faith: {
    title: 'Una palabra de esperanza',
    prayer: 'Una oración corta',
    ask: '¿Quieres que alguien ore por ti?',
    askLink: 'Enviar una petición de oración',
  },
  missionsDone: (count) =>
    count === 1 ? '1 misión cumplida' : `${count} misiones cumplidas`,
  tomorrow: (title) => `Mañana: ${title}`,
  todayPanel: {
    title: 'Hoy',
    progress: (count) => `Llevas ${count} de 3 hoy`,
    allThree: 'Hoy hiciste las tres. Nos vemos mañana.',
    checkIn: 'Hacer mi chequeo',
    step: 'El paso de hoy',
    openDay: (day) => `Abrir el día ${day}`,
    dayDone: (day) => `Día ${day} terminado`,
    missionFirst: 'Haz el paso de hoy para recibir tu misión.',
    afterAll:
      'Terminaste los 21 días. Sigue haciendo tu chequeo, y vuelve a leer tu plan del día 21 cuando lo necesites.',
  },
  checkIn: {
    change: 'Puedes cambiarlo cuando quieras durante el día.',
    forgot: '¿Se te olvidó hacer el chequeo ayer?',
    yesterday: 'Ayer',
    lastDays: 'Los últimos 14 días',
    yes: 'Sí',
    hard: 'Día difícil',
    none: 'Sin chequeo',
    neverResets: 'Este total nunca baja.',
    hardTool: 'Usar ahora',
  },
};
