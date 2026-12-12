import type { FeelingLang } from '@/lib/feelingPages';

/*
 * The words of the tools on the feeling pages, in every language. Kept
 * apart from the tools themselves, so a feeling page (a server page) can
 * pass on only its own language's words and the rest stay off the browser.
 */

/** The four guided exercises' cards: title, what it is, the start button. */
export const exerciseWords = {
  tl: {
    'one-thing': {
      title: 'Isang maliit na bagay para sa araw na ito',
      description:
        'Pumili ng isang bagay na kaya mong tapusin sa loob ng 10 minuto, tulad ng maligo, kumain, o lumabas sandali. Sapat na iyon ngayong araw.',
      start: 'Pumili ng gagawin',
    },
    breathe: {
      title: 'Dahan-dahang paghinga',
      description:
        'Huminga papasok sa ilong nang 4 na bilang, palabas sa bibig nang 6. Dalawang minuto lang.',
      start: 'Simulan ang paghinga',
    },
    ground: {
      title: '5-4-3-2-1 grounding',
      description:
        'Kapag inaatake ka ng kaba, ibalik ang isip mo sa paligid gamit ang 5 senses mo. Mga 2 minuto.',
      start: 'Simulan ang 5-4-3-2-1',
    },
    game: {
      title: 'Hanapin ang kapares',
      description:
        'Mabilis na card game para sa mga oras na paulit-ulit ang iniisip mo. Mga 2 minuto.',
      start: 'Maglaro na',
    },
  },
  en: {
    'one-thing': {
      title: 'One small thing for today',
      description:
        "Pick one thing you can finish in 10 minutes, like a shower, something to eat, or a few minutes outside. That's enough for today.",
      start: 'Pick my small thing',
    },
    breathe: {
      title: 'Slow breathing',
      description:
        'Breathe in through your nose for 4 counts, then out through your mouth for 6. Just two minutes.',
      start: 'Start breathing',
    },
    ground: {
      title: 'Ground yourself with 5-4-3-2-1',
      description:
        'When anxiety hits, bring your mind back to where you are using your five senses. About 2 minutes.',
      start: 'Start 5-4-3-2-1',
    },
    game: {
      title: 'Find the pair',
      description:
        'A quick card game for when your thoughts keep going round. About 2 minutes.',
      start: 'Play now',
    },
  },
  fr: {
    'one-thing': {
      title: 'Une petite chose pour aujourd’hui',
      description:
        'Choisis une chose que tu peux finir en 10 minutes, comme une douche, manger un morceau ou quelques minutes dehors. C’est assez pour aujourd’hui.',
      start: 'Choisir ma petite chose',
    },
    breathe: {
      title: 'Respiration lente',
      description:
        'Inspire par le nez sur 4 temps, puis expire par la bouche sur 6. Deux minutes, c’est tout.',
      start: 'Commencer à respirer',
    },
    ground: {
      title: 'L’ancrage 5-4-3-2-1',
      description:
        'Quand l’anxiété monte, ramène ton esprit là où tu es grâce à tes cinq sens. Environ 2 minutes.',
      start: 'Commencer le 5-4-3-2-1',
    },
    game: {
      title: 'Trouve la paire',
      description:
        'Un petit jeu de cartes pour quand tes pensées tournent en rond. Environ 2 minutes.',
      start: 'Jouer',
    },
  },
  de: {
    'one-thing': {
      title: 'Eine kleine Sache für heute',
      description:
        'Wähl eine Sache, die du in 10 Minuten schaffst, zum Beispiel duschen, etwas essen oder ein paar Minuten nach draußen gehen. Das reicht für heute.',
      start: 'Meine kleine Sache wählen',
    },
    breathe: {
      title: 'Langsames Atmen',
      description:
        'Atme durch die Nase ein und zähl dabei bis 4, dann durch den Mund aus und zähl bis 6. Nur zwei Minuten.',
      start: 'Atemübung starten',
    },
    ground: {
      title: 'Die 5-4-3-2-1-Übung',
      description:
        'Wenn die Angst kommt, hol dich mit deinen fünf Sinnen zurück ins Hier und Jetzt. Etwa 2 Minuten.',
      start: '5-4-3-2-1 starten',
    },
    game: {
      title: 'Paare finden',
      description:
        'Ein schnelles Kartenspiel für Momente, in denen sich deine Gedanken im Kreis drehen. Etwa 2 Minuten.',
      start: 'Jetzt spielen',
    },
  },
  es: {
    'one-thing': {
      title: 'Una cosa pequeña para hoy',
      description:
        'Elige una cosa que puedas terminar en 10 minutos, como bañarte, comer algo o salir unos minutos. Con eso basta por hoy.',
      start: 'Elegir mi cosa pequeña',
    },
    breathe: {
      title: 'Respiración lenta',
      description:
        'Inhala por la nariz contando hasta 4 y luego exhala por la boca contando hasta 6. Solo dos minutos.',
      start: 'Empezar a respirar',
    },
    ground: {
      title: 'El ejercicio 5-4-3-2-1',
      description:
        'Cuando llega la ansiedad, trae tu mente de vuelta a donde estás usando tus cinco sentidos. Unos 2 minutos.',
      start: 'Empezar el 5-4-3-2-1',
    },
    game: {
      title: 'Encuentra las parejas',
      description:
        'Un juego de cartas rápido para cuando tus pensamientos no paran de dar vueltas. Unos 2 minutos.',
      start: 'Jugar ahora',
    },
  },
  ko: {
    'one-thing': {
      title: '오늘을 위한 작은 일 하나',
      description:
        '샤워하기, 뭐라도 먹기, 잠깐 밖에 나가기처럼 10분 안에 끝낼 수 있는 일 하나를 골라요. 오늘은 그거면 충분해요.',
      start: '작은 일 고르기',
    },
    breathe: {
      title: '천천히 숨쉬기',
      description:
        '코로 넷을 세며 들이쉬고, 입으로 여섯을 세며 내쉬어요. 2분이면 돼요.',
      start: '숨쉬기 시작',
    },
    ground: {
      title: '5-4-3-2-1 그라운딩',
      description:
        '불안이 밀려올 때 오감을 써서 마음을 지금 있는 곳으로 데려와요. 2분 정도 걸려요.',
      start: '5-4-3-2-1 시작',
    },
    game: {
      title: '짝 맞추기',
      description:
        '생각이 계속 맴돌 때 하는 짧은 카드 게임이에요. 2분 정도 걸려요.',
      start: '게임 시작',
    },
  },
};

