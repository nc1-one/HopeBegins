import type { FreedomPathContent } from '../types';

export const ANXIETY_EN: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Freedom from anxiety: a free 21-day path | HopeBegins',
  metaDescription:
    'A free 21-day path for anxiety. A few minutes a day: slow breathing, checking worried thoughts and small steps toward what you avoid.',
  keywords: [
    'how to stop anxiety',
    'how to calm anxiety',
    'anxiety self help',
    'anxiety exercises',
    'CBT for anxiety',
    'how to deal with anxiety',
    'what to do during a panic attack',
  ],
  intro: [
    'This path is for you if worry, a racing heart or a tight chest keeps getting in the way of your day. Over 21 days you learn how anxiety works in your body and mind, and you practice the skills that turn it down: slow breathing, checking worried thoughts, and small steps toward the things you avoid.',
    'Each day takes about five minutes: one short idea, one practice you do by tapping, and one line to take with you. Your progress stays on this phone. If you miss a day, pick up where you left off. Nothing resets.',
  ],
  sos: {
    label: 'Anxious right now?',
    note: 'Two minutes of slow breathing',
    tool: 'breathe',
  },
  wins: { one: '{n} wave calmed', many: '{n} waves calmed' },
  kit: {
    reasons: "Why I'm doing this",
    signs: 'How anxiety shows up in my body',
    triggers: 'When it tends to show up',
    tools: 'What calms me fastest',
    words: 'What I tell myself',
    habits: 'Daily habits that help',
    steps: 'Small steps toward what I avoid',
    people: 'Who I can reach',
  },
  help: {
    title: 'When to get more help',
    text: [
      'Talk to a doctor or a mental health professional if anxiety has kept you from work, school, sleep or seeing people for a few weeks, or if you have panic attacks. If you have new symptoms in your body, such as chest pain or trouble breathing, see a doctor first to rule out a physical cause.',
      'Therapy works well for anxiety. CBT, the approach behind this path, is one of the most tested treatments, and a counselor or psychologist can shape it to fit your life. Asking for help is a sensible, strong step.',
      'If you are thinking about ending your life, call a crisis line now. Talking to someone right away can help you get through the next hour.',
    ],
  },
  days: [
    {
      title: 'Your alarm system',
      idea: [
        "Anxiety is your body's alarm. When your brain senses danger, it speeds up your heart, tightens your muscles and quickens your breathing, so you are ready to run or fight. That alarm exists to protect you.",
        'Sometimes it goes off when there is no fire: before an exam, after a message in the group chat, at 2 in the morning. Nothing is broken in you. The alarm is set too sensitive, and you can learn to turn it down.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'How does anxiety show up in your body? Tap all that fit.',
        options: [
          'Racing heart',
          'Tight chest',
          'Short, quick breaths',
          'Upset stomach',
          'Shaky hands',
          'Tense shoulders',
          'Sweating',
          "Can't sit still",
          'Racing thoughts',
        ],
      },
      carry:
        'When your heart races today, name it: this is my alarm going off.',
    },
    {
      title: 'Breathe out longer',
      idea: [
        'When the alarm goes off, your breathing gets fast and shallow. You can use your breath to send a message back. A slow, long breath out tells your body it is safe, and your heart starts to slow down.',
        'Breathing is one of the few parts of the alarm you can control on purpose. Breathe in for about four counts, then out for six. Try it for two minutes, on the jeepney or at your desk, and notice what changes.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Try two minutes of slow breathing now. Let each breath out be longer than the breath in.',
      },
      carry:
        'Before a hard moment today, take three slow breaths with a long breath out.',
    },
    {
      title: 'When it shows up',
      idea: [
        'Anxiety often follows patterns. It might rise on Sunday night before the work week, when a bill arrives, or when you scroll in bed. Many people feel it most when they are tired or hungry.',
        'Knowing your patterns helps in two ways. You are less surprised when it comes, and you can get ready: breathe before the meeting, or put the phone away before bed. If it seems to come out of nowhere, that is useful to know too.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'When does anxiety tend to show up for you? Tap all that fit.',
        options: [
          'Work or school',
          'Money',
          'My health',
          'What people think of me',
          'Family',
          'Thinking about the future',
          'At night',
          'News and social media',
          'Out of nowhere',
        ],
      },
      carry:
        'If anxiety rises today, notice what was happening just before. That is useful information.',
    },
    {
      title: 'Back to right now',
      idea: [
        "Anxiety lives in the future. It keeps asking what if: what if I fail, what if they're angry, what if something bad happens. Your mind runs ahead to a moment that has not come yet, and your body reacts as if it is already here.",
        'Your senses only work in the present. When you notice what you can see, hear and touch right now, your attention comes back to where you are, and the alarm has less to feed on.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Use your five senses to come back to right now. Take it slowly.',
      },
      carry:
        'When your mind runs ahead today, name one thing you can see and one you can hear.',
    },
    {
      title: 'It rises and falls',
      idea: [
        'Anxiety comes in waves. It rises, peaks and then falls, usually within minutes, when you let it pass. Fighting it or running from it tends to keep the wave going longer.',
        'Most of us have habits that bring quick relief when the wave rises. They help for a moment, then teach the brain that the feeling was dangerous, so it comes back stronger. Today, look at what you usually do.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'What do you usually do when the wave rises? Tap one to see what it does.',
        options: [
          'Leave or avoid the situation',
          'Check my phone',
          "Ask someone if it's okay",
          'Go over it again and again',
          'Push the feeling down',
          'Scroll to forget',
          'Keep myself busy',
        ],
        replies: [
          'Leaving brings quick relief and makes the next time feel harder; try staying one more minute and watch the wave come down.',
          'Checking your phone pulls your mind away for a moment, then the worry comes back; try three slow breaths before you reach for it.',
          'Asking if everything is okay calms you for a while, and soon you need to ask again; try waiting ten minutes and see if the feeling eases by itself.',
          'Going over it feels like solving the problem, though it usually keeps the alarm ringing; try writing the worry down and coming back to it later.',
          'Pushing the feeling away works for a moment, then it tends to bounce back stronger; try naming it instead: this is anxiety, and it will pass.',
          'Scrolling numbs the feeling for a while and often adds new worries; try a two-minute walk or a glass of water instead.',
          'Staying busy helps for a while, and the worry often waits for you in the quiet; try pausing for one minute to let the feeling rise and fall.',
        ],
      },
      carry: 'If a wave comes today, let it rise and watch it fall on its own.',
    },
    {
      title: 'Catch the what-ifs',
      idea: [
        'Your thoughts and your alarm feed each other. A thought like "What if I mess this up?" makes your heart beat faster, and a faster heart makes the thought feel more true.',
        'Thoughts are guesses, and you can check them the way a good friend would. How likely is this, really? What would you say to a friend who thought it? Even a small step back loosens the hold a thought has on you.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Pick the loudest worried thought today and check it, one tap at a time.',
      },
      carry:
        'When a what-if shows up today, ask: what is more likely to happen?',
    },
    {
      title: 'Thinking traps',
      idea: [
        'When we are anxious, the mind falls into the same few traps again and again. It expects the worst, guesses what others think, or sees only two choices. Everyone does this, more so when tired or stressed.',
        'Naming the trap is a quick way out. Once you can say "that\'s mind reading", the thought feels less like a fact and more like a habit of the mind. Then you can ask it one good question.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Which traps sound familiar? Tap one to see how to catch it.',
        options: [
          'Expecting the worst',
          'Guessing the future',
          'Mind reading',
          'All or nothing',
          'Should and must',
          'Taking it personally',
        ],
        replies: [
          'You jump to the worst outcome, like one mistake at work meaning you will lose your job; ask yourself: what is most likely, and could I cope if it happened?',
          'You feel sure something will go badly before it has happened; ask yourself: how often have my worried guesses come true?',
          'You feel sure you know what others think of you, usually the worst; ask yourself: what do I actually know, and what am I guessing?',
          'You see things as total success or total failure, with nothing in between; ask yourself: what would the middle ground look like?',
          'You hold yourself to strict rules like "I must never make mistakes"; ask yourself: would I ask this of a friend?',
          "You blame yourself for things with many causes, like a friend's bad mood; ask yourself: what else could explain this?",
        ],
      },
      carry: 'Catch one thinking trap today. Naming it is enough.',
    },
    {
      title: 'Give worry a time',
      idea: [
        'Trying to stop worrying rarely works. Worry time is a different approach: you save your worries for a set time each day, about 15 minutes, at the same hour.',
        'When a worry shows up, write it down and tell yourself, "Later." In your worry time, ask of each one: can I do something about this? Many worries feel smaller by then, and the rest of your day gets lighter.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          "Save today's worries for later, then sit down with them in your worry time.",
      },
      carry: 'When a worry comes today, tell it: later, at my worry time.',
    },
    {
      title: "Your body's basics",
      idea: [
        'How you treat your body changes how anxious you feel. Coffee and energy drinks speed up your heart, which can feel a lot like anxiety. Poor sleep makes the alarm more sensitive. Skipping meals can leave you shaky and on edge.',
        'Alcohol may calm you for an evening, then often makes anxiety worse the next day. Small changes here are often the easiest place to start, and they help every other skill on this path work better.',
      ],
      practice: {
        kind: 'pick',
        kit: 'habits',
        prompt:
          'Which small changes could you try this week? Tap any that fit.',
        options: [
          'Less coffee after lunch',
          'A regular bedtime',
          'Proper meals, breakfast included',
          'A short walk every day',
          'Less alcohol',
          'Phone down an hour before bed',
          'More water through the day',
        ],
      },
      carry:
        'Pick one body basic for today, like a proper lunch or an earlier night.',
    },
    {
      title: 'Move it out',
      idea: [
        'Anxiety fills your body with energy for running or fighting. When you sit still with it, that energy has nowhere to go, so it buzzes around as tension and restless thoughts.',
        'Moving your body uses up some of that energy and helps you settle afterwards. Any movement counts: a brisk walk, a few stretches, or one song to dance to in your room.',
      ],
      practice: {
        kind: 'try',
        prompt: "Pick one way to move today, then tick it when it's done.",
        options: [
          'Walk for 10 minutes',
          'Stretch for 5 minutes',
          'Dance to one song',
          'Take the stairs',
          'Do jumping jacks for one minute',
          'Clean one room, fast',
        ],
      },
      carry:
        'When anxiety buzzes in your body today, move. Even a short walk helps.',
    },
    {
      title: "What you've been avoiding",
      idea: [
        'When something makes us anxious, we avoid it. We skip the call, leave the message unread, put off seeing the doctor. Avoiding brings relief right away, and that relief feels like proof it was the right move.',
        'The catch is that your brain never gets to learn the thing was manageable. So the fear stays big, and over time the list of things you avoid grows longer. Seeing what you avoid is the first step to taking that space back.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'What have you been avoiding lately? Tap all that fit. Today is only for noticing.',
        options: [
          'A call or message',
          'A place',
          'A conversation',
          'A task or deadline',
          'Seeing a doctor',
          'Going out with people',
          'Speaking up',
        ],
      },
      carry:
        'Notice one moment today when you want to avoid something. Noticing is the first step.',
    },
    {
      title: 'A ladder of small steps',
      idea: [
        'The way out of avoidance is to face things in small steps, smallest first. Each step should feel a little uncomfortable and still doable, like the first rung of a ladder.',
        'When you stay with a step until the anxiety eases, your brain learns that you can handle it. That step gets easier, and the next one starts to feel possible. This is how fear gets smaller, one rung at a time.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Which small steps could you take? Tap the ones that feel hard yet possible.',
        options: [
          "Send the message I've put off",
          'Make a two-minute call',
          'Walk to the place and back',
          'Start the task for five minutes',
          'Say one thing in a group',
          'Book the appointment',
          'Sit with the feeling for two minutes',
        ],
      },
      carry:
        'Choose the smallest step on your list. Small is the right size to start.',
    },
    {
      title: 'Take one step',
      idea: [
        'Today you take one step from your ladder. Expect the anxiety to rise as you start. That is normal, and it means you are doing the practice right.',
        'Stay with it if you can, and watch what happens. The feeling rises, peaks, then slowly falls. Each time you see that, your brain learns that you were safe and that you can cope. That is how the alarm learns to quiet down. If it ever feels like too much, stop, breathe slowly, and pick a smaller step next time.',
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick how you will take your step today, then tick it when it's done.",
        options: [
          'Do the smallest step on my list',
          'Do it for just two minutes',
          'Do it with someone beside me',
          'Do it, then rate my anxiety out of 10',
        ],
      },
      carry:
        'Anxiety rising during your step means you are practicing. Stay, and let it fall.',
    },
    {
      title: 'Drop one safety habit',
      idea: [
        'Safety habits are small things we do to feel less anxious: asking for reassurance, checking again, rereading a message five times, preparing far more than needed. They bring comfort for a moment.',
        'Over time they keep the alarm sensitive, because your brain decides the habit is what saved you. Dropping one, even a little, shows your brain that you were okay without it. If checking or asking takes up hours of your day, a counselor can guide you through this.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one safety habit to drop today, just a little.',
        options: [
          'Ask for reassurance one time less',
          'Check once, then stop',
          'Send a message without rereading it',
          'Stay five minutes longer before leaving',
          'Leave the extra prep undone',
        ],
      },
      carry:
        'When the urge to check comes today, wait a little. The feeling passes without it.',
    },
    {
      title: 'Talk to yourself like a friend',
      idea: [
        'Anxious moments often come with a harsh inner voice: "What\'s wrong with you? Pull yourself together." That voice adds fear on top of fear and makes the alarm louder.',
        'Try talking to yourself the way a good friend would. Calm, kind words help your body settle, and they are easier to reach for when you choose them ahead of time. Pick a few that feel true to you.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Which words would help you in an anxious moment? Tap the ones that feel true.',
        options: [
          'This is anxiety. It will pass.',
          "I've gotten through this before.",
          'I can feel this and still do what matters.',
          'One thing at a time.',
          'My body is trying to protect me.',
          'I can handle not knowing yet.',
          'I can take one more slow breath.',
        ],
      },
      carry:
        'When anxiety speaks harshly today, answer with one of your kind words.',
    },
    {
      title: 'Living with not knowing',
      idea: [
        'Much of anxiety is a hunger for certainty. We search, check and ask until we feel sure. But no one can be fully sure about health, people or the future, so the search never ends.',
        'Living with not knowing is a skill, and it grows with practice. Small, everyday chances to not know, like waiting an hour for a reply, make the bigger unknowns easier to carry.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one small way to practice not knowing today.',
        options: [
          'Decide something small without researching it',
          'Send a message, then put the phone away',
          'Leave one plan open',
          'Wait an hour before checking',
          'Answer one what-if with "maybe"',
        ],
      },
      carry:
        'When a what-if asks for an answer today, try saying: maybe. Then carry on.',
    },
    {
      title: 'One minute of now',
      idea: [
        'Anxiety pulls your attention into the future. Mindfulness is the practice of bringing it back, gently, to what you are doing right now. You can build it in tiny moments during an ordinary day.',
        'A slow sip of something warm. The feel of your feet on the way to the jeepney stop. Warm water on your hands. One minute of full attention gives your mind a short rest from the what-ifs.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pick one everyday moment to do slowly today, with your full attention.',
        options: [
          'Drink something slowly',
          'Listen for five sounds',
          'Eat one bite slowly',
          'Feel my feet as I walk',
          'Wash my hands slowly',
        ],
      },
      carry:
        'Give one ordinary minute your full attention today. When your mind wanders, gently come back.',
    },
    {
      title: 'Let someone in',
      idea: [
        "Anxiety likes to keep you quiet. You may worry about being a burden, or think others won't understand. Keeping it all inside often makes it feel bigger than it is.",
        'Telling one person you trust can bring real relief, and it means someone can check on you on hard days. You can start small: "I\'ve been anxious lately." That one sentence is enough to begin.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Who could you reach out to? Tap anyone who comes to mind.',
        options: [
          'A friend',
          'A family member',
          'My partner',
          'A co-worker or classmate',
          'A mentor or leader I trust',
          'A counselor',
          'A HopeBegins e-coach',
        ],
      },
      carry:
        'Send one message today to someone on your list. A simple hello counts.',
    },
    {
      title: 'What anxiety has cost you',
      idea: [
        "Anxiety takes things from us quietly: a party skipped, a chance let go, sleep lost to what-ifs. It's easy to stop noticing what you have given up.",
        'Knowing what matters to you gives you a reason to do the hard things on this path. When a step feels scary, remembering why you are doing it helps you take it anyway.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'What do you want back from anxiety? Tap all that matter to you.',
        options: [
          'Time with people I love',
          'Better sleep',
          'Doing well at work or school',
          'Trying new things',
          'Enjoying the moment',
          'My health',
          'Feeling like myself again',
        ],
      },
      carry:
        "Remember one reason you're doing this. Let it help you through one hard moment today.",
    },
    {
      title: 'What works for you',
      idea: [
        "Over these weeks you have tried many tools. Some probably helped more than others. That is normal: everyone's alarm calms down in its own way.",
        'Knowing your best tools means you can reach for them fast when anxiety rises, instead of searching while your heart races. Pick the ones that helped, even a little. They go into your plan tomorrow.',
      ],
      practice: {
        kind: 'pick',
        kit: 'tools',
        prompt:
          'Which tools helped you most? Tap the ones you want in your plan.',
        options: [
          'Slow breathing',
          '5-4-3-2-1 with my senses',
          'Worry time',
          'Checking my thoughts',
          'A walk',
          'Talking to someone',
          'My kind words',
          'A quiet moment',
        ],
      },
      carry:
        'Use one of your best tools today while you feel calm. Practice on calm days makes hard days easier.',
    },
    {
      title: 'Your plan',
      idea: [
        'Look back at day one. Since then you have learned how your alarm works, how to calm your body, how to check a worried thought, and how to face what you avoid in small steps.',
        'Anxiety may visit again. That is part of being human. The difference now is that you have a plan, made from your own picks. Keep using it, and come back to any day whenever you want a reminder.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is your plan, built from your picks. Come back to it whenever anxiety rises.',
      },
      carry:
        'When anxiety visits again, open your plan and use one tool. You know how.',
    },
  ],
};
