'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  ChevronLeft,
  Coffee,
  Drama,
  Gift,
  HandHeart,
  Heart,
  Lightbulb,
  MessagesSquare,
  Scale,
  Share2,
  Shuffle,
  Timer,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import Link from '@/components/ui/LocalLink';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { LanguageSwitch } from '@/components/ui/LanguageSwitch';
import {
  chipClass,
  optionClass,
  primaryClass,
  quietClass,
  secondaryClass,
} from '@/components/tools/toolStyles';
import type { Lang } from '@/lib/i18n';
import {
  dealRound,
  isDeckCode,
  newDeckCode,
  packSize,
  type FunCard,
  type FunKind,
  type Pack,
  type Round,
} from '@/lib/kwentuhanDeck';
import { setLanguage, useLanguage } from '@/lib/languagePreference';
import { analyticsService } from '@/services/analyticsService';

interface Copy {
  title: string;
  subtitle: string;
  who: string;
  group: string;
  solo: string;
  soloHint: string;
  pick: string;
  packs: Record<Pack, { name: string; text: string; soloText?: string }>;
  count: (n: number) => string;
  start: string;
  howTitle: string;
  how: string[];
  roundsLabel: string;
  rounds: Record<Round, string>;
  surprise: string;
  fun: Record<FunKind, string>;
  progress: (i: number, n: number) => string;
  draw: string;
  next: string;
  back: string;
  nextRound: (name: string) => string;
  finish: string;
  roundOver: (name: string) => string;
  funOver: string;
  change: string;
  note: string;
  soloNote: string;
  help: string;
  shareTitle: string;
  shareText: string;
  share: string;
  copied: string;
  sharedNote: string;
  last: string;
  closeGroup: string;
  closeSolo: string;
  invite: string;
  inviteText: string;
  prayer: string;
  askPrayer: string;
  askPrayerText: string;
  again: string;
}