/** The worry note. */
export const worryNoteWords = {
  tl: {
    doneTitle: 'Nakasulat na.',
    doneText:
      'Kung bumalik ito sa isip mo ngayong gabi, sabihin sa sarili mo na bukas mo na ito iisipin. Ngayon, subukan ang paghinga sa ibaba.',
    label: 'Ano ang nagpapapuyat sa iyo? I-tap ang tugma.',
    write: 'O isulat dito, kahit magulo.',
    privacy: 'Hindi namin ito sine-save o ipinapadala kahit saan.',
    button: 'Itabi muna para bukas',
  },
  en: {
    doneTitle: "It's written down.",
    doneText:
      "If it comes back tonight, tell yourself you'll think about it tomorrow. Now try the breathing below.",
    label: "What's keeping you up? Tap what fits.",
    write: "Or write it here, even if it's messy.",
    privacy: "We don't save this or send it anywhere.",
    button: 'Set it aside for tomorrow',
  },
  // These four have no breathing exercise below the note (they have no
  // feeling pages), so they offer a few slow breaths instead.
  fr: {
    doneTitle: 'C’est noté.',
    doneText:
      'Si ça revient cette nuit, dis-toi que tu y penseras demain. Maintenant, prends quelques respirations lentes.',
    label: 'Qu’est-ce qui t’empêche de dormir ? Touche ce qui correspond.',
    write: 'Ou écris-le ici, même en vrac.',
    privacy: 'On ne l’enregistre pas et on ne l’envoie nulle part.',
    button: 'Le mettre de côté pour demain',
  },
  de: {
    doneTitle: 'Es ist aufgeschrieben.',
    doneText:
      'Wenn es heute Nacht wiederkommt, sag dir, dass du morgen darüber nachdenkst. Atme jetzt ein paar Mal langsam ein und aus.',
    label: 'Was hält dich wach? Tippe an, was passt.',
    write: 'Oder schreib es hier auf, auch wenn es durcheinander ist.',
    privacy: 'Wir speichern das nicht und schicken es nirgendwohin.',
    button: 'Für morgen beiseitelegen',
  },
  es: {
    doneTitle: 'Ya está escrito.',
    doneText:
      'Si vuelve esta noche, dite que lo vas a pensar mañana. Ahora respira despacio unas cuantas veces.',
    label: '¿Qué no te deja dormir? Toca lo que corresponda.',
    write: 'O escríbelo aquí, aunque salga desordenado.',
    privacy: 'No lo guardamos ni lo enviamos a ningún lado.',
    button: 'Dejarlo para mañana',
  },
  ko: {
    doneTitle: '적어 두었어요.',
    doneText:
      '오늘 밤 다시 떠오르면 ‘내일 생각하자’ 하고 속으로 말해 보세요. 이제 아래에 있는 호흡을 따라 해 보세요.',
    label: '무엇 때문에 잠이 안 오나요? 해당하는 걸 눌러 주세요.',
    write: '아니면 여기에 적어 보세요. 두서없이 적어도 돼요.',
    privacy: '어디에도 저장하거나 보내지 않아요.',
    button: '내일까지 내려놓기',
  },
};

