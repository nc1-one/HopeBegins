import type { LangPack } from '../words';

/**
 * FlipTalk in English. The other languages copy this file's shape.
 *
 * Copy rules as everywhere (docs/translation-guide.md): no dashes, no
 * emojis, warm informal you, nothing about the reader's gender, faith that
 * is evangelical and offered, never pushed. Bible cards put a passage in
 * our own words with its reference; no verse is quoted.
 */
export const en: LangPack = {
  ui: {
    title: 'FlipTalk.',
    subtitle:
      'Cards for real talk about life and faith. Pick a deck, flip a card, and tap how it felt.',
    pickDeck: 'Pick a deck',
    decks: {
      all: { name: 'All In', text: 'Friends, family and small groups.' },
      couples: { name: 'Just Us', text: 'For couples, dating or married.' },
      singles: {
        name: 'Hustle & Heart',
        text: 'For single young professionals.',
      },
      youth: { name: 'No Filter', text: 'For youth and students.' },
    },
    cardCount: (n) => `${n} cards`,
    who: 'Who is playing?',
    group: 'A group',
    solo: 'Just me',
    soloHint: 'Think each card through, or talk to God about it.',
    forTwo: 'Played by two',
    resume: (deck, n, total) => `Continue ${deck}, card ${n} of ${total}`,
    howTitle: 'How to play',
    how: [
      'Pick a deck. Read the card out loud and answer.',
      'Tap a face to say how the card felt. Pass anytime, no reason needed.',
      'At the end, see how the deck felt for you, card by card.',
    ],
    rounds: { 1: 'Warm up', 2: 'Go deeper', 3: 'Heart to heart' },
    kinds: {
      quick: 'Pick one',
      do: 'Do it',
      word: 'From the Bible',
      pray: 'Pray',
    },
    couplesTip: 'Read the card to each other, then swap.',
    feelAsk: 'How did this card feel?',
    feelings: { 1: 'Heavy', 2: 'Uneasy', 3: 'Okay', 4: 'Good', 5: 'Loved it' },
    pass: 'Pass',
    back: 'Previous card',
    progress: (i, n) => `${i} of ${n}`,
    roundDone: (name) => `${name}: done`,
    upNext: (name) => `Up next: ${name}`,
    keepGoing: 'Keep going',
    endNow: 'End here and see your recap',
    change: 'Pick another deck',
    note: 'Pass anytime, no reason needed. If something heavy comes up, listen first.',
    soloNote:
      'Skip any card. If something heavy comes up, talk to someone today.',
    youthNote:
      'Pass anytime. If someone shares something that worries you, tell a youth leader or a trusted adult.',
    help: 'Find free help',
    shareTitle: 'Playing on a video call?',
    shareText:
      'Send this link. Everyone gets the same cards in the same order.',
    share: 'Share this deck',
    copied: 'Link copied',
    sharedNote: 'Same deck as your friends. Move to the next card together.',
    recapTitle: 'How the deck felt',
    recapCount: (felt, passed) =>
      passed
        ? `You tapped a feeling on ${felt} cards and passed ${passed}.`
        : `You tapped a feeling on ${felt} cards.`,
    private: 'Only you see this. It stays on this phone.',
    chartTitle: 'Card by card',
    chartHint: 'Higher means the card felt better.',
    chartPoint: (n, feeling) => `Card ${n}: ${feeling}`,
    everyCard: 'Every card',
    mostLabel: 'Most often',
    bestLabel: 'Felt the best',
    hardestLabel: 'Felt the heaviest',
    roundsTitle: 'By round',
    noneFelt: 'You passed every card this time. Play again anytime.',
    readings: {
      bright: {
        title: 'That felt good.',
        text: 'Real talk brought you closer. Keep it going: plan your next round before you forget.',
      },
      rising: {
        title: 'It got better as you went.',
        text: 'The deeper cards felt better than the first ones. People open up once they feel heard.',
      },
      mixed: {
        title: 'Some easy, some hard.',
        text: 'That is what honest talk feels like. The hard cards are often where people grow closer.',
      },
      heavy: {
        title: 'Some cards felt heavy.',
        text: 'Be gentle with yourself. Psalm 34 says the Lord is close to the brokenhearted. If something still feels heavy, talk to someone today.',
      },
    },
    closeTitle: 'Before you go',
    invite: 'Jesus welcomes anyone, any day of the week.',
    inviteText:
      'If you want to start with Him, or come back to Him, you can pray this, out loud or quietly:',
    prayer:
      'Jesus, thank you for loving me. I want to know you and follow you. Forgive me, and lead my life, today and every day. Amen.',
    askPrayer: 'Ask for prayer',
    askPrayerText: 'A Hope Carrier will pray for you.',
    again: 'Play this deck again',
    otherDeck: 'Pick another deck',
    save: 'Save or print',
  },

  cards: {
    // All In, round 1: warm up.
    'a1-home-food': 'What food tastes like home to you, and who made it best?',
    'a1-weather': 'If your week were a weather report, what would it say?',
    'a1-entrance-song':
      'What song should play every time you walk into a room?',
    'a1-smile': 'What small thing made you smile this week?',
    'a1-kid-dream':
      'What did you want to be when you were little? How close did you get?',
    'a1-bible-dinner':
      'Which person in the Bible would you have dinner with? What would you ask them?',
    'a1-surprise-skill':
      'What skill do you have that would surprise people here?',
    'a1-best-today': 'What was the best part of your day today?',
    'a1-tradition': 'What family tradition would you never give up?',
    'a1-replay-day':
      'If you could live one day of your life again, which would you pick?',
    'a1-look-forward': 'What are you looking forward to this month?',
    'a1-sunrise': 'Pick one: sunrise at the beach or city lights at night?',
    'a1-roadtrip':
      'Pick one: a road trip with friends or a quiet weekend at home?',
    'a1-car-worship':
      'Pick one: worship songs loud in the car or quiet in your room?',
    'a1-future-past':
      'Pick one: know your future or change your past? Explain your pick.',
    'a1-appreciate':
      'Go around: say one thing you appreciate about the person on your left.',
    // All In, round 2: go deeper.
    'a2-faith-shaper': 'Who has shaped your faith the most? What did they do?',
    'a2-hard-lesson': 'What lesson did you learn the hard way?',
    'a2-yourself': 'When do you feel most like yourself?',
    'a2-wrong-about': 'What do people often get wrong about you?',
    'a2-answered': 'When did God answer a prayer in a way you did not expect?',
    'a2-outgrown-fear': 'What fear have you outgrown? How did it happen?',
    'a2-more-time': 'What do you wish you had more time for?',
    'a2-rested': 'When did you last feel truly rested? What made it work?',
    'a2-stuck': 'Where in your life do you feel stuck right now?',
    'a2-wonder': 'What question about God or faith do you still wonder about?',
    'a2-2am': 'Who would you call at 2 a.m.? What makes them that person?',
    'a2-quiet-pride': 'What are you proud of that you rarely talk about?',
    'a2-good-friend': 'What does a good friend look like to you?',
    'a2-word-rest':
      'In Matthew 11:28, Jesus invites everyone who is tired and weighed down to come to Him for rest. What feels heavy for you lately?',
    'a2-word-iron':
      'Proverbs 27:17 says friends sharpen each other, like iron sharpens iron. Who sharpens you?',
    'a2-difference':
      'Tell someone here about a time they made a difference for you, even a small one.',
    'a2-thankful':
      'Everyone name one thing you are thankful for today. No repeats.',
    'a2-see-god':
      'Pick someone here and finish this sentence for them: “I see God in you when…”',
    // All In, round 3: heart to heart.
    'a3-carrying':
      'What are you carrying that most people do not know about? Share only what feels right.',
    'a3-close-god': 'When did you feel closest to God? What was happening?',
    'a3-far-god': 'When did you feel far from God? What helped you come back?',
    'a3-not-in-room':
      'What do you hope people say about you when you are not in the room?',
    'a3-accept': 'What part of your story are you still learning to accept?',
    'a3-cannot-fail': 'What would you try if you knew you could not fail?',
    'a3-forgive':
      'Is there someone you need to forgive, or ask forgiveness from? No names needed.',
    'a3-grow': 'How do you want to grow this year?',
    'a3-hope': 'What does hope look like for you right now?',
    'a3-support': 'How can the people here support you this month?',
    'a3-word-love':
      'Romans 8:38-39 says nothing can separate us from God’s love. Where do you need to hear that today?',
    'a3-word-mercy':
      'Lamentations 3:22-23 says God’s mercies are new every morning. What would a fresh start look like for you?',
    'a3-strengths': 'Go around and name one strength you see in each person.',
    'a3-remember':
      'Everyone share one thing from tonight you want to remember.',
    'a3-pray-right':
      'Pray for the person on your right. Ask them first what they would like prayer for.',
    'a3-pray-close':
      'Close in prayer: one person thanks God for everyone here, by name.',

    // Just Us, round 1: warm up.
    'c1-first-impression':
      'What was your very first impression of me? Be honest.',
    'c1-fav-memory': 'What is your favorite memory of us so far?',
    'c1-little-habit': 'What little habit of mine do you secretly love?',
    'c1-dream-date':
      'Where would you take me on a perfect date if money were no problem?',
    'c1-our-song': 'What song makes you think of us?',
    'c1-try-together': 'What have you always wanted to try together?',
    'c1-laugh': 'When did we laugh the hardest together?',
    'c1-lazy-day': 'What is your favorite way to spend a lazy day with me?',
    'c1-knew': 'When did you first know you liked me?',
    'c1-cook': 'What should we cook together, and who is in charge?',
    'c1-book-title':
      'If someone wrote a book about us, what would the title be?',
    'c1-dinner-out':
      'Pick one: a quiet dinner for two or a big night out with friends?',
    'c1-plan-trip':
      'Pick one: plan every detail of a trip or figure it out when we get there?',
    'c1-notes-gifts':
      'Pick one: a love note or a surprise gift? Which speaks to you more?',
    'c1-talk-cool': 'Pick one: talk it out right away or cool down first?',
    'c1-eyes':
      'Look into each other’s eyes for 30 seconds without talking. Then share what you felt.',
    // Just Us, round 2: go deeper.
    'c2-loved': 'When do you feel most loved by me?',
    'c2-safe': 'What do I do that helps you feel safe with me?',
    'c2-family-keep':
      'What from your family growing up do you want us to keep? What do you want us to do differently?',
    'c2-hidden-stress': 'What stresses you out that I might not notice?',
    'c2-hard-day': 'How can I support you better on a hard day?',
    'c2-dream': 'What dream have you not told me much about?',
    'c2-heard': 'When we disagree, what helps you feel heard?',
    'c2-learned-love': 'What have you learned about love from me?',
    'c2-god-working': 'Where do you see God working in our relationship?',
    'c2-good-week': 'What does a good week together look like for you?',
    'c2-unsaid':
      'Is there something you have wanted to tell me but did not know how?',
    'c2-excited': 'What are you most excited about for our future?',
    'c2-pray-more': 'How could we pray together more often?',
    'c2-word-patient':
      '1 Corinthians 13 says love is patient and kind. Which part of that kind of love do you want to grow in?',
    'c2-word-cord':
      'Ecclesiastes 4:12 says a cord of three strands is not quickly broken. What would keeping God at the center of us look like this month?',
    'c2-three-things':
      'Tell each other three things you appreciated this week. Take turns.',
    'c2-thank-god':
      'Hold hands and each thank God for one thing about the other.',
    'c2-feel-close':
      'Finish this sentence for each other: “I feel close to you when…”',
    // Just Us, round 3: heart to heart.
    'c3-future-fear':
      'What fear do you have about our future? I will listen without trying to fix it.',
    'c3-hurt':
      'Is there something between us that still hurts? Share only what you are ready to.',
    'c3-helped-grow': 'How have I helped you grow?',
    'c3-love-better': 'How can I love you better this month?',
    'c3-alone':
      'When have you felt alone in our relationship? What would have helped?',
    'c3-home-feel':
      'What do you want our home to feel like for the people who visit?',
    'c3-see-jesus':
      'What do you want people to see about Jesus when they look at us?',
    'c3-promise': 'What promise would you like to make to me today?',
    'c3-grace': 'Where do you need grace from me right now?',
    'c3-understand':
      'What part of your story do you want me to understand better?',
    'c3-word-gentle':
      'Ephesians 4:2 asks us to be humble, gentle and patient, bearing with one another in love. Where do we need more patience with each other?',
    'c3-word-forgive':
      'Colossians 3:13 asks us to forgive each other as the Lord forgave us. Is there something we need to let go of together?',
    'c3-sorry-thanks':
      'Say sorry for one small thing, then say thank you for one big thing. Take turns.',
    'c3-remember': 'Share one thing from these cards you want us to remember.',
    'c3-pray-each':
      'Pray for each other out loud. Keep it short and from the heart.',
    'c3-pray-close':
      'Close together: hold hands and thank God for each other, one sentence each.',

    // Hustle & Heart, round 1: warm up.
    's1-monday': 'What does your typical Monday morning look like?',
    's1-first-job': 'What was your first job, and what did it teach you?',
    's1-comfort-food': 'What is your go-to comfort food after a long day?',
    's1-best-advice': 'What is the best advice a boss or mentor ever gave you?',
    's1-friday': 'How do you unwind on a Friday night?',
    's1-adult-skill':
      'What skill did you learn as an adult that you are proud of?',
    's1-weird-job': 'What is the strangest job you have ever had or heard of?',
    's1-any-job': 'If you could do any job for one day, what would it be?',
    's1-small-win': 'What was a small win for you this week?',
    's1-live-abroad': 'What city would you love to live in for a year?',
    's1-bucket': 'What is on your bucket list for this year?',
    's1-home-cafe': 'Pick one: work from home or work from a café?',
    's1-bird-owl': 'Pick one: early bird or night owl? Does your job agree?',
    's1-promotion':
      'Pick one: a big promotion in a new city or the same job near the people you love?',
    's1-travel': 'Pick one: travel alone or travel with a group?',
    's1-compliment':
      'Go around and compliment the person on your left on something besides their work.',
    // Hustle & Heart, round 2: go deeper.
    's2-worth': 'Where do you find your worth on a bad day at work?',
    's2-success': 'What does success look like to you, apart from money?',
    's2-single':
      'What is the hardest part of being single right now? What is the best part?',
    's2-lonely': 'What do you do when loneliness shows up?',
    's2-pressure':
      'What pressure do you feel from family or friends about your life choices?',
    's2-burnout': 'When did you last feel burned out? What helped you recover?',
    's2-god-work': 'Where do you see God in your everyday work?',
    's2-rest': 'What does rest look like in your week, honestly?',
    's2-advice': 'Who do you go to for advice on big life decisions?',
    's2-no-money':
      'What would you do with your life if money were not a concern?',
    's2-friendships': 'How do you want to grow in your friendships this year?',
    's2-hope-relationship':
      'What do you hope for in a future relationship, if you want one?',
    's2-habit': 'What habit are you trying to build or break?',
    's2-word-work':
      'Colossians 3:23 says to work at everything with all your heart, as working for the Lord. How could that change an ordinary workday?',
    's2-word-plans':
      'Jeremiah 29:11 says God has plans to give His people hope and a future. What part of your future do you need to trust Him with?',
    's2-helps': 'Everyone share one way your work helps someone else.',
    's2-proud': 'Share one thing you are proud of this year. Everyone cheers.',
    's2-great-friend':
      'Pick someone here and tell them one thing that makes them a great friend.',
    // Hustle & Heart, round 3: heart to heart.
    's3-on-hold':
      'What dream have you put on hold? What would it take to start again?',
    's3-title':
      'Where are you tempted to find your identity in your job title?',
    's3-season':
      'What do you wish people understood about your season of life?',
    's3-peace': 'When do you feel most at peace with God?',
    's3-give-fear': 'What fear about the future would you like to give to God?',
    's3-family-far':
      'Who has been family to you when you were far from family?',
    's3-say-no':
      'What do you need to say no to, so you can say yes to what matters?',
    's3-serve': 'How could you serve someone else in this season?',
    's3-full-life':
      'What does a full life look like to you, married or single?',
    's3-keep-going': 'How can we keep each other going this month?',
    's3-word-name':
      'Isaiah 43:1 says God has called you by name and you are His. How does that speak to you today?',
    's3-word-first':
      'Matthew 6:33 says to seek God’s kingdom first, and He will provide what you need. What would seeking Him first look like this week?',
    's3-rest-plan':
      'Share one way you will rest this week. Someone check in on it.',
    's3-god-doing':
      'Tell each person one thing you see God doing in their life.',
    's3-pray-work':
      'Pray for each other’s work and relationships. Keep it simple.',
    's3-pray-close':
      'Close in prayer: thank God that each person here is loved, whatever their season.',

    // No Filter, round 1: warm up.
    'y1-random-phone': 'What is the most random thing on your phone right now?',
    'y1-rewatch': 'What show or movie could you watch again and again?',
    'y1-emoji':
      'What emoji do you use the most, and what does it say about you?',
    'y1-superpower': 'If you had a superpower for one day, what would it be?',
    'y1-best-food': 'What is the best thing you ate this week?',
    'y1-repeat-song': 'What song do you have on repeat right now?',
    'y1-weird-good': 'What are you weirdly good at?',
    'y1-school-funny':
      'What is the funniest thing that ever happened to you at school?',
    'y1-text': 'Who is your favorite person to text, and why?',
    'y1-weekend': 'What does your dream weekend look like?',
    'y1-app': 'What app could you never delete?',
    'y1-phone-music': 'Pick one: no phone for a week or no music for a month?',
    'y1-famous':
      'Pick one: be famous or be really good at something nobody sees?',
    'y1-time-travel': 'Pick one: travel to the past or to the future?',
    'y1-worship-game': 'Pick one: worship night or game night? Only one.',
    'y1-two-truths':
      'Two truths and a lie: share three things about you. Everyone guesses the lie.',
    // No Filter, round 2: go deeper.
    'y2-assume': 'What do people assume about you that is not true?',
    'y2-pressure':
      'Where do you feel the most pressure right now: school, family, friends or social media?',
    'y2-trust': 'What makes a friend someone you can trust?',
    'y2-left-out': 'What do you do when you feel left out?',
    'y2-social':
      'If you could change one thing about social media, what would it be?',
    'y2-never-asked': 'What question about God have you never asked out loud?',
    'y2-look-up': 'Who do you look up to, and why?',
    'y2-fail': 'What are you scared to fail at?',
    'y2-break': 'How do you know when you need a break?',
    'y2-adults': 'What do you wish adults understood about your generation?',
    'y2-god-real': 'When did God feel real to you?',
    'y2-for-god': 'What would you love to do for God one day?',
    'y2-mistake': 'What mistake taught you something important?',
    'y2-word-young':
      '1 Timothy 4:12 says not to let anyone look down on you because you are young. Where can you set an example right now?',
    'y2-word-made':
      'Psalm 139 says God made you with care and knows you completely. What part of you is hard to believe God made on purpose?',
    'y2-compliment':
      'Give the person on your right a real compliment about who they are.',
    'y2-prayer-need':
      'Everyone share one thing you would like prayer for this week. Someone write them down.',
    'y2-seen-god': 'Share one way you have seen God at work in someone here.',
    // No Filter, round 3: heart to heart.
    'y3-heavy':
      'What heavy thing have you been carrying lately? Share only what feels okay.',
    'y3-lonely': 'When do you feel lonely, even around people?',
    'y3-life-about': 'What do you want your life to be about?',
    'y3-lie':
      'What is one lie you sometimes believe about yourself? What does God say instead?',
    'y3-make-right': 'Is there someone you need to make things right with?',
    'y3-follow': 'What does following Jesus look like on a normal Tuesday?',
    'y3-younger': 'What would you tell your younger self?',
    'y3-trust': 'What helps you trust God when life does not make sense?',
    'y3-step': 'What step of faith do you want to take this month?',
    'y3-back': 'How can we have your back this week?',
    'y3-word-friend':
      'In John 15:15, Jesus calls His followers friends. What does it mean to you that Jesus calls you His friend?',
    'y3-word-worry':
      'Philippians 4:6-7 says to bring every worry to God in prayer, and His peace will guard your heart. What worry do you want to hand to Him?',
    'y3-differently':
      'Share one thing you will do differently this week because of tonight.',
    'y3-blessing':
      'Speak a blessing over the person on your left: “I believe God will use you to…”',
    'y3-pray-pairs': 'Pair up and pray for each other for one minute.',
    'y3-pray-close':
      'Close in prayer: one person prays for the whole group, name by name.',
  },

  solo: {
    'a1-appreciate':
      'Text someone today and tell them one thing you appreciate about them.',
    'a2-difference':
      'Think of someone who helped you more than they know. Thank God for them by name.',
    'a2-thankful':
      'Name five things you are thankful for today, out loud or on paper.',
    'a2-see-god':
      'Finish this sentence about someone you love: “I see God in you when…” Then tell them.',
    'a3-strengths':
      'Write down three strengths God has given you. Thank Him for each one.',
    'a3-remember':
      'Write down one thing from these cards you want to remember.',
    'a3-pray-right':
      'Tell God what is on your heart right now, in your own words.',
    'a3-pray-close':
      'Close in prayer: thank God for the people in your life, by name.',
    's1-compliment':
      'Write down one thing you like about yourself that has nothing to do with your job.',
    's2-helps':
      'Write down three people your work helps, even in small ways. Thank God for them.',
    's2-proud':
      'Write down one thing you are proud of this year, and thank God for it.',
    's2-great-friend': 'Text a friend one thing you admire about them.',
    's3-rest-plan':
      'Put one hour of real rest in your calendar this week, and protect it.',
    's3-god-doing':
      'Write down one thing you see God doing in your life lately.',
    's3-pray-work': 'Pray about your work and your future, in your own words.',
    's3-pray-close':
      'Close in prayer: thank God that you are loved, whatever your season.',
    'y1-two-truths':
      'Find a photo on your phone from a good day. Thank God for it.',
    'y2-compliment': 'Write down one thing you like about who you are.',
    'y2-prayer-need': 'Write down one thing you want to pray about this week.',
    'y2-seen-god':
      'Think of one way you have seen God at work in a friend. Tell them this week.',
    'y3-differently':
      'Pick one thing you will do differently this week. Write it where you will see it.',
    'y3-blessing':
      'Finish this sentence and keep it: “I believe God will use me to…”',
    'y3-pray-pairs':
      'Spend one minute telling God about your week, the good and the hard.',
    'y3-pray-close':
      'Close in prayer: ask God to help you live out one thing from tonight.',
  },
};