const copy: Record<Lang, Copy> = {
  en: {
    title: 'Kwentuhan.',
    subtitle:
      'Cards for real talk about life and faith, with friends or family. Any day of the week.',
    who: 'Who is playing?',
    group: 'A group',
    solo: 'Just me',
    soloHint: 'Think each card through, or talk to God about it.',
    pick: 'Pick your cards',
    packs: {
      deck: {
        name: 'The Kwentuhan deck',
        text: 'Three rounds, from easy laughs to heart to heart.',
      },
      fun: {
        name: 'Just for fun',
        text: 'Would you rather, what if, and act it out.',
        soloText: 'Would you rather and what if.',
      },
    },
    count: (n) => `${n} cards`,
    start: 'Shuffle and start',
    howTitle: 'How to play',
    how: [
      'Put one phone in the middle, or share the deck on a video call.',
      'Read the card out loud and answer. Pass anytime, no reason needed.',
      'Listen without trying to fix. Move to the next round when everyone is ready.',
    ],
    roundsLabel: 'Rounds',
    rounds: { 1: 'Warm up', 2: 'Real talk', 3: 'Heart to heart' },
    surprise: 'Surprise',
    fun: {
      rather: 'Would you rather',
      whatif: 'What if',
      act: 'Act it out',
      quick: 'Quick round',
    },
    progress: (i, n) => `${i} of ${n}`,
    draw: 'Draw the first card',
    next: 'Next card',
    back: 'Previous card',
    nextRound: (name) => `Next round: ${name}`,
    finish: 'End with a last card',
    roundOver: (name) => `That was the last ${name} card.`,
    funOver: 'That was the last card.',
    change: 'Pick other cards',
    note: 'Pass anytime, no reason needed. If something heavy comes up, listen first.',
    soloNote:
      'Skip any card. If something heavy comes up, talk to someone today.',
    help: 'Find free help',
    shareTitle: 'Playing on a video call?',
    shareText:
      'Send this link. Everyone gets the same cards in the same order.',
    share: 'Share this deck',
    copied: 'Link copied',
    sharedNote: 'Same deck as your friends. Tap Next card together.',
    last: 'Last card',
    closeGroup:
      'Close in prayer. Go around and pray for the person on your right, or let one person pray for everyone.',
    closeSolo:
      'Close in prayer. Tell God what stayed with you from these cards.',
    invite: 'Jesus welcomes anyone, any day of the week.',
    inviteText:
      'If you want to start with Him, or come back to Him, you can pray this, out loud or quietly:',
    prayer:
      'Jesus, thank you for loving me. I want to know you and follow you. Forgive me, and lead my life, today and every day. Amen.',
    askPrayer: 'Ask for prayer',
    askPrayerText: 'A Hope Carrier will pray for you.',
    again: 'Play again',
  },
  tl: {
    title: 'Kwentuhan.',
    subtitle:
      'Mga card para sa totoong usapan tungkol sa buhay at pananampalataya, kasama ang barkada o pamilya. Kahit anong araw.',
    who: 'Sino ang maglalaro?',
    group: 'Grupo',
    solo: 'Ako lang',
    soloHint: 'Pag-isipan ang bawat card, o sabihin ito sa Diyos.',
    pick: 'Pumili ng cards',
    packs: {
      deck: {
        name: 'Ang Kwentuhan deck',
        text: 'Tatlong round, mula sa tawanan hanggang usapang puso.',
      },
      fun: {
        name: 'Katuwaan lang',
        text: 'Would you rather, paano kung, at i-act mo.',
        soloText: 'Would you rather at paano kung.',
      },
    },
    count: (n) => `${n} cards`,
    start: 'I-shuffle at simulan',
    howTitle: 'Paano laruin',
    how: [
      'Ilagay ang isang phone sa gitna, o i-share ang deck sa video call.',
      'Basahin nang malakas ang card at sumagot. Puwedeng mag-pass kahit kailan, walang tanong.',
      'Makinig nang hindi agad nagpapayo. Lumipat sa susunod na round kapag handa na ang lahat.',
    ],
    roundsLabel: 'Mga round',
    rounds: { 1: 'Warm up', 2: 'Usapang totoo', 3: 'Usapang puso' },
    surprise: 'Sorpresa',
    fun: {
      rather: 'Would you rather',
      whatif: 'Paano kung',
      act: 'I-act mo',
      quick: 'Mabilisang round',
    },
    progress: (i, n) => `${i} sa ${n}`,
    draw: 'Bumunot ng unang card',
    next: 'Susunod na card',
    back: 'Nakaraang card',
    nextRound: (name) => `Susunod na round: ${name}`,
    finish: 'Tapusin sa huling card',
    roundOver: (name) => `Huling ${name} card na 'yan.`,
    funOver: "Huling card na 'yan.",
    change: 'Pumili ng ibang cards',
    note: 'Puwedeng mag-pass kahit kailan, walang tanong. Kapag may nagbahagi ng mabigat, makinig muna.',
    soloNote:
      'Puwedeng laktawan ang kahit anong card. Kung may mabigat na lumabas, kausapin ang isang tao ngayong araw.',
    help: 'Libreng tulong',
    shareTitle: 'Naglalaro sa video call?',
    shareText:
      'I-send ang link na ito. Pare-pareho ang cards ng lahat, pare-pareho rin ang pagkakasunod.',
    share: 'I-share ang deck',
    copied: 'Na-copy ang link',
    sharedNote:
      'Parehong deck ng barkada mo. Sabay-sabay i-tap ang Susunod na card.',
    last: 'Huling card',
    closeGroup:
      'Magtapos sa dasal. Isa-isang ipagdasal ang katabi sa kanan, o hayaang isang tao ang magdasal para sa lahat.',
    closeSolo:
      "Magtapos sa dasal. Sabihin sa Diyos kung ano ang tumatak sa'yo sa mga card na ito.",
    invite: 'Tinatanggap ni Jesus ang kahit sino, kahit anong araw.',
    inviteText:
      'Kung gusto mong magsimula kasama Niya, o bumalik sa Kanya, puwede mong ipagdasal ito, malakas man o tahimik:',
    prayer:
      'Jesus, salamat sa pagmamahal Mo sa akin. Gusto Kitang makilala at sundin. Patawarin Mo ako, at pangunahan Mo ang buhay ko, ngayon at araw-araw. Amen.',
    askPrayer: 'Magpadasal',
    askPrayerText: 'Ipagdadasal ka ng isang Hope Carrier.',
    again: 'Maglaro ulit',
  },
  fr: {
    title: 'Papotages.',
    subtitle:
      'Des cartes pour parler vraiment de la vie et de la foi, entre amis ou en famille. N’importe quel jour de la semaine.',
    who: 'Qui joue ?',
    group: 'En groupe',
    solo: 'Juste moi',
    soloHint: 'Réfléchis à chaque carte, ou parles-en à Dieu.',
    pick: 'Choisis tes cartes',
    packs: {
      deck: {
        name: 'Le paquet Papotages',
        text: 'Trois manches, des rires faciles jusqu’aux confidences.',
      },
      fun: {
        name: 'Juste pour rire',
        text: 'Tu préfères, Et si, et des mimes.',
        soloText: 'Tu préfères, et Et si.',
      },
    },
    count: (n) => `${n} cartes`,
    start: 'Mélanger et commencer',
    howTitle: 'Comment jouer',
    how: [
      'Pose un seul téléphone au milieu, ou partage le paquet en visio.',
      'Lis la carte à voix haute et réponds. Tu peux passer ton tour quand tu veux, sans te justifier.',
      'Écoute sans chercher à tout réparer. Passez à la manche suivante quand tout le monde est prêt.',
    ],
    roundsLabel: 'Manches',
    rounds: {
      1: 'Pour briser la glace',
      2: 'Pour de vrai',
      3: 'À cœur ouvert',
    },
    surprise: 'Surprise',
    fun: {
      rather: 'Tu préfères',
      whatif: 'Et si',
      act: 'Mime',
      quick: 'Tour éclair',
    },
    progress: (i, n) => `${i} sur ${n}`,
    draw: 'Tirer la première carte',
    next: 'Carte suivante',
    back: 'Carte précédente',
    nextRound: (name) => `Manche suivante : ${name}`,
    finish: 'Finir avec une dernière carte',
    roundOver: (name) => `C’était la dernière carte « ${name} ».`,
    funOver: 'C’était la dernière carte.',
    change: 'Choisir d’autres cartes',
    note: 'Tu peux passer ton tour quand tu veux, sans te justifier. Si quelque chose de lourd est partagé, écoute d’abord.',
    soloNote:
      'Passe une carte quand tu veux. Si quelque chose de lourd remonte, parles-en à quelqu’un aujourd’hui.',
    help: 'Trouver de l’aide gratuite',
    shareTitle: 'Vous jouez en visio ?',
    shareText:
      'Envoie ce lien. Tout le monde a les mêmes cartes dans le même ordre.',
    share: 'Partager ce paquet',
    copied: 'Lien copié',
    sharedNote:
      'Le même paquet que tes amis. Touchez « Carte suivante » en même temps.',
    last: 'Dernière carte',
    closeGroup:
      'Terminez par la prière. À tour de rôle, priez pour la personne à votre droite, ou laissez une personne prier pour tout le groupe.',
    closeSolo:
      'Termine par la prière. Dis à Dieu ce que tu retiens de ces cartes.',
    invite: 'Jésus accueille tout le monde, n’importe quel jour de la semaine.',
    inviteText:
      'Si tu veux commencer avec lui, ou revenir vers lui, tu peux prier ceci, à voix haute ou en silence :',
    prayer:
      'Jésus, merci de m’aimer. Je veux te connaître et te suivre. Pardonne-moi, et conduis ma vie, aujourd’hui et chaque jour. Amen.',
    askPrayer: 'Demander qu’on prie pour toi',
    askPrayerText: 'Un Hope Carrier priera pour toi.',
    again: 'Rejouer',
  },
  de: {
    title: 'Quasselrunde.',
    subtitle:
      'Karten für echte Gespräche über das Leben und den Glauben, mit Freunden oder Familie. An jedem Tag der Woche.',
    who: 'Wer spielt?',
    group: 'Eine Gruppe',
    solo: 'Nur ich',
    soloHint: 'Denk über jede Karte nach oder sprich mit Gott darüber.',
    pick: 'Wähl deine Karten',
    packs: {
      deck: {
        name: 'Das Quasselrunde-Deck',
        text: 'Drei Runden, vom lockeren Lachen bis zum Gespräch von Herz zu Herz.',
      },
      fun: {
        name: 'Nur zum Spaß',
        text: 'Würdest du lieber, Was wäre, wenn, und Pantomime.',
        soloText: 'Würdest du lieber und Was wäre, wenn.',
      },
    },
    count: (n) => `${n} Karten`,
    start: 'Mischen und loslegen',
    howTitle: 'So geht’s',
    how: [
      'Leg ein Handy in die Mitte oder teile das Deck im Videocall.',
      'Lies die Karte laut vor und antworte. Passen ist jederzeit okay, ohne Begründung.',
      'Hör zu, ohne gleich Lösungen zu suchen. Geht in die nächste Runde, wenn alle bereit sind.',
    ],
    roundsLabel: 'Runden',
    rounds: { 1: 'Zum Aufwärmen', 2: 'Ehrlich gesagt', 3: 'Von Herz zu Herz' },
    surprise: 'Überraschung',
    fun: {
      rather: 'Würdest du lieber',
      whatif: 'Was wäre, wenn',
      act: 'Pantomime',
      quick: 'Schnelle Runde',
    },
    progress: (i, n) => `${i} von ${n}`,
    draw: 'Erste Karte ziehen',
    next: 'Nächste Karte',
    back: 'Vorherige Karte',
    nextRound: (name) => `Nächste Runde: ${name}`,
    finish: 'Mit einer letzten Karte enden',
    roundOver: (name) => `Das war die letzte Karte aus „${name}“.`,
    funOver: 'Das war die letzte Karte.',
    change: 'Andere Karten wählen',
    note: 'Passen ist jederzeit okay, ohne Begründung. Wenn etwas Schweres zur Sprache kommt, hör zuerst zu.',
    soloNote:
      'Überspring jede Karte, die du willst. Wenn etwas Schweres hochkommt, sprich heute mit jemandem.',
    help: 'Kostenlose Hilfe finden',
    shareTitle: 'Spielt ihr im Videocall?',
    shareText:
      'Schick diesen Link. Alle bekommen dieselben Karten in derselben Reihenfolge.',
    share: 'Dieses Deck teilen',
    copied: 'Link kopiert',
    sharedNote:
      'Dasselbe Deck wie bei deinen Freunden. Tippt gemeinsam auf „Nächste Karte“.',
    last: 'Letzte Karte',
    closeGroup:
      'Schließt mit einem Gebet. Betet reihum für die Person rechts neben euch, oder eine Person betet für alle.',
    closeSolo:
      'Schließ mit einem Gebet. Sag Gott, was dir von diesen Karten geblieben ist.',
    invite: 'Bei Jesus ist jeder willkommen, an jedem Tag der Woche.',
    inviteText:
      'Wenn du mit ihm anfangen oder zu ihm zurückkommen möchtest, kannst du so beten, laut oder leise:',
    prayer:
      'Jesus, danke, dass du mich liebst. Ich möchte dich kennen und dir nachfolgen. Vergib mir und führe mein Leben, heute und jeden Tag. Amen.',
    askPrayer: 'Um Gebet bitten',
    askPrayerText: 'Ein Hope Carrier betet für dich.',
    again: 'Noch mal spielen',
  },
  es: {
    title: 'Sobremesa.',
    subtitle:
      'Cartas para hablar de verdad sobre la vida y la fe, con amigos o en familia. Cualquier día de la semana.',
    who: '¿Quién juega?',
    group: 'Un grupo',
    solo: 'Solo yo',
    soloHint: 'Piensa en cada carta o háblalo con Dios.',
    pick: 'Elige tus cartas',
    packs: {
      deck: {
        name: 'El mazo Sobremesa',
        text: 'Tres rondas, de las risas fáciles a hablar de corazón a corazón.',
      },
      fun: {
        name: 'Solo por diversión',
        text: 'Qué prefieres, imagina que, y mímica.',
        soloText: 'Qué prefieres e imagina que.',
      },
    },
    count: (n) => `${n} cartas`,
    start: 'Barajar y empezar',
    howTitle: 'Cómo se juega',
    how: [
      'Pon un solo celular en el centro o comparte el mazo en una videollamada.',
      'Lee la carta en voz alta y responde. Puedes pasar cuando quieras, sin dar explicaciones.',
      'Escucha sin querer arreglarlo todo. Pasen a la siguiente ronda cuando todos estén listos.',
    ],
    roundsLabel: 'Rondas',
    rounds: {
      1: 'Para romper el hielo',
      2: 'Hablando en serio',
      3: 'De corazón a corazón',
    },
    surprise: 'Sorpresa',
    fun: {
      rather: '¿Qué prefieres?',
      whatif: 'Imagina que',
      act: 'Mímica',
      quick: 'Ronda rápida',
    },
    progress: (i, n) => `${i} de ${n}`,
    draw: 'Sacar la primera carta',
    next: 'Siguiente carta',
    back: 'Carta anterior',
    nextRound: (name) => `Siguiente ronda: ${name}`,
    finish: 'Terminar con una última carta',
    roundOver: (name) => `Esa fue la última carta de “${name}”.`,
    funOver: 'Esa fue la última carta.',
    change: 'Elegir otras cartas',
    note: 'Puedes pasar cuando quieras, sin dar explicaciones. Si alguien comparte algo pesado, primero escucha.',
    soloNote:
      'Salta la carta que quieras. Si sale algo pesado, habla hoy con alguien.',
    help: 'Buscar ayuda gratuita',
    shareTitle: '¿Juegan por videollamada?',
    shareText:
      'Envía este enlace. Todos tendrán las mismas cartas en el mismo orden.',
    share: 'Compartir este mazo',
    copied: 'Enlace copiado',
    sharedNote:
      'El mismo mazo que tus amigos. Toquen “Siguiente carta” al mismo tiempo.',
    last: 'Última carta',
    closeGroup:
      'Cierren con una oración. Por turnos, oren por la persona a su derecha, o que una persona ore por todos.',
    closeSolo:
      'Cierra con una oración. Dile a Dios qué te quedó de estas cartas.',
    invite: 'Jesús recibe a cualquiera, cualquier día de la semana.',
    inviteText:
      'Si quieres empezar con Él, o volver a Él, puedes orar así, en voz alta o en silencio:',
    prayer:
      'Jesús, gracias por amarme. Quiero conocerte y seguirte. Perdóname y guía mi vida, hoy y cada día. Amén.',
    askPrayer: 'Pedir oración',
    askPrayerText: 'Un Hope Carrier orará por ti.',
    again: 'Jugar otra vez',
  },
  ko: {
    title: '수다 한 판',
    subtitle:
      '친구나 가족과 함께 삶과 신앙을 솔직하게 이야기하는 카드예요. 요일 상관없이 언제든 좋아요.',
    who: '누가 해요?',
    group: '여럿이',
    solo: '혼자서',
    soloHint: '카드마다 혼자 생각해 보거나 하나님께 이야기해요.',
    pick: '카드 고르기',
    packs: {
      deck: {
        name: '수다 한 판 기본 카드',
        text: '가벼운 웃음부터 속마음 이야기까지, 세 단계예요.',
      },
      fun: {
        name: '그냥 재미로',
        text: '밸런스 게임, 만약에, 몸으로 말해요.',
        soloText: '밸런스 게임과 만약에.',
      },
    },
    count: (n) => `카드 ${n}장`,
    start: '섞고 시작하기',
    howTitle: '이렇게 해요',
    how: [
      '휴대폰 하나를 가운데 두거나, 영상 통화에서 카드를 공유해요.',
      '카드를 소리 내어 읽고 대답해요. 이유 없이 언제든 패스해도 돼요.',
      '고쳐 주려 하기보다 먼저 들어 줘요. 모두 준비되면 다음 단계로 가요.',
    ],
    roundsLabel: '단계',
    rounds: { 1: '몸풀기', 2: '솔직 토크', 3: '속마음 이야기' },
    surprise: '깜짝 카드',
    fun: {
      rather: '밸런스 게임',
      whatif: '만약에',
      act: '몸으로 말해요',
      quick: '스피드 라운드',
    },
    progress: (i, n) => `${n}장 중 ${i}번째`,
    draw: '첫 카드 뽑기',
    next: '다음 카드',
    back: '이전 카드',
    nextRound: (name) => `다음 단계: ${name}`,
    finish: '마지막 카드로 마무리',
    roundOver: (name) => `‘${name}’ 카드는 여기까지예요.`,
    funOver: '카드는 여기까지예요.',
    change: '다른 카드 고르기',
    note: '이유 없이 언제든 패스해도 돼요. 무거운 이야기가 나오면 먼저 들어 줘요.',
    soloNote:
      '어떤 카드든 넘겨도 돼요. 무거운 마음이 올라오면 오늘 누군가와 이야기해요.',
    help: '무료 도움 찾기',
    shareTitle: '영상 통화로 하고 있어요?',
    shareText: '이 링크를 보내요. 모두 같은 카드를 같은 순서로 보게 돼요.',
    share: '이 카드 공유하기',
    copied: '링크를 복사했어요',
    sharedNote: '친구들과 같은 카드예요. 다 같이 ‘다음 카드’를 눌러요.',
    last: '마지막 카드',
    closeGroup:
      '기도로 마무리해요. 돌아가며 오른쪽 사람을 위해 기도하거나, 한 사람이 모두를 위해 기도해요.',
    closeSolo:
      '기도로 마무리해요. 이 카드들 중 마음에 남은 것을 하나님께 말씀드려요.',
    invite: '예수님은 요일에 상관없이 누구든 반겨 주세요.',
    inviteText:
      '예수님과 처음 시작하고 싶거나 다시 돌아가고 싶다면, 소리 내어 또는 조용히 이렇게 기도할 수 있어요.',
    prayer:
      '예수님, 저를 사랑해 주셔서 감사해요. 예수님을 알고 따르고 싶어요. 저를 용서해 주시고, 오늘도 매일도 제 삶을 이끌어 주세요. 아멘.',
    askPrayer: '기도 부탁하기',
    askPrayerText: 'Hope Carrier가 기도해 줘요.',
    again: '다시 하기',
  },
};

