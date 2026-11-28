import { localeAt, type Lang } from './i18n';

/**
 * Kwentuhan: cards for real talk about life and faith, played with one
 * phone on the table or the same deck on a video call. Three rounds go from
 * easy laughs to heart to heart, with surprise cards to pray for and
 * encourage each other. Every card can be passed. A second pack is just for
 * fun. Played alone, the cards become things to think through or tell God.
 *
 * Copy rules as everywhere (docs/translation-guide.md): no dashes, no
 * emojis, warm informal you, nothing about the reader's gender, faith that
 * is evangelical and offered, never pushed. No verses are quoted here.
 */

type Text = Record<Lang, string>;

export type Round = 1 | 2 | 3;
export type Pack = 'deck' | 'fun';
export type FunKind = 'rather' | 'whatif' | 'act' | 'quick';

export interface TalkCard {
  id: string;
  text: Text;
  /** What the card says when someone plays alone, if it changes. */
  solo?: Text;
  /** Something to do together instead of a question to answer. */
  surprise?: boolean;
}

export interface FunCard extends TalkCard {
  kind: FunKind;
}

/** The three rounds of the main deck, from light to heart to heart. */
export const ROUNDS: Record<Round, TalkCard[]> = {
  1: [
    {
      id: 'home-food',
      text: {
        en: 'What food instantly reminds you of home?',
        tl: "Anong pagkain ang agad nagpapaalala sa'yo ng bahay?",
        fr: 'Quel plat te rappelle tout de suite la maison ?',
        de: 'Welches Essen erinnert dich sofort an zu Hause?',
        es: '¿Qué comida te recuerda tu casa en cuanto la pruebas?',
        ko: '어떤 음식을 먹으면 바로 집이 생각나요?',
      },
    },
    {
      id: 'weather',
      text: {
        en: 'If your week were a weather report, what would it say?',
        tl: 'Kung weather report ang linggo mo, ano ang sasabihin nito?',
        fr: 'Si ta semaine était un bulletin météo, il annoncerait quoi ?',
        de: 'Wenn deine Woche ein Wetterbericht wäre, was würde er sagen?',
        es: 'Si tu semana fuera el pronóstico del clima, ¿qué diría?',
        ko: '이번 주를 일기 예보로 말한다면 어떤 날씨였어요?',
      },
    },
    {
      id: 'theme-song',
      text: {
        en: 'What song should play every time you walk into a room?',
        tl: 'Anong kanta ang dapat tumugtog tuwing papasok ka sa isang kwarto?',
        fr: 'Quelle chanson devrait passer chaque fois que tu entres dans une pièce ?',
        de: 'Welches Lied sollte laufen, jedes Mal wenn du einen Raum betrittst?',
        es: '¿Qué canción debería sonar cada vez que entras a un lugar?',
        ko: '내가 방에 들어올 때마다 흘러나올 노래를 고른다면요?',
      },
    },
    {
      id: 'laugh',
      text: {
        en: 'Who always makes you laugh? What do they do?',
        tl: "Sino ang laging nagpapatawa sa'yo? Ano'ng ginagawa niya?",
        fr: 'Qui te fait toujours rire ? Comment s’y prend cette personne ?',
        de: 'Wer bringt dich immer zum Lachen? Wie macht diese Person das?',
        es: '¿Quién siempre te hace reír? ¿Qué hace?',
        ko: '나를 늘 웃게 하는 사람은 누구예요? 그 사람은 어떻게 웃겨요?',
      },
    },
    {
      id: 'smile',
      text: {
        en: 'What small thing made you smile this week?',
        tl: "Anong maliit na bagay ang nagpangiti sa'yo ngayong linggo?",
        fr: 'Quelle petite chose t’a fait sourire cette semaine ?',
        de: 'Welche Kleinigkeit hat dich diese Woche zum Lächeln gebracht?',
        es: '¿Qué cosa pequeña te hizo sonreír esta semana?',
        ko: '이번 주에 나를 웃게 한 작은 일은 뭐였어요?',
      },
    },
    {
      id: 'dinner-guest',
      text: {
        en: 'Which person in the Bible would you invite for dinner? What would you cook?',
        tl: "Sinong tao sa Bible ang iimbitahan mo sa hapunan? Ano'ng lulutuin mo?",
        fr: 'Quel personnage de la Bible inviterais-tu à dîner ? Qu’est-ce que tu cuisinerais ?',
        de: 'Welche Person aus der Bibel würdest du zum Abendessen einladen? Was würdest du kochen?',
        es: '¿A qué personaje de la Biblia invitarías a cenar? ¿Qué cocinarías?',
        ko: '성경 인물 중 한 명을 저녁 식사에 초대한다면 누구예요? 무슨 요리를 해 줄 거예요?',
      },
    },
    {
      id: 'church-funny',
      text: {
        en: 'What is the funniest thing you have seen happen at church?',
        tl: 'Ano ang pinakanakakatawang nangyari na nakita mo sa church?',
        fr: 'Quelle est la chose la plus drôle que tu as vue arriver à l’église ?',
        de: 'Was ist das Lustigste, das du je im Gottesdienst erlebt hast?',
        es: '¿Qué es lo más gracioso que has visto pasar en la iglesia?',
        ko: '교회에서 본 가장 웃긴 일은 뭐였어요?',
      },
    },
    {
      id: 'kid-dream',
      text: {
        en: 'What did you want to be when you were little?',
        tl: 'Ano ang gusto mong maging noong bata ka?',
        fr: 'Quel métier tu rêvais de faire enfant ?',
        de: 'Was wolltest du als Kind werden?',
        es: '¿Qué soñabas ser en tu infancia?',
        ko: '어릴 때 꿈은 뭐였어요?',
      },
    },
    {
      id: 'rest-day',
      text: {
        en: 'Describe your perfect rest day, from morning to night.',
        tl: 'Ikuwento ang perfect na rest day mo, mula umaga hanggang gabi.',
        fr: 'Décris ta journée de repos idéale, du matin au soir.',
        de: 'Beschreib deinen perfekten freien Tag, von morgens bis abends.',
        es: 'Describe tu día de descanso perfecto, de la mañana a la noche.',
        ko: '완벽한 쉬는 날을 아침부터 밤까지 말해 줘요.',
      },
    },
    {
      id: 'hidden-talent',
      text: {
        en: 'What hidden talent do you have that most people don’t know about?',
        tl: 'Ano ang hidden talent mo na hindi alam ng karamihan?',
        fr: 'Quel talent caché la plupart des gens ne te connaissent pas ?',
        de: 'Welches versteckte Talent kennen die meisten nicht von dir?',
        es: '¿Qué talento escondido tienes que casi nadie conoce?',
        ko: '사람들이 잘 모르는 나만의 숨은 재주가 있어요?',
      },
    },
    {
      id: 'favorite-story',
      text: {
        en: 'What is your favorite story in the Bible, if you have one?',
        tl: 'Ano ang paborito mong kuwento sa Bible, kung meron?',
        fr: 'Quelle est ton histoire préférée dans la Bible, si tu en as une ?',
        de: 'Welche Geschichte in der Bibel magst du am liebsten, falls du eine hast?',
        es: '¿Cuál es tu historia favorita de la Biblia, si tienes una?',
        ko: '성경에서 제일 좋아하는 이야기가 있다면 뭐예요?',
      },
    },
    {
      id: 'looking-forward',
      text: {
        en: 'What is one thing you are looking forward to this month?',
        tl: 'Ano ang isang bagay na inaabangan mo ngayong buwan?',
        fr: 'Qu’est-ce que tu attends avec impatience ce mois-ci ?',
        de: 'Worauf freust du dich diesen Monat?',
        es: '¿Qué es algo que esperas con ganas este mes?',
        ko: '이번 달에 기대되는 일이 하나 있다면요?',
      },
    },
    {
      id: 'live-anywhere',
      text: {
        en: 'If you could live anywhere for one year, where would you go?',
        tl: 'Kung puwede kang tumira kahit saan nang isang taon, saan ka pupunta?',
        fr: 'Si tu pouvais vivre n’importe où pendant un an, tu irais où ?',
        de: 'Wenn du ein Jahr lang überall wohnen könntest, wohin würdest du gehen?',
        es: 'Si pudieras vivir en cualquier lugar durante un año, ¿a dónde irías?',
        ko: '1년 동안 어디서든 살 수 있다면 어디로 가고 싶어요?',
      },
    },
    {
      id: 'lift-song',
      text: {
        en: 'What song lifts you up on a hard day?',
        tl: 'Anong kanta ang nagpapagaan ng loob mo kapag mabigat ang araw?',
        fr: 'Quelle chanson te remonte le moral les jours difficiles ?',
        de: 'Welches Lied baut dich an schweren Tagen auf?',
        es: '¿Qué canción te levanta el ánimo en un día difícil?',
        ko: '힘든 날 나에게 힘이 되는 노래는 뭐예요?',
      },
    },
    {
      id: 'one-word',
      surprise: true,
      text: {
        en: 'Everyone: describe your week in one word.',
        tl: 'Lahat: ilarawan ang linggo mo sa isang salita.',
        fr: 'Tout le monde : décris ta semaine en un seul mot.',
        de: 'Alle: Beschreibt eure Woche in einem Wort.',
        es: 'Todos: describan su semana en una palabra.',
        ko: '다 같이: 이번 주를 한 단어로 말해 봐요.',
      },
      solo: {
        en: 'Describe your week in one word. Then tell God why.',
        tl: 'Ilarawan ang linggo mo sa isang salita. Tapos sabihin sa Diyos kung bakit.',
        fr: 'Décris ta semaine en un seul mot. Puis dis à Dieu pourquoi.',
        de: 'Beschreib deine Woche in einem Wort. Dann sag Gott, warum.',
        es: 'Describe tu semana en una palabra. Luego dile a Dios por qué.',
        ko: '이번 주를 한 단어로 말해 봐요. 그리고 하나님께 그 이유를 말씀드려요.',
      },
    },
    {
      id: 'compliment',
      surprise: true,
      text: {
        en: 'Give the person on your right a real compliment. Make it specific.',
        tl: 'Bigyan ng totoong compliment ang katabi mo sa kanan. Gawin mong specific.',
        fr: 'Fais un vrai compliment à la personne à ta droite, avec un détail précis.',
        de: 'Mach der Person rechts von dir ein ehrliches Kompliment. Ganz konkret.',
        es: 'Dale un cumplido sincero a la persona a tu derecha. Que sea específico.',
        ko: '오른쪽에 있는 사람에게 진심 어린 칭찬을 해 줘요. 구체적으로요.',
      },
      solo: {
        en: 'Send someone a real compliment today. Make it specific.',
        tl: 'Magpadala ng totoong compliment sa isang tao ngayong araw. Gawin mong specific.',
        fr: 'Envoie un vrai compliment à quelqu’un aujourd’hui, avec un détail précis.',
        de: 'Schick heute jemandem ein ehrliches Kompliment. Ganz konkret.',
        es: 'Envíale hoy un cumplido sincero a alguien. Que sea específico.',
        ko: '오늘 누군가에게 진심 어린 칭찬을 보내 봐요. 구체적으로요.',
      },
    },
  ],
  2: [
    {
      id: 'taught-god',
      text: {
        en: 'Who taught you the most about God? How?',
        tl: "Sino ang pinakamaraming naituro sa'yo tungkol sa Diyos? Paano?",
        fr: 'Qui t’a le plus appris sur Dieu ? Comment ?',
        de: 'Wer hat dir am meisten über Gott beigebracht? Wie?',
        es: '¿Quién te enseñó más sobre Dios? ¿Cómo lo hizo?',
        ko: '하나님에 대해 가장 많이 알려 준 사람은 누구예요? 어떻게 알려 줬어요?',
      },
    },
    {
      id: 'peace',
      text: {
        en: 'When did you last feel really at peace?',
        tl: 'Kailan ka huling nakaramdam ng totoong kapayapaan?',
        fr: 'Quand as-tu ressenti une vraie paix pour la dernière fois ?',
        de: 'Wann hast du zuletzt echten Frieden gespürt?',
        es: '¿Cuándo fue la última vez que sentiste paz de verdad?',
        ko: '마지막으로 마음이 정말 평안했던 때는 언제예요?',
      },
    },
    {
      id: 'belief-changed',
      text: {
        en: 'What is something you used to believe about God that has changed?',
        tl: 'Ano ang dati mong paniniwala tungkol sa Diyos na nagbago na?',
        fr: 'Qu’est-ce que tu croyais avant sur Dieu et qui a changé ?',
        de: 'Was hast du früher über Gott geglaubt, das sich verändert hat?',
        es: '¿Qué creías antes sobre Dios que ya cambió?',
        ko: '예전에는 하나님에 대해 이렇게 생각했는데 지금은 달라진 게 있어요?',
      },
    },
    {
      id: 'god-this-week',
      text: {
        en: 'Where did you notice God this week, outside of church?',
        tl: 'Saan mo napansin ang Diyos ngayong linggo, sa labas ng church?',
        fr: 'Où as-tu remarqué Dieu cette semaine, en dehors de l’église ?',
        de: 'Wo hast du Gott diese Woche bemerkt, außerhalb der Gemeinde?',
        es: '¿Dónde notaste a Dios esta semana, fuera de la iglesia?',
        ko: '이번 주에 교회 밖에서 하나님을 느낀 순간이 있었어요?',
      },
    },
    {
      id: 'pray-no-mood',
      text: {
        en: 'What helps you pray when you don’t feel like praying?',
        tl: "Ano ang nakakatulong sa'yo na magdasal kapag wala kang ganang magdasal?",
        fr: 'Qu’est-ce qui t’aide à prier quand tu n’en as pas envie ?',
        de: 'Was hilft dir beim Beten, wenn dir nicht danach ist?',
        es: '¿Qué te ayuda a orar cuando no tienes ganas?',
        ko: '기도하기 싫을 때 기도하게 도와주는 게 있어요?',
      },
    },
    {
      id: 'faith-question',
      text: {
        en: 'What is a question about faith you have never asked out loud?',
        tl: 'Ano ang tanong mo tungkol sa pananampalataya na hindi mo pa naitatanong kahit kanino?',
        fr: 'Quelle question sur la foi tu n’as jamais posée à voix haute ?',
        de: 'Welche Frage zum Glauben hast du noch nie laut gestellt?',
        es: '¿Qué pregunta sobre la fe nunca te has atrevido a hacer en voz alta?',
        ko: '신앙에 대해 한 번도 소리 내어 물어본 적 없는 질문이 있어요?',
      },
    },
    {
      id: 'verse-stayed',
      text: {
        en: 'Which Bible verse has stayed with you? Why that one?',
        tl: "Anong Bible verse ang tumatak sa'yo? Bakit 'yun?",
        fr: 'Quel verset de la Bible t’accompagne ? Pourquoi celui-là ?',
        de: 'Welcher Bibelvers begleitet dich? Warum gerade der?',
        es: '¿Qué versículo de la Biblia se te ha quedado grabado? ¿Por qué ese?',
        ko: '마음에 남아 있는 성경 구절이 있어요? 왜 그 구절이에요?',
      },
    },
    {
      id: 'good-friend',
      text: {
        en: 'What does a good friend do when life gets hard?',
        tl: 'Ano ang ginagawa ng isang mabuting kaibigan kapag mahirap ang buhay?',
        fr: 'Que fait un bon ami quand la vie devient dure ?',
        de: 'Was tun gute Freunde, wenn das Leben schwer wird?',
        es: '¿Qué hace una buena amistad cuando la vida se pone difícil?',
        ko: '삶이 힘들 때 좋은 친구는 어떻게 해 줘요?',
      },
    },
    {
      id: 'on-mind',
      text: {
        en: 'What has been on your mind a lot lately?',
        tl: 'Ano ang madalas mong iniisip nitong mga nakaraang araw?',
        fr: 'Qu’est-ce qui t’occupe beaucoup l’esprit ces temps-ci ?',
        de: 'Was geht dir in letzter Zeit oft durch den Kopf?',
        es: '¿Qué has tenido mucho en la mente últimamente?',
        ko: '요즘 자주 생각나는 일이 있어요?',
      },
    },
    {
      id: 'most-yourself',
      text: {
        en: 'When do you feel most like yourself?',
        tl: 'Kailan mo nararamdaman na ikaw na ikaw talaga?',
        fr: 'Quand est-ce que tu te sens le plus toi-même ?',
        de: 'Wann fühlst du dich am meisten wie du selbst?',
        es: '¿Cuándo te sientes más tú?',
        ko: '언제 가장 나다운 것 같아요?',
      },
    },
    {
      id: 'let-go',
      text: {
        en: 'What is something you are learning to let go of?',
        tl: 'Ano ang isang bagay na natututunan mong bitawan?',
        fr: 'Qu’est-ce que tu apprends à lâcher ?',
        de: 'Was lernst du gerade loszulassen?',
        es: '¿Qué estás aprendiendo a soltar?',
        ko: '요즘 내려놓는 법을 배우고 있는 게 있어요?',
      },
    },
    {
      id: 'real-rest',
      text: {
        en: 'What does real rest look like for you?',
        tl: "Para sa'yo, ano ang itsura ng totoong pahinga?",
        fr: 'À quoi ressemble un vrai repos pour toi ?',
        de: 'Wie sieht echte Erholung für dich aus?',
        es: '¿Cómo es para ti un descanso de verdad?',
        ko: '나에게 진짜 쉼은 어떤 모습이에요?',
      },
    },
    {
      id: 'thank-someone',
      text: {
        en: 'Who would you like to thank but never have?',
        tl: 'Sino ang gusto mong pasalamatan pero hindi mo pa nagagawa?',
        fr: 'Qui aimerais-tu remercier sans l’avoir encore fait ?',
        de: 'Wem würdest du gern danken, hast es aber nie getan?',
        es: '¿A quién te gustaría darle las gracias y todavía no lo has hecho?',
        ko: '고맙다고 말하고 싶은데 아직 못 한 사람이 있어요?',
      },
    },
    {
      id: 'close-habit',
      text: {
        en: 'What habit helps you feel close to God?',
        tl: 'Anong habit ang nakakatulong para maramdaman mong malapit ka sa Diyos?',
        fr: 'Quelle habitude t’aide à te sentir proche de Dieu ?',
        de: 'Welche Gewohnheit hilft dir, dich Gott nahe zu fühlen?',
        es: '¿Qué hábito te ayuda a sentirte cerca de Dios?',
        ko: '하나님과 가깝게 느끼도록 도와주는 습관이 있어요?',
      },
    },
    {
      id: 'thankful-round',
      surprise: true,
      text: {
        en: 'Everyone: name one thing you are thankful for today.',
        tl: 'Lahat: magbanggit ng isang bagay na ipinagpapasalamat mo ngayong araw.',
        fr: 'Tout le monde : cite une chose pour laquelle tu dis merci aujourd’hui.',
        de: 'Alle: Nennt eine Sache, für die ihr heute dankbar seid.',
        es: 'Todos: digan una cosa por la que dan gracias hoy.',
        ko: '다 같이: 오늘 감사한 일을 하나씩 말해 봐요.',
      },
      solo: {
        en: 'Name three things you are thankful for today.',
        tl: 'Magbanggit ng tatlong bagay na ipinagpapasalamat mo ngayong araw.',
        fr: 'Cite trois choses pour lesquelles tu dis merci aujourd’hui.',
        de: 'Nenne drei Dinge, für die du heute dankbar bist.',
        es: 'Di tres cosas por las que das gracias hoy.',
        ko: '오늘 감사한 일 세 가지를 말해 봐요.',
      },
    },
    {
      id: 'admire',
      surprise: true,
      text: {
        en: 'Tell the person on your left one thing you admire about them.',
        tl: 'Sabihin sa katabi mo sa kaliwa ang isang bagay na hinahangaan mo sa kanya.',
        fr: 'Dis à la personne à ta gauche une chose que tu admires chez elle.',
        de: 'Sag der Person links von dir, was du an ihr bewunderst.',
        es: 'Dile a la persona a tu izquierda algo que admiras de ella.',
        ko: '왼쪽에 있는 사람에게 그 사람의 멋진 점을 하나 말해 줘요.',
      },
      solo: {
        en: 'Think of someone who helped you this year. Send them a thank you.',
        tl: "Isipin ang isang taong tumulong sa'yo ngayong taon. Padalhan mo siya ng thank you.",
        fr: 'Pense à quelqu’un qui t’a donné un coup de main cette année. Envoie-lui un merci.',
        de: 'Denk an jemanden, der dir dieses Jahr geholfen hat. Schick ein Dankeschön.',
        es: 'Piensa en alguien que te ayudó este año. Mándale un mensaje de gracias.',
        ko: '올해 나를 도와준 사람을 떠올려 봐요. 고맙다고 메시지를 보내요.',
      },
    },
    {
      id: 'thank-god',
      surprise: true,
      text: {
        en: 'Pause. Thank God together for one good thing. A short prayer is perfect.',
        tl: 'Saglit lang. Sama-samang magpasalamat sa Diyos para sa isang magandang bagay. Okay na ang maikling dasal.',
        fr: 'Petite pause. Remerciez Dieu ensemble pour une bonne chose. Une prière courte, c’est parfait.',
        de: 'Kurze Pause. Dankt Gott zusammen für eine gute Sache. Ein kurzes Gebet reicht völlig.',
        es: 'Hagan una pausa. Denle gracias a Dios juntos por algo bueno. Una oración corta está perfecta.',
        ko: '잠깐 멈춰요. 좋은 일 하나를 두고 다 같이 하나님께 감사해요. 짧은 기도면 충분해요.',
      },
      solo: {
        en: 'Pause. Thank God for one good thing today, in your own words.',
        tl: 'Saglit lang. Magpasalamat sa Diyos para sa isang magandang bagay ngayong araw, sa sarili mong salita.',
        fr: 'Petite pause. Remercie Dieu pour une bonne chose aujourd’hui, avec tes mots.',
        de: 'Kurze Pause. Dank Gott mit deinen eigenen Worten für eine gute Sache heute.',
        es: 'Haz una pausa. Dale gracias a Dios por algo bueno de hoy, con tus propias palabras.',
        ko: '잠깐 멈춰요. 오늘 있었던 좋은 일 하나를 내 말로 하나님께 감사드려요.',
      },
    },
  ],
  3: [
    {
      id: 'god-far',
      text: {
        en: 'Has there been a season when God felt far away? What was it like?',
        tl: "Nagkaroon ba ng panahon na parang malayo ang Diyos? Ano'ng pakiramdam noon?",
        fr: 'As-tu traversé une période où Dieu semblait loin ? C’était comment ?',
        de: 'Gab es eine Zeit, in der Gott weit weg schien? Wie war das für dich?',
        es: '¿Has pasado por una temporada en la que Dios se sentía lejos? ¿Cómo fue?',
        ko: '하나님이 멀게 느껴졌던 시기가 있었어요? 그때 어땠어요?',
      },
    },
    {
      id: 'shaped-you',
      text: {
        en: 'What hard thing you went through shaped who you are today?',
        tl: 'Anong pinagdaanang mahirap ang humubog sa kung sino ka ngayon?',
        fr: 'Quelle épreuve que tu as traversée a fait de toi qui tu es aujourd’hui ?',
        de: 'Welche schwere Zeit hat dich zu dem Menschen gemacht, der du heute bist?',
        es: '¿Qué situación difícil que viviste te formó como la persona que eres hoy?',
        ko: '지금의 나를 만든 힘든 경험이 있어요?',
      },
    },
    {
      id: 'understood',
      text: {
        en: 'What do you wish people understood about you?',
        tl: "Ano ang sana'y naiintindihan ng mga tao tungkol sa'yo?",
        fr: 'Qu’est-ce que tu aimerais que les gens comprennent de toi ?',
        de: 'Was wünschst du dir, dass die Leute an dir verstehen?',
        es: '¿Qué te gustaría que la gente entendiera de ti?',
        ko: '사람들이 나에 대해 알아줬으면 하는 게 있어요?',
      },
    },
    {
      id: 'forgive',
      text: {
        en: 'What do you find hard to forgive, in someone else or in yourself?',
        tl: "Ano ang mahirap para sa'yong patawarin, sa ibang tao man o sa sarili mo?",
        fr: 'Qu’est-ce qui est difficile à pardonner pour toi, chez quelqu’un d’autre ou chez toi ?',
        de: 'Was fällt dir schwer zu vergeben, anderen oder dir selbst?',
        es: '¿Qué te cuesta perdonar, en otra persona o en ti?',
        ko: '다른 사람이든 나 자신이든, 용서하기 어려운 일이 있어요?',
      },
    },
    {
      id: 'loved-like-jesus',
      text: {
        en: 'When did someone love you the way Jesus loves?',
        tl: "Kailan may nagmahal sa'yo sa paraang nagmamahal si Jesus?",
        fr: 'Quand as-tu reçu de quelqu’un un amour qui ressemble à celui de Jésus ?',
        de: 'Wann hat dich jemand so geliebt, wie Jesus liebt?',
        es: '¿Cuándo alguien te amó como ama Jesús?',
        ko: '누군가 예수님처럼 나를 사랑해 준 적이 있어요?',
      },
    },
    {
      id: 'hand-over',
      text: {
        en: 'What worry would you like to hand over to God?',
        tl: 'Anong alalahanin ang gusto mong ipaubaya sa Diyos?',
        fr: 'Quel souci aimerais-tu remettre à Dieu ?',
        de: 'Welche Sorge würdest du gern bei Gott abgeben?',
        es: '¿Qué preocupación te gustaría entregarle a Dios?',
        ko: '하나님께 맡기고 싶은 걱정이 있어요?',
      },
    },
    {
      id: 'long-prayer',
      text: {
        en: 'What have you been praying about for a long time?',
        tl: 'Ano ang matagal mo nang ipinagdarasal?',
        fr: 'Pour quoi pries-tu depuis longtemps ?',
        de: 'Wofür betest du schon lange?',
        es: '¿Por qué cosa llevas mucho tiempo orando?',
        ko: '오랫동안 기도해 온 제목이 있어요?',
      },
    },
    {
      id: 'pray-for-you',
      text: {
        en: 'How can we pray for you this week?',
        tl: 'Paano ka namin maipagdadasal ngayong linggo?',
        fr: 'Comment pouvons-nous prier pour toi cette semaine ?',
        de: 'Wie können wir diese Woche für dich beten?',
        es: '¿Cómo podemos orar por ti esta semana?',
        ko: '이번 주에 우리가 어떻게 기도해 주면 좋을까요?',
      },
      solo: {
        en: 'What would you like to ask God for this week?',
        tl: 'Ano ang gusto mong hilingin sa Diyos ngayong linggo?',
        fr: 'Qu’aimerais-tu demander à Dieu cette semaine ?',
        de: 'Worum möchtest du Gott diese Woche bitten?',
        es: '¿Qué te gustaría pedirle a Dios esta semana?',
        ko: '이번 주에 하나님께 구하고 싶은 게 있어요?',
      },
    },
    {
      id: 'god-sees',
      text: {
        en: 'What do you think God sees when He looks at you?',
        tl: 'Sa tingin mo, ano ang nakikita ng Diyos kapag tinitingnan ka Niya?',
        fr: 'Selon toi, que voit Dieu quand il te regarde ?',
        de: 'Was, glaubst du, sieht Gott, wenn er dich anschaut?',
        es: '¿Qué crees que ve Dios cuando te mira?',
        ko: '하나님이 나를 보실 때 무엇을 보신다고 생각해요?',
      },
    },
    {
      id: 'still-waiting',
      text: {
        en: 'What part of your story are you still waiting on God for?',
        tl: 'Anong bahagi ng kuwento mo ang hinihintay mo pa sa Diyos?',
        fr: 'Pour quelle partie de ton histoire attends-tu encore Dieu ?',
        de: 'Bei welchem Teil deiner Geschichte wartest du noch auf Gott?',
        es: '¿En qué parte de tu historia sigues esperando a Dios?',
        ko: '내 이야기 중에 아직 하나님을 기다리고 있는 부분이 있어요?',
      },
    },
    {
      id: 'needs-hope',
      text: {
        en: 'Who in your life needs hope right now? How could you be there for them?',
        tl: 'Sino sa buhay mo ang nangangailangan ng pag-asa ngayon? Paano mo siya masasamahan?',
        fr: 'Qui, autour de toi, a besoin d’espoir en ce moment ? Comment pourrais-tu être là pour cette personne ?',
        de: 'Wer in deinem Leben braucht gerade Hoffnung? Wie könntest du für diese Person da sein?',
        es: '¿Quién en tu vida necesita esperanza ahora mismo? ¿Cómo podrías estar ahí para esa persona?',
        ko: '지금 내 주변에 희망이 필요한 사람이 있어요? 그 사람 곁에 어떻게 있어 줄 수 있을까요?',
      },
    },
    {
      id: 'younger-self',
      text: {
        en: 'What would you tell your younger self about God?',
        tl: 'Ano ang sasabihin mo sa mas batang ikaw tungkol sa Diyos?',
        fr: 'Que dirais-tu à ton toi plus jeune au sujet de Dieu ?',
        de: 'Was würdest du deinem jüngeren Ich über Gott sagen?',
        es: '¿Qué le dirías sobre Dios a tu yo más joven?',
        ko: '어린 시절의 나에게 하나님에 대해 무슨 말을 해 주고 싶어요?',
      },
    },
    {
      id: 'pray-right',
      surprise: true,
      text: {
        en: 'Pray for the person on your right. One sentence is enough.',
        tl: 'Ipagdasal ang katabi mo sa kanan. Sapat na ang isang pangungusap.',
        fr: 'Prie pour la personne à ta droite. Une phrase suffit.',
        de: 'Bete für die Person rechts von dir. Ein Satz reicht.',
        es: 'Ora por la persona a tu derecha. Basta con una frase.',
        ko: '오른쪽에 있는 사람을 위해 기도해 줘요. 한 문장이면 충분해요.',
      },
      solo: {
        en: 'Pray for one person who comes to mind. One sentence is enough.',
        tl: 'Ipagdasal ang isang taong pumasok sa isip mo. Sapat na ang isang pangungusap.',
        fr: 'Prie pour une personne qui te vient à l’esprit. Une phrase suffit.',
        de: 'Bete für einen Menschen, der dir gerade einfällt. Ein Satz reicht.',
        es: 'Ora por una persona que te venga a la mente. Basta con una frase.',
        ko: '떠오르는 한 사람을 위해 기도해요. 한 문장이면 충분해요.',
      },
    },
    {
      id: 'pray-each-other',
      surprise: true,
      text: {
        en: 'Everyone: share one thing you would like prayer for. Then pray for each other.',
        tl: "Lahat: magbahagi ng isang bagay na gusto mong ipagdasal. Tapos ipagdasal ang isa't isa.",
        fr: 'Tout le monde : partage un sujet de prière. Puis priez les uns pour les autres.',
        de: 'Alle: Teilt ein Gebetsanliegen. Dann betet füreinander.',
        es: 'Todos: compartan una petición de oración. Luego oren unos por otros.',
        ko: '다 같이: 기도 제목을 하나씩 나눠요. 그리고 서로를 위해 기도해요.',
      },
      solo: {
        en: 'Tell God one thing you need. Then sit quietly with Him for a minute.',
        tl: 'Sabihin sa Diyos ang isang bagay na kailangan mo. Tapos manahimik ka muna kasama Niya nang isang minuto.',
        fr: 'Dis à Dieu une chose dont tu as besoin. Puis reste une minute en silence avec lui.',
        de: 'Sag Gott, was du gerade brauchst. Dann bleib eine Minute still bei ihm.',
        es: 'Dile a Dios algo que necesitas. Luego quédate un minuto en silencio con Él.',
        ko: '필요한 것 하나를 하나님께 말씀드려요. 그리고 1분 동안 하나님과 조용히 있어요.',
      },
    },
    {
      id: 'kind-words',
      surprise: true,
      text: {
        en: 'Say something kind to the last person who shared. Something true.',
        tl: 'Magsabi ng mabait na salita sa huling taong nagbahagi. Yung totoo.',
        fr: 'Dis quelque chose de gentil et de vrai à la dernière personne qui a parlé.',
        de: 'Sag der Person, die zuletzt erzählt hat, etwas Freundliches. Etwas, das stimmt.',
        es: 'Dile algo amable y sincero a la última persona que compartió.',
        ko: '마지막으로 이야기한 사람에게 따뜻하고 진심 어린 말을 해 줘요.',
      },
      solo: {
        en: 'Write yourself one kind sentence, the kind a good friend would say.',
        tl: 'Sumulat ng isang mabait na pangungusap para sa sarili mo, gaya ng sasabihin ng isang mabuting kaibigan.',
        fr: 'Écris-toi une phrase gentille, comme celle qu’un bon ami te dirait.',
        de: 'Schreib dir selbst einen freundlichen Satz, so wie ihn ein guter Freund sagen würde.',
        es: 'Escríbete una frase amable, como la que te diría alguien que te quiere.',
        ko: '좋은 친구가 해 줄 법한 따뜻한 한 문장을 나에게 써 줘요.',
      },
    },
  ],
};

