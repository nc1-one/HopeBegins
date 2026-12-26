import type { FreedomPathContent } from '../types';

export const ANXIETY_EN: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Freedom from anxiety: a free 21-day path | HopeBegins',
  metaDescription:
    'A free 21-day path for anxiety. A few minutes a day: slow breathing, checking worried thoughts and facing what you avoid, one step at a time.',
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
    'This path is for you if anxiety keeps getting in the way of your day, from the tight chest before work to the invites you keep turning down. Over 21 days you learn how anxiety works in your body and your thoughts, and you practice the skills that turn it down, starting with slow breathing and ending with facing what you avoid, easiest first.',
    'Each day takes a few minutes. It opens with a line about your own day, then gives you one idea, one practice you do by tapping, and one mission for later, off the phone. A daily check-in asks if you did one brave thing, like a step toward something anxiety says to avoid, or using a tool instead of escaping. Each yes adds to a total that never goes down. If you miss a day or anxiety wins one, nothing resets, and your answers stay on your phone.',
  ],
  marker: {
    ask: 'Did one brave thing today?',
    yes: 'I did one brave thing today',
    hard: 'Anxiety won today',
    yesReply:
      'That counts. Every brave thing, even a small one, teaches your alarm that you can cope. Well done today.',
    hardReply:
      'Thanks for telling the truth. Think about where anxiety won today, and tomorrow try a smaller piece of it. Right now, two minutes of slow breathing will help. Your brave days stay where they are.',
    count: { one: '{n} brave day', many: '{n} brave days' },
  },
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
    steps: 'Steps toward what I avoid',
    people: 'Who I can reach',
  },
  help: {
    title: 'When to get more help',
    text: [
      'Talk to a doctor or a mental health professional if anxiety has kept you from work, school, sleep or seeing people for a few weeks, or if you have panic attacks. If you have new symptoms in your body, such as chest pain or trouble breathing, see a doctor first to rule out a physical cause.',
      "Therapy works well for anxiety. CBT, the approach behind this path, is one of the most tested treatments, and a counselor or psychologist can shape it to fit your life. If you've been putting off booking a session, that can be one of the steps you take on this path.",
      'If you are thinking about ending your life, call a crisis line now. Talking to someone right away can help you get through the next hour.',
    ],
  },
  days: [
    {
      title: 'Your alarm system',
      opener:
        'When your heart pounds before a meeting or your chest tightens in a jeepney stuck in traffic, it can feel like something is wrong with you. Today you learn what your body is actually doing, and tap where you feel it.',
      idea: [
        "Anxiety is your body's alarm. When your brain senses danger, it speeds up your heart and your breathing so you can run or fight. That helps when the danger is real.",
        'The trouble is that yours also goes off at 2 a.m., or when your manager says your name. Nothing is broken in you. The alarm is set too sensitive, and the next 20 days are about turning it down.',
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
      mission:
        'Each time your chest tightens today, say quietly to yourself: this is my alarm.',
      carry: 'A loud alarm does not always mean a fire.',
    },
    {
      title: 'Breathe out longer',
      opener:
        'On a packed MRT stuck between stations, or in a waiting room before your name is called, your breathing can go short and quick before you notice. Today you learn a way to slow it down that nobody around you can see.',
      idea: [
        'When the alarm goes off, your breathing gets fast and shallow. A slow, long breath out sends a message back that you are safe, and your heart starts to slow down.',
        'Breathing is the one part of the alarm you can control on purpose. Breathe in for about four counts and out for six. Two minutes of it usually turns the alarm down a notch, on the MRT or at your desk.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Try two minutes of slow breathing now, with each breath out longer than the breath in.',
      },
      mission:
        'On your commute today, breathe in for 4 and out for 6, five times.',
      carry:
        'Before a hard moment today, take three slow breaths with a long breath out.',
    },
    {
      title: 'When it shows up',
      opener:
        "Does the dread show up on Sunday night, in bed after the long lunch at Lola's, with Monday getting closer? Tap the times it tends to come for you, and they go into the plan you build on day 21.",
      idea: [
        "Anxiety often keeps a schedule. For a lot of people it rises on Sunday night or the day a bill arrives, and it gets worse when they're tired or hungry.",
        'Once you know your hours, you can plan around them: breathe before the meeting, charge the phone outside the bedroom. If yours seems to come from nowhere, tap that too, and look again in a week.',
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
      mission:
        'Before bed, write one line about when anxiety showed up today and what came just before it.',
      carry:
        'If anxiety rises today, check the time and what you were doing just before.',
    },
    {
      title: 'Back to right now',
      opener:
        'One sharp comment from a customer or a boss can send your mind straight to the complaint and the memo with your name on it, while your body is still at your desk. Today you practice bringing your attention back into the room.',
      idea: [
        "Anxiety is mostly about the future. It keeps asking what if: what if I mess up, what if they're angry? Your body reacts as if that moment is already here.",
        "Your senses can only report on right now. Naming what you see and what's under your hands pulls your attention back into the room, and the alarm has less to work with.",
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Use your five senses to come back to right now. Take it slowly.',
      },
      mission:
        'At lunch today, name five things you can see before you pick up your phone.',
      carry:
        'When your mind runs ahead today, name one thing you can see and one you can hear.',
    },
    {
      title: 'It rises and falls',
      opener:
        'If an unknown number on your screen makes your stomach drop, what do you usually do next? Do you let it ring out and then search the number online? The practice below shows what those quick fixes do to the feeling afterwards.',
      idea: [
        'Anxiety comes in waves. It rises, peaks and falls, usually within minutes, if you let it pass. Fighting it or running from it tends to keep the wave going longer.',
        'Quick-relief habits like checking or leaving help for a moment. They also tell your alarm the feeling was dangerous, so next time it rings sooner. Tap what you usually do.',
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
          'Leaving works fast, and it makes the next time harder. Try staying one minute longer than you want to, and watch what the wave does.',
          'The phone pulls your mind away for a moment, and the worry is waiting when you look up. Before you reach for it, take three slow breaths.',
          'Asking calms you until the next doubt comes, and then you need to ask again. Wait ten minutes first, and see if the feeling drops by itself.',
          'Going over it feels like solving the problem, but usually it just keeps the alarm ringing. Write the worry down and look at it later, at a set time.',
          'A pushed-down feeling tends to bounce back. Name it instead, out loud if you can: this is anxiety, and it will pass.',
          'Scrolling numbs it for a while and often hands you new things to worry about. Try a two-minute walk or a glass of water instead.',
          'Busy works until you stop, and then the worry is waiting in the quiet. Pause for one minute on purpose and let the feeling rise and fall.',
        ],
      },
      mission:
        'When a wave rises today, set a three-minute timer and do nothing until it rings.',
      carry: 'If a wave comes today, let it rise and watch it fall on its own.',
    },
    {
      title: 'Catch the what-ifs',
      opener:
        'A message from your boss that only says "Can we talk after work?" can fill a whole afternoon with what-ifs. Today you pick the loudest one and check it.',
      idea: [
        'Your thoughts and your alarm feed each other. A thought like "What if I mess this up?" speeds up your heart, and a fast heart makes the thought feel more true.',
        'A worried thought is a guess, and you can check a guess. How likely is it, really? What would you say to a friend who had the same thought? Ask both before you believe it.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Pick the loudest worried thought today and check it, one tap at a time.',
      },
      mission:
        'Write down one what-if today, and next to it, what will more likely happen.',
      carry:
        'When a what-if shows up today, ask: what is more likely to happen?',
    },
    {
      title: 'Thinking traps',
      opener:
        'If an hour of silence after your message in the barkada chat turns into "they\'re tired of me," you\'ve just met one of the thinking traps. Today you learn which ones you fall into most, and how to catch them.',
      idea: [
        "An anxious mind falls into the same few traps, like expecting the worst or guessing what other people think. They show up more when you're tired.",
        'Once you can say "that\'s mind reading," the thought sounds more like an old habit of yours. Each trap has a question that catches it. Tap one below to see it.',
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
          'One mistake at work turns into losing your job. Ask: what is most likely, and could I cope if the worst did happen?',
          'You feel sure something will go badly before it has happened. Count how often your worried guesses have actually come true.',
          'You decide you know what people think of you, and it is usually the worst. What do you actually know, and what are you guessing?',
          "It's total success or total failure, with nothing in between. What would a six out of ten look like here?",
          'Rules like "I must never make mistakes" run your day. Would you hold a friend to that rule?',
          "A friend's bad mood becomes your fault, though it could have many causes. Think of two other things that could explain it.",
        ],
      },
      mission:
        'On paper tonight, write one worried thought from today and the name of its trap.',
      carry: 'Catch one thinking trap today and call it by its name.',
    },
    {
      title: 'Give worry a time',
      opener:
        "Worries about the electric bill or your mother's blood pressure don't wait for a good time. They show up at your desk and follow you into the shower. You're going to give them a time of their own.",
      idea: [
        'Trying to stop worrying rarely works. Worry time is a different approach: you save your worries for about 15 minutes at the same hour each day.',
        'When a worry shows up, write it down and tell it, "Later." At worry time, ask of each one: can I do something about this? If yes, pick the first thing to do. If no, cross it off for today.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          "Save today's worries for later, then sit down with them in your worry time.",
      },
      mission:
        'At your worry time today, sit at a table, away from your bed, and go through your list.',
      carry: 'Tell each worry that shows up today: later, at my worry time.',
    },
    {
      title: "Your body's basics",
      opener:
        "Is your breakfast a large iced coffee on the way to work, with milk tea at merienda? Some of that racing heart by ten o'clock could be the caffeine. Pick one small change to try this week.",
      idea: [
        'Coffee and energy drinks speed up your heart, and a fast heart feels a lot like anxiety. So does the shakiness of a skipped meal. Poor sleep makes the alarm go off more easily.',
        "Alcohol calms some people for an evening and makes the next day worse. These usually aren't the cause of anxiety. They do turn the volume up, and they're easier to change than most things.",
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
      mission:
        "Get tomorrow's breakfast ready tonight so you can eat before you leave the house.",
      carry:
        'Pick one body basic for today, like a proper lunch or an earlier night.',
    },
    {
      title: 'Move it out',
      opener:
        "On days when your foot taps under the desk from morning until five, your body often won't settle, even when you finally lie down to scroll. Pick one way to move today, and do it before the day is over.",
      idea: [
        'Anxiety fills your body with energy for running or fighting. When you stay still, that energy has nowhere to go, so it buzzes around as tension and restless thoughts.',
        "Moving uses up some of it, and you settle more easily afterwards. It doesn't have to be exercise. A brisk walk counts, and so does dancing to one song in your room.",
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
      mission:
        'After work today, walk for ten minutes before you sit down or open your phone.',
      carry:
        'When anxiety buzzes in your body today, move. Even a short walk helps.',
    },
    {
      title: "What you've been avoiding",
      opener:
        'When you text "sorry, not feeling well" an hour before a party, the relief comes fast. Later, scrolling through everyone\'s stories, it often turns heavy. Today you take an honest look at what you\'ve been skipping lately.',
      idea: [
        'Avoiding works right away. You skip the call or put off the doctor, and the relief feels like proof that skipping was right.',
        'But since you never go, you never find out the thing was manageable. The fear stays the same size, and the list of things you avoid gets longer. Today is only for seeing the list.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'What have you been avoiding lately? Tap all that fit, and leave them there for today.',
        options: [
          'A call or message',
          'A place',
          'A conversation',
          'A task or deadline',
          'Seeing a doctor',
          'Going out with people',
          'Family gatherings',
          'Speaking up',
        ],
      },
      mission: 'Jot down each thing you want to avoid today, as it happens.',
      carry:
        'Whatever you avoid today goes on the list. Tomorrow you start at the bottom.',
    },
    {
      title: 'Build your ladder',
      opener:
        "Looking at a long list of things you avoid can wear you out before you've done any of them. Today you put them in order, easiest at the bottom, and find a first step small enough to actually take.",
      idea: [
        'You get out of avoidance by facing things in order, easiest first. A good first rung makes you a bit nervous and is still clearly doable. If it scares you badly, break it into something smaller.',
        'Stay in each step until the anxiety eases, and repeat it a few times before you climb. The second time is usually easier than the first, which tells you it is time to move up.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Which steps could you take? Tap the ones that feel hard but possible.',
        options: [
          'Answer a call from an unknown number',
          "Send the message I've put off",
          'Make a two-minute call',
          'Walk to the place and back',
          'Start the task for five minutes',
          'Say one thing in a group or meeting',
          "Book the appointment I've put off",
          'Say yes to a small get-together',
          'Stay with the feeling for two minutes',
        ],
      },
      mission:
        'Write your ladder on paper, easiest at the bottom, and circle the first rung.',
      carry: 'Start with the bottom rung, even if it looks too easy.',
    },
    {
      title: 'Take one step',
      opener:
        "What's on the bottom rung of your ladder? It might be answering a call from an unknown number, or sending the message you've sat on for a week. Today you take it, or a smaller step if it still feels too big.",
      idea: [
        'Today you take the bottom step of your ladder. Expect the anxiety to go up as you start. That means the practice is working.',
        'Stay until it starts to come down, which is often sooner than you expect. Rate it out of ten at the start and again at the end. If it gets to be too much, stop, breathe slowly, and pick a smaller step next time.',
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
      mission:
        'Take your first ladder step before lunch today, so the worry has less time to grow.',
      carry:
        'Anxiety rising during your step means you are practicing. Stay, and let it fall.',
    },
    {
      title: 'Drop one safety habit',
      opener:
        "How many times do you reread a message before you send it, and how often do you check whether it's been seen? Try going without one of those habits today, a little, and notice what happens.",
      idea: [
        'Safety habits are things you do to feel less anxious, like asking for reassurance or rereading a message before sending it. They help for a moment.',
        'Over time, your alarm decides the habit is what kept you safe, so it stays on high. Drop one, even a little, and you see you were fine without it. If checking or asking takes up hours of your day, a counselor can guide you through this.',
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
      mission: 'Wait ten minutes the next time you want to check or ask again.',
      carry: 'Skip one check today and see how you do without it.',
    },
    {
      title: 'Talk to yourself like a friend',
      opener:
        "After your voice shakes in a meeting, there's often a second voice waiting in the pantry, the one that says everyone noticed. Today you decide what to say back.",
      idea: [
        'Anxious moments often come with a harsh inner voice: "What\'s wrong with you? Pull yourself together." That voice adds fear on top of fear and makes the alarm louder.',
        "Try answering it the way a good friend would. Choose the words ahead of time, since they're hard to find in the moment. Pick lines you believe, even if they feel strange to say the first few times.",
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
      mission:
        'Copy one of your kind sentences onto a small piece of paper and keep it in your wallet.',
      carry:
        'If the harsh voice starts up today, reply with one of your kind words.',
    },
    {
      title: 'Living with not knowing',
      opener:
        "Wanting to know for certain who's coming to the reunion, or what a lab result will say, can keep you asking and checking all day. Today's practice is leaving one small thing unanswered, on purpose.",
      idea: [
        'A lot of anxiety is a hunger for certainty. You search and ask until you feel sure, and the sure feeling never lasts, because nobody can be certain about people or the future.',
        'Putting up with not knowing gets easier with practice. Start where it costs little, like waiting an hour before you check for a reply. The bigger unknowns get a bit easier after that.',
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
      mission:
        'Pick your lunch or your route home today without asking anyone or searching first.',
      carry:
        'Answer one what-if with maybe today, and go on with what you were doing.',
    },
    {
      title: 'One minute of now',
      opener:
        'Your mind can spend the whole ride to work on something happening Saturday, while the coffee in your hand goes cold. Today you practice bringing it back to the cup, as often as it wanders.',
      idea: [
        "Mindfulness means bringing your attention back to what you're doing right now, each time anxiety pulls it into the future. You'll lose it again quickly. Bringing it back is the exercise.",
        'It works best in ordinary moments, like the first sip of coffee or the walk to the jeepney stop. One minute of full attention gives your mind a short break from the what-ifs.',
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
      mission:
        'Eat the first three bites of your next meal slowly, and pay attention to the taste.',
      carry:
        'Give one ordinary minute your full attention today. When your mind wanders, bring it back.',
    },
    {
      title: 'Let someone in',
      opener:
        '"I\'m fine" is the easy answer when your sister or a friend asks why you\'ve been so quiet. Today you pick someone who could hear the truth instead, even in one short sentence.',
      idea: [
        "Anxiety keeps you quiet. You worry about being a burden, or that people won't get it, and kept inside, it tends to feel bigger than it is.",
        'Telling one person you trust usually brings some relief, and it means someone can check on you on hard days. The first sentence can be short: "I\'ve been anxious lately."',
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
      mission:
        'Tell or text one person you trust tonight: "I\'ve been anxious lately."',
      carry: 'Tell one person. You can decide later how much more to say.',
    },
    {
      title: 'What anxiety has cost you',
      opener:
        'This year, how many birthdays and barkada nights has anxiety talked you out of? Today you count what it has cost you and decide what you want back first.',
      idea: [
        'Anxiety takes things slowly enough that you stop counting: a skipped party here, a night of sleep lost to what-ifs there.',
        "Knowing what you want back gives you a reason to do the hard steps on this path. When a step scares you, remembering why you're doing it helps you go through with it.",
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
      mission:
        'Put your top reason on a small piece of paper by your door, where you will see it tomorrow.',
      carry: 'In one hard moment today, think of your reason first.',
    },
    {
      title: 'What works for you',
      opener:
        "Out of everything you've tried here, which tool did you actually reach for when it got bad, at your desk or on the ride home? The ones you choose go into your plan tomorrow.",
      idea: [
        "You've tried a lot of tools in three weeks, and a few probably did most of the work. They won't be the same few for everyone.",
        "Pick yours now, while you're calm, so you aren't hunting for them with your heart racing. A tool that helped even a little belongs on the list. They go into your plan tomorrow.",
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
          'Naming the thinking trap',
          'A walk',
          'Talking to someone',
          'My kind words',
          'One minute of full attention',
        ],
      },
      mission:
        'On your commute or break today, use your best tool for two minutes while you feel calm.',
      carry: 'Practice on calm days makes the hard days easier.',
    },
    {
      title: 'Your plan',
      opener:
        "Everything you tapped over these days now comes together on one page, the plan you can open at 2 a.m. or on the way to a hard conversation. Today you read it through once while you're calm.",
      idea: [
        "Anxiety can feel like a racing heart with no explanation. By now you know it's an alarm that goes off too easily, and you have ways to turn it down.",
        "It will go off again, maybe on a Sunday night or before something new. When it does, open the plan below. It's built from your own picks, and the next rung of your ladder is in it.",
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is your plan, built from your picks. Open it when the alarm goes off.',
      },
      mission:
        'Choose your next rung, put a date on it, and tell one person what it is.',
      carry:
        'When the alarm goes off again, open your plan and use one tool from it.',
    },
  ],
};
