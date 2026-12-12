import type { GuideCopy } from './types';

export const en: GuideCopy = {
  ui: {
    title: 'Hope',
    subtitle: 'Your AI Coach on HopeBegins',
    disclosure:
      "Hope is an AI coach, not a person or a counselor. If you're in danger, call your crisis line.",
    reviewed:
      'Its answers were reviewed by Hope Alegata, RPm, a registered psychometrician and co-founder of HopeBegins.',
    close: 'Close',
    restart: 'Start over',
    inputLabel: 'Type a few words to Hope',
    placeholder: 'Or tell me in a few words',
    send: 'Send',
    typing: 'Hope is typing',
    you: 'You',
    hope: 'Hope',
    stays: 'What you type stays on this device.',
    handoffButton: 'Talk it through with Hope AI',
    handoffNote:
      "Hope AI is our listening chat on Bonfire, a separate service. It can talk with you any hour, but it can't counsel you or help in an emergency.",
    personButton: 'Chat with an e-coach on Messenger',
    personNote: 'Real people from Himala Everyday. Opens Messenger.',
    crisisTitle: 'Free lines you can call now',
    bible: 'World English Bible',
    prayerTitle: 'A short prayer',
    prayer:
      "God, you know what I'm carrying today. Please give me your peace and show me one small next step. Thank you that I am never out of your reach. In Jesus' name, amen.",
    stepsTitle: 'Your next steps on HopeBegins',
    storyLabel: 'A real story',
    before: 'Before',
    now: 'Now',
    afterFelt: 'How do you feel now?',
    done: 'Done',
    notNow: 'Not now',
    stop: 'Stop',
  },
  ratings: {
    light: 'A little',
    heavy: 'Quite heavy',
    veryHeavy: 'Very heavy',
    tooMuch: 'More than I can handle',
  },
  felt: { calmer: 'Calmer', same: 'About the same', worse: 'Worse' },
  rated: {
    light:
      'Good that you noticed it early. Small feelings are easier to care for before they grow.',
    heavy:
      "That's a lot to carry. Let's make it a little lighter first, then make a plan.",
    veryHeavy:
      "Thank you for telling me. Let's slow everything down together. If you'd like a real person with you too, that's one tap away.",
  },
  invite: {
    breathe:
      "Let's breathe together for about 40 seconds: in for 4, out for 6. Breathing out longer tells your body it can settle.",
    ground:
      "Let's ground you with your five senses. It brings your mind back to right here, right now. About a minute.",
    oneThing:
      'When everything feels heavy, one small thing can get you moving again. Pick something you can do in the next 10 minutes.',
    message:
      "Let's reach out to one person. I'll give you a message you can copy and send.",
  },
  start: {
    breathe: 'Breathe with me',
    ground: 'Ground me now',
    oneThing: 'Pick one small thing',
    message: 'Help me reach out',
  },
  reaction: {
    better: [
      "That's real progress, and you did it yourself.",
      'Remember this: whenever it gets heavy, you can come back to this step.',
    ],
    steady: ["Good, it's staying light. Small habits help keep it that way."],
    same: [
      "Some weights take longer to lift, and that's normal. You still did something good for yourself.",
    ],
    worse: [
      'Thank you for being honest with me. This might be a good moment to talk with a real person:',
    ],
  },
  breathe: {
    in: 'Breathe in',
    out: 'Breathe out',
    round: (round, rounds) => `Breath ${round} of ${rounds}`,
    finished:
      'Well done. Notice your shoulders and your jaw, and let them soften.',
  },
  ground: [
    'Look around. Name 5 things you can see.',
    'Notice 4 things you can feel, like your feet on the floor or your clothes on your skin.',
    'Listen for 3 things you can hear.',
    'Find 2 things you can smell, or think of 2 smells you like.',
    'Name 1 thing you can taste, or 1 good thing about today.',
  ],
  groundFinished: 'Well done. You brought your mind back to right now.',
  oneThing: {
    options: [
      'Drink a glass of water',
      'Wash my face',
      'Step outside for 5 minutes',
      'Eat something small',
      'Tidy one small spot',
      'Take a shower',
      'Stretch for 2 minutes',
      'Open a window for fresh air',
    ],
    go: "Good choice. Go do it now, I'll be right here. Tap below when you're back.",
    didIt: 'I did it',
  },
  message: {
    templates: [
      "Hey, I've been having a hard time lately. Can we talk sometime this week?",
      "I'm not okay today. Could you check on me later?",
      'I miss you. Can I call you tonight?',
    ],
    copy: 'Copy',
    copied: 'Copied',
    sent: 'I sent it',
  },
  nodes: {
    hello: [
      "Hi, I'm Hope, your AI Coach on HopeBegins.",
      "Together we'll name what you're feeling, take one small step right now, and find what helps here. How are you feeling today?",
    ],
    helloNight: [
      "Hi, I'm Hope, your AI Coach. It's late, and I'm glad you reached out.",
      "If your mind won't rest tonight, we can slow it down together. How are you feeling right now?",
    ],
    greet: ["Hi there. I'm glad you stopped by.", 'How are you feeling today?'],
    feelings: ['How are you feeling right now?'],
    moreFeelings: [
      'Here are a few more. Pick the one closest to how you feel, or ask about a common worry.',
    ],
    checkBack: ['Welcome back. How are you feeling now?'],
    better: [
      "I'm glad. Small steps add up, and you took one.",
      "Here's how to keep it going:",
    ],
    anxious: [
      "Anxiety often shows up as a tight chest, a racing heart and “what if” thoughts that won't stop. It's your body trying to protect you, even when there's no danger in front of you.",
      'How heavy does it feel right now?',
    ],
    low: [
      'Feeling low can make everything look gray, even the things you used to enjoy. You still showed up here, and that counts.',
      'How heavy does it feel right now?',
    ],
    tired: [
      'Being tired of everything is more than needing sleep. It comes from carrying a lot for a long time: work, family, bills, expectations.',
      'How heavy does it feel right now?',
    ],
    alone: [
      'Feeling alone can happen even in a full house or a busy office. Wanting someone close is part of how God made us.',
      'How heavy does it feel right now?',
    ],
    sleep: [
      'Lying awake while your mind replays everything is exhausting. Thoughts get louder at night because everything else is quiet.',
      'How heavy does it feel right now?',
    ],
    stressed: [
      'Deadlines, bills, family needs and a long commute can pile up fast. Stress is your body saying the load is heavy right now.',
      'How heavy does it feel right now?',
    ],
    lost: [
      'Not knowing what to do with your life is common, especially after a big change or when everyone else seems to have it figured out.',
      'How heavy does it feel right now?',
    ],
    angry: [
      'Anger often shows up when something matters to you or feels unfair. The feeling itself is okay. What you do next is what counts.',
      'How heavy does it feel right now?',
    ],
    unsure: [
      'Feelings can be hard to name. The daily check-in helps you put a word to it in 20 seconds.',
      "Or pick the one that's closest:",
    ],
    okay: [
      "I'm glad to hear that.",
      "Good days are a great time to build habits that carry you through harder ones. Here's how:",
    ],
    quickStep: [],
    doBreathe: [
      'Follow the circle. In through your nose, out slowly through your mouth.',
    ],
    doGround: [
      "Take your time with each one. Tap Done when you're ready for the next.",
    ],
    doOneThing: ['Which one can you do in the next 10 minutes?'],
    doMessage: [
      'Pick a message, copy it, and send it to someone you trust. A short message is enough.',
    ],
    afterRate: ['Well done for doing that.', 'How heavy does it feel now?'],
    compare: [],
    plan: ["Here's a plan you can keep coming back to on HopeBegins:"],
    hopeless: [
      "I'm really glad you told me. When hope feels gone, nobody should carry that by themselves.",
      'Can I ask you something directly? Are you having thoughts of ending your life?',
    ],
    burden: [
      "Feeling like a burden is a painful thought, and many people have it when they're struggling. It can feel true, and it still isn't the whole truth about you. The people who care about you want to know when you're hurting.",
      'Can I ask you something directly? Are you having thoughts of ending your life?',
    ],
    hopelessSafe: [
      "I'm glad you're safe right now.",
      "When everything feels heavy, one small step is enough for today. Here's a plan for the days ahead:",
    ],
    crisis: {
      say: [
        "Thank you for telling me. I'm really glad you did.",
        'Please reach out to someone right now. These lines are free, and the people there know how to help:',
      ],
      then: ['Thoughts like these can ease with the right help.'],
    },
    helpNow: ['Here are free lines you can call right now, any hour:'],
    danger: [
      "I'm sorry this is happening. No one has the right to hurt you.",
      "If you're in danger right now, call the emergency number. These lines can help too:",
    ],
    why: ["What's weighing on you most?"],
    school: [
      'Exams, deadlines and grades can make it feel like your whole future is on the line. You are more than one result.',
      "Here's a way to take it one piece at a time:",
    ],
    work: [
      "Long hours, a hard boss or a job you can't leave can wear you down. Your worth isn't measured by how much you can carry.",
      'These steps can help you recover:',
    ],
    family: [
      "Family can bring the most love and also the most hurt. Pressure to provide, conflict at home or a parent who doesn't understand are worth talking through with someone.",
      'These can help:',
    ],
    heart: [
      'A broken heart can hurt in your whole body. Give yourself time to grieve what you hoped for.',
      "Others have walked through this too. Here's what can help:",
    ],
    money: [
      'Money worries can keep you up at night, especially when others depend on you. Writing down what you owe and one next step can make it less heavy.',
      'Try these:',
    ],
    health: [
      'Worries about your health are real and heavy. For anything about your body, a doctor or health center is the right place to ask.',
      'For the worry itself, these can help:',
    ],
    grief: [
      "I'm so sorry for your loss. Grief has no timetable, and missing someone shows how much you love them.",
      'You can ask someone to pray for you, and read how others carried it:',
    ],
    faith: [
      'Questions and doubts can be part of faith. Many people in the Bible brought theirs straight to God.',
      'These can help you take the next step:',
    ],
    verse: ["Here's a verse for you. Read it slowly, maybe twice."],
    prayNow: {
      say: ["Here's a short prayer. Say it slowly, out loud or in your heart."],
      then: ['A Hope Carrier can keep praying for you too:'],
    },
    handoff: [
      "Talking it through can help. I'm a coach for quick steps, so for a longer talk I'll pass you to Hope AI.",
      'Hope AI is our listening chat. It can talk with you, any hour:',
    ],
    sharing: [
      'Thank you for sharing that with me. It sounds like a lot to carry.',
      "I'm best at quick steps, so for a longer talk I'll pass you to Hope AI. It can listen and talk it through with you, any hour:",
    ],
    person: [
      'E-coaches from Himala Everyday are real people who listen. You can chat with one on Messenger:',
    ],
    concerns: [
      "These are worries many people carry. Pick one and I'll walk you through it.",
    ],
    concernsMore: ['Here are more:'],
    cNormal: [
      "Yes. Feeling anxious, low or tired is part of being human, especially in hard seasons. It doesn't mean something is wrong with you.",
      "What matters is how long it lasts and how much it gets in the way. If it's there most days for two weeks or more, or makes it hard to sleep, eat, study or work, talk to a doctor or counselor. Meanwhile, these help:",
    ],
    cDepressed: [
      'Sadness usually comes and goes, and you can still enjoy some things. Depression stays most of the day, nearly every day, for two weeks or more. It can take away your interest, sleep, appetite and energy.',
      'Only a doctor or mental health professional can tell for sure. If this sounds like you, reaching out is a strong first step:',
    ],
    cHelp: {
      say: [
        "Talk to a doctor or mental health professional if the feeling lasts two weeks or more, makes it hard to sleep, eat, work or study, or if you're using alcohol or other things to cope.",
        'If you have thoughts of hurting yourself or ending your life, reach out today:',
      ],
      then: ["Here's how to get started:"],
    },
    cOverthinking: [
      'Overthinking is your mind trying to solve everything at once to keep you safe. It usually makes things feel bigger than they are.',
      'Two things help most: giving worries a set time, and checking whether a thought is a fact or a fear. Start by calming your body:',
    ],
    cCalm: [
      'The quickest way to calm your body is your breath. Breathing out longer than you breathe in tells your heart to slow down.',
      'Try it with me now, and keep these for later:',
    ],
    cPanic: [
      "A panic attack is frightening, and it passes. Your body is sounding an alarm even though you're not in danger.",
      "Grounding with your senses brings your mind back to where you are. If you have chest pain, trouble breathing that doesn't ease, or you're not sure it's panic, get medical help right away.",
    ],
    cFaith: [
      "No. Anxiety and depression aren't a sign of weak faith or of sin. Many faithful people in the Bible felt overwhelming sorrow: David poured it out in the Psalms, Elijah sat under a tree worn out and afraid, and Jesus was overwhelmed with sorrow in Gethsemane.",
      'God meets you in it. Getting help from doctors and counselors is part of caring for the life He gave you. These can help:',
    ],
    cTell: [
      "Start with one person you trust, at a calm moment. Simple words are enough: “I've been having a hard time lately. Can we talk?”",
      'If saying it out loud feels hard, a message works too. I can help you with one now:',
    ],
    cBadDay: [
      'On a bad day, aim small. The goal is to get through today, gently.',
      "Here's a simple way through it, one step at a time:",
    ],
    cSleep: [
      'Your mind slows down when your body feels safe. A steady wind-down helps: the same bedtime, screens away, and worries written down before you lie down.',
      "Here's a bedtime plan:",
    ],
    cMotivation: [
      'When motivation is gone, waiting for it rarely works. Doing one small thing first often brings a little energy back.',
      "Let's start tiny:",
    ],
    cCompare: [
      "Social media shows other people's best moments and none of their hard days. Comparing your everyday life to their highlights will always feel unfair.",
      "Here's how to step back from it:",
    ],
    cFar: [
      "Being far from home is lonely, even when you're doing it for the people you love. Missing them shows how much they mean to you.",
      'Staying connected helps, even in small ways:',
    ],
    cFailure: [
      'Failing an exam or losing a job hurts, and it says nothing final about who you are. Many people start again after a setback like this.',
      "Here's how to take the first step back up:",
    ],
    faq: ['Sure. What would you like to know?'],
    faqMore: ['Here are more questions people ask:'],
    faqWhat: [
      'HopeBegins is free, faith-driven support for anyone who feels anxious, low, tired or alone. It started in the Philippines and now speaks six languages.',
      "You'll find calming tools, a free plan, prayer, Hope AI and the free helplines where you live.",
    ],
    faqFree: [
      'Yes. Everything here is free: the tools, the plan, the check-in, prayer, Hope AI and the emails.',
      "HopeBegins runs on gifts from people who want to help, if you'd ever like to give.",
    ],
    faqPrivate: [
      "Your plan, check-ins and tool notes stay in the browser on your device. They aren't sent to us.",
      'What you type to me stays on your device too. We count visits and taps on links, never what you write. Hope AI runs on Bonfire, a separate service that processes your messages.',
    ],
    faqAccount: [
      'No. You can use the tools, the plan, the check-in, the games and Hope AI without signing up.',
      'Only prayer requests and Daily Hope ask for your email, so we can write back.',
    ],
    faqAi: [
      "I'm Hope, your AI Coach. I help you name what you feel, take a small step right away, and find what helps on HopeBegins.",
      'Hope AI is our listening chat for longer talks, any hour. Neither of us can counsel you or help in an emergency. For a real person, there are the e-coaches.',
    ],
    faqPray: [
      'Yes. Send a prayer request and a Hope Carrier, one of our volunteers, will pray for you.',
      'You can also pray right now with a short prayer.',
    ],
    faqFaith: [
      'HopeBegins is built on Christian faith. We pray to God through Jesus, and Bible verses sit beside practical steps.',
      'Everyone is welcome, whatever you believe. Faith goes alongside good care from doctors and counselors, never in place of it.',
    ],
    faqTherapy: [
      'HopeBegins gives free support: tools based on CBT, prayer, and people who listen.',
      'For therapy, a diagnosis or medicine, a doctor or counselor is the right person. In an emergency, call a crisis line.',
    ],
    friend: {
      say: [
        'Thank you for looking out for them. Listening without rushing to fix things goes a long way.',
        'If they talk about ending their life, stay with them and call a crisis line together:',
      ],
      then: ['These can help you know what to say:'],
    },
    faqGive: [
      'Thank you for wanting to help. You can give a gift, or give your time as a Hope Carrier who prays for people.',
    ],
    faqDailyHope: [
      "Daily Hope is a short, encouraging email every day for 21 days. It's free and only needs your name and email.",
    ],
    faqPlan: [
      'Answer 9 quick questions and get a free, personal plan with calming tools and small daily steps.',
      'Your answers stay on your phone.',
    ],
    faqCheckIn: [
      'The daily check-in takes about 20 seconds. Tap how you feel, get one small thing to try, and watch a sampaguita grow each time you come back.',
      'It stays on your phone.',
    ],
    faqTour: ["Here's what else you'll find on HopeBegins:"],
    faqLanguages: [
      'HopeBegins speaks English, Taglish, French, German, Spanish and Korean.',
      'Tap the globe at the top of the page to switch.',
    ],
    thanks: ["You're welcome. I'm here whenever you need me."],
    fallback: [
      "I'm an AI coach for quick steps, and I didn't quite catch that.",
      'You can pick how you feel, choose a common worry, ask a question, or talk it through with Hope AI.',
    ],
  },
  choices: {
    feelings: 'Something else',
    'feelings:tell': 'Tell Hope how I feel',
    'feelings:same': 'About the same',
    moreFeelings: 'Something else',
    better: 'A little better',
    anxious: 'I feel anxious',
    low: 'I feel low',
    tired: "I'm tired of everything",
    alone: 'I feel alone',
    sleep: "I can't sleep from overthinking",
    stressed: "I'm stressed or burned out",
    lost: 'I feel lost',
    angry: "I'm angry or frustrated",
    unsure: "I'm not sure what I feel",
    okay: "I'm doing okay",
    'plan:skip': 'Skip to my plan',
    hopeless: "I don't have hope",
    burden: 'I feel like a burden',
    hopelessSafe: 'No, but it all feels heavy',
    'hopelessSafe:safe': "I'm safe for now",
    'crisis:yes': 'Yes, I have',
    helpNow: 'I need help right now',
    'helpNow:skip': "I'd rather not say",
    danger: 'Someone is hurting me',
    why: "Tell Hope what's behind it",
    school: 'School or exams',
    work: 'Work or my job',
    family: 'Family',
    heart: 'A relationship or breakup',
    money: 'Money',
    health: 'My health',
    grief: 'Someone I lost',
    faith: 'Faith, or God feels far',
    verse: 'A Bible verse for this',
    prayNow: 'Pray with me',
    handoff: 'I want to talk it through',
    'handoff:else': 'Something else',
    person: 'Talk to a real person',
    concerns: 'A common worry',
    concernsMore: 'More worries',
    cNormal: 'Is it normal to feel this way?',
    cDepressed: 'Am I depressed or just sad?',
    cHelp: 'When should I get professional help?',
    cOverthinking: 'How do I stop overthinking?',
    cCalm: 'How can I calm down fast?',
    cPanic: 'What do I do in a panic attack?',
    cFaith: 'Is anxiety a lack of faith?',
    cTell: "How do I tell someone I'm struggling?",
    cBadDay: 'How do I get through a bad day?',
    cSleep: 'How can I sleep better?',
    cMotivation: 'I have no motivation',
    cCompare: 'I keep comparing myself to others',
    cFar: "I'm far from home",
    cFailure: 'I failed or lost my job',
    faq: 'A question about HopeBegins',
    faqMore: 'More questions',
    faqWhat: 'What is HopeBegins?',
    faqFree: 'Is it free?',
    faqPrivate: 'Is what I share private?',
    faqAccount: 'Do I need an account?',
    faqAi: 'What is Hope AI?',
    faqPray: 'Can someone pray for me?',
    faqFaith: 'Is HopeBegins Christian?',
    faqTherapy: 'Is this therapy?',
    friend: 'A friend is struggling',
    faqGive: 'How can I help or give?',
    faqDailyHope: 'What is Daily Hope?',
    faqPlan: 'What is the free plan?',
    faqCheckIn: 'What is the daily check-in?',
    faqTour: 'What else is here?',
    faqLanguages: 'Which languages?',
  },
  cards: {
    anxietyPage: {
      title: 'Calm anxiety in 2 minutes',
      note: 'Slow breathing, 5-4-3-2-1 and a quick game',
    },
    panicPage: {
      title: 'Having a panic attack?',
      note: 'What to do right now, step by step',
    },
    anxietyVerses: {
      title: 'Bible verses for anxiety',
      note: 'Words to hold on to when you worry',
    },
    depressedPage: {
      title: 'When you feel depressed',
      note: 'One small step, someone to message, and when to get help',
    },
    downVerses: {
      title: 'Bible verses for when you feel down',
      note: 'Comfort from Scripture for heavy days',
    },
    tiredPage: {
      title: 'Tired of everything',
      note: 'One small thing and slow breathing',
    },
    alonePage: {
      title: 'When you feel alone',
      note: 'A message you can send someone today',
    },
    sleepPage: {
      title: "Can't sleep from overthinking",
      note: 'A worry note and slow breathing for bedtime',
    },
    burnoutPage: {
      title: 'Burnout',
      note: 'The signs, slow breathing and one small step',
    },
    lostPage: {
      title: 'When you feel lost',
      note: 'One small step and someone to message',
    },
    getStarted: {
      title: 'Start here',
      note: 'A word for you, a guided prayer and next steps',
    },
    tools: {
      title: 'Calming tools',
      note: 'Breathing, 5-4-3-2-1, thought check, worry time and more',
    },
    plan: {
      title: 'Your free plan',
      note: '9 quick questions, then small steps each day',
    },
    checkIn: {
      title: 'Daily check-in',
      note: '20 seconds a day to notice how you feel',
    },
    prayers: {
      title: 'Send a prayer request',
      note: 'A Hope Carrier will pray for you',
    },
    dailyHope: {
      title: 'Daily Hope',
      note: 'A short, encouraging email every day for 21 days',
    },
    hopecasts: {
      title: 'HopeCasts',
      note: 'Short messages of hope you can listen to',
    },
    devotions: {
      title: 'Devotions',
      note: 'Read the Bible a little each day',
    },
    stories: {
      title: 'Stories of hope',
      note: 'Real stories from hard seasons',
    },
    games: {
      title: 'Games',
      note: 'Short games to give your mind a break',
    },
    fliptalk: {
      title: 'FlipTalk',
      note: 'Christian conversation cards for deeper talks',
    },
    friendGuide: {
      title: 'What to say to a depressed friend',
      note: 'Words that help and words to avoid',
    },
    give: { title: 'Give a gift', note: 'Help keep HopeBegins free' },
    volunteer: {
      title: 'Be a Hope Carrier',
      note: 'Give your time to pray for people',
    },
    approach: {
      title: 'Our approach',
      note: 'Why we exist and how HopeBegins helps',
    },
    privacy: {
      title: 'Privacy',
      note: 'What we keep and what stays on your phone',
    },
    help: {
      title: 'Free helplines',
      note: 'Crisis and listening lines in your country',
    },
    safetyPlan: {
      title: 'Make your safety plan',
      note: 'Six steps for hard moments, saved on your phone',
    },
  },
  steps: {
    calm: {
      when: 'Right now',
      text: 'Calm your body with slow breathing or 5-4-3-2-1',
    },
    panicGuide: {
      when: 'If panic hits',
      text: 'Follow the step-by-step panic guide',
    },
    thoughtCheck: {
      when: "When a thought won't let go",
      text: 'Try Thought check in Tools',
    },
    worryTime: {
      when: 'Each evening',
      text: 'Give your worries 15 minutes in Worry time, then set them aside',
    },
    worryNote: {
      when: 'At bedtime',
      text: 'Write a worry note so your mind can rest',
    },
    oneThing: {
      when: 'Today',
      text: 'Pick one small thing you can finish in 10 minutes',
    },
    breatheTired: {
      when: "When you're drained",
      text: 'Two minutes of slow breathing, then one small thing',
    },
    messageOne: {
      when: 'Today',
      text: 'Send one message to someone you trust',
    },
    plan: {
      when: 'This week',
      text: 'Make your free plan: 9 quick questions, then small steps each day',
    },
    checkIn: {
      when: 'Every day',
      text: 'A 20-second check-in to notice how you feel',
    },
    dailyHope: {
      when: 'Each morning',
      text: 'A short email of hope, every day for 21 days',
    },
    anxietyVerses: {
      when: 'When you need words',
      text: 'Bible verses for anxious moments',
    },
    downVerses: {
      when: 'When you need comfort',
      text: 'Bible verses for heavy days',
    },
    prayer: {
      when: 'Anytime',
      text: 'Ask a Hope Carrier to pray for you',
    },
    person: {
      when: "When it's heavy",
      text: 'Talk to a real person, an e-coach on Messenger',
    },
    hopecasts: {
      when: 'When reading is too much',
      text: 'Listen to a short message of hope',
    },
    devotions: {
      when: 'Each day',
      text: 'Read a short devotion from the Bible',
    },
    burnout: {
      when: 'This week',
      text: 'Learn the signs of burnout and how to recover',
    },
    lostPage: { when: 'Today', text: 'Find your next step' },
    depressedPage: {
      when: 'Today',
      text: 'Learn the signs of depression and when to get help',
    },
    games: {
      when: 'When your mind needs a break',
      text: 'Play a 2-minute game',
    },
    getStarted: {
      when: 'Right now',
      text: 'A word for you, a guided prayer and next steps',
    },
    helplines: {
      when: 'Today',
      text: 'Save the free helplines in your country',
    },
    fliptalk: {
      when: 'This week',
      text: 'Open up with someone using FlipTalk conversation cards',
    },
    friendGuide: {
      when: 'For them',
      text: 'What to say to a friend who is struggling',
    },
  },
  stories: {
    overthinking: 'Overthinking at night, and what helped',
    panic: 'A first panic attack, and what helped',
    farFromHome: 'Working far from home and missing family',
    newCity: 'Lonely in a new city',
    failedExam: 'Failing a big exam and starting again',
    thesis: 'Thesis stress and burning out in college',
    lostJob: 'Losing a job and finding the next step',
    nightShift: 'Worn out by a night-shift job',
    breadwinner: 'The eldest child carrying the family',
    breakup: 'Moving on after a breakup',
    grief: 'Grieving a grandparent',
    noMotivation: 'When you have no motivation for anything',
    comparing: 'Comparing yourself on social media',
    debt: 'Debt, stress and sleepless nights',
    godFar: 'When God feels far',
    prayWords: "Praying when you can't find the words",
    givingUp: 'When you feel like giving up',
    startOver: 'Starting over in life',
    socialAnxiety: 'Social anxiety, one small step at a time',
  },
};