/** Just for fun: silly choices, what ifs and things to act out. */
export const FUN: FunCard[] = [
  {
    id: 'ark-or-desert',
    kind: 'rather',
    text: {
      en: 'Would you rather spend a week on Noah’s ark or a week in the desert with Moses?',
      tl: 'Mas gusto mo bang tumira nang isang linggo sa arka ni Noe o isang linggo sa disyerto kasama si Moises?',
      fr: 'Tu préfères passer une semaine dans l’arche de Noé ou une semaine dans le désert avec Moïse ?',
      de: 'Würdest du lieber eine Woche auf der Arche Noah verbringen oder eine Woche mit Mose in der Wüste?',
      es: '¿Qué prefieres: una semana en el arca de Noé o una semana en el desierto con Moisés?',
      ko: '노아의 방주에서 일주일 vs 모세와 광야에서 일주일, 어느 쪽이 좋아요?',
    },
  },
  {
    id: 'manna',
    kind: 'rather',
    text: {
      en: 'Would you rather eat only manna for a month, or only bread and fish?',
      tl: 'Mas gusto mo bang manna lang ang kainin nang isang buwan, o tinapay at isda lang?',
      fr: 'Tu préfères manger seulement de la manne pendant un mois, ou seulement du pain et du poisson ?',
      de: 'Würdest du lieber einen Monat lang nur Manna essen oder nur Brot und Fisch?',
      es: '¿Qué prefieres: comer solo maná durante un mes o solo pan y pescado?',
      ko: '한 달 동안 만나만 먹기 vs 떡과 물고기만 먹기, 뭘 고를래요?',
    },
  },
  {
    id: 'water-or-sea',
    kind: 'rather',
    text: {
      en: 'Would you rather walk on water for one minute, or watch the Red Sea part?',
      tl: 'Mas gusto mo bang maglakad sa tubig nang isang minuto, o makitang mahati ang Dagat na Pula?',
      fr: 'Tu préfères marcher sur l’eau pendant une minute ou voir la mer Rouge s’ouvrir ?',
      de: 'Würdest du lieber eine Minute auf dem Wasser gehen oder sehen, wie sich das Rote Meer teilt?',
      es: '¿Qué prefieres: caminar sobre el agua un minuto o ver cómo se abre el mar Rojo?',
      ko: '1분 동안 물 위를 걷기 vs 홍해가 갈라지는 걸 보기, 어느 쪽이에요?',
    },
  },
  {
    id: 'solo-or-announcements',
    kind: 'rather',
    text: {
      en: 'Would you rather sing a solo at church, or read the announcements in a funny voice?',
      tl: 'Mas gusto mo bang kumanta nang solo sa church, o basahin ang announcements nang nakakatawang boses?',
      fr: 'Tu préfères chanter en solo à l’église ou lire les annonces avec une voix rigolote ?',
      de: 'Würdest du lieber im Gottesdienst ein Solo singen oder die Ansagen mit einer lustigen Stimme vorlesen?',
      es: '¿Qué prefieres: cantar un solo en la iglesia o leer los anuncios con una voz graciosa?',
      ko: '교회에서 솔로로 찬양하기 vs 웃긴 목소리로 광고 시간 맡기, 뭘 고를래요?',
    },
  },
  {
    id: 'ask-jesus',
    kind: 'whatif',
    text: {
      en: 'If you could ask Jesus one question face to face, what would you ask?',
      tl: 'Kung puwede mong tanungin si Jesus nang harapan, ano ang itatanong mo?',
      fr: 'Si tu pouvais poser une question à Jésus face à face, laquelle ?',
      de: 'Wenn du Jesus eine Frage von Angesicht zu Angesicht stellen könntest, welche wäre es?',
      es: 'Si pudieras hacerle a Jesús una pregunta cara a cara, ¿cuál sería?',
      ko: '예수님께 얼굴을 마주하고 한 가지 질문을 할 수 있다면 뭘 물어볼래요?',
    },
  },
  {
    id: 'disciple',
    kind: 'whatif',
    text: {
      en: 'If you were one of the twelve disciples, which one would you be?',
      tl: 'Kung isa ka sa labindalawang alagad, sino ka sa kanila?',
      fr: 'Si tu étais l’un des douze disciples, lequel serais-tu ?',
      de: 'Wenn du einer der zwölf Jünger wärst, welcher wärst du?',
      es: 'Si fueras uno de los doce discípulos, ¿cuál serías?',
      ko: '내가 열두 제자 중 한 명이라면 누구일 것 같아요?',
    },
  },
  {
    id: 'life-title',
    kind: 'whatif',
    text: {
      en: 'If your life were a Bible story, what would the title be?',
      tl: 'Kung Bible story ang buhay mo, ano ang magiging title nito?',
      fr: 'Si ta vie était une histoire de la Bible, quel serait son titre ?',
      de: 'Wenn dein Leben eine Geschichte in der Bibel wäre, wie hieße sie?',
      es: 'Si tu vida fuera una historia de la Biblia, ¿cómo se llamaría?',
      ko: '내 삶이 성경 이야기라면 제목은 뭐일까요?',
    },
  },
  {
    id: 'watch-live',
    kind: 'whatif',
    text: {
      en: 'If you could watch one Bible moment happen live, which would it be?',
      tl: 'Kung puwede mong mapanood nang live ang isang pangyayari sa Bible, alin ang pipiliin mo?',
      fr: 'Si tu pouvais assister en direct à un moment de la Bible, lequel choisirais-tu ?',
      de: 'Wenn du einen Moment aus der Bibel live miterleben könntest, welcher wäre es?',
      es: 'Si pudieras ver en vivo un momento de la Biblia, ¿cuál escogerías?',
      ko: '성경 속 한 장면을 직접 볼 수 있다면 어떤 장면을 보고 싶어요?',
    },
  },
  {
    id: 'act-story',
    kind: 'act',
    text: {
      en: 'Act out a Bible story without words. Everyone else guesses.',
      tl: 'I-act ang isang Bible story nang walang salita. Huhulaan ng iba.',
      fr: 'Mime une histoire de la Bible sans parler. Les autres devinent.',
      de: 'Spiel eine Geschichte aus der Bibel ohne Worte vor. Die anderen raten.',
      es: 'Actúa una historia de la Biblia sin palabras. Los demás adivinan.',
      ko: '말없이 성경 이야기 하나를 몸으로 표현해요. 다른 사람들이 맞혀요.',
    },
  },
  {
    id: 'act-david',
    kind: 'act',
    text: {
      en: 'Act out David and Goliath using only your hands.',
      tl: 'I-act ang David at Goliath gamit lang ang mga kamay mo.',
      fr: 'Mime David et Goliath seulement avec tes mains.',
      de: 'Spiel David und Goliat nur mit deinen Händen vor.',
      es: 'Actúa la historia de David y Goliat usando solo las manos.',
      ko: '손만 사용해서 다윗과 골리앗 이야기를 표현해 봐요.',
    },
  },
  {
    id: 'act-monday',
    kind: 'act',
    text: {
      en: 'Show your face when the alarm rings on Monday. Everyone joins in.',
      tl: 'Ipakita ang mukha mo kapag tumunog ang alarm tuwing Lunes. Sasali ang lahat.',
      fr: 'Mime ta tête quand le réveil sonne le lundi. Tout le monde s’y met.',
      de: 'Zeig dein Gesicht, wenn am Montag der Wecker klingelt. Alle machen mit.',
      es: 'Haz la cara que pones cuando suena la alarma el lunes. Todos se unen.',
      ko: '월요일 아침 알람이 울릴 때 내 표정을 보여 줘요. 다 같이 해요.',
    },
  },
  {
    id: 'act-parable',
    kind: 'act',
    text: {
      en: 'Act out one of Jesus’ parables. The others guess which one.',
      tl: 'I-act ang isa sa mga talinghaga ni Jesus. Huhulaan ng iba kung alin.',
      fr: 'Mime une des paraboles de Jésus. Les autres devinent laquelle.',
      de: 'Spiel eines der Gleichnisse von Jesus vor. Die anderen raten, welches.',
      es: 'Actúa una de las parábolas de Jesús. Los demás adivinan cuál es.',
      ko: '예수님의 비유 하나를 몸으로 표현해요. 다른 사람들이 어떤 비유인지 맞혀요.',
    },
  },
  {
    id: 'books',
    kind: 'quick',
    text: {
      en: 'Go around: everyone names a book of the Bible. No repeats.',
      tl: 'Isa-isa: magbanggit ng isang aklat sa Bible. Bawal ang ulit.',
      fr: 'À tour de rôle : citez un livre de la Bible. Pas de répétition.',
      de: 'Reihum nennt ihr Bücher der Bibel. Keine Wiederholungen.',
      es: 'Por turnos: cada quien dice un libro de la Biblia. Sin repetir.',
      ko: '돌아가면서 성경 책 이름을 하나씩 말해요. 중복은 안 돼요.',
    },
  },
  {
    id: 'hum',
    kind: 'quick',
    text: {
      en: 'Go around: hum a worship song. The others guess it.',
      tl: 'Isa-isa: i-hum ang isang worship song. Huhulaan ng iba.',
      fr: 'À tour de rôle : fredonnez un chant de louange. Les autres devinent.',
      de: 'Reihum summt ihr ein Lobpreislied. Die anderen raten.',
      es: 'Por turnos: tarareen una canción de alabanza. Los demás adivinan.',
      ko: '돌아가면서 찬양 한 곡을 허밍으로 불러요. 다른 사람들이 제목을 맞혀요.',
    },
  },
  {
    id: 'second-chance',
    kind: 'quick',
    text: {
      en: 'Go around: name someone in the Bible who got a second chance.',
      tl: 'Isa-isa: magbanggit ng tao sa Bible na nabigyan ng second chance.',
      fr: 'À tour de rôle : citez quelqu’un dans la Bible qui a eu une seconde chance.',
      de: 'Reihum: Nennt jemanden aus der Bibel, der eine zweite Chance bekommen hat.',
      es: 'Por turnos: digan a alguien de la Biblia que recibió una segunda oportunidad.',
      ko: '돌아가면서 성경에서 두 번째 기회를 얻은 사람을 한 명씩 말해요.',
    },
  },
  {
    id: 'blessing',
    kind: 'quick',
    text: {
      en: 'Go around: one blessing from today, as fast as you can.',
      tl: 'Isa-isa: isang blessing mula ngayong araw, pabilisan.',
      fr: 'À tour de rôle : une bénédiction reçue aujourd’hui, le plus vite possible.',
      de: 'Reihum: ein Segen von heute, so schnell ihr könnt.',
      es: 'Por turnos: una bendición de hoy, lo más rápido que puedan.',
      ko: '돌아가면서 오늘 받은 복을 하나씩, 최대한 빨리 말해요.',
    },
  },
];