/** The ready-made message to send to someone. */
export const messageWords = {
  tl: {
    intro:
      'Pumili ng isang taong pinagkakatiwalaan mo at i-send ito. Puwede mong ikuwento ang iba kapag nag-usap na kayo.',
    message:
      'Hi, puwede ba tayong mag-usap ngayong linggo? Medyo mabigat lang ako lately.',
    copy: 'I-copy ang message',
    copied: 'Na-copy na',
    manual:
      'Naka-highlight na ang message. Pindutin ito nang matagal para i-copy.',
  },
  en: {
    intro:
      'Pick one person you trust and send them this. You can say more when you talk.',
    message:
      "Hi, can we talk sometime this week? I've been having a hard time lately.",
    copy: 'Copy the message',
    copied: 'Copied',
    manual: 'The message is highlighted. Press and hold it to copy.',
  },
  fr: {
    intro:
      'Choisis une personne de confiance et envoie-lui ce message. Tu pourras en dire plus de vive voix.',
    message:
      'Coucou, on peut se parler cette semaine ? C’est un peu dur pour moi en ce moment.',
    copy: 'Copier le message',
    copied: 'Copié',
    manual:
      'Le message est sélectionné. Appuie longuement dessus pour le copier.',
  },
  de: {
    intro:
      'Such dir eine Person aus, der du vertraust, und schick ihr das. Mehr erzählen kannst du, wenn ihr redet.',
    message:
      'Hey, hast du diese Woche mal Zeit zum Reden? Mir geht’s in letzter Zeit nicht so gut.',
    copy: 'Nachricht kopieren',
    copied: 'Kopiert',
    manual:
      'Die Nachricht ist markiert. Halte sie gedrückt, um sie zu kopieren.',
  },
  es: {
    intro:
      'Elige a una persona de confianza y mándale esto. Puedes contarle más cuando hablen.',
    message:
      'Hola, ¿podemos hablar esta semana? Últimamente no la he pasado muy bien.',
    copy: 'Copiar el mensaje',
    copied: 'Copiado',
    manual:
      'El mensaje está seleccionado. Mantén el dedo encima para copiarlo.',
  },
  ko: {
    intro:
      '믿을 수 있는 사람 한 명을 골라 이 메시지를 보내 보세요. 더 하고 싶은 말은 이야기할 때 하면 돼요.',
    message: '혹시 이번 주에 잠깐 얘기할 수 있어? 요즘 좀 힘들어서.',
    copy: '메시지 복사하기',
    copied: '복사했어요',
    manual: '메시지를 선택해 두었어요. 길게 눌러서 복사하세요.',
  },
};

export type ExerciseWords =
  (typeof exerciseWords)[FeelingLang][keyof (typeof exerciseWords)[FeelingLang]];
export type WorryNoteWords = (typeof worryNoteWords)[FeelingLang];
export type MessageWords = (typeof messageWords)[FeelingLang];
