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
    'This path is for you if worry, a racing heart or a tight chest keeps getting in the way of your day. Over 21 days you learn how anxiety works and practice the skills that turn it down: slow breathing, checking worried thoughts, and small steps toward what you avoid.',
    "Each day takes a few minutes: a scene from Carla's story, one short idea, one practice you do by tapping, and one mission for your day. A daily check-in asks if you did one brave thing: a small step toward something anxiety says to avoid, or using a tool instead of escaping. Missed a day? Pick up where you left off. Nothing resets.",
  ],
  hero: {
    name: 'Carla',
    intro:
      "Carla is 27, a bank teller in Pasig who rides the MRT to work. Her chest tightens before the morning huddle, she lets calls from unknown numbers ring out, and she has been skipping her barkada's get-togethers. She wants to feel like herself again.",
  },
  marker: {
    ask: 'Did one brave thing today?',
    yes: 'I did one brave thing today',
    hard: 'Anxiety won today',
    yesReply:
      'That counts. Every brave thing, even a small one, teaches your alarm that you can cope. Well done today.',
    hardReply:
      'Thank you for being honest. A hard day is information: it shows you where to start tomorrow, maybe with a smaller step. Right now, try two minutes of slow breathing. Your brave days stay where they are.',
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
      story:
        'Monday morning at the bank branch in Pasig. As the manager calls everyone to the huddle, Carla\'s chest tightens and her hands start to shake. Her doctor checked her heart last month and found nothing wrong, so what is this? In the restroom she reads that anxiety works like an alarm. She taps what she feels: tight chest, shaky hands, racing thoughts. "So this is my alarm," she whispers. It has a name now.',
      idea: [
        "Anxiety is your body's alarm. When your brain senses danger, it speeds up your heart, tightens your muscles and quickens your breath, so you can run or fight. The alarm is there to protect you.",
        'Sometimes it goes off when there is no fire: before a meeting, after a group chat message, at 2 a.m. Nothing is broken in you. The alarm is set too sensitive, and you can learn to turn it down.',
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
        'The next time your chest tightens or your heart races today, say quietly: this is my alarm.',
      carry: 'A loud alarm does not always mean a fire.',
    },
    {
      title: 'Breathe out longer',
      story:
        'The MRT from Cubao stops between stations, packed and warm. Carla feels her breath go short and fast. She holds the strap, closes her eyes and counts: in for four, out for six. The train is still stuck. Her heart slows a little anyway. By Ortigas she has done it ten times, and her shoulders have dropped. That night she taps her first brave day.',
      idea: [
        'When the alarm goes off, your breathing gets fast and shallow. A slow, long breath out sends a message back that you are safe, and your heart starts to slow down.',
        'Breathing is the one part of the alarm you can control on purpose. Breathe in for about four counts and out for six. Two minutes is enough to notice a change, on the MRT or at your desk.',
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
        "After a long Sunday lunch at her Lola's in Marikina, Carla is in bed by nine, scrolling. Then the dread arrives: the Monday huddle, the queue, the calls she won't answer. She remembers it came last Sunday too, at the same hour. She taps her patterns: work, what people think of her, night, social media. Then she puts her phone in a drawer. Monday will still come. This time she sees the dread coming.",
      idea: [
        'Anxiety often follows patterns. It might rise on Sunday night before the work week, when a bill arrives, or when you scroll in bed. Many people feel it most when they are tired or hungry.',
        'Knowing your patterns helps you get ready: breathe before the meeting, put the phone away before bed. If it seems to come from nowhere, that is useful to know too.',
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
        'Tonight, write one line about when anxiety showed up today and what came just before.',
      carry:
        'If anxiety rises today, notice what was happening just before. That is useful information.',
    },
    {
      title: 'Back to right now',
      story:
        "At the teller window, a client raises his voice about the long wait. He leaves, and Carla's mind runs ahead: a complaint, a memo, her job gone. Her hands shake as she counts the next deposit. She stops and looks around: the blue ballpen, the queue number on the screen, the hum of the aircon, the cool counter under her palms. The next client says good morning. This time she hears it.",
      idea: [
        "Anxiety lives in the future. It keeps asking what if: what if I fail, what if they're angry? Your mind runs ahead to a moment that hasn't come, and your body reacts as if it's here.",
        'Your senses only work in the present. When you notice what you can see, hear and touch right now, your attention comes back, and the alarm has less to feed on.',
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
        "On her break, Carla's phone buzzes: an unknown number. Her stomach drops. She lets it ring out, as always, then searches the number online three times and keeps checking her missed calls. The relief never lasts. Tonight she taps what she usually does when the wave rises and reads what each habit costs her. She wonders what would happen if she stayed with the feeling, just once.",
      idea: [
        'Anxiety comes in waves. It rises, peaks and then falls, usually within minutes, when you let it pass. Fighting it or running from it tends to keep the wave going longer.',
        'Quick-relief habits help for a moment. They also teach your brain that the feeling was dangerous, so it comes back stronger. Today, look at what you usually do.',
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
      mission:
        'The next time a wave rises today, stay with it for three minutes before you do anything.',
      carry: 'If a wave comes today, let it rise and watch it fall on its own.',
    },
    {
      title: 'Catch the what-ifs',
      story:
        "On her break, Carla sees a message from her supervisor, Ma'am Joy: \"Can we talk after closing?\" Her mind jumps: I made a mistake, I'm in trouble. Her heart speeds up. She opens the thought check. How likely is it, really? Her cash has balanced every day this month. What would she tell a friend? At closing, Ma'am Joy asks her to help train the new teller. Carla smiles at her own guess.",
      idea: [
        'Your thoughts and your alarm feed each other. A thought like "What if I mess this up?" speeds up your heart, and a fast heart makes the thought feel more true.',
        'Thoughts are guesses, and you can check them the way a good friend would. How likely is this, really? What would you tell a friend who thought it? A small step back loosens its hold.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Pick the loudest worried thought today and check it, one tap at a time.',
      },
      mission:
        'When a what-if comes today, write it down, then write a more likely outcome beside it.',
      carry:
        'When a what-if shows up today, ask: what is more likely to happen?',
    },
    {
      title: 'Thinking traps',
      story:
        'Friday night, the barkada group chat fills with photos from the videoke night Carla skipped. She sends a heart. An hour later, nobody has replied. "They\'re tired of me," she thinks, and her chest goes tight. She scrolls back to the list of thinking traps and finds it: mind reading. She has no idea what they think. She is guessing. She puts the phone face down and makes a cup of salabat.',
      idea: [
        "When we're anxious, the mind falls into the same few traps. It expects the worst, guesses what others think, or sees only two choices. Everyone does this, more so when tired or stressed.",
        'Naming the trap is a quick way out. Once you can say "that\'s mind reading", the thought feels less like a fact and more like a habit. Then you can ask it one good question.',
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
      mission:
        'Tonight, write down one worried thought from today and the name of its trap.',
      carry: 'Catch one thinking trap today. Naming it is enough.',
    },
    {
      title: 'Give worry a time',
      story:
        "Carla's worries leak into her whole day: the electric bill, her mother's blood pressure, Monday's huddle. Today she tries something new. Each time a worry comes, she types it into her notes and tells it, \"Later.\" At six thirty, at the dining table, she reads the list. She can act on two: pay the bill and book her mother's checkup. The rest look smaller now. She falls asleep before midnight for once.",
      idea: [
        'Trying to stop worrying rarely works. Worry time is a different approach: you save your worries for about 15 minutes at the same hour each day.',
        'When a worry shows up, write it down and tell it, "Later." In your worry time, ask of each one: can I do something about this? Many worries feel smaller by then, and the rest of your day gets lighter.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          "Save today's worries for later, then sit down with them in your worry time.",
      },
      mission:
        'At your worry time today, sit at a table, away from your bed, and go through your list.',
      carry: 'When a worry comes today, tell it: later, at my worry time.',
    },
    {
      title: "Your body's basics",
      story:
        'Payday. Carla notices her pattern: no breakfast, a big iced coffee before the huddle, a milk tea at merienda. By ten her heart races and her hands shake. Is it anxiety or the caffeine? Probably both. She taps three changes to try. On the way home she stops at the sari-sari store for pandesal and eggs, so tomorrow starts with breakfast.',
      idea: [
        'How you treat your body changes how anxious you feel. Coffee and energy drinks speed up your heart, which can feel a lot like anxiety. Poor sleep makes the alarm more sensitive. Skipped meals leave you shaky.',
        'Alcohol may calm you for an evening, then often makes anxiety worse the next day. Small changes here are an easy place to start, and they help every other skill work better.',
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
        "Tonight, get tomorrow's breakfast ready so you can eat before you leave the house.",
      carry:
        'Pick one body basic for today, like a proper lunch or an earlier night.',
    },
    {
      title: 'Move it out',
      story:
        "Audit week at the branch. All day Carla's shoulders are tight and her foot taps under the counter. At home she lies down to scroll, and her body won't settle. So she gets up and walks around the barangay for ten minutes, past the basketball court and the sari-sari store. Her legs are tired. Her head is a little quieter. Then a message pops up: her cousin Mae's birthday party is on Saturday.",
      idea: [
        'Anxiety fills your body with energy for running or fighting. When you sit still with it, that energy has nowhere to go, so it buzzes around as tension and restless thoughts.',
        'Moving uses up some of that energy and helps you settle afterwards. Any movement counts: a brisk walk, a few stretches, or one song to dance to in your room.',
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
        'Saturday. Carla wakes up already dreading Mae\'s party: the titas, the questions about work and boyfriends, the noise. By noon her chest is tight. She messages Mae that she isn\'t feeling well and stays home. The relief comes fast, then the heaviness. That night she taps "Anxiety won today." Her total stays at six brave days. Then, without scolding herself, she lists what she has been avoiding. The list is longer than she thought.',
      idea: [
        'When something makes us anxious, we avoid it. We skip the call, leave the message unread, put off the doctor. Avoiding brings relief right away, and the relief feels like proof it was right.',
        'The catch: your brain never learns the thing was manageable. The fear stays big, and the list of things you avoid grows. Seeing that list is the first step to taking that space back.',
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
          'Family gatherings',
          'Speaking up',
        ],
      },
      mission:
        'Today, each time you want to avoid something, write down what it was.',
      carry: 'Seeing what you avoid is the first step to getting it back.',
    },
    {
      title: 'A ladder of small steps',
      story:
        "Sunday. Carla looks at yesterday's list and feels tired just reading it. So she starts at the bottom. The easiest rung: answer one call from an unknown number. Next, reply in the barkada chat. Then a short merienda with officemates. Near the top: say one thing in the morning huddle. At the very top: go to the barkada reunion. She circles the first rung. Tomorrow, she answers.",
      idea: [
        'The way out of avoidance is to face things in small steps, smallest first. Each step should feel a little uncomfortable and still doable, like the first rung of a ladder.',
        'When you stay with a step until the anxiety eases, your brain learns you can handle it. That step gets easier, and the next one starts to feel possible. Fear gets smaller one rung at a time.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Which small steps could you take? Tap the ones that feel hard yet possible.',
        options: [
          'Answer a call from an unknown number',
          "Send the message I've put off",
          'Make a two-minute call',
          'Walk to the place and back',
          'Start the task for five minutes',
          'Say one thing in a group or meeting',
          "Book the appointment I've put off",
          'Say yes to a small get-together',
          'Sit with the feeling for two minutes',
        ],
      },
      mission:
        'Tonight, write your ladder on paper, smallest step at the bottom, and circle the first rung.',
      carry:
        'Choose the smallest step on your list. Small is the right size to start.',
    },
    {
      title: 'Take one step',
      story:
        "At lunch, an unknown number lights up Carla's phone. Her heart jumps. She breathes out long and answers. It's the clinic, confirming her mother's checkup. The call takes one minute. Her anxiety climbs to seven out of ten, then drops to three before she finishes her rice. She sits there a moment, surprised. That night she taps \"I did one brave thing today\" and means it.",
      idea: [
        "Today you take one step from your ladder. Expect the anxiety to rise as you start. That's normal, and it means you are doing the practice right.",
        'Stay with it if you can. The feeling rises, peaks, then slowly falls, and your brain learns that you can cope. If it ever feels like too much, stop, breathe slowly, and pick a smaller step next time.',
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
        'Carla wants to say sorry to Mae. She types a message, deletes it, rewrites it and reads it six times. Then she notices: this is a safety habit. She stops, sends it as it is, and puts her phone in her bag for an hour. Her stomach churns the whole time. When she checks, Mae has replied with a heart and a photo of leftover cake saved for her.',
      idea: [
        'Safety habits are small things we do to feel less anxious: asking for reassurance, checking again, rereading a message five times. They bring comfort for a moment.',
        'Over time they keep the alarm sensitive, because your brain decides the habit saved you. Dropping one, even a little, shows you were okay without it. If checking or asking takes up hours of your day, a counselor can guide you through this.',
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
      mission:
        'Today, when the urge comes to check or ask again, wait ten minutes first.',
      carry: 'Each time you skip a check, your brain learns you were okay.',
    },
    {
      title: 'Talk to yourself like a friend',
      story:
        'At the morning huddle, the manager suddenly asks Carla to explain the new savings promo. Her face goes hot and her voice shakes as she answers. Afterwards, in the pantry, the old voice starts: "What\'s wrong with you? Everyone saw." Carla stops and tries a different voice: "That was anxiety. It passed. I answered anyway." She drinks her water slowly. The new voice is quieter, and it sounds like her sister.',
      idea: [
        'Anxious moments often come with a harsh inner voice: "What\'s wrong with you? Pull yourself together." That voice adds fear on top of fear and makes the alarm louder.',
        "Try talking to yourself the way a good friend would. Calm, kind words help your body settle, and they're easier to reach for when you choose them ahead of time. Pick a few that feel true.",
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
        'Write one of your kind sentences on a small piece of paper and keep it in your wallet today.',
      carry:
        'When anxiety speaks harshly today, answer with one of your kind words.',
    },
    {
      title: 'Living with not knowing',
      story:
        "The barkada chat posts the reunion: next Saturday, a restaurant in Kapitolyo. Carla's mind fills with questions. Who's coming? Are they upset she missed so much? Will it be awkward? She almost messages Bea to ask. Instead she types \"I'll be there,\" sends it, and puts her phone in her bag. Maybe it will be awkward. Maybe it won't. She will find out on Saturday.",
      idea: [
        'Much of anxiety is a hunger for certainty. We search, check and ask until we feel sure. Nobody can be fully sure about health, people or the future, so the search never ends.',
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
      mission:
        'Today, choose one small thing, like lunch or your route home, without asking or searching first.',
      carry:
        'When a what-if asks for an answer today, try saying: maybe. Then carry on.',
    },
    {
      title: 'One minute of now',
      story:
        "All morning, Carla's mind races ahead to Saturday. On the MRT she tries one minute of now. The warm coffee cup in her hand. The sway of the train. Her feet steady on the floor. Her mind drifts to the reunion again and again, and each time she gently brings it back. When the doors open at Ortigas, she feels rested, a little, for the first time today.",
      idea: [
        "Anxiety pulls your attention into the future. Mindfulness is bringing it back, gently, to what you're doing right now. You can practice it in tiny moments of an ordinary day.",
        'A slow sip of something warm. Your feet on the way to the jeepney stop. Warm water on your hands. One minute of full attention gives your mind a short rest from the what-ifs.',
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
        'At your next meal today, eat the first three bites slowly and notice the taste.',
      carry:
        'Give one ordinary minute your full attention today. When your mind wanders, gently come back.',
    },
    {
      title: 'Let someone in',
      story:
        'At night, her younger sister Ella knocks with two mugs of hot choco. "You\'ve been quiet for weeks, Ate." Carla almost says she\'s fine. Instead she says, "I\'ve been anxious lately. Really anxious." Ella sits on the bed and listens. She doesn\'t try to fix it. She asks what helps, and Carla shows her the slow breathing. At the door Ella turns back: "Text me before the reunion."',
      idea: [
        "Anxiety likes to keep you quiet. You may worry about being a burden, or think others won't understand. Keeping it all inside often makes it feel bigger than it is.",
        'Telling one person you trust can bring real relief, and it means someone can check on you on hard days. Start small: "I\'ve been anxious lately." That one sentence is enough to begin.',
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
        'Before you sleep tonight, tell or text one person you trust: "I\'ve been anxious lately."',
      carry: 'Letting one person in makes the hard days lighter.',
    },
    {
      title: 'What anxiety has cost you',
      story:
        'After work, Carla visits Mae with a box of ensaymada and says sorry for missing her birthday. Mae hugs her: "Next time, just come late." On the jeepney home, Carla counts what anxiety has taken this year: that birthday, a string of barkada nights, a lot of sleep, the Carla who laughed easily. She taps what she wants back. At the top: time with people she loves.',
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
      mission:
        "Tonight, write your top reason on a small paper and put it where you'll see it tomorrow.",
      carry:
        'Remember your reason. Let it help you through one hard moment today.',
    },
    {
      title: 'What works for you',
      story:
        'Friday huddle. Carla has planned one sentence: a client praised her teammate Paolo this week. Her heart races as she waits. She breathes out long twice, feels her feet on the floor and tells herself, "One thing at a time." Then she says it. Her voice wobbles a little. The manager nods, and Paolo grins. Tonight she picks her best tools. Tomorrow is the reunion.',
      idea: [
        "Over these weeks you've tried many tools. Some probably helped more than others. That's normal: everyone's alarm calms down in its own way.",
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
        'Saturday night, outside a restaurant in Kapitolyo, Carla\'s chest is tight. She breathes in for four, out for six, and texts Ella: "I\'m here." Then she walks in. Bea waves her over. For the first hour Carla is quiet. By the second she is laughing at old stories. Anxiety will visit again, and she knows it. Now she has a plan, made from her own picks.',
      idea: [
        "Look back at day one. You've learned how your alarm works, how to calm your body, how to check a worried thought, and how to face what you avoid in small steps.",
        "Anxiety may visit again. That's part of being human. Now you have a plan, made from your own picks. Keep using it, and come back to any day whenever you want a reminder.",
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is your plan, built from your picks. Come back to it whenever anxiety rises.',
      },
      mission:
        "Today, write your next ladder step and the day you'll take it, and tell one person.",
      carry:
        'When anxiety visits again, open your plan and use one tool. You know how.',
    },
  ],
};