interface Tone {
  card: string;
  icon: string;
}

/** Each round has its own colour, warm to cool, so the table reads at a glance. */
const TONES: Record<'1' | '2' | '3' | 'surprise', Tone> = {
  1: { card: 'bg-[#FBF1DC] ring-[#EFD9A7]', icon: 'text-[#9A6410]' },
  2: { card: 'bg-[#EFF3E7] ring-[#D5E0C1]', icon: 'text-[#56703A]' },
  3: { card: 'bg-[#E6EFED] ring-[#C6DAD6]', icon: 'text-[#3C6862]' },
  surprise: { card: 'bg-[#FCEDE6] ring-[#F1CDBD]', icon: 'text-[#A34B2B]' },
};

const ROUND_ICONS: Record<Round, LucideIcon> = {
  1: Coffee,
  2: MessagesSquare,
  3: Heart,
};

const FUN_LOOKS: Record<FunKind, { icon: LucideIcon; tone: Tone }> = {
  rather: { icon: Scale, tone: TONES[1] },
  whatif: { icon: Lightbulb, tone: TONES[3] },
  act: { icon: Drama, tone: TONES.surprise },
  quick: { icon: Timer, tone: TONES[2] },
};

const ROUND_LIST: Round[] = [1, 2, 3];

/** A square button with only an icon, the size of the buttons beside it. */
const iconButtonClass =
  'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#AEC488] bg-white text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40';

