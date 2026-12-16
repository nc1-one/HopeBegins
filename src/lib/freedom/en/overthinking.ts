import type { FreedomPathContent } from '../types';

export const OVERTHINKING_EN: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'How to stop overthinking: a free 21-day path | HopeBegins',
  metaDescription:
    'A free 21-day plan to stop overthinking. A few minutes a day of CBT practice you do by tapping, to step out of worry and replaying on your phone.',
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
    "This path is for when your mind won't let go: replaying a conversation, going over a mistake, or running through what could go wrong tomorrow. Overthinking feels like solving the problem. Most of the time it only keeps you awake and tired.",
    'Each of the 21 days takes about five minutes: one short idea from CBT, one practice you do by tapping, and a line to carry into your day. On day 21, your picks come together as your own plan. Missed a day? Pick up where you left off. Nothing resets.',
  ],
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
      idea: [
        "Overthinking feels like you're working something out. You go over it again, sure the answer is one more thought away. Then an hour has passed and you're right where you started.",
        'It usually comes in two kinds. Rumination replays the past: what you said, what you should have done. Worry rehearses the future: what if it goes wrong. Both go round and round and never get anywhere. Spotting the loop is the first step out.',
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
      carry:
        'Today, notice when your mind starts going round. Noticing is enough for now.',
    },
    {
      title: 'When it starts',
      idea: [
        "Loops tend to show up at the same times. For many people it's lying in bed with the lights off. For others it's right after a conversation, on the long commute home, or alone with a phone in hand.",
        "Knowing your times gives you a head start. Instead of being caught off guard, you can expect the loop and have something ready. Over the next days, you'll build that plan.",
      ],
      practice: {
        kind: 'pick',
        prompt: 'When do loops usually start for you? Tap all that fit.',
        kit: 'times',
        options: [
          'Lying in bed',
          'After talking to someone',
          "When I'm alone",
          'While scrolling',
          'In the shower',
          'On the commute',
          'After a mistake',
          "When I'm tired",
        ],
      },
      carry:
        "Watch for your loop times today. When one comes, you'll know it for what it is.",
    },
    {
      title: 'Name it',
      idea: [
        'Inside a loop, the thought feels like the whole world. Naming it changes that a little. A quiet "There\'s the loop again" makes you the person noticing the thought, instead of the person caught in it.',
        'Therapists call this labeling. The thought may stay for a while. Naming it gives you a small gap, and in that gap you can choose what to do next.',
      ],
      practice: {
        kind: 'try',
        prompt: "Pick one to try today, then tick it when it's done.",
        options: [
          'Say "There\'s the loop" in my head',
          'Name the topic in three words',
          'Put a hand on my chest and breathe once',
          'Count the loops I notice today',
        ],
      },
      carry:
        "There's the loop again. Name it, then go back to what you were doing.",
    },
    {
      title: 'Can I do something now?',
      idea: [
        "Some worry is useful. If you have an exam on Friday, worry can push you to study tonight. That's a problem you can act on. Other worries give you nothing to do: what a friend meant by a short reply, or what might happen next year.",
        "Sorting the two helps. Worry you can act on becomes a step. Worry you can't act on gets a different answer: let it be for now, and come back to your day.",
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
          'Then pick the smallest step you can take, and do it today.',
          'Write it down with a day and time, and let it wait until then.',
          'Practice letting it be, and put your energy where you can make a difference.',
          "Decide when you'll know more, and park the worry until then.",
        ],
      },
      carry:
        'Ask once: can I do something about this now? If yes, do it. If not, set it down.',
    },
    {
      title: 'Step back from a thought',
      idea: [
        'Some thoughts grab you like a hook: "I embarrassed myself." "They\'re angry with me." The more you argue with them, the tighter they hold.',
        "There's another way. You can notice a thought as a thought, the way you'd notice a jeepney passing on the road. Adding \"I'm having the thought that\" in front of it puts a little space between you and the words. The thought can stay while you get on with your day.",
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          "Pick a thought that's been hooking you, and step back from it.",
      },
      carry:
        'Today, when a thought grabs you, notice it as a thought and carry on.',
    },
    {
      title: 'Worry has an appointment',
      idea: [
        'Telling yourself to stop worrying rarely works. Giving worry a set time works better. Choose 15 minutes at the same time each day, maybe after merienda, and save your worries for then.',
        'When a worry pops up during the day, note it and tell it, "Later." Many worries feel smaller by the time their slot comes. Some have already sorted themselves out.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          "Save what's on your mind for worry time, or start your worry time now.",
      },
      carry: 'When a worry comes today, tell it: later, at worry time.',
    },
    {
      title: 'Out of your head',
      idea: [
        'Overthinking lives in the past or the future. Your senses only work in the present. When you notice what you can see, hear and feel right now, the loop loses some of its grip.',
        "That's why grounding helps. Notice a few things around you: the hum of the electric fan, your feet on the floor, the smell of rice cooking. It's hard to replay yesterday while you're busy noticing today.",
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt: 'Use your five senses to come back to where you are.',
      },
      carry:
        "When you're stuck in your head, look around and name three things you can see.",
    },
    {
      title: 'Is it true?',
      idea: [
        'Loops often run on thoughts that feel true and never get checked. "I ruined everything." "They think I\'m annoying." These are thinking traps, like jumping to conclusions or expecting the worst.',
        'Checking a thought means looking at the evidence the way a fair friend would. You are looking for a more balanced thought you can believe, even a little. Over time, the old thought gets quieter.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt: 'Pick the loudest thought today and check how true it is.',
      },
      carry:
        'A thought that feels true still deserves a check. Ask: what would I tell a friend?',
    },
    {
      title: 'Act instead of analyze',
      idea: [
        "When you're stuck in your head, more thinking rarely gets you out. Doing something does. A small action, like washing the dishes or sending that one email, pulls your attention into your hands and into the present.",
        'Action also gives you new information. A task you dread often shrinks once you start it. Pick something you can finish in ten minutes, and let the doing break the loop.',
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt:
          'Choose one small thing and do it, instead of thinking about it.',
      },
      carry:
        'When you catch yourself analyzing, do one small thing with your hands.',
    },
    {
      title: 'Good enough decisions',
      idea: [
        'Overthinking can turn choosing what to eat into a half-hour job. Comparing every option feels careful. Past a point, it only adds stress, and for small choices the options are usually close anyway.',
        'Try giving small decisions a two-minute limit. Pick, then stop checking. Good enough is a real choice, and it saves your energy for the decisions that matter more.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one small decision to make quickly today.',
        options: [
          'Pick what to eat in two minutes',
          'Reply to one message without rewriting it',
          'Choose a show and stick with it',
          'Buy the thing or let it go',
          'Say yes or no to one plan today',
        ],
      },
      carry: 'For small choices, two minutes is enough. Pick, then let it be.',
    },
    {
      title: 'The spotlight is smaller',
      idea: [
        'After something awkward, it can feel like everyone saw and everyone remembers. Psychologists call this the spotlight effect. In real life, people are busy with their own worries, and they notice and remember far less about us than we think.',
        "That moment you've replayed again and again? The other person has probably forgotten it already. Knowing this can help you put the replay down.",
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
          'Most people barely notice an awkward line, and they have likely moved on already.',
          'A slow reply usually says more about their busy day than about you.',
          'People notice your mistakes much less than you do, and everyone makes them.',
          'Most people are busy thinking about how they look, so they likely missed what you noticed.',
          'Their mood probably came from their own day, and if it still bugs you, you can ask them kindly.',
        ],
      },
      carry:
        'People think about you much less than you fear. You can put the replay down.',
    },
    {
      title: 'Screens that feed the loop',
      idea: [
        'Phones are good at feeding loops. You reread an old chat to check your tone. You search a symptom at midnight. You scroll the news until your chest feels tight. Each one promises to settle the worry, and each one usually adds fuel.',
        'Small changes to how your phone is set up can stop a loop before it starts. Choose one or two that feel doable this week.',
      ],
      practice: {
        kind: 'pick',
        prompt: "Pick the changes you'll try this week.",
        kit: 'setup',
        options: [
          'Phone charges outside my bedroom',
          'No rereading old chats',
          'One busy group chat on mute',
          'News once a day',
          'No searching symptoms',
          'A screen-free hour before bed',
          'Notifications off at night',
        ],
      },
      carry:
        'Before you reread or search, pause and ask: will this settle it, or feed it?',
    },
    {
      title: 'Empty your head before bed',
      idea: [
        'Night is when loops get loud. The house is quiet, nothing distracts you, and a tired brain makes every worry look bigger.',
        "Before bed, take a minute to name what's on your mind. Putting a worry into words, even with one tap, tells your brain it won't be forgotten. Then it can wait until morning, when you're rested and better able to deal with it.",
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          "Tonight, name what's on your mind so it can wait until morning.",
      },
      carry:
        'Worries look bigger at night. Name them, set them aside, and meet them in the morning.',
    },
    {
      title: 'Things that pull you in',
      idea: [
        'Telling your mind to stop thinking rarely works. Giving it somewhere better to be works much better. Activities that fully absorb you, like cooking, playing a sport or fixing something, leave little room for the loop.',
        'The best ones use your hands, your body or your focus. Think of times you lost track of time in a good way. Those are the things that pull you out. Keep a few ready for when a loop starts.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'What pulls you in so fully the loop goes quiet? Tap all that fit.',
        kit: 'swaps',
        options: [
          'Cooking',
          'Music',
          'Drawing or writing',
          'A game',
          'Sports',
          'Fixing something',
          'Gardening',
          'Reading',
          'A walk with someone',
        ],
      },
      carry:
        'When a loop starts, reach for something that keeps your hands or mind busy.',
    },
    {
      title: 'A kinder voice',
      idea: [
        'How you talk to yourself in a loop matters. "Why can\'t I stop thinking about this?" only stacks a second worry on top of the first. A calm, kind line works better, the way a good friend would talk you down.',
        'Pick a few lines that sound like something you could really say to yourself. Short ones work best, because they come back to you when your mind is busy.',
      ],
      practice: {
        kind: 'pick',
        prompt: "Pick the lines you'd like to hear when a loop starts.",
        kit: 'words',
        options: [
          "I'm thinking about it, I'm not solving it",
          'This can wait until worry time',
          'Good enough is good enough',
          "I can't know that yet, and that's alright",
          "Thoughts aren't facts",
          "Back to what's in front of me",
          "I've handled hard things before",
        ],
      },
      carry:
        'When a loop starts today, say one of your lines to yourself, slowly.',
    },
    {
      title: 'Maybe, maybe not',
      idea: [
        "A lot of overthinking is a search for certainty. You want to know for sure that the exam went fine, that your friend isn't upset, that nothing bad will happen. Most of life can't be known for sure, so the search never ends.",
        'Answering a what-if with "maybe, maybe not" is a way to practice living with not knowing. Each time you let a question stay open, it gets a little easier, and the loop has less to feed on.',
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
      carry:
        'When a what-if comes, answer: maybe, maybe not. Then go back to your day.',
    },
    {
      title: 'Talk it out, once',
      idea: [
        'Saying a worry out loud to someone you trust can shrink it. Hearing it in your own voice, and hearing their view, often brings it back to its real size.',
        'There\'s a catch. Asking the same question again and again, like "Are you sure you\'re okay with me?", feeds the loop. The relief lasts a few minutes, then the doubt comes back. Share it once, listen, and let their answer stand.',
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
      carry:
        'Share a worry once with someone you trust, then let their answer be enough.',
    },
    {
      title: 'Mistakes are allowed',
      idea: [
        'Perfectionism and overthinking go together. If every message, task and choice has to be perfect, your mind will check it again and again. The bar sits so high that nothing ever feels done.',
        'The way out is practice. Let small things be imperfect on purpose, and watch what happens. Usually nothing bad does, and your mind learns that good enough is safe.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one small imperfect thing to do today.',
        options: [
          'Send something without the last check',
          'Leave one small thing undone on purpose',
          'Ask a question at work or school',
          "Share an idea before it's perfect",
          'Laugh at one small mistake',
        ],
      },
      carry: 'Done is better than perfect. Let one thing be good enough today.',
    },
    {
      title: 'What would you do with the time?',
      idea: [
        'Think about the hours that go into loops each week: lying awake, rereading chats, running through what-ifs. Now picture getting some of that time back. What would you do with it?',
        'Knowing why you are doing this keeps you going on hard days. When a loop pulls at you, remembering "I want to sleep better" or "I want to be present with my family" makes stepping out worth it.',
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
          'To feel lighter',
          'To decide faster',
          'To be kinder to myself',
        ],
      },
      carry:
        'Keep your reason close today. It makes stepping out worth the effort.',
    },
    {
      title: 'Early signs',
      idea: [
        "Loops rarely start at full speed. They build. First you reread a message, then your shoulders tighten, then it's past midnight and you're still awake. If you catch the early signs, you can step out while it's still easy.",
        'Your signs are your own. Some are things you do, like checking again. Some are in your body, like a tight jaw. Pick the ones you tend to notice first.',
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
      carry:
        "When you spot an early sign today, step out then, while it's still small.",
    },
    {
      title: 'Your plan',
      idea: [
        "Look back at the last three weeks. You've learned to spot your loops, name them, check them, give worry its own time, and pull yourself back to the present. That's a lot of practice.",
        'Loops will still come sometimes. A busy mind does that. Now you know how to step out. Keep your plan close, and come back to any day whenever you need it.',
      ],
      practice: {
        kind: 'plan',
        prompt: 'Here is the plan you built from your picks. Keep it close.',
      },
      carry: 'Loops will come. Now you know how to step out of them.',
    },
  ],
};