/** Acting out and going around need other people, so solo play skips them. */
export const isGroupOnly = (card: FunCard) =>
  card.kind === 'act' || card.kind === 'quick';

/** A short random code for a deck, so friends on a call share one order. */
export const newDeckCode = () => Math.random().toString(36).slice(2, 8);
export const isDeckCode = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-z0-9]{4,12}$/.test(value);

// A string hash and a small seeded random generator: the same code always
// shuffles the cards the same way, on every phone.
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], key: string): T[] {
  const random = seeded(hash(key));
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/**
 * The cards for one round, in the deck's order. A round never opens on a
 * surprise card, so the first card is always a question.
 */
export function dealRound(
  pack: Pack,
  round: Round,
  code: string,
  solo: boolean
): TalkCard[] {
  if (pack === 'fun') {
    const cards = solo ? FUN.filter((card) => !isGroupOnly(card)) : FUN;
    return shuffled(cards, `${code}:fun:${solo ? 'solo' : 'group'}`);
  }
  const cards = shuffled(ROUNDS[round], `${code}:${round}`);
  const first = cards.findIndex((card) => !card.surprise);
  if (first > 0) [cards[0], cards[first]] = [cards[first], cards[0]];
  return cards;
}

/** How many cards a pick holds, for the setup screen. */
export const packSize = (pack: Pack, solo: boolean) =>
  pack === 'fun'
    ? FUN.filter((card) => !solo || !isGroupOnly(card)).length
    : ROUNDS[1].length + ROUNDS[2].length + ROUNDS[3].length;

/**
 * The short address for the cards; next.config.ts sends it to /kwentuhan
 * on the main site (and /fr to /fr/kwentuhan), keeping the query.
 */
export const SHORT_HOST = 'kwentuhan.hopebegins.today';
const SITE_HOSTS = ['hopebegins.today', 'www.hopebegins.today'];

/**
 * The link that opens this deck for a friend, in the same order and
 * language. On the live site it is the short address
 * (kwentuhan.hopebegins.today/fr?deck=…); anywhere else, such as a
 * preview, it is the page's own address, which works there too.
 */
export function deckLink(
  page: { hostname: string; origin: string; pathname: string },
  deck: { code: string; pack: Pack; taglish: boolean }
): string {
  const params = new URLSearchParams({ deck: deck.code });
  if (deck.pack === 'fun') params.set('cards', 'fun');
  if (deck.taglish) params.set('lang', 'tl');
  if (!SITE_HOSTS.includes(page.hostname)) {
    return `${page.origin}${page.pathname}?${params}`;
  }
  return `https://${SHORT_HOST}/${localeAt(page.pathname) ?? ''}?${params}`;
}