type Phase = 'setup' | 'table' | 'end';

interface Game {
  phase: Phase;
  solo: boolean;
  pack: Pack;
  /** Shuffles the deck: the same code deals the same order everywhere. */
  code: string;
  /** Opened from a friend's link, for a video call. */
  shared: boolean;
  round: Round;
  /** -1 while the deck is face down; the round's length once it's over. */
  index: number;
}

const START: Game = {
  phase: 'setup',
  solo: false,
  pack: 'deck',
  code: '',
  shared: false,
  round: 1,
  index: -1,
};

/** The deck a friend's link (?deck=) opens: the same cards, ready to draw. */
function linkedGame(search: string): Game | null {
  const params = new URLSearchParams(search);
  const deck = params.get('deck');
  if (!isDeckCode(deck)) return null;
  return {
    ...START,
    phase: 'table',
    code: deck,
    pack: params.get('cards') === 'fun' ? 'fun' : 'deck',
    shared: true,
  };
}

const noSubscribe = () => () => {};

export function Kwentuhan() {
  const lang = useLanguage();
  const t = copy[lang];
  // The address is read in the browser only, so the server sends the
  // setup screen and a friend's link takes over once the page is running.
  const search = useSyncExternalStore(
    noSubscribe,
    () => window.location.search,
    () => ''
  );
  const linked = useMemo(() => linkedGame(search), [search]);
  const [own, setGame] = useState<Game | null>(null);
  const game = own ?? linked ?? START;
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState('');
  const started = useRef(false);
  const tableRef = useRef<HTMLDivElement>(null);
  const { phase, solo, pack, code, round, index } = game;

  const cards = useMemo(
    () => (code ? dealRound(pack, round, code, solo) : []),
    [pack, round, code, solo]
  );
  const card = index >= 0 && index < cards.length ? cards[index] : undefined;
  const isOver = index >= cards.length && cards.length > 0;

  // Links from Taglish pages open in Taglish (?lang=tl).
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'tl' || requested === 'en') setLanguage(requested);
  }, []);

  useEffect(() => {
    if (linked) analyticsService.recordClick('talk_shared_open');
  }, [linked]);

  // A new screen: move focus to it and, once the page has settled into its
  // new height, bring its top into view under the header.
  useEffect(() => {
    if (phase === 'setup') return;
    tableRef.current?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() =>
      tableRef.current?.scrollIntoView({ block: 'start' })
    );
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const update = (next: Partial<Game>) => setGame({ ...game, ...next });

  const begin = () => {
    started.current = false;
    setCopied(false);
    setManualLink('');
    update({
      phase: 'table',
      code: newDeckCode(),
      shared: false,
      round: 1,
      index: -1,
    });
  };

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    analyticsService.recordClick('tool_talk_start_page');
  };

  const draw = () => {
    markStarted();
    update({ index: 0 });
  };
  const next = () => update({ index: Math.min(index + 1, cards.length) });
  const back = () => update({ index: Math.max(index - 1, 0) });
  const goRound = (to: Round) => {
    markStarted();
    update({ round: to, index: 0 });
  };
  const finish = () => {
    analyticsService.recordClick('tool_talk_done_page');
    update({ phase: 'end' });
  };

  const share = async () => {
    const params = new URLSearchParams({ deck: code });
    if (pack === 'fun') params.set('cards', 'fun');
    if (lang === 'tl') params.set('lang', 'tl');
    const url = `${window.location.origin}${window.location.pathname}?${params}`;
    analyticsService.recordClick('talk_share_deck');
    if (navigator.share) {
      try {
        await navigator.share({ title: t.title.replace(/\.$/, ''), url });
        return;
      } catch (error) {
        if ((error as DOMException).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setManualLink(url);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (phase !== 'table' || index < 0) return;
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === 'ArrowRight' && !isOver) next();
    if (event.key === 'ArrowLeft' && index > 0) back();
  };

  const nextRoundOf = round < 3 ? ((round + 1) as Round) : undefined;
  const label = !card
    ? ''
    : pack === 'fun'
      ? t.fun[(card as FunCard).kind]
      : card.surprise
        ? t.surprise
        : t.rounds[round];
  const look =
    pack === 'fun' && card
      ? FUN_LOOKS[(card as FunCard).kind]
      : card?.surprise
        ? { icon: Gift, tone: TONES.surprise }
        : { icon: ROUND_ICONS[round], tone: TONES[round] };
  const text = card ? (solo && card.solo ? card.solo : card.text)[lang] : '';
  // Cards left under this one, drawn as a small stack.
  const left = Math.max(0, Math.min(2, cards.length - Math.max(index, 0) - 1));

  return (
    <div lang={lang} className="px-6 pt-6 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <div className="mb-6 flex justify-end">
            <LanguageSwitch />
          </div>

          {phase === 'setup' ? (
            <>
              <OptionPageHeader title={t.title} subtitle={t.subtitle} />
              <Fan t={t} />
              <section className="mt-6 rounded-2xl bg-[#EFF3E7] p-5 text-[#6E5F47] sm:p-6 hb-step-in">
                <fieldset>
                  <legend className="font-poppins font-bold">{t.who}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={!solo}
                      onClick={() => update({ solo: false })}
                      className={`${chipClass} gap-2`}
                    >
                      <Users className="h-4 w-4" aria-hidden />
                      {t.group}
                    </button>
                    <button
                      type="button"
                      aria-pressed={solo}
                      onClick={() => update({ solo: true })}
                      className={`${chipClass} gap-2`}
                    >
                      <User className="h-4 w-4" aria-hidden />
                      {t.solo}
                    </button>
                  </div>
                  {solo && (
                    <p className="mt-3 text-sm leading-relaxed">{t.soloHint}</p>
                  )}
                </fieldset>

                <fieldset className="mt-6">
                  <legend className="font-poppins font-bold">{t.pick}</legend>
                  <div className="mt-3 space-y-2">
                    {(['deck', 'fun'] as Pack[]).map((option) => {
                      const words = t.packs[option];
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={pack === option}
                          onClick={() => update({ pack: option })}
                          className={optionClass}
                        >
                          <span className="flex items-baseline justify-between gap-3">
                            <span className="font-bold">{words.name}</span>
                            <span className="shrink-0 text-sm font-normal tabular-nums text-[#6E5F47]/80">
                              {t.count(packSize(option, solo))}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-sm font-normal leading-relaxed text-[#6E5F47]/85">
                            {(solo && words.soloText) || words.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <button
                  type="button"
                  onClick={begin}
                  className={`${primaryClass} mt-6 w-full gap-2 sm:w-auto`}
                >
                  <Shuffle className="h-4 w-4" aria-hidden />
                  {t.start}
                </button>
              </section>

              <section className="mt-10 text-[#6E5F47]">
                <h2 className="font-poppins text-lg font-bold">{t.howTitle}</h2>
                <ol className="mt-4 space-y-3">
                  {t.how.map((step, i) => (
                    <li key={step} className="flex gap-3 leading-relaxed">
                      <span
                        aria-hidden
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] font-poppins text-sm font-bold"
                      >
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          ) : (
            <div
              ref={tableRef}
              tabIndex={-1}
              onKeyDown={onKeyDown}
              className="scroll-mt-24 text-[#6E5F47] focus:outline-none"
            >
              <div className="flex max-w-md items-center justify-between gap-3">
                <h1 className="font-playfair text-3xl leading-none tracking-[-0.03em] sm:text-4xl">
                  {t.title.replace(/\.$/, '')}
                </h1>
                <button
                  type="button"
                  onClick={() => update({ phase: 'setup', shared: false })}
                  className={`${quietClass} -mr-3 text-sm`}
                >
                  {t.change}
                </button>
              </div>

              {phase === 'table' ? (
                <div className="mt-6 max-w-md">
                  {game.shared && (
                    <p className="mb-4 rounded-xl bg-[#EFF3E7] px-4 py-3 text-sm leading-relaxed">
                      {t.sharedNote}
                    </p>
                  )}

                  {pack === 'deck' && (
                    <div
                      role="group"
                      aria-label={t.roundsLabel}
                      className="mb-5 grid grid-cols-3 gap-1 rounded-2xl border border-[#E6EBDD] bg-white p-1"
                    >
                      {ROUND_LIST.map((r) => {
                        const Icon = ROUND_ICONS[r];
                        return (
                          <button
                            key={r}
                            type="button"
                            aria-pressed={round === r}
                            onClick={() => goRound(r)}
                            className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-center font-poppins text-xs font-bold leading-tight transition-colors hover:bg-[#F7F9F3] aria-pressed:bg-[#6E5F47] aria-pressed:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40 sm:text-sm"
                          >
                            <Icon className="h-4 w-4" aria-hidden />
                            {t.rounds[r]}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="relative">
                    {/* The rest of the deck, under the card. */}
                    {left >= 2 && (
                      <div
                        aria-hidden
                        className="hb-banig absolute inset-0 translate-x-2 translate-y-2 rotate-[2.5deg] rounded-3xl ring-1 ring-inset ring-white/70"
                      />
                    )}
                    {left >= 1 && (
                      <div
                        aria-hidden
                        className="hb-banig absolute inset-0 -translate-x-1 translate-y-1 -rotate-[1.5deg] rounded-3xl ring-1 ring-inset ring-white/70"
                      />
                    )}

                    {index < 0 ? (
                      <button
                        type="button"
                        onClick={draw}
                        className="hb-banig relative flex min-h-[22rem] w-full flex-col items-center justify-center gap-3 rounded-3xl p-6 shadow-sm ring-1 ring-inset ring-white/70 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/60 sm:min-h-[24rem]"
                      >
                        <span className="rounded-2xl bg-white/90 px-5 py-3 font-poppins font-bold shadow-sm">
                          {t.draw}
                        </span>
                        <span className="rounded-full bg-white/80 px-3 py-1 font-poppins text-sm tabular-nums">
                          {pack === 'fun'
                            ? t.count(cards.length)
                            : `${t.rounds[round]} · ${t.count(cards.length)}`}
                        </span>
                      </button>
                    ) : isOver ? (
                      <div className="relative flex min-h-[22rem] flex-col items-center justify-center rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-[#E6EBDD] sm:min-h-[24rem] hb-deal">
                        <p className="text-balance font-playfair text-2xl leading-snug">
                          {pack === 'fun'
                            ? t.funOver
                            : t.roundOver(t.rounds[round])}
                        </p>
                      </div>
                    ) : (
                      card && (
                        <article
                          key={`${round}-${index}-${card.id}`}
                          className={`relative flex min-h-[22rem] flex-col rounded-3xl p-6 shadow-sm ring-1 ring-inset sm:min-h-[24rem] sm:p-7 hb-deal ${look.tone.card}`}
                        >
                          <p className="flex items-center gap-2 font-poppins text-sm font-bold">
                            <look.icon
                              className={`h-4 w-4 ${look.tone.icon}`}
                              aria-hidden
                            />
                            {label}
                          </p>
                          <p className="my-auto py-6 text-balance font-playfair text-[1.65rem] leading-[1.2] tracking-[-0.01em] sm:text-3xl">
                            {text}
                          </p>
                          <p className="font-poppins text-sm tabular-nums text-[#6E5F47]/80">
                            {t.progress(index + 1, cards.length)}
                          </p>
                        </article>
                      )
                    )}
                  </div>

                  <p className="sr-only" aria-live="polite">
                    {card
                      ? `${label}. ${text}`
                      : isOver
                        ? t.roundOver(t.rounds[round])
                        : ''}
                  </p>

                  {index >= 0 && (
                    <div className="mt-6 flex gap-2">
                      <button
                        type="button"
                        onClick={back}
                        disabled={index === 0}
                        aria-label={t.back}
                        title={t.back}
                        className={iconButtonClass}
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden />
                      </button>
                      {!isOver ? (
                        <button
                          type="button"
                          onClick={next}
                          className={`${primaryClass} flex-1`}
                        >
                          {t.next}
                        </button>
                      ) : pack === 'deck' && nextRoundOf ? (
                        <button
                          type="button"
                          onClick={() => goRound(nextRoundOf)}
                          className={`${primaryClass} flex-1`}
                        >
                          {t.nextRound(t.rounds[nextRoundOf])}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={finish}
                          className={`${primaryClass} flex-1`}
                        >
                          {t.finish}
                        </button>
                      )}
                    </div>
                  )}

                  {index >= 0 && !isOver && pack === 'deck' && (
                    <button
                      type="button"
                      onClick={() =>
                        nextRoundOf ? goRound(nextRoundOf) : finish()
                      }
                      className={`${secondaryClass} mt-2 w-full`}
                    >
                      {nextRoundOf
                        ? t.nextRound(t.rounds[nextRoundOf])
                        : t.finish}
                    </button>
                  )}

                  <p className="mt-5 text-sm leading-relaxed">
                    {solo ? t.soloNote : t.note}{' '}
                    <Link
                      href="/help"
                      className="font-medium underline underline-offset-4 hover:text-[#5c4f3b]"
                    >
                      {t.help}
                    </Link>
                  </p>

                  {!solo && (
                    <div className="mt-6 rounded-2xl border border-[#E6EBDD] bg-white p-4 sm:p-5">
                      <p className="font-poppins font-bold">{t.shareTitle}</p>
                      <p className="mt-1 text-sm leading-relaxed">
                        {t.shareText}
                      </p>
                      <button
                        type="button"
                        onClick={share}
                        className={`${secondaryClass} mt-3`}
                      >
                        <Share2 className="h-4 w-4" aria-hidden />
                        {copied ? t.copied : t.share}
                      </button>
                      {manualLink && (
                        <input
                          readOnly
                          value={manualLink}
                          aria-label={t.share}
                          onFocus={(event) => event.currentTarget.select()}
                          className="mt-3 w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm"
                        />
                      )}
                      <p className="sr-only" aria-live="polite">
                        {copied ? t.copied : ''}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6 max-w-md">
                  <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#E6EBDD] sm:p-7 hb-deal">
                    <p className="flex items-center gap-2 font-poppins text-sm font-bold">
                      <HandHeart
                        className="h-4 w-4 text-[#56703A]"
                        aria-hidden
                      />
                      {t.last}
                    </p>
                    <p className="mt-4 text-balance font-playfair text-2xl leading-snug">
                      {solo ? t.closeSolo : t.closeGroup}
                    </p>
                    <div className="mt-6 border-t border-[#EEF1E8] pt-5">
                      <p className="font-poppins font-bold">{t.invite}</p>
                      <p className="mt-2 leading-relaxed">{t.inviteText}</p>
                      <p className="mt-4 rounded-2xl bg-[#EFF3E7] p-4 font-playfair text-xl leading-snug">
                        {t.prayer}
                      </p>
                    </div>
                  </article>

                  <button
                    type="button"
                    onClick={begin}
                    className={`${primaryClass} mt-6 gap-2`}
                  >
                    <Shuffle className="h-4 w-4" aria-hidden />
                    {t.again}
                  </button>

                  <p className="mt-6 leading-relaxed">
                    <Link
                      href="/prayers"
                      onClick={() =>
                        analyticsService.recordClick('talk_ask_prayer')
                      }
                      className="font-poppins font-bold underline underline-offset-4 hover:text-[#5c4f3b]"
                    >
                      {t.askPrayer}
                    </Link>{' '}
                    {t.askPrayerText}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Three cards fanned out on the table, one per round: what the deck holds. */
function Fan({ t }: { t: Copy }) {
  const spots = [
    'left-0 -rotate-[7deg]',
    'left-[30%] -translate-y-2 rotate-[1deg]',
    'left-[60%] rotate-[8deg]',
  ];
  return (
    <div aria-hidden className="relative mx-auto mt-8 h-40 max-w-sm sm:h-44">
      {ROUND_LIST.map((r, i) => {
        const Icon = ROUND_ICONS[r];
        return (
          <div
            key={r}
            className={`absolute top-2 flex h-36 w-[40%] flex-col justify-between rounded-2xl p-3 shadow-sm ring-1 ring-inset sm:h-40 ${TONES[r].card} ${spots[i]}`}
          >
            <Icon className={`h-5 w-5 ${TONES[r].icon}`} />
            <span className="font-poppins text-sm font-bold leading-tight text-[#6E5F47]">
              {t.rounds[r]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
