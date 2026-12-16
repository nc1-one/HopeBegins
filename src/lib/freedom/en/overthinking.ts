import type { FreedomPathContent } from '../types';

export const OVERTHINKING_EN: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'How to stop overthinking: a free 21-day path | HopeBegins',
  metaDescription:
    'A free 21-day path to stop overthinking. A few minutes a day: a short story, one CBT practice you do by tapping, and a small mission to step out of loops.',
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
    "This path is for when your mind won't let go: replaying a conversation, rereading a chat, or running through what could go wrong tomorrow. Overthinking feels like solving the problem. Most of the time it only keeps you awake and tired.",
    "Each day takes about five minutes: a scene from Paolo's story, one short idea from CBT, a practice you do by tapping, and a small mission for your day. A daily check-in counts the days you step out of a loop. On day 21, your picks become your own plan. Missed a day? Pick up where you left off. Nothing resets.",
  ],
  hero: {
    name: 'Paolo',
    intro:
      'Paolo is 23, a fresh graduate in Davao waiting to hear back from job interviews. He rereads his chats to check his tone, replays every interview answer at 2 a.m., and takes an hour to choose what to order. He wants to sleep and stop living in his head.',
  },
  marker: {
    ask: 'Stepped out of a loop today?',
    yes: 'I stepped out of a loop today',
    hard: 'The loop won today',
    yesReply:
      'Nicely done. Each time you step out, the next loop gets a little easier to spot.',
    hardReply:
      'Some days the loop wins. A hard day is information: it shows you when loops hit hardest. Right now, put "I\'m having the thought that" in front of the thought and step back. Your total stays as it was.',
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
      story:
        'It\'s 2 a.m. in Davao, and Paolo is still awake. He is replaying one answer from yesterday\'s bank interview: "Why did I say I work best under pressure?" He goes over it again, sure one more pass will settle it. The electric fan hums. An hour later, nothing is settled, and his eyes sting. For the first time, he gives it a name. This is a loop, and he wants out.',
      idea: [
        "Overthinking feels like working something out. You go over it again, sure the answer is one more thought away. An hour later, you're right where you started.",
        'It comes in two kinds. Rumination replays the past: what you said, what you should have done. Worry rehearses the future: what if it goes wrong. Both go round without getting anywhere. Spotting the loop is the first step out.',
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
        'Tonight before bed, write on paper the one thing your mind replayed most today.',
      carry:
        'Today, notice when your mind starts going round. Noticing is enough for now.',
    },
    {
      title: 'When it starts',
      story:
        'Paolo starts watching for when his loops begin. The first comes on the jeepney home, right after he sends a thank-you text to a recruiter. Did that sound too eager? Another starts at ten, the moment he turns off the light. He sees the pattern: after messages, and in bed. Knowing when they come makes them a little less of a surprise.',
      idea: [
        "Loops tend to show up at the same times. For many people it's in bed with the lights off. For others it's after a conversation, on the commute, or alone with a phone.",
        "Knowing your times gives you a head start. You can expect the loop and have something ready. Over the next days, you'll build that plan.",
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
        "Watch for your loop times today. When one comes, you'll know it for what it is.",
    },
    {
      title: 'Name it',
      story:
        'On the jeepney to Bankerohan market, Paolo catches his thumb scrolling up to reread yesterday\'s chat with the recruiter. His chest tightens. In his head he says, "There\'s the loop." It sounds almost silly. The pull is still there, and now he is the one watching it. He pockets the phone and watches the traffic instead. By evening, he has named four loops.',
      idea: [
        'Inside a loop, the thought feels like the whole world. Naming it changes that a little. A quiet "There\'s the loop again" makes you the one noticing the thought, instead of the one caught in it.',
        'The thought may stay for a while. Naming it gives you a small gap, and in that gap you can choose what to do next.',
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
      story:
        'Paolo writes his worries on the back of an old receipt. "Will the bank call back?" "Did my email sound rude?" "What if no one hires me?" He asks each one: can I do something now? Only one gets a yes. A logistics company said they would reply in a week, and it has been ten days. He sends one short, polite email, then helps his mama with lunch.',
      idea: [
        'Some worry is useful. If you have an exam on Friday, worry can push you to study tonight. Other worries give you nothing to do, like what a friend meant by a short reply.',
        "Sort them. A worry you can act on becomes a step, so take it. A worry you can't act on gets parked, and you come back to your day.",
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
      mission:
        'Take the one worry you can act on, and do its smallest step before dinner.',
      carry:
        'Ask once: can I do something about this now? If yes, do it. If not, set it down.',
    },
    {
      title: 'Step back from a thought',
      story:
        '"I blew the interview." The thought follows Paolo all morning, while he sweeps the yard and feeds the dog. Arguing with it only makes it louder. So he tries something new: "I\'m having the thought that I blew the interview." The words feel strange, then lighter. The thought stays, but now it sounds like a neighbor\'s radio, there in the background. He finishes sweeping.',
      idea: [
        'Some thoughts grab you like a hook: "I embarrassed myself." "They\'re angry with me." The more you argue with them, the tighter they hold.',
        'Try noticing a thought as a thought, the way you\'d notice a jeepney passing. Put "I\'m having the thought that" in front of it. That adds a little space. The thought can stay while you get on with your day.',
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
        'Today, when a thought grabs you, notice it as a thought and carry on.',
    },
    {
      title: 'Worry has an appointment',
      story:
        'All day, when a worry comes, Paolo tells it, "Later," and jots one word in a notebook. After dinner, he sits at the dining table and sets a timer for 15 minutes. He reads his list: bank, email, money, what Tito Ben will ask on Sunday. Half of them already feel smaller. When the timer rings, he closes the notebook and joins his papa for the game on TV.',
      idea: [
        'Telling yourself to stop worrying rarely works. Giving worry a set time works better. Choose 15 minutes at the same time each day, maybe after dinner, well before bed, and save your worries for then.',
        'When a worry pops up, note it and tell it, "Later." Many feel smaller by the time their slot comes. Some have already sorted themselves out.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          "Save what's on your mind for worry time, or start your worry time now.",
      },
      mission:
        'After dinner tonight, set a 15-minute timer and give your worries that time only.',
      carry: 'When a worry comes today, tell it: later, at worry time.',
    },
    {
      title: 'Out of your head',
      story:
        "Paolo sits in a cold lobby in Lanang, waiting for a second interview with the logistics company that answered his email. His mind races: what if they ask about my grades? He comes back to the room. He sees a potted plant, a clock, the guard's shiny shoes. He hears the aircon hum. He feels the folder under his thumb. His breathing slows. Then someone calls his name.",
      idea: [
        'Overthinking lives in the past or the future. Your senses only work in the present. When you notice what you can see, hear and feel right now, the loop loses some of its grip.',
        "Try it anywhere: the hum of the electric fan, your feet on the floor, the smell of rice cooking. It's hard to replay yesterday while you're busy noticing today.",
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
      story:
        'Still no word from the bank. By night, one thought is shouting: "Nobody will ever hire me." Paolo looks at the evidence the way a fair friend would. Three interviews in one month. A second round with the logistics company, just yesterday. His classmate Jenny took four months to land a job. The new thought is quieter, and he can believe it: "It\'s slow, and I\'m still getting calls."',
      idea: [
        'Loops often run on thoughts that feel true and never get checked. "I ruined everything." "They think I\'m annoying." These are thinking traps, like jumping to conclusions or expecting the worst.',
        "Checking a thought means looking at the evidence the way a fair friend would. You're looking for a balanced thought you can believe, even a little. Over time, the old thought gets quieter.",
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
      story:
        'Paolo has spent an hour rewording the first line of his resume. Version six looks like version two. He shuts the laptop and fixes the loose gate latch his mama has asked about for weeks. A screwdriver, two screws, ten minutes. His head feels quieter. When he sits back down, he picks a version in one minute and saves the file.',
      idea: [
        "When you're stuck in your head, more thinking rarely gets you out. Doing something does. A small action, like washing dishes or sending that one email, pulls your attention into your hands.",
        'Action also brings new information. A task you dread often shrinks once you start. Pick something you can finish in ten minutes, and let the doing break the loop.',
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
      story:
        "At the carinderia near the terminal, Paolo stares at the pots: adobo, monggo, pinakbet, fried tilapia. The server waits. A line forms behind him. Usually this takes him ten minutes, and he still regrets his pick. Today he gives himself a count of ten. Adobo and rice. He sits down. It's good. Tomorrow is Sunday lunch at Lola's, and Tito Ben always asks about work.",
      idea: [
        'Overthinking can turn choosing lunch into a half-hour job. Comparing every option feels careful. Past a point it only adds stress, and for small choices the options are usually close anyway.',
        'Give small decisions a limit, like two minutes or a count of ten. Pick, then stop checking. Good enough is a real choice, and it saves your energy for decisions that matter more.',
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
      story:
        'At Sunday lunch at Lola\'s, Tito Ben calls across the table, "So, Paolo, working na?" Paolo laughs too loudly and mumbles something about "waiting po." He replays it all afternoon. In his head, everyone heard, and everyone thinks he\'s failing. Then, at merienda, he watches Tito Ben argue with Papa about the PBA, fully absorbed. Nobody is thinking about Paolo\'s answer. That night, he sends his friend Kyle a message.',
      idea: [
        'After something awkward, it can feel like everyone saw and everyone remembers. Psychologists call this the spotlight effect. People are busy with their own worries, and they notice far less about us than we think.',
        'That moment you keep replaying? The other person has probably forgotten it already. Knowing this can help you put the replay down.',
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
      mission:
        "At your next meal with others, notice what people talk about, and how often it's you.",
      carry:
        'People think about you much less than you fear. You can put the replay down.',
    },
    {
      title: 'Screens that feed the loop',
      story:
        "At eight, Paolo messages Kyle about a job lead. Seen. No reply. By midnight he has reread the chat a dozen times, checked if Kyle is online, and typed and deleted three follow-ups. He's sure Kyle is tired of him. It's past two when he puts the phone down. In the morning, tired, he goes easy on himself. The night showed him something: his phone feeds this loop. He picks two changes.",
      idea: [
        'Phones are good at feeding loops. You reread an old chat to check your tone. You search a symptom at midnight. You check if someone is online. Each one promises to settle the worry, and each one adds fuel.',
        'Small changes to your phone can stop a loop before it starts. Choose one or two that feel doable this week.',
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
        'Tonight at ten, charge your phone outside your bedroom, or across the room, until morning.',
      carry:
        'Before you reread or search, pause and ask: will this settle it, or feed it?',
    },
    {
      title: 'Empty your head before bed',
      story:
        'That night, before he leaves his phone charging in the kitchen, Paolo names what\'s on his mind: Kyle, the bank, the feeling of falling behind. Named, they look smaller. When a thought comes in the dark, he tells it, "It\'s on the list." He falls asleep before midnight for the first time in weeks. In the morning, Kyle has replied: "Sorry bai, fell asleep early. Basketball later?"',
      idea: [
        'Night is when loops get loud. The house is quiet, nothing distracts you, and a tired brain makes every worry look bigger.',
        "Before bed, take a minute to name what's on your mind. Putting a worry into words, even with one tap, tells your brain it won't be forgotten. Then it can wait until morning, when you're rested.",
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          "Tonight, name what's on your mind so it can wait until morning.",
      },
      mission:
        'Keep a pen and paper by your bed tonight. If a worry comes, write one word, then rest.',
      carry:
        'Worries look bigger at night. Name them, set them aside, and meet them in the morning.',
    },
    {
      title: 'Things that pull you in',
      story:
        "After basketball with Kyle at the barangay court, Paolo pulls his old guitar from under the bed. It hasn't been played since thesis season. He tunes it slowly and finds the chords to a song from college. His fingertips sting. An hour slips by. When he looks up, he realizes he hasn't thought about the bank once. He leaves the guitar out, where he'll see it.",
      idea: [
        'Your mind needs somewhere better to be. Activities that fully absorb you, like cooking, a sport or fixing something, leave little room for the loop. The best ones use your hands, your body or your focus.',
        'Think of times you lost track of time in a good way. Those are your way out. Keep a few ready for when a loop starts.',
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
      story:
        'An email from the bank: "We regret to inform you." The old voice starts right away: "Of course. What\'s wrong with you?" Paolo stops and tries a line he picked this morning: "I\'ve handled hard things before." He says it slowly, twice. It still stings, and he lets it. Then he picks up the guitar. On Thursday, he has his final interview with the logistics company.',
      idea: [
        'How you talk to yourself in a loop matters. "Why can\'t I stop thinking about this?" only stacks a second worry on the first. A calm, kind line works better, the way a good friend would talk you down.',
        'Pick lines you could really say to yourself. Short ones work best, because they come back to you when your mind is busy.',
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
      story:
        'The final interview goes well, he thinks. On the jeepney home, the what-ifs start. What if they pick someone else? What if he talked too much? Paolo answers each one the same way: "Maybe, maybe not." That evening he leaves his email closed and helps his mama wrap lumpia for a neighbor\'s birthday. The question stays open. The next morning, his phone rings.',
      idea: [
        "A lot of overthinking is a search for certainty. You want to know for sure that the exam went fine, that your friend isn't upset. Most of life can't be known for sure, so the search never ends.",
        'Answering a what-if with "maybe, maybe not" is practice in living with not knowing. Each time you leave a question open, it gets easier, and the loop has less to feed on.',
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
      story:
        'The logistics company offers Paolo the job. The pay is a little lower than he hoped, and the office is twenty minutes from home. Part of him wants to research for two weeks. Instead he video-calls Ate Bea, his older sister in Cebu, and tells her everything, once. She listens and gives her honest view. When he starts asking "But are you sure?" a third time, he catches it, laughs, and thanks her.',
      idea: [
        'Saying a worry out loud to someone you trust can shrink it. Hearing it in your own voice, and hearing their view, brings it back to its real size.',
        "There's a catch. Asking the same question again and again feeds the loop. The relief lasts minutes, then the doubt comes back. Share it once, listen, and let their answer stand.",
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
        'Share one worry with someone you trust today. Say it once, then let their answer stand.',
      carry: 'Say it once, hear them out, and let their answer be enough.',
    },
    {
      title: 'Mistakes are allowed',
      story:
        "Paolo gives himself one day to decide, with no more forums or reviews. He weighs what matters: the work, the commute, Ate Bea's view. By evening he writes his yes to HR, reads it once, and sends it. Then he spots a typo. The old urge rises: send a correction, apologize. He lets it be. HR replies with a start date and a smiley. Nobody mentions the typo.",
      idea: [
        'Perfectionism and overthinking go together. If every message and choice has to be perfect, your mind will check it again and again. The bar sits so high that nothing ever feels done.',
        'The way out is practice. Let small things be imperfect on purpose, and watch what happens. Usually nothing bad does, and your mind learns that good enough is safe.',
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
      carry: 'Done is better than perfect. Let one thing be good enough today.',
    },
    {
      title: 'What would you do with the time?',
      story:
        "At Lola's birthday, Tito Ben asks about work again. This time Paolo laughs and tells him about the new job. After eating, he sits with Lola and hears her whole story of how she met Lolo. He's there for all of it, listening. That night, he thinks about what the loops have cost him. He writes three reasons on a card.",
      idea: [
        'Think about the hours loops take each week: lying awake, rereading chats, running through what-ifs. Now picture getting some of that time back. What would you do with it?',
        'Knowing why you\'re doing this keeps you going on hard days. When a loop pulls, remembering "I want to sleep" or "I want to be present with my family" makes stepping out worth it.',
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
      mission:
        'Write your top reason on a card tonight and put it where you charge your phone.',
      carry:
        'Keep your reason close today. It makes stepping out worth the effort.',
    },
    {
      title: 'Early signs',
      story:
        'Two days before his first day, Paolo catches himself at four in the afternoon. He is rereading the HR email for the fourth time, jaw tight, searching "what to wear first day office." Three weeks ago, he would have noticed at 2 a.m. Now he notices early. He closes the browser, adds "first day" to his list for worry time, and irons his polo.',
      idea: [
        "Loops rarely start at full speed. They build. First you reread a message, then your shoulders tighten, then it's past midnight and you're still awake. Catch the early signs, and stepping out is easier.",
        'Your signs are your own. Some are things you do, like checking again. Some are in your body, like a tight jaw. Pick the ones you notice first.',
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
      story:
        'The night before his first day, Paolo does his worry time after dinner, plays two songs, and leaves his phone charging in the kitchen. At eleven, a loop starts: what if they find out I don\'t know anything? He notices it, names it, and answers, "Maybe, maybe not." The loops still come. He steps out faster now. Some nights will still be long. Tonight, a little before midnight, he is asleep.',
      idea: [
        "Look back at these three weeks. You've learned to spot your loops, name them, check them, give worry its own time, and come back to the present. That's a lot of practice.",
        'Loops will still come sometimes. A busy mind does that. Now you know how to step out. Keep your plan close, and come back to any day whenever you need it.',
      ],
      practice: {
        kind: 'plan',
        prompt: 'Here is the plan you built from your picks. Keep it close.',
      },
      mission:
        "Copy three lines from your plan onto paper tonight and stick it where you'll see it each morning.",
      carry: 'Loops will come. Now you know how to step out of them.',
    },
  ],
};
