import type { NodeId } from './flow';

/*
 * What someone typed to Hope, matched to a place in the conversation by
 * plain rules, in order, on their own device. Nothing typed is sent or
 * saved. Words from all six languages count on every page, since people
 * mix them (Taglish is English and Tagalog together).
 *
 * The order is the point: thoughts of suicide and someone hurting them come
 * first, then feelings that need a tool right away, then what's behind a
 * feeling, then the softer feelings, then questions about HopeBegins.
 *
 * Words match at the start of a word, so "worr" finds "worried" and
 * "worrying". A word ending in "$" matches only as a whole word ("mad$"
 * finds "mad" but not "made"). Korean words match anywhere, since Korean
 * adds endings straight onto the word.
 */

/** Lower case, accents and apostrophes gone, punctuation as spaces. */
export function clean(text: string) {
  return (
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .normalize('NFC')
      // French elision: "j'angoisse" is "j angoisse", so "angoiss" still
      // starts a word. Other apostrophes go: "don't" is "dont".
      .replace(/(^|[^\p{L}])(qu|[cdjlmnst])['’‘`´]/gu, '$1$2 ')
      .replace(/['’‘`´]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

const HANGUL = /[가-힣]/;

/** True when any of the words is in the text. */
function has(text: string, words: readonly string[]) {
  const padded = ` ${text} `;
  return words.some((word) => {
    const whole = word.endsWith('$');
    const key = clean(whole ? word.slice(0, -1) : word);
    if (!key) return false;
    if (HANGUL.test(key)) return text.includes(key);
    return padded.includes(whole ? ` ${key} ` : ` ${key}`);
  });
}

// Thoughts of suicide or self-harm, in every language. Kept broad: showing
// the crisis lines to someone who didn't need them costs little.
const CRISIS = [
  // English
  'suicid',
  'kill myself',
  'killing myself',
  'end my life',
  'end it all',
  'ending it all',
  'take my life',
  'take my own life',
  'want to die',
  'wanna die',
  'wish i was dead',
  'wish i were dead',
  'better off dead',
  "don't want to live",
  "don't want to be alive",
  'no reason to live',
  'not worth living',
  'self harm',
  'selfharm',
  'hurt myself',
  'hurting myself',
  'cut myself',
  'cutting myself',
  'overdose',
  'unalive',
  // Taglish
  'magpakamatay',
  'nagpapakamatay',
  'magpapakamatay',
  'gusto ko nang mamatay',
  'gusto kong mamatay',
  'sana mamatay',
  'mamatay na lang',
  'ayoko nang mabuhay',
  'ayoko ng mabuhay',
  'ayaw ko nang mabuhay',
  'tapusin ang buhay',
  'tapusin ko na ang buhay',
  'wakasan',
  'saktan ang sarili',
  'sasaktan ko ang sarili',
  'laslas',
  'maglaslas',
  'naglalaslas',
  'pagod na akong mabuhay',
  // French
  'me tuer',
  'mettre fin à mes jours',
  'mettre fin à ma vie',
  'en finir',
  'envie de mourir',
  'veux mourir',
  'plus envie de vivre',
  'me faire du mal',
  'scarifi',
  // German
  'selbstmord',
  'umbringen',
  'mich töten',
  'nicht mehr leben',
  'will sterben',
  'sterben will',
  'möchte sterben',
  'lebensmüde',
  'mir das leben nehmen',
  'mir etwas antun',
  'selbstverletz',
  'ritze mich',
  'ritzen$',
  // Spanish
  'quitarme la vida',
  'matarme',
  'quiero morir',
  'me quiero morir',
  'ganas de morir',
  'no quiero vivir',
  'no quiero seguir viviendo',
  'acabar con todo',
  'acabar con mi vida',
  'hacerme daño',
  'lastimarme',
  'autolesi',
  // Korean
  '자살',
  '죽고 싶',
  '죽고싶',
  '죽을래',
  '죽어버리',
  '살고 싶지 않',
  '살고싶지 않',
  '살고싶지않',
  '살기 싫',
  '살기싫',
  '자해',
  '사라지고 싶',
  '사라지고싶',
  '목숨을 끊',
  '생을 마감',
  '삶을 끝내',
  '인생을 끝내',
];

// Someone is hurting them, or they aren't safe at home.
const DANGER = [
  'abuse',
  'abusing me',
  'abusive',
  'hits me',
  'hitting me',
  'beats me',
  'beat me$',
  'hurting me',
  'he hurts me',
  'she hurts me',
  'rape',
  'raped',
  'molested',
  'molesting',
  'molestation',
  'not safe at home',
  'unsafe at home',
  'domestic violence',
  'inaabuso',
  'sinasaktan ako',
  'binubugbog',
  'bugbog',
  'ginahasa',
  'hinahalay',
  'minomolestya',
  'hindi ako ligtas',
  'maltrait',
  'me frappe',
  'me bat$',
  'violée',
  'violé',
  'violences',
  'pas en sécurité',
  'missbrauch',
  'schlägt mich',
  'häusliche gewalt',
  'vergewaltig',
  'nicht sicher zu hause',
  'abusa de mí',
  'abusan de mí',
  'me pega',
  'me golpea',
  'maltrato',
  'violencia',
  'me violaron',
  'violación',
  'no estoy a salvo',
  'no estoy segura en casa',
  'no estoy seguro en casa',
  '폭력',
  '학대',
  '때려요',
  '때리',
  '맞고 있',
  '성폭행',
  '성추행',
];

// Helping someone else, before the feelings, since "my friend is
// depressed" is about the friend.
const FRIEND = [
  'my friend is',
  'my friend has',
  'my friend feels',
  'friend who is',
  'help a friend',
  'help my friend',
  'kaibigan ko ay',
  'yung kaibigan ko',
  'ang kaibigan ko',
  'tulungan ang kaibigan',
  'mon ami est',
  'mon amie est',
  'aider un ami',
  'aider une amie',
  'mein freund ist',
  'meine freundin ist',
  'einem freund helfen',
  'einer freundin helfen',
  'mi amigo está',
  'mi amiga está',
  'ayudar a un amigo',
  'ayudar a una amiga',
  'ayudar a mi amig',
  '친구가 우울',
  '친구가 힘들',
  '친구를 돕',
  '친구를 도와',
  '친구를 위로',
];

// Common worries: questions people ask about what they feel. Before the
// feelings, so "is it normal to feel anxious" gets the answer.
const BURDEN = [
  'burden',
  'pabigat',
  'un fardeau',
  'une charge pour',
  'eine last',
  'zur last',
  'una carga',
  '짐이 되',
  '짐만 되',
];

const FAITH_Q = [
  'lack of faith',
  'weak faith',
  'not enough faith',
  'is it a sin',
  'a sin to',
  'kulang sa pananampalataya',
  'mahina ang pananampalataya',
  'kasalanan ba',
  'manque de foi',
  'foi faible',
  'est-ce un péché',
  'zu wenig glaube',
  'schwacher glaube',
  'ist das sünde',
  'falta de fe',
  'poca fe',
  'es pecado',
  '믿음이 부족',
  '믿음이 약',
  '죄인가',
];

const DEPRESSED_Q = [
  'am i depressed',
  'do i have depression',
  'depressed or sad',
  'depressed ba ako',
  'may depression ba ako',
  'suis-je déprimé',
  'est-ce une dépression',
  'bin ich depressiv',
  'habe ich eine depression',
  'habe ich depression',
  'tengo depresión',
  'estoy deprimid',
  '우울증인가',
  '우울증일까',
];

const NORMAL = [
  'is it normal',
  'is this normal',
  'normal ba',
  'est-ce normal',
  "c'est normal",
  'ist das normal',
  'ist es normal',
  'es normal',
  '정상인가',
  '이상한 건가',
];

const PROF_HELP = [
  'professional help',
  'see a therapist',
  'need therapy',
  'see a psychiatrist',
  'see a doctor',
  'should i get help',
  'kailangan ko ba ng doktor',
  'kailangan ko ba ng therapist',
  'voir un psy',
  'consulter un psy',
  'aide professionnelle',
  'professionelle hilfe',
  'zum therapeuten',
  'ayuda profesional',
  'ir al psicólogo',
  '전문가 도움',
  '상담을 받아야',
  '병원에 가야',
];

const PANIC_Q = [
  'panic attack',
  'having a panic',
  'atake ng panic',
  "crise d'angoisse",
  'crise de panique',
  'panikattacke',
  'ataque de pánico',
  '공황 발작',
  '공황발작',
];

const CALM_Q = [
  'calm down',
  'how to calm',
  'calm myself',
  'paano kumalma',
  'kumalma',
  'me calmer',
  'beruhigen',
  'calmarme',
  'tranquilizarme',
  '진정하',
  '마음을 가라앉',
];

const SLEEP_Q = [
  'sleep better',
  'how to sleep',
  'better sleep',
  'paano makatulog',
  'mieux dormir',
  'besser schlafen',
  'dormir mejor',
  '잠을 잘 자',
  '잘 자는 법',
];

const TELL_Q = [
  'tell someone',
  'tell my parents',
  'tell my family',
  'how do i tell',
  'open up',
  'paano sasabihin',
  'sabihin sa magulang',
  'en parler à',
  'le dire à',
  'jemandem davon erzählen',
  'mich öffnen',
  'contarle a',
  'decirle a mis',
  '털어놓',
  '어떻게 말하',
];

const BAD_DAY = [
  'bad day',
  'rough day',
  'hard day',
  'pangit na araw',
  'masamang araw',
  'mauvaise journée',
  'journée difficile',
  'schlechter tag',
  'mal día',
  'día difícil',
  '힘든 하루',
  '안 좋은 하루',
];

const MOTIVATION = [
  'motivation',
  'unmotivated',
  'walang gana',
  'wala akong gana',
  'tinatamad',
  'démotivé',
  'antriebslos',
  'motivación',
  'sin ganas',
  '의욕',
];

const COMPARE = [
  'compar',
  'social media',
  'insecure',
  'inggit',
  'kinukumpara',
  'pagkukumpara',
  'réseaux sociaux',
  'vergleich',
  'soziale medien',
  'redes sociales',
  '비교',
  'sns',
];

const FAR = [
  'ofw',
  'abroad',
  'homesick',
  'far from home',
  'far from my family',
  'miss my family',
  'malayo sa pamilya',
  'mal du pays',
  'loin de chez moi',
  'loin de ma famille',
  'heimweh',
  'weit weg von',
  'lejos de casa',
  'lejos de mi familia',
  'extraño a mi familia',
  '향수병',
  '가족이 그리',
  '타지',
];

const FAILURE = [
  'failed',
  'fail$',
  'flunked',
  'bagsak',
  'bumagsak',
  'nawalan ng trabaho',
  'lost my job',
  'fired',
  'laid off',
  'échoué',
  'raté',
  'perdu mon travail',
  'licencié',
  'durchgefallen',
  'gescheitert',
  'job verloren',
  'gekündigt',
  'reprobé',
  'fracas',
  'perdí mi trabajo',
  'me despidieron',
  '떨어졌',
  '실패',
  '해고',
  '실직',
];

// "Can't sleep from overthinking" is about sleep; overthinking on its own
// gets the worry's answer.
const OVERTHINK_Q = [
  'overthink',
  "can't stop thinking",
  'racing thoughts',
  'kakaisip',
  'trop penser',
  'je pense trop',
  'rumin',
  'grübel',
  'gedanken kreisen',
  'gedankenkarussell',
  'pensar mucho',
  'pienso mucho',
  'sobrepens',
  '생각이 많',
  '생각을 멈추',
];

const HOPELESS = [
  'hopeless',
  'no hope',
  'lost hope',
  'give up',
  'giving up',
  "can't go on",
  "can't do this anymore",
  "what's the point",
  'no point',
  'pointless',
  'wala nang pag asa',
  'wala na akong pag asa',
  'walang pag asa',
  'suko na',
  'susuko na',
  'ayoko na',
  'hindi ko na kaya',
  'sans espoir',
  "plus d'espoir",
  'désespér',
  "je n'en peux plus",
  'abandonner',
  'hoffnungslos',
  'keine hoffnung',
  'ich kann nicht mehr',
  'aufgeben',
  'sinnlos',
  'sin esperanza',
  'no tengo esperanza',
  'ya no puedo',
  'rendirme',
  'me rindo',
  'no tiene sentido',
  '희망이 없',
  '희망없',
  '포기하고 싶',
  '더는 못',
  '더 이상 못',
  '의미가 없',
];

const ANXIOUS = [
  'anxi',
  'worr',
  'nervous',
  'panic',
  'scared',
  'afraid',
  'fear',
  'tense$',
  'restless',
  'chest is tight',
  "can't breathe",
  'kinakabahan',
  'kaba$',
  'kabado',
  'nag aalala',
  'nag-aalala',
  'takot',
  'natatakot',
  'balisa',
  'praning',
  'angoiss',
  'inquiet',
  'peur',
  'paniqu',
  'angst',
  'panik',
  'sorgen',
  'nervös',
  'unruhig',
  'ansiedad',
  'ansios',
  'nervios',
  'preocup',
  'miedo',
  'pánico',
  'angustia',
  '불안',
  '걱정',
  '초조',
  '무서',
  '두려',
  '공황',
  '긴장',
];

const SLEEP = [
  'sleep',
  'insomnia',
  'awake',
  'makatulog',
  'matulog',
  'puyat',
  'dormir',
  'sommeil',
  'insomnie',
  'schlafen',
  'schlaflos',
  'insomnio',
  '잠이 안',
  '잠을 못',
  '잠 못',
  '못 자',
  '못자',
  '불면',
];

const GRIEF = [
  'died',
  'passed away',
  'death',
  'grief',
  'griev',
  'funeral',
  'namatay',
  'pumanaw',
  'patay na',
  'burol',
  'nagluluksa',
  'pagluluksa',
  'deuil',
  'décéd',
  'mort$',
  'morte$',
  'est mort',
  'trauer',
  'gestorben',
  'verstorben',
  'tod$',
  'duelo',
  'murió',
  'falleci',
  'luto$',
  '돌아가셨',
  '죽었',
  '장례',
  '사별',
];

const HEART = [
  'breakup',
  'break up',
  'broke up',
  'heartbreak',
  'heartbroken',
  'boyfriend',
  'girlfriend',
  'ex$',
  'cheated',
  'relationship',
  'divorce',
  'hiwalay',
  'naghiwalay',
  'jowa',
  'syota',
  'nobyo',
  'nobya',
  'niloko',
  'move on',
  'rupture',
  'mon copain',
  'ma copine',
  'trompé',
  'trennung',
  'freundin hat',
  'beziehung',
  'betrogen',
  'liebeskummer',
  'ruptura',
  'mi novio',
  'mi novia',
  'terminamos',
  'me dejó',
  'me engañ',
  'corazón roto',
  '이별',
  '헤어졌',
  '헤어지',
  '남자친구',
  '여자친구',
  '바람을 피',
];

const FAMILY = [
  'family',
  'mom$',
  'moms$',
  'mommy',
  'mother',
  'dad$',
  'daddy',
  'father',
  'parents',
  'sibling',
  'brother',
  'sister',
  'pamilya',
  'magulang',
  'nanay',
  'tatay',
  'mama$',
  'papa$',
  'kapatid',
  'panganay',
  'breadwinner',
  'famille',
  'ma mère',
  'mon père',
  'mes parents',
  'familie',
  'mutter',
  'vater',
  'eltern',
  'familia',
  'mis padres',
  '가족',
  '엄마',
  '아빠',
  '부모',
];

const MONEY = [
  'money',
  'debt',
  'bills',
  'broke$',
  'loan',
  'rent$',
  'pera$',
  'utang',
  'bayarin',
  'gastos',
  'argent',
  'dette',
  'loyer',
  'geld',
  'schulden',
  'miete',
  'dinero',
  'deuda',
  'renta$',
  '돈이',
  '돈 때문',
  '빚',
  '대출',
  '월세',
];

const SCHOOL = [
  'school',
  'exam$',
  'exams',
  'study',
  'studies',
  'college',
  'thesis',
  'grades',
  'teacher',
  'eskwela',
  'paaralan',
  'école',
  'examen',
  'études',
  'schule',
  'prüfung',
  'studium',
  'escuela',
  'universidad',
  'colegio',
  '학교',
  '시험',
  '공부',
];

const WORK = [
  'work$',
  'working',
  'at work',
  'workplace',
  'coworker',
  'job',
  'boss',
  'office',
  'trabaho',
  'opisina',
  'travail',
  'boulot',
  'patron$',
  'arbeit',
  'chef$',
  'trabajo',
  'jefe',
  '회사',
  '직장',
  '상사',
  '취업',
  '업무',
];

// "Sick of everything" is being tired of it, before health's "sick".
const TIRED_OF = ['sick of', 'sick and tired'];

const HEALTH = [
  'got sick',
  'getting sick',
  'illness',
  'ill$',
  'disease',
  'cancer',
  'hospital',
  'my health',
  'physical health',
  'health problem',
  'health issue',
  'diagnos',
  'may sakit',
  'nagkasakit',
  'ospital',
  'malade',
  'maladie',
  'hôpital',
  'ma santé',
  'krank',
  'meine gesundheit',
  'enferm',
  'mi salud',
  '아파',
  '아픈',
  '병원',
  '건강이',
  '건강 문제',
  '질병',
];

const VERSE = [
  'verse',
  'scripture',
  'talata',
  'verset',
  'bibelvers',
  'vers$',
  'versículo',
  '말씀',
  '성경 구절',
];

const PRAY_WITH = [
  'pray with me',
  'ipagdasal mo ako',
  'magdasal tayo',
  'prie avec moi',
  'prier avec moi',
  'bete mit mir',
  'ora conmigo',
  'ora por mí',
  '같이 기도',
  '함께 기도',
];

const PRAY = [
  'pray',
  'prayer',
  'dasal',
  'ipagdasal',
  'panalangin',
  'prière',
  'prier',
  'gebet',
  'beten',
  'oración',
  'orar',
  'oren$',
  '기도',
];

const FAITH = [
  'god$',
  'faith',
  'jesus',
  'church',
  'bible',
  'doubt',
  'diyos',
  'panginoon',
  'simbahan',
  'pananampalataya',
  'dieu',
  'foi$',
  'église',
  'gott',
  'glaube',
  'kirche',
  'dios',
  'fe$',
  'iglesia',
  '하나님',
  '신앙',
  '교회',
  '믿음',
  '예수',
];

const ALONE = [
  'alone',
  'lonely',
  'loneli',
  'no one',
  'nobody',
  'no friends',
  'isolated',
  'left out',
  'mag isa',
  'nag iisa',
  'walang kaibigan',
  'wala akong kausap',
  'walang kausap',
  'iniwan',
  'seul$',
  'seule$',
  'tout seul',
  'toute seule',
  'solitude',
  'isolé',
  'personne à qui parler',
  'allein',
  'einsam',
  'niemand',
  'sola$',
  'solo$',
  'soledad',
  'nadie',
  'aislad',
  '외로',
  '친구가 없',
  '혼자',
  '아무도',
  '고립',
];

// Before "okay": "not okay" means the opposite.
const NOT_OKAY = [
  'not ok',
  'not okay',
  'not good',
  'not fine',
  'not great',
  'not well',
  'hindi okay',
  'hindi ok$',
  'di okay',
  'hindi mabuti',
  'hindi maayos',
  'pas bien',
  'ça va pas',
  'va pas$',
  'nicht gut',
  'nicht okay',
  'schlecht',
  'no estoy bien',
  'no muy bien',
  'mal$',
  '안 좋',
  '안좋',
  '괜찮지 않',
  '별로',
];

const LOW = [
  'sad$',
  'sadness',
  'down$',
  'low$',
  'depress',
  'empty',
  'numb$',
  'cry$',
  'crying',
  'cried',
  'unhappy',
  'miserable',
  'malungkot',
  'lungkot',
  'nalulungkot',
  'umiiyak',
  'iyak',
  'mabigat',
  'triste',
  'déprim',
  'vide$',
  'pleur',
  'cafard',
  'traurig',
  'depressiv',
  'deprimiert',
  'leere',
  'fühle mich leer',
  'weine',
  'niedergeschlagen',
  'deprim',
  'vacío',
  'llor',
  'desanimad',
  '우울',
  '슬퍼',
  '슬프',
  '슬픔',
  '눈물',
  '공허',
  '울고',
  '울었',
];

const TIRED = [
  'tired',
  'sick of',
  'exhausted',
  'drained',
  'worn out',
  'no energy',
  'pagod',
  'napapagod',
  'fatigu',
  'épuisé',
  'marre',
  'crevé',
  'à bout',
  'müde',
  'erschöpft',
  'ausgelaugt',
  'kraftlos',
  'cansad',
  'agotad',
  'sin energía',
  '지쳐',
  '지친',
  '피곤',
  '힘들',
  '무기력',
  '기운이 없',
];

const STRESSED = [
  'stress',
  'burnout',
  'burned out',
  'burnt out',
  'overwhelm',
  'pressure',
  'too much',
  'deadline',
  'burn out',
  'débordé',
  'surmen',
  'pression',
  'überfordert',
  'druck',
  'zu viel',
  'estrés',
  'agobiad',
  'presión',
  'abrumad',
  '스트레스',
  '번아웃',
  '압박',
  '벅차',
];

const ANGRY = [
  'angry',
  'anger',
  'mad$',
  'furious',
  'frustrat',
  'irritat',
  'annoyed',
  'rage$',
  'galit',
  'nagagalit',
  'inis$',
  'naiinis',
  'bwisit',
  'badtrip',
  'colère',
  'énervé',
  'furieu',
  'frustr',
  'agacé',
  'wut$',
  'wütend',
  'sauer$',
  'ärger',
  'genervt',
  'enojad',
  'enojo',
  'rabia',
  'molest',
  'furios',
  'coraje',
  '화가',
  '화나',
  '짜증',
  '분노',
  '억울',
];

const UNSURE = [
  "don't know what i feel",
  "don't know how i feel",
  'not sure',
  'hindi ko alam kung ano',
  'je ne sais pas ce que je ressens',
  'weiß nicht was ich fühle',
  'weiss nicht was ich fühle',
  'no sé qué siento',
  'no sé lo que siento',
  '모르겠',
];

const LOST = [
  'lost$',
  'confused',
  'no direction',
  "don't know what to do",
  'what to do with my life',
  'purpose',
  'naliligaw',
  'hindi ko alam',
  'ano gagawin ko',
  'gulong gulo',
  'litong lito',
  'lito$',
  'perdu',
  'je ne sais plus',
  'verloren',
  'orientierungslos',
  'weiß nicht weiter',
  'weiss nicht weiter',
  'perdid',
  'no sé qué hacer',
  'sin rumbo',
  'confundid',
  '길을 잃',
  '방향을 잃',
  '뭘 해야 할지',
];

const OKAY = [
  'okay',
  'ok$',
  'good$',
  'fine$',
  'great',
  'happy',
  'mabuti',
  'ayos',
  'masaya',
  'bien$',
  'ça va',
  'gut$',
  'super$',
  'feliz',
  '괜찮',
  '좋아',
  '행복',
];

const PERSON = [
  'real person',
  'human',
  'someone to talk',
  'talk to someone',
  'e coach',
  'ecoach',
  'totoong tao',
  'kausap na tao',
  'vraie personne',
  "parler à quelqu'un",
  'echten menschen',
  'mit jemandem reden',
  'persona real',
  'hablar con alguien',
  '사람과',
  '진짜 사람',
];

const AI = [
  'hope ai',
  'ai coach',
  'coach$',
  'bonfire',
  'ai$',
  'chatbot',
  'bot$',
  'robot',
  'are you real',
  'are you a person',
  'are you human',
  'who are you',
  'tao ka ba',
  'sino ka',
  'qui es tu',
  'bist du ein',
  'wer bist du',
  'eres una persona',
  'quién eres',
  'ki$',
  'ia$',
  '사람이에요',
  '로봇',
  '인공지능',
  '누구예요',
];

const FREE = [
  'free$',
  'cost',
  'price',
  'pay$',
  'paid',
  'libre',
  'bayad',
  'magkano',
  'gratuit',
  'payant',
  'prix',
  'kostenlos',
  'gratis',
  'kosten',
  'bezahlen',
  'cuesta',
  'pagar',
  'precio',
  '무료',
  '비용',
  '유료',
];

const PRIVATE = [
  'private',
  'privacy',
  'confidential',
  'secret',
  'data$',
  'pribado',
  'sikreto',
  'privé',
  'confidenti',
  'données',
  'datenschutz',
  'privat',
  'vertraulich',
  'daten',
  'privacidad',
  'privado',
  'confidencial',
  'datos',
  '개인정보',
  '비밀',
  '익명',
];

const ACCOUNT = [
  'account',
  'sign up',
  'signup',
  'register',
  'log in',
  'login',
  'compte',
  'inscri',
  'konto',
  'anmelden',
  'registrier',
  'cuenta',
  'registr',
  '계정',
  '가입',
  '로그인',
];

const THERAPY = [
  'therapy',
  'therapist',
  'counselor',
  'counsellor',
  'counseling',
  'counselling',
  'psychiatr',
  'psycholog',
  'thérapi',
  'thérapeut',
  'psy$',
  'therapie',
  'therapeut',
  'terapia',
  'terapeuta',
  'psicólog',
  'psiquiatr',
  '치료',
  '정신과',
  '심리',
  '상담사',
];

const GIVE = [
  'donate',
  'donation',
  'how to give',
  'how can i give',
  'can i give',
  'give a gift',
  'want to give',
  'volunteer',
  'help others',
  'support you',
  'mag donate',
  'tumulong',
  'magbigay',
  'faire un don',
  'bénévol',
  'spende',
  'spenden',
  'ehrenamt',
  'anderen helfen',
  'donar',
  'donación',
  'voluntari',
  'ayudar a otros',
  '후원',
  '기부',
  '봉사',
];

const DAILY_HOPE = ['daily hope', 'daily email', 'newsletter'];

const PLAN = ['plan$', 'plano', 'plans$'];

const CHECK_IN = [
  'check in',
  'checkin',
  'sampaguita',
  'bilan du jour',
  'einchecken',
  'chequeo',
  '체크인',
];

const TOUR = [
  'what can i do',
  'what else',
  'features',
  'game',
  'laro',
  'fliptalk',
  'hopecast',
  'podcast',
  'devotion',
  'tool',
  'outils',
  'jeux',
  'übung',
  'spiele',
  'herramienta',
  'juegos',
  '도구',
  '게임',
];

const LANGUAGES = [
  'language',
  'english',
  'tagalog',
  'taglish',
  'filipino',
  'french',
  'german',
  'spanish',
  'korean',
  'langue',
  'sprache',
  'idioma',
  '언어',
  '한국어',
];

const WHAT = [
  'hopebegins',
  'hope begins',
  'what is this',
  'ano ito',
  'ano to',
  "c'est quoi",
  'was ist das',
  'qué es esto',
  '뭐예요',
  '무슨 사이트',
];

const TALK = [
  'talk',
  'vent$',
  'rant',
  'listen',
  'kwento',
  'kuwento',
  'usap',
  'parler',
  'reden',
  'sprechen',
  'hablar',
  'desahog',
  'escúch',
  '얘기',
  '이야기',
  '대화',
];

const URGENT = [
  'emergency',
  'urgent',
  'help me',
  'help now',
  'saklolo',
  'tulungan mo ako',
  'urgence',
  'au secours',
  'aide-moi',
  'notfall',
  'hilfe$',
  'hilf mir',
  'emergencia',
  'ayúdame',
  'ayuda$',
  '도와주',
  '긴급',
  '응급',
];

const GREET = [
  'hi$',
  'hello',
  'hey$',
  'good morning',
  'good evening',
  'kumusta',
  'musta',
  'hoy$',
  'bonjour',
  'salut',
  'coucou',
  'hallo',
  'guten tag',
  'servus',
  'hola',
  'buenos días',
  'buenas',
  '안녕',
];

const THANKS = [
  'thank',
  'thanks',
  'ty$',
  'salamat',
  'merci',
  'danke',
  'gracias',
  '고마',
  '감사',
  'bye$',
  'paalam',
  'au revoir',
  'tschüss',
  'adiós',
];

/** Where Hope goes next after someone types something. */
export function understand(typed: string): NodeId {
  const text = clean(typed);

  if (has(text, CRISIS)) {
    return 'crisis';
  } else if (has(text, DANGER)) {
    return 'danger';
  } else if (has(text, BURDEN)) {
    return 'burden';
  } else if (has(text, FRIEND)) {
    return 'friend';
  } else if (has(text, FAITH_Q)) {
    return 'cFaith';
  } else if (has(text, DEPRESSED_Q)) {
    return 'cDepressed';
  } else if (has(text, NORMAL)) {
    return 'cNormal';
  } else if (has(text, PROF_HELP)) {
    return 'cHelp';
  } else if (has(text, PANIC_Q)) {
    return 'cPanic';
  } else if (has(text, CALM_Q)) {
    return 'cCalm';
  } else if (has(text, SLEEP_Q)) {
    return 'cSleep';
  } else if (has(text, TELL_Q)) {
    return 'cTell';
  } else if (has(text, BAD_DAY)) {
    return 'cBadDay';
  } else if (has(text, MOTIVATION)) {
    return 'cMotivation';
  } else if (has(text, COMPARE)) {
    return 'cCompare';
  } else if (has(text, FAR)) {
    return 'cFar';
  } else if (has(text, FAILURE)) {
    return 'cFailure';
  } else if (has(text, HOPELESS)) {
    return 'hopeless';
  } else if (has(text, ANXIOUS)) {
    return 'anxious';
  } else if (has(text, SLEEP)) {
    return 'sleep';
  } else if (has(text, OVERTHINK_Q)) {
    return 'cOverthinking';
  } else if (has(text, GRIEF)) {
    return 'grief';
  } else if (has(text, HEART)) {
    return 'heart';
  } else if (has(text, FAMILY)) {
    return 'family';
  } else if (has(text, MONEY)) {
    return 'money';
  } else if (has(text, SCHOOL)) {
    return 'school';
  } else if (has(text, WORK)) {
    return 'work';
  } else if (has(text, TIRED_OF)) {
    return 'tired';
  } else if (has(text, HEALTH)) {
    return 'health';
  } else if (has(text, VERSE)) {
    return 'verse';
  } else if (has(text, PRAY_WITH)) {
    return 'prayNow';
  } else if (has(text, PRAY)) {
    return 'faqPray';
  } else if (has(text, ALONE)) {
    return 'alone';
  } else if (has(text, NOT_OKAY)) {
    return 'unsure';
  } else if (has(text, LOW)) {
    return 'low';
  } else if (has(text, TIRED)) {
    return 'tired';
  } else if (has(text, STRESSED)) {
    return 'stressed';
  } else if (has(text, ANGRY)) {
    return 'angry';
  } else if (has(text, UNSURE)) {
    return 'unsure';
  } else if (has(text, LOST)) {
    return 'lost';
  } else if (has(text, FAITH)) {
    return 'faith';
  } else if (has(text, PERSON)) {
    return 'person';
  } else if (has(text, THERAPY)) {
    return 'faqTherapy';
  } else if (has(text, AI)) {
    return 'faqAi';
  } else if (has(text, FREE)) {
    return 'faqFree';
  } else if (has(text, PRIVATE)) {
    return 'faqPrivate';
  } else if (has(text, ACCOUNT)) {
    return 'faqAccount';
  } else if (has(text, GIVE)) {
    return 'faqGive';
  } else if (has(text, DAILY_HOPE)) {
    return 'faqDailyHope';
  } else if (has(text, CHECK_IN)) {
    return 'faqCheckIn';
  } else if (has(text, PLAN)) {
    return 'faqPlan';
  } else if (has(text, TOUR)) {
    return 'faqTour';
  } else if (has(text, LANGUAGES)) {
    return 'faqLanguages';
  } else if (has(text, URGENT)) {
    return 'helpNow';
  } else if (has(text, TALK)) {
    return 'handoff';
  } else if (has(text, THANKS)) {
    return 'thanks';
  } else if (has(text, WHAT)) {
    return 'faqWhat';
  } else if (has(text, OKAY)) {
    return 'okay';
  } else if (has(text, GREET)) {
    return 'greet';
  } else if (text.split(' ').length > 12) {
    // A long message with none of these words: someone sharing what's
    // happening. That needs a real conversation.
    return 'sharing';
  } else {
    return 'fallback';
  }
}
