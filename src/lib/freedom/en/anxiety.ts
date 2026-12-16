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
    'This path is for you if worry, a racing heart or a tight chest keeps getting in the way of your day. Over 21 days you learn how anxiety works and practice the skills that turn it down: slow breathing, checking worried thoughts, and facing what you avoid, a bit at a time.',
    "Each day takes a few minutes: a scene from Carla's story, one short idea, one practice you do by tapping, and one mission for your day. A daily check-in asks if you did one brave thing, like a step toward something anxiety says to avoid, or using a tool instead of escaping. Missed a day? Pick up where you left off. Nothing resets.",
  ],
  hero: {
    name: 'Carla',
    intro:
      "Carla is 27, a bank teller in Pasig who rides the MRT to work. Her chest tightens before the morning huddle, and she lets calls from unknown numbers ring out. Lately she has been skipping her barkada's get-togethers, and she misses them.",
  },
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
      story:
        "Monday morning at the bank branch in Pasig. When the manager calls everyone to the huddle, Carla's chest tightens and her hands shake. Her doctor checked her heart last month and found nothing wrong, so what is this? In the restroom she reads that anxiety works like an alarm, and she taps the signs she has. Then she fixes her ID lace and goes back out. The huddle has already started without her.",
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
      story:
        "The MRT from Cubao stops between stations, packed and warm. Carla's breath goes short and fast. She holds the strap and counts: in for four, out for six. The train doesn't move for eleven minutes. She loses count twice and starts over. Her heart slows a little, not much. At Ortigas she gets off with the crowd, still counting under her breath. That night she taps her first brave day.",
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
      story:
        "After a long Sunday lunch at her Lola's in Marikina, Carla is in bed by nine, scrolling. Then the dread about the Monday huddle arrives. It came last Sunday too, at almost the same hour. She taps her patterns: work, night, social media and what people think of her. She puts the phone in the drawer of her side table. Twenty minutes later she takes it out again and scrolls until eleven.",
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
      story:
        "At the teller window, a client raises his voice about the long wait. He leaves, and Carla's mind runs ahead to a complaint and a memo with her name on it. Her hands shake as she counts the next deposit, and she loses track halfway. She puts both palms flat on the cool counter for a few seconds, then starts the count again from zero. The next client is already at the window.",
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
      story:
        "On her break, Carla's phone buzzes with an unknown number. Her stomach drops. She lets it ring out, as always, then searches the number online three times. Nothing comes up. She checks her missed calls again on the MRT and once more before dinner, and the worry is still there each time. That night she taps the two habits she knows best: checking her phone and going over it again and again.",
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
      story:
        'Mid-morning, Carla gets a message from her supervisor, Ma\'am Joy: "Can we talk after closing?" Her mind jumps to a mistake, then to trouble. She opens the thought check. How likely is it, really? Her cash has balanced every day this month. That helps a little, and her stomach stays tight all afternoon anyway. At closing, Ma\'am Joy asks her to help train the new teller. Carla says yes and goes to balance her drawer.',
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
      story:
        'Friday night, the barkada group chat fills with photos from the videoke night Carla skipped. She sends a heart. An hour later, nobody has replied. "They\'re tired of me," she thinks, and her chest goes tight. She opens the list of thinking traps and stops at mind reading. She doesn\'t actually know what they think. She puts the phone face down and makes salabat. At midnight Bea replies with a sleeping emoji.',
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
      story:
        "Carla's worries leak into her whole day, from the electric bill to her mother's blood pressure. She types each one into her notes and tells it, \"Later.\" It keeps slipping; twice she searches blood pressure numbers at her desk anyway. At six thirty, at the dining table, she reads the list. She can act on two: pay the bill and book her mother's checkup. She does both before dinner. The rest stay on the list.",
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
      story:
        'Payday. Carla skips breakfast again and drinks a large iced coffee before the huddle. By ten her heart is racing and her hands shake while she counts bills. Anxiety or caffeine? Probably both. At merienda she orders milk tea out of habit and is halfway through before she thinks about it. On the way home she stops at the sari-sari store for pandesal and eggs for tomorrow.',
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
      story:
        "Audit week at the branch. All day Carla's foot taps under the counter. At home she lies down to scroll, and her body won't settle. She gets up and walks around the barangay for ten minutes, twice past the same basketball court. Her head is still busy, though her legs are finally tired. Back home there's a message from her cousin Mae: the birthday party is on Saturday.",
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
      story:
        "Saturday. Carla wakes up already dreading Mae's party, mostly the titas asking about boyfriends. By noon her chest is tight. She messages Mae that she isn't feeling well and stays home. The relief comes fast. By evening she feels heavy and keeps checking Mae's stories. That night she taps \"Anxiety won today,\" and her count stays at six brave days. She starts a list of what she has been avoiding and stops at eleven.",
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
      story:
        "Sunday. Carla looks at yesterday's list and gets tired just reading it. She copies it onto the back of a receipt, easiest at the bottom. Answering one call from an unknown number goes first. Replying in the barkada chat comes next, then merienda with officemates. Saying one thing at the morning huddle is near the top, and the barkada reunion is the top rung. She circles the bottom one and puts the receipt in her wallet.",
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
      story:
        "At lunch, an unknown number lights up Carla's phone. Her heart jumps. She lets it ring twice, breathes out long and answers. It's the clinic, confirming her mother's checkup for Thursday. The call takes one minute. Her anxiety goes to seven out of ten while she talks and is down to three before she finishes her rice. That night she taps \"I did one brave thing today.\"",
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
      story:
        "Carla wants to say sorry to Mae for missing the party. She types a message, deletes it and starts again. She is on her sixth reread when she stops and sends it as it is. Then she puts her phone in her bag for an hour, which is the hard part. Her stomach churns the whole time. When she checks, Mae has seen it and hasn't replied.",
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
      story:
        'At the morning huddle, the manager suddenly asks Carla to explain the new savings promo. Her face goes hot and her voice shakes, and she gets through it. In the pantry afterwards, the old voice starts: "What\'s wrong with you? Everyone saw." Carla answers it the way her sister Ella would: "That was anxiety, and you answered anyway." It sounds a bit fake. She says it again while she refills her water bottle.',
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
      story:
        "The barkada chat posts the reunion: next Saturday, at a restaurant in Kapitolyo. Carla's mind fills with questions, mostly whether they're upset she missed so much. She starts a message to Bea asking who's coming, then deletes it. She types \"I'll be there\" in the group chat and sends it before she can reread it. Then she checks the chat four times before bed. Two people react with a thumbs up.",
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
      story:
        "All morning, Carla's mind races ahead to Saturday. On the MRT she tries one minute of attention on the coffee in her hand, how warm the cup is and how bitter the first sip. Her mind goes to the reunion six times in that minute, and she brings it back to the cup each time. By Ortigas she is thinking about Saturday again. She finishes the coffee walking to the branch.",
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
      story:
        'At night, Carla\'s younger sister Ella knocks with two mugs of hot choco. "You\'ve been quiet for weeks, Ate." Carla almost says she\'s fine. Instead she says, "I\'ve been anxious lately. Really anxious." It comes out awkward. Ella sits on the bed, mostly listens, then asks what helps. Carla shows her the slow breathing, and Ella does it wrong and laughs. Before she leaves, she makes Carla promise to text before the reunion.',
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
      story:
        'Mae still hasn\'t replied, so after work Carla takes a box of ensaymada to her house and says sorry in person. Mae hugs her and says, "Next time, just come late." On the jeepney home, Carla counts what anxiety has taken this year. Mae\'s birthday is on it, and most of the barkada nights since March. She taps what she wants back and puts time with people she loves at the top.',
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
      story:
        'Friday huddle. Carla has planned one sentence: a client praised her teammate Paolo this week. Her heart races while she waits for a gap. She breathes out long twice and tells herself, "One thing at a time." Then she says it, a little too fast. The manager nods and moves on to the cash count. At lunch Paolo thanks her, a bit embarrassed. Tomorrow is the reunion.',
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
      story:
        'Saturday night, outside the restaurant in Kapitolyo, Carla\'s chest is tight. She breathes in for four, out for six, and texts Ella: "I\'m here." Inside, Bea waves her over. For the first hour Carla mostly listens and eats. Someone asks about the bank, and she answers without rehearsing. She leaves before the videoke starts. On the jeepney home she takes out the receipt and crosses off the top rung.',
      idea: [
        "Three weeks ago, anxiety was a racing heart with no explanation. Now you know it's an alarm that goes off too easily, and you have ways to turn it down.",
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
