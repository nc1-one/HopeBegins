import type { FreedomPathContent } from '../types';

export const OVERTHINKING_EN: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'How to stop overthinking: a free 21-day path | HopeBegins',
  metaDescription:
    'A free 21-day path to stop overthinking. A few minutes a day: one short idea, one CBT practice you do by tapping, and a small mission to step out of loops.',
  keywords: [
    'how to stop overthinking',
    'overthinking',
    'how to stop overthinking at night',
    'how to stop worrying',
    'rumination',
    'overthinking everything',
    "can't stop thinking",
  ],
  intro: [
    "This path is for you if your mind won't let go, whether it's a conversation you replay on the ride home or the what-ifs about tomorrow that start once the lights go off. Overthinking feels like solving the problem. Most of the time it only keeps you awake. Over 21 days you learn to catch a loop early and step out of it, and you finish with a plan built from your own answers.",
    'Each day takes about five minutes. It opens with a line about your own day, then gives you one short idea from CBT, a practice you do by tapping, and a mission for later. A daily check-in counts the days you step out of a loop, and that total never goes down. A missed day or a night the loop wins resets nothing, and your answers stay on your phone.',
  ],
  marker: {
    ask: 'Stepped out of a loop today?',
    yes: 'I stepped out of a loop today',
    hard: 'The loop won today',
    yesReply:
      'Nicely done. Each time you step out, the next loop gets a little easier to spot.',
    hardReply:
      'Some days the loop wins. Note the time it got you. That\'s when to be ready tomorrow. For now, put "I\'m having the thought that" in front of it and step back. Your total stays as it was.',
    count: { one: '{n} day out of the loop', many: '{n} days out of the loop' },
  },
  sos: {
    label: 'Stuck in a loop?',
    note: 'Step back from the thought in two minutes',
    tool: 'unhook',
  },
  wins: { one: '{n} loop stepped out of', many: '{n} loops stepped out of' },
  kit: {
    reasons: "Why I'm doing this",
    loops: 'What my mind loops on',
    times: 'When loops start',
    signs: "Early signs I'm looping",
    swaps: 'What pulls me out',
    words: 'What I tell myself',
    setup: 'How my phone and nights are set up',
    people: 'Who I can talk to',
  },
  help: {
    title: 'When to get more help',
    text: [
      "Talk to a doctor or a mental health professional if overthinking comes with low mood most days for two weeks or more, or if you've slept badly for weeks. Reach out too if your thoughts scare you or won't stop, or if they keep you from getting through work, school or daily life.",
      'Therapy works well for overthinking. CBT with a trained professional teaches the same kind of skills as this path, with someone beside you to fit them to your life.',
      'If you are having thoughts of ending your life, call a crisis line now, or go to the nearest emergency room. The number is on this page, and someone is ready to listen.',
    ],
  },
  days: [
    {
      title: 'The loop',
      opener:
        "What is your mind on when the lights go off and the phone is finally face down? For some people it's a conversation from that afternoon, for others a bill due before payday. Today you name the topics yours keeps going back to.",
      idea: [
        "Overthinking feels like working something out, as if the answer is one more pass away. Usually the hour ends where it started, and you're more tired.",
        'It comes in two kinds. Rumination replays the past, like what you said or should have done. Worry rehearses the future and what could go wrong. Both go round without arriving anywhere. To step out, it helps to know which topics your mind keeps going back to.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'What does your mind loop on most? Tap all that fit.',
        kit: 'loops',
        options: [
          'Things I said or did',
          'My mistakes',
          'What people think of me',
          'The future',
          'Money',
          'Relationships',
          'Decisions',
          'My health',
          'Work or school',
        ],
      },
      mission:
        'On any scrap of paper, write the one thing your mind replayed most today. A few words will do.',
      carry:
        "Catch your mind going round today. That's the whole job for day one.",
    },
    {
      title: 'When it starts',
      opener:
        'The replay might start right after you hit send, or when the house finally goes quiet and the electric fan is the only sound. Today you watch for the moment your loops begin, and write it down.',
      idea: [
        "Loops tend to keep a schedule. For a lot of people it's lying in bed with the lights off. For others it's right after a conversation, or on the ride home.",
        'If you know your times, you can have something ready before the loop shows up. The next few days give you things to have ready.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'When do loops usually start for you? Tap all that fit.',
        kit: 'times',
        options: [
          'Lying in bed',
          'After talking to someone',
          'After sending a message',
          "When I'm alone",
          'While scrolling',
          'In the shower',
          'On the commute',
          'After a mistake',
          "When I'm tired",
        ],
      },
      mission:
        'Each time a loop starts today, jot down the time and where you are.',
      carry:
        'When a loop starts today, check the clock. Your loops probably keep a schedule.',
    },
    {
      title: 'Name it',
      opener:
        "When your thumb scrolls up to reread yesterday's chat before you've even decided to, a loop has already started. Today you practice catching that moment and giving it a name.",
      idea: [
        'Naming a loop sounds too simple to work. Saying "There\'s the loop again" in your head puts you a step outside the thought. You\'re the one talking about it, instead of the one inside it.',
        "The thought usually doesn't leave right away. What you get is a second or two to choose what to do next, and some days that's enough to put the phone down.",
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one way to name a loop today.',
        options: [
          'Say "There\'s the loop" in my head',
          'Give my usual loop a nickname',
          'Name the topic in three words',
          'Breathe out slowly after naming it',
        ],
      },
      mission:
        'Keep a tally on paper of the loops you name today, and check the number tonight.',
      carry:
        "There's the loop again. Name it, then go back to what you were doing.",
    },
    {
      title: 'Can I do something now?',
      opener:
        'Some worries ride along with you all week, from the morning commute to the dinner table. Is there anything you can actually do about yours today? You sort them by that answer, then act on the ones that get a yes.',
      idea: [
        'Some worry is useful. If you have an exam on Friday, worry can push you to study tonight. Other worries give you nothing to do, like what a friend meant by a short reply.',
        "So sort them. If there's something to do, the worry becomes a task, and you do the task. If there isn't, park it and get on with your day.",
      ],
      practice: {
        kind: 'pick',
        prompt: 'Think of one worry. Which fits it best?',
        options: [
          'I can act on it today',
          'I can act on it later',
          "It's out of my hands",
          "I don't know yet",
        ],
        replies: [
          'Then it can become a task. Find the part you could do in ten minutes, and do that part today.',
          'Put it in your calendar with a day and time. Until then, it can wait.',
          'This kind is the hardest to drop. Park it, and spend the energy on something you can change today.',
          "Work out when you'll know more, like a reply date, and park the worry until that day.",
        ],
      },
      mission:
        'Pick the one worry you can act on, and do the first bit of it before dinner.',
      carry:
        'Ask once: can I do something about this now? If yes, do it. If not, set it down.',
    },
    {
      title: 'Step back from a thought',
      opener:
        'A thought like "I blew it" can follow you from breakfast to lunch, playing on repeat while you do everything else. You\'ll try a short phrase today that lets you hear it without getting dragged along.',
      idea: [
        'Some thoughts grab you like a hook: "I embarrassed myself." "They\'re angry with me." The more you argue with them, the tighter they hold.',
        "Instead of arguing, put \"I'm having the thought that\" in front of it. Same words, and now it's something you watch go by, like a jeepney you're not getting on. It may keep coming back. You get on with your day anyway.",
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          "Pick a thought that's been hooking you, and step back from it.",
      },
      mission:
        'Write today\'s stickiest thought on paper, starting with "I\'m having the thought that", then fold it away.',
      carry:
        'When a thought grabs you today, put "I\'m having the thought that" in front of it.',
    },
    {
      title: 'Worry has an appointment',
      opener:
        "Worries don't check whether it's a good time. They show up in the middle of class, or while you're counting change at the sari-sari store. Today you give them a time of their own, and practice telling them to wait.",
      idea: [
        'Telling yourself to stop worrying rarely works. Giving worry an appointment works better: 15 minutes at the same time each day, after dinner and well before bed.',
        'During the day, when a worry pops up, write a word for it and tell it, "Later." At worry time, go through the list. When the timer ends, stop, even if you aren\'t finished.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          "Save what's on your mind for worry time, or start your worry time now.",
      },
      mission:
        'Set a 15-minute timer for worry time today, and stop when it rings, even mid-worry.',
      carry: 'When a worry comes today, tell it: later, at worry time.',
    },
    {
      title: 'Out of your head',
      opener:
        "How much of a long wait do you actually spend where you are? In a clinic queue or stuck in traffic, most of us are somewhere else, replaying or rehearsing. Today you use your senses to come back to the place you're in.",
      idea: [
        "Overthinking happens in the past or the future. Your eyes and ears can only report on right now. If you make yourself name what's in front of you, there's less room left for the replay.",
        "You'll probably drift back to the loop halfway through. When you do, start again from the last thing you named.",
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt: 'Use your five senses to come back to where you are.',
      },
      mission:
        'On your next ride or wait in line today, name three things you see and two you hear.',
      carry:
        "When you're stuck in your head, look around and name three things you can see.",
    },
    {
      title: 'Is it true?',
      opener:
        '"I always mess things up." "I\'ll never get my life together." Late at night, thoughts like these can sound like plain facts. Today you check the loudest one against what you actually know.',
      idea: [
        'Loops often run on thoughts that feel true and never get checked. "I ruined everything." "They think I\'m annoying." These are thinking traps, like jumping to conclusions or expecting the worst.',
        "To check one, list what supports it and what doesn't, as if a friend had said it about themselves. Then write a version that fits both. Aim for one you believe even a little.",
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt: 'Pick the loudest thought today and check how true it is.',
      },
      mission:
        "At lunch today, write down one fact that doesn't fit your loudest thought.",
      carry:
        'A thought that feels true still deserves a check. Ask: what would I tell a friend?',
    },
    {
      title: 'Act instead of analyze',
      opener:
        'Rewording one line for an hour can leave you with a sixth draft that looks a lot like the second. When you catch that happening today, you shut the laptop and give your hands a ten-minute job instead.',
      idea: [
        'More thinking rarely gets you out of a loop. Washing the dishes or sending that one email might, because your attention has to go to your hands for a while.',
        "Pick something you can finish in about ten minutes. Dreaded tasks often turn out smaller once you start, and even when they don't, the dishes are done.",
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt:
          'Choose one small thing and do it, instead of thinking about it.',
      },
      mission:
        "Before dinner, fix or finish one small thing at home you've been putting off.",
      carry:
        'When you catch yourself analyzing, do one small thing with your hands.',
    },
    {
      title: 'Good enough decisions',
      opener:
        "When you're at the carinderia counter with a line growing behind you, every pot can look like a choice you might regret. Today you give small decisions a time limit, and stick with what you pick.",
      idea: [
        'Overthinking can turn choosing lunch into a half-hour job. Comparing every option feels careful. For small choices the options are usually close anyway, so the extra comparing only adds stress.',
        "Give small decisions a limit, like two minutes or a count of ten, and stop checking once you've picked. Sometimes you'll pick the worse one. For lunch, that costs you one okay lunch.",
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one small decision to make quickly today.',
        options: [
          'Reply to one message without rewriting it',
          'Pick an outfit in one minute',
          'Choose a show and stick with it',
          'Buy the thing or let it go',
          'Say yes or no to one plan',
        ],
      },
      mission: 'At your next meal, choose what to eat before you count to ten.',
      carry: 'For small choices, two minutes is enough. Pick, then let it be.',
    },
    {
      title: 'The spotlight is smaller',
      opener:
        "If your tito asks at Sunday lunch whether you're working yet and you laugh a little too loudly, that moment can replay all afternoon. Today you find out how much attention people are actually paying.",
      idea: [
        'After something awkward, it can feel like everyone saw and everyone will remember. Psychologists call this the spotlight effect. Most people are busy with their own worries and pay us far less attention than we think.',
        "The moment you keep replaying has likely faded for the other person already, even if it hasn't for you.",
      ],
      practice: {
        kind: 'pick',
        prompt: 'Which one has been replaying for you? Tap it.',
        options: [
          'Something awkward I said',
          "A message they haven't answered",
          'A mistake at work or school',
          'How I looked',
          'Someone seemed annoyed',
        ],
        replies: [
          "An awkward line is usually gone from their head by the next topic. You're the one still replaying it.",
          'Seen with no reply usually means busy or out of data. If it matters, one follow-up tomorrow is fine.',
          "Whoever saw the mistake has likely seen plenty of others. You'll remember this one longer than they will.",
          'Most people are busy checking how they look, so whatever bothered you about yours probably went past them.',
          'Their mood probably came from their own day. If it still bugs you, ask them plainly.',
        ],
      },
      mission:
        'At your next meal with others, count how often the talk turns to you.',
      carry:
        'People think about you far less than you fear. Put the replay down when you catch it.',
    },
    {
      title: 'Screens that feed the loop',
      opener:
        'A message left on seen can turn into a dozen rereads of the chat before midnight, plus a few follow-ups typed and deleted. Today you set up your phone to make that harder.',
      idea: [
        'Phones make loops easy to feed. You reread an old chat to check your tone, or search a symptom at midnight. It feels like it will settle the worry, and it usually adds to it.',
        "Changing how your phone is set up works better than relying on willpower at 1 a.m. Choose one or two changes you'd actually keep this week.",
      ],
      practice: {
        kind: 'pick',
        prompt: "Pick the changes you'll try this week.",
        kit: 'setup',
        options: [
          'Phone charges outside my bedroom',
          'No rereading old chats',
          "No checking if someone's online",
          'One busy group chat on mute',
          'News once a day',
          'No searching symptoms',
          'A screen-free hour before bed',
          'Notifications off at night',
        ],
      },
      mission:
        'Find a socket outside your bedroom, or across the room, and leave your phone there tonight.',
      carry:
        'Before you reread or search, pause and ask: will this settle it, or feed it?',
    },
    {
      title: 'Empty your head before bed',
      opener:
        "If you lie in the dark going over tomorrow again and again so nothing gets forgotten, your head is doing a notebook's job. Tonight you hand that job to a note.",
      idea: [
        'Loops get loud at night. The house is quiet, and a tired brain makes every worry look bigger than it will at breakfast.',
        "A minute before bed, put each worry into a word or two, even with one tap. Once it's written down, there's less reason to keep going over it in the dark so you won't forget.",
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          "Tonight, name what's on your mind so it can wait until morning.",
      },
      mission:
        'Put a pen and paper by your bed. If a worry comes in the night, write one word and lie back down.',
      carry:
        'Worries look bigger at night. Write the word down and deal with it in the morning.',
    },
    {
      title: 'Things that pull you in',
      opener:
        "Is there something you could do for hours without once checking your phone, like strumming a guitar or a pickup game at the barangay court? Make a list of what pulls you in that far, so it's ready when a loop starts.",
      idea: [
        'A loop needs your attention to keep going. Things that take all of it, like cooking or fixing something, leave it less to run on. The best ones use your hands.',
        'Think of the last time you lost track of time in a good way. Whatever you were doing goes on your list for the next time a loop starts.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'What pulls you in so fully the loop goes quiet? Tap all that fit.',
        kit: 'swaps',
        options: [
          'Cooking',
          'Playing or singing music',
          'Drawing or writing',
          'A game',
          'Sports',
          'Fixing something',
          'Gardening',
          'Reading',
          'A walk with someone',
        ],
      },
      mission:
        'Spend 20 minutes today on one thing that pulls you in, with your phone in another room.',
      carry:
        'When a loop starts, reach for something that keeps your hands or mind busy.',
    },
    {
      title: 'A kinder voice',
      opener:
        "How do you talk to yourself after a rejection email, or a mistake at work? For a lot of people the voice in their head turns harsh fast. Today you pick the lines you'd want to hear instead.",
      idea: [
        '"Why can\'t I stop thinking about this?" sounds like a question. Inside a loop it works like a second worry stacked on the first. A calm line, the kind a friend would use to talk you down, helps more.',
        'Pick lines you would actually say. Short ones are easier to remember when your mind is busy.',
      ],
      practice: {
        kind: 'pick',
        prompt: "Pick the lines you'd like to hear when a loop starts.",
        kit: 'words',
        options: [
          "Going over it again won't fix it",
          'This can wait until worry time',
          'Good enough is good enough',
          "I can't know that yet, and that's alright",
          "Thoughts aren't facts",
          "Back to what's in front of me",
          "I've handled hard things before",
        ],
      },
      mission:
        'Write your favorite line on a small paper today and tuck it in your wallet.',
      carry:
        'When a loop starts today, say one of your lines to yourself, slowly.',
    },
    {
      title: 'Maybe, maybe not',
      opener:
        "After an interview or a medical test, the waiting can fill a whole evening with what-ifs. Today you practice a three-word answer that doesn't try to settle anything.",
      idea: [
        "A lot of overthinking is a search for certainty: that the exam went fine, that your friend isn't upset. Most of life can't be known for sure, so the search never ends.",
        'Answering a what-if with "maybe, maybe not" leaves the question open on purpose. It will feel unfinished. The urge to settle it is what keeps the loop running, so getting used to that feeling is the practice.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one way to practice living with not knowing today.',
        options: [
          'Answer a what-if with "maybe, maybe not"',
          'Let one question stay unanswered today',
          'Skip one search for an answer',
          'Make a plan without a backup plan',
          'Trust a decision I already made',
        ],
      },
      mission:
        'Keep your email and chats closed for one hour this evening, and do something with your hands.',
      carry:
        'When a what-if comes, answer: maybe, maybe not. Then go back to your day.',
    },
    {
      title: 'Talk it out, once',
      opener:
        '"But are you sure?" If you\'ve asked your ate or your best friend that three times about one decision, today you sort out who to talk to, and practice asking once.',
      idea: [
        'Saying a worry out loud to someone you trust can shrink it. Hearing it in your own voice, and hearing their view, brings it back to its real size.',
        'The catch is asking the same question over and over. Each answer brings a few minutes of relief, then the doubt is back and you ask again. Say it once, and let their answer stand.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Who could you talk to when a worry gets heavy? Tap all that fit.',
        kit: 'people',
        options: [
          'A friend',
          'A family member',
          'My partner',
          'A mentor or leader I trust',
          'A counselor',
          'A HopeBegins e-coach',
        ],
      },
      mission:
        'Tell one person you trust about a worry today, and ask your question only once.',
      carry: 'Ask once, and let their answer be enough.',
    },
    {
      title: 'Mistakes are allowed',
      opener:
        "Reading a message four times before you send it, then once more afterwards to hunt for typos, adds up over a day. Today you practice letting a small thing count as done before it's perfect.",
      idea: [
        'Perfectionism and overthinking go together. If every message and choice has to be perfect, your mind will check it again and again. The bar sits so high that nothing ever feels done.',
        'Practice by letting small things go out imperfect on purpose, and see what happens. Usually nothing does. After a few rounds, checking once starts to feel like enough.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one small imperfect thing to do today.',
        options: [
          'Post a photo without retaking it',
          'Leave one small thing undone on purpose',
          'Ask a question at work or school',
          "Share an idea before it's perfect",
          'Laugh at one small mistake',
        ],
      },
      mission:
        "Send one message or email today after reading it only once, and don't reopen it.",
      carry: 'Let one thing go out today after a single read.',
    },
    {
      title: 'What would you do with the time?',
      opener:
        "Overthinking takes more than sleep. It can take a whole Sunday lunch at your lola's, sitting there with half your mind somewhere else. This is the day to name what you want that time back for.",
      idea: [
        'Try adding up the hours loops took from you this week, lying awake or rereading chats. What would you do with even half of that back?',
        'Write your answer down. On a bad night, "I want to sleep" is easier to act on than "I should stop overthinking."',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Why do you want to step out of the loops? Tap all that fit.',
        kit: 'reasons',
        options: [
          'To sleep better',
          'To be present with the people I love',
          'To get things done',
          'To enjoy my free time',
          'To feel less weighed down',
          'To decide faster',
          'To be kinder to myself',
        ],
      },
      mission:
        'Put your top reason on a card next to where your phone charges at night.',
      carry:
        'When a loop pulls today, remember what you want the time back for.',
    },
    {
      title: 'Early signs',
      opener:
        'Before a loop takes over, your jaw might tighten, or your thumb might open the same email for the third time. Today you find the signs that tend to show up first for you.',
      idea: [
        "Loops build up. It might start with rereading one message, and an hour later you're replaying the whole week. Stepping out is much easier in the first few minutes.",
        'Some early signs are things you do, like checking again. Some are in your body, like a tight jaw. Pick the ones that tend to show up first for you.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'What tells you a loop is starting? Tap all that fit.',
        kit: 'signs',
        options: [
          'Rereading messages',
          'Replaying a talk in my head',
          "Can't fall asleep",
          'Asking the same question again',
          'Checking things over and over',
          'Putting off decisions',
          'Tense jaw or shoulders',
          'Scrolling without really seeing',
        ],
      },
      mission:
        'At lunch and at dinner today, stop for ten seconds and check for your early signs.',
      carry:
        "When you spot an early sign today, step out then, while it's still small.",
    },
    {
      title: 'Your plan',
      opener:
        "On a night when you're tired or waiting on news, a loop can still start at 2 a.m. For 20 days you've been picking what helps you step out. Today those picks become one plan you can open when it does.",
      idea: [
        'You will probably still overthink sometimes, and some nights the loop will win. What you have now is a few things to try when it starts, like naming the loop or saving it for worry time.',
        "Your plan below is built from your picks. When a loop comes back, open it and try the first thing that fits. If you've forgotten how a tool works, you can reopen any of the 21 days.",
      ],
      practice: {
        kind: 'plan',
        prompt: 'Here is the plan you built from your picks over 21 days.',
      },
      mission:
        "Copy the lines from your plan that you'd need at 2 a.m., and tape them near your bed.",
      carry:
        'When the next loop starts, open your plan and try the first thing on it.',
    },
  ],
};
