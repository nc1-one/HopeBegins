import type { FreedomPathContent } from '../types';

export const UNFORGIVENESS_EN: FreedomPathContent = {
  slug: 'unforgiveness',
  metaTitle: 'How to forgive and let go: a free 21-day path | HopeBegins',
  metaDescription:
    'A free 21-day path to let go of an old hurt, a few minutes a day. Cool the anger, set boundaries and find peace, whatever the other person does.',
  keywords: [
    'how to forgive someone',
    'how to let go of a grudge',
    'how to forgive and move on',
    'how to forgive family',
    'how to stop holding a grudge',
    'how to let go of anger and resentment',
    'forgiveness without reconciliation',
  ],
  intro: [
    'This path is for anyone carrying an old hurt: a family fight, a betrayal, words that still sting. Here, forgiving means putting down the grudge for your own peace. It never means saying it was okay, forgetting, trusting again or making up. You can keep your boundaries, your safety comes first, and you decide if and when.',
    "Each day takes about five minutes: a scene from Tess's story, one short idea, a practice you do by tapping, and a mission for later. A daily check-in lets you mark the days you chose peace. Miss a day and pick up where you left off. Nothing resets, and your total never goes down.",
  ],
  hero: {
    name: 'Tess',
    intro:
      "Tess is 34 and teaches Grade 5 at a public school in Iloilo. At their father's wake two years ago, her older sister Joy accused her, in front of relatives, of taking the family house. They haven't spoken since. Tess is tired of carrying it and wants her peace back.",
  },
  marker: {
    ask: 'Chose peace today?',
    yes: 'I chose peace today',
    hard: 'It got to me today',
    yesReply:
      'That counts. Even if it still hurt, you chose not to feed the grudge today: no rehearsing it, posting about it or paying back. Each day like this gives the old hurt a little less room.',
    hardReply:
      'Thank you for being honest. A hard day is information: what set it off? Take two minutes with the breathing tool now, then do one kind thing for yourself. Your total stays, and tomorrow is a fresh choice.',
    count: {
      one: '{n} day of choosing peace',
      many: '{n} days of choosing peace',
    },
  },
  sos: {
    label: 'Old hurt flaring up?',
    note: 'Two minutes to cool down',
    tool: 'breathe',
  },
  wins: { one: '{n} flare-up cooled', many: '{n} flare-ups cooled' },
  kit: {
    reasons: "Why I'm doing this",
    flares: 'When it flares up',
    costs: 'What carrying it costs me',
    boundaries: 'My boundaries',
    words: 'What I tell myself',
    people: 'Who helps me heal',
    steps: 'My next steps',
  },
  help: {
    title: 'When to get more help',
    text: [
      'Some hurts need more help than a phone can give. Talk to a counselor, psychologist or doctor if the hurt involved abuse or trauma, if anger or low mood has lasted for weeks, or if it affects your sleep, your work or how you treat people.',
      'Talking therapy helps with forgiveness and anger. A good counselor listens without judging and helps you heal at your own pace, whether or not you ever reconcile.',
      'If someone is still hurting you, your safety comes first: tell someone you trust, a counselor or the police. If you have thoughts of ending your life, call a crisis line now. Talking to someone right away can help you get through the next hour.',
    ],
  },
  days: [
    {
      title: "What you're carrying",
      story:
        "It is past midnight in the old family house in Jaro, and Tess is awake again while Ben sleeps. In her head she is back at Tatay's wake, with Joy's voice loud over the coffin: \"You took the house.\" Two years later, Tess still argues with her in the dark. Tonight she snapped at Mika for saying Tita Joy's name. Tess admits it: she is tired of carrying this, and she wants her sleep back.",
      idea: [
        'An old hurt can follow you for years. You replay it at night, avoid certain people and places, and feel the anger rise when a name comes up. That is a lot to carry every day.',
        'This path helps you put some of it down, for your own peace. Start with why. A reason you chose yourself keeps you going on the hard days.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Why do you want to be free of this? Tap all that matter to you.',
        options: [
          'Sleep through the night',
          'Feel at peace again',
          'Be gentler with my family',
          'Look after my health',
          'Stop replaying it in my head',
          'Be myself again',
          'Enjoy family events again',
          'Give my energy to what matters',
        ],
      },
      mission:
        'Tonight before bed, write your top reason on a small piece of paper and keep it by your pillow.',
      carry: 'You can want peace and still be hurt. Both are true today.',
    },
    {
      title: 'What forgiveness is not',
      story:
        'In the faculty room, Tess\'s friend Rina says gently, "Maybe it\'s time to forgive Joy." Tess bristles. Forgive? That sounds like saying the wake was fine, or inviting Joy to Sunday lunch and pretending. That evening she reads what forgiving is not: excusing, forgetting, trusting again, making up. Tess reads the list twice. If forgiving means none of those things, what is left?',
      idea: [
        'Forgiving is different from excusing, forgetting, trusting again or making up. It means you stop letting the hurt run your days, and you stop trying to make the other person pay. You do it for your own peace.',
        'You can forgive and keep boundaries. If someone is still hurting you, your safety comes first and forgiveness can wait. Being hurt was never your fault, and you decide if and when.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Which fear comes up when you hear "forgive"? Tap one to see an answer.',
        options: [
          'It means saying it was okay',
          'It means I trust them again',
          'It means forgetting',
          'It means letting them back in',
          'It means they win',
          "It means I can't be angry",
        ],
        replies: [
          'Forgiving says clearly that it was wrong and it hurt, and then you choose to stop letting it run your life.',
          'Trust is earned back slowly through how someone acts, and you can forgive with or without it.',
          'You will probably always remember, and forgiving changes how much the memory stings and how often it takes over.',
          'You decide who comes close, and you can forgive someone from a distance.',
          'Forgiving is your win, because you are the one who gets your peace and your nights back.',
          'Anger is a normal signal that something was wrong, and you can feel it and still choose what you do with it.',
        ],
      },
      mission:
        'On your way home today, tell yourself once: "Forgiving is for my peace, and I choose when."',
      carry: 'Forgiving is for your peace. It never makes what happened okay.',
    },
    {
      title: 'When it flares',
      story:
        'Waiting for the jeepney after class, Tess opens Facebook. There is Joy, posting an old photo of Tatay in front of the house: "Some people forget who was there first." Tess\'s chest goes tight and her hands shake. She doesn\'t comment. She puts the phone in her bag and counts the stops home. Tonight she wants to know what sets her off, so she can see it coming.',
      idea: [
        'An old hurt flares up at certain times: a name, a place, a holiday, a post. These are your triggers. When one hits, your body reacts first, and anger floods in before you can think.',
        'Knowing your triggers helps you see a flare coming. Then you can plan for it instead of being caught off guard.',
      ],
      practice: {
        kind: 'pick',
        kit: 'flares',
        prompt: 'When does the hurt tend to flare up? Tap all that fit.',
        options: [
          'Seeing their posts online',
          'Family events',
          'Holidays and anniversaries',
          'Alone at night',
          'When someone mentions them',
          'When money comes up',
          'A certain place or song',
          "When I'm tired or stressed",
        ],
      },
      mission:
        'Notice the next flare today, say quietly "That\'s a trigger," and take one slow breath.',
      carry: 'A flare points to an old wound. It shows you where to be gentle.',
    },
    {
      title: 'Cool the body first',
      story:
        "Undas. Tess goes to the cemetery early with the kids to light candles for Tatay before anyone else comes. Then she sees Joy's family walking up the path. Her face burns and her heart pounds. Tess tells the kids she'll be right back, walks to the gate and breathes slowly, out longer than in. Two minutes later her hands are steady. She walks back, nods once at Joy, and finishes the visit.",
      idea: [
        'When an old hurt flares, your body goes into fight mode. Your heart races, your jaw tightens and your thinking narrows. That is a bad moment to reply, post or decide anything.',
        'Cool the body first. Slow breathing, with the out-breath longer than the in-breath, tells your body the danger has passed. Two minutes is often enough to think clearly again.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          "Try two minutes of slow breathing now, so it's ready the next time it flares.",
      },
      mission:
        'The next time anger rises today, breathe slowly for two minutes before you speak or type.',
      carry: 'Cool the body first. Decide what to do after.',
    },
    {
      title: 'What it costs',
      story:
        "Saturday at the palengke, Tess runs into Tita Nene, who asks if she'll come to the family reunion. Tess says she's busy. On the tricycle home she counts what this grudge has taken: two Christmases with her cousins, a lot of sleep, and her patience with Mika and Enzo. She lists it in the back of her lesson planner. Seeing it on paper, Tess feels something new: she wants her life back.",
      idea: [
        'A grudge feels like it punishes the other person. Most of the cost lands on you: lost sleep, tense shoulders, a short temper, hours of replaying, events you skip.',
        'Naming what it costs gives you a clear reason to set it down. Be honest and kind with yourself. These costs show how much it hurt, and they can shrink.',
      ],
      practice: {
        kind: 'pick',
        kit: 'costs',
        prompt: 'What has carrying this cost you? Tap all that are true.',
        options: [
          'Sleep',
          'My peace of mind',
          'Patience with the people I love',
          'Hours spent replaying it',
          'Family events I skip',
          'Tension in my body',
          'My health',
          'Energy for work and home',
          'Fun I used to have',
        ],
      },
      mission:
        'Tonight, take back one small thing the grudge took from you, like an early night or a game with family.',
      carry: 'What it costs you counts. Your peace is worth protecting.',
    },
    {
      title: 'The replay',
      story:
        'Tess is checking test papers when the replay starts again: the wake, the candles, Joy pointing at her, the relatives going quiet. Her red pen stops. This time she tries something new and says in her head, "I\'m having the thought that everyone believed Joy." The scene loses a little of its grip. She marks the next paper. The replay comes back twice before lunch, and twice she names it.',
      idea: [
        'Replaying a hurt can feel like working it out. Usually it reopens the wound, and the anger starts all over again. This is called rumination.',
        'Try stepping back from the replay. Put "I\'m having the thought that..." in front of it. Now you are noticing the thought instead of living inside it. Then bring your attention back to what is in front of you.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt: 'Try the unhook tool with the scene that replays most.',
      },
      mission:
        'Name the replay when it starts today, "I\'m having the thought that...", then go back to your task.',
      carry:
        'A replay is a memory playing again. You can watch it from a step back.',
    },
    {
      title: 'Name the hurt',
      story:
        "Over merienda, Rina asks Tess what hurt most about the wake. Tess starts with the house, which was always Nanay's anyway, then stops. What hurt most was Joy, her big sister, the one who used to braid her hair, saying it loudly in front of everyone while Tatay lay there. Her good name, in front of the whole family. Tess says it out loud, and her eyes fill. Rina waits, and something in Tess's chest loosens.",
      idea: [
        "It's hard to let go of a hurt you haven't named. Be specific about what was damaged: your trust, your good name, your sense of family.",
        'Putting a hurt into words often makes it a little quieter, and it shows you what needs care. What happened was real, and being hurt was never your fault.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'What was hurt? Tap all that are true.',
        options: [
          'My trust',
          'My good name',
          'My safety',
          'My family',
          'Money or property',
          'My childhood',
          'Love I expected',
          'My sense of fairness',
        ],
      },
      mission:
        'Before bed tonight, write one honest sentence about what hurt most, and keep it somewhere private.',
      carry:
        'What happened was real. Naming it honestly is a step toward peace.',
    },
    {
      title: 'Your boundaries',
      story:
        'The family group chat lights up. Tita Nene writes: "Joy says the house should be sold. Tess, what do you say?" Tess types three angry paragraphs, then stops. She deletes them and writes: "I love you all. I won\'t talk about the house here anymore." She mutes the chat for a week. Her stomach is in knots, and her evening is her own. Whatever she decides about Joy, she can keep clear lines.',
      idea: [
        'Forgiving someone and keeping boundaries go together. A boundary is a choice about what you will do: how much contact you have, what you talk about, when you leave.',
        'Boundaries protect your peace while you heal. Keep them short and calm. Say it once, kindly, and then act on it.',
      ],
      practice: {
        kind: 'pick',
        kit: 'boundaries',
        prompt:
          "Which boundaries would protect your peace? Tap the ones you'll keep.",
        options: [
          'I can limit contact',
          'I choose what we talk about',
          'I leave when it gets heated',
          'I keep it out of group chats',
          'I ask relatives to stop passing messages',
          'I can say no to lending money',
          'I can mute or unfollow for now',
        ],
      },
      mission:
        'Today, mute one chat or account that keeps the hurt flaring, for at least a week.',
      carry:
        'Boundaries protect your peace. You can forgive and still keep them.',
    },
    {
      title: 'If it is still happening',
      story:
        "Nanay says Joy might visit her at the house next month. Tess's first thought is to be away that day. Then she asks herself honestly: is Joy still hurting me? The words at the wake were two years ago. Since then, only posts and silence. Tess is safe in her own home. She decides that if Joy comes, she will greet her, stay calm for Nanay, and step outside if voices rise.",
      idea: [
        'Before you work on forgiving, check one thing: is the harm over? Forgiving a hurt from the past is different from living with one that keeps happening.',
        "If someone is still hurting you, or you don't feel safe, your safety comes first and forgiveness can wait. Talk today to someone you trust, a counselor or the police.",
      ],
      practice: {
        kind: 'pick',
        prompt: 'Is it still happening?',
        options: [
          "It's over",
          'It still happens sometimes',
          'I see them often',
          "I don't feel safe around them",
        ],
        replies: [
          'Then you can heal the old hurt at your own pace, from a place where you are safe now.',
          'Keep firm boundaries while it goes on, and talk to someone you trust about how to make it stop.',
          'Plan short, calm visits with a way to leave, and lean on your boundaries each time.',
          'Your safety comes first and forgiveness can wait, so talk today to someone you trust, a counselor or the police, and call the crisis line on this page if you need help now.',
        ],
      },
      mission:
        'Choose one calm line to leave with today, like "I need to go now," and say it once out loud.',
      carry:
        'Your safety comes before forgiving. Peace starts where you are safe.',
    },
    {
      title: 'Their side, without excusing',
      story:
        "Grading at the kitchen table, Tess remembers something Nanay said: Joy's husband lost his job the year Tatay died. Joy was in Manila, far from Tatay's hospital bed, with bills and three kids. Tess pictures her sister at the wake, grieving, broke and scared of being left with nothing. It doesn't make the words okay. It does make Joy look less like an enemy and more like a frightened sister.",
      idea: [
        'Empathy here means trying to understand what was going on for the other person: grief, fear, pressure, their own old wounds. You can understand and still say clearly that what they did was wrong.',
        'Seeing them as a whole person, with fears of their own, often takes some of the heat out of the anger. That helps you, whatever they do.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'What might have been going on for them? Tap one to see a reply.',
        options: [
          'Grief',
          'Fear about money',
          'Pressure from family',
          'Their own old hurt',
          'Pride',
          "They didn't see how much it hurt",
          "I don't know",
        ],
        replies: [
          'Grief can make people lash out at the ones closest to them, and the hurt it caused you is still real.',
          'Money fears can make people feel cornered and unfair, and you still deserved to be treated fairly.',
          'Family pressure can push people to say harsh things, and the words were still theirs to own.',
          'People often pass on the hurt they carry, and that explains it without making it okay.',
          'Pride can make it hard for someone to admit they were wrong, which says more about them than about you.',
          'Some people cause hurt without seeing it, and your pain counts even if they never notice.',
          "That's fine, since you can leave room for a reason you don't know and still name the hurt.",
        ],
      },
      mission:
        'Tonight, write one sentence about what they might have been going through, and one about what still hurts you.',
      carry:
        'Understanding them helps your own peace. It never says they were right.',
    },
    {
      title: 'When you were forgiven',
      story:
        "Tess finds an old photo of herself and Rina from their first year of teaching. She remembers snapping at Rina in front of the whole faculty over a mix-up that was Tess's own fault. Rina was hurt for a week. Then she brought pancit to Tess's classroom and said, \"We're okay now.\" Tess still remembers how light she felt. For the first time, she wonders if she could give Joy that someday.",
      idea: [
        'Think of a time someone let something go for you: a harsh word, a broken promise, a time you let them down. Remember how that felt.',
        'Most of us have been forgiven at some point. Remembering it can soften the heart toward someone else, and it can make forgiving feel like a gift you choose to give, the same gift you once received.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'When has someone let something go for you? Tap all that come to mind.',
        options: [
          'A harsh word I said',
          'A promise I broke',
          'A time I let someone down',
          'A time I lost my temper',
          "A time I wasn't there",
          "Something I said behind someone's back",
          'A debt I was slow to repay',
        ],
      },
      mission:
        'Thank one person today who once forgave you, in person, by call or by text.',
      carry: 'You have been forgiven before. You know how light it can feel.',
    },
    {
      title: 'Decide',
      story:
        'Sunday night, after the kids are asleep, Tess sits on the front steps of the old house. She asks herself what paying Joy back looks like: the cold silence, the speeches in her head, liking comments that mock Joy. She decides to stop. She can\'t order the hurt to leave yet. She can choose this. Tess writes the date in her planner and one line: "I stop paying Joy back."',
      idea: [
        'Forgiving often comes in two steps. First you decide to stop paying the other person back: no revenge, no punishing silence, no hoping they suffer. That decision is yours, and you can make it today.',
        'The feelings come later, and slowly. Anger may still visit. When it does, you go back to your decision instead of starting over.',
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick one way to mark your decision, then tick it when it's done.",
        options: [
          'Write my decision on paper',
          'Say it out loud when alone',
          'Tell one person I trust',
          "Save today's date in my phone",
          'Pray about it',
        ],
      },
      mission:
        'Tonight, put a note that says "I chose peace" where you\'ll see it tomorrow morning.',
      carry: 'Deciding comes first. The feelings follow in their own time.',
    },
    {
      title: 'The unsent letter',
      story:
        'At the kitchen table, after the dishes, Tess writes to Joy. She will never send it. Three lines come out: "You shamed me at Tatay\'s wake. It broke something between us. I wish you had said sorry." Then a fourth: "I\'m letting go of needing you to." She cries a little, folds the page and tucks it into an old lesson book. Her chest feels lighter than it has in weeks.',
      idea: [
        "A letter you won't send lets you say everything, with no reply to fear. Writing about a hurt this way helps many people feel calmer and think more clearly.",
        "Keep it short: what happened, how it hurt, what you wish they had said, what you're letting go of. Then keep it or tear it up. Both are fine.",
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick the steps you'll do today. You can write it, say it or think it through.",
        options: [
          'Write one line on what happened',
          'Write one line on how it hurt',
          "Write what I wish they'd said",
          "Write what I'm letting go of",
          'Say the letter out loud instead',
          'Keep it somewhere private',
          "Tear it up when I'm done",
        ],
      },
      mission:
        'Do one calming thing tonight after the letter, like a warm shower, a cup of tea or an early night.',
      carry: 'Some words need saying, even if only to a page.',
    },
    {
      title: 'Words for when it flares',
      story:
        "Tess goes to a cousin's birthday, her first family party in two years. Over pancit, cousin Liza leans in: \"Joy says you only cared for Tatay to get the house.\" Tess's face burns. That night the replay is back, loud as ever. In the morning she snaps at Enzo over his shoes, then kneels and says sorry. On the jeepney she breathes slowly and picks the words she'll use next time.",
      idea: [
        'Old anger comes back, especially when someone stirs it up. A flare after good days is normal. It shows you where the hurt is still tender, and your decision still stands.',
        "Have a few short lines ready for those moments. When anger floods in, it's hard to think. A line you chose ahead of time is easy to reach for.",
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Which words help when it flares? Tap the ones you want to keep.',
        options: [
          "This is an old hurt, and I'm safe now.",
          'I can feel angry and still choose peace.',
          'Cool down first, decide later.',
          'I chose to stop paying them back.',
          "Their words don't decide who I am.",
          'A flare is information, and my decision stands.',
          'I can answer this later, or never.',
        ],
      },
      mission:
        'Write your favorite line on a small card today and keep it in your wallet or bag.',
      carry: 'A flare is a hard day, and your decision still stands.',
    },
    {
      title: 'Put down the scorecard',
      story:
        'Still stung by Liza\'s words, Tess drafts a Facebook post: "Some people only remember you when there\'s property involved." Her thumb hovers over Post. Then she sees it for what it is: paying Joy back, and keeping the fight alive. She deletes it. Instead she takes Mika and Enzo for halo-halo by the river. By the time the bowls are empty, the urge to post has faded.',
      idea: [
        "Paying back can be quiet: a pointed post, the silent treatment, telling others their faults, hoping they fail. It feels fair for a moment. Then it keeps the hurt fresh and the fight going, and you're the one who pays for it.",
        'Notice your own ways of keeping score. When you catch one, swap it for something that helps you.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Which ways of paying back do you catch? Tap one to see its cost and a swap.',
        options: [
          'Posting about them',
          'Telling others their faults',
          'The silent treatment',
          'Hoping they fail',
          'Keeping score',
          'Sarcasm in the group chat',
        ],
        replies: [
          'A post keeps the fight public and invites more replies, so write it on paper instead and throw it away.',
          'Listing their faults keeps you reliving the hurt, so tell one trusted person how you feel instead of what they did.',
          'A punishing silence keeps you tense too, so if you need distance, say once and calmly, "I need some space for now."',
          'Hoping they fail keeps your mind on them, so turn that energy toward one good thing for yourself today.',
          'Keeping score means the hurt never ends, so when you catch yourself counting, breathe out slowly and close the book.',
          'Sarcasm in a group chat pulls the whole family in, so type it in your notes, wait a day, then delete it.',
        ],
      },
      mission:
        'Skip one way you usually pay them back today, and do one kind thing for yourself instead.',
      carry:
        'Each time you skip paying back, you keep a little more peace for yourself.',
    },
    {
      title: 'Let the body let go',
      story:
        'After school, Tess walks the Esplanade along the river for fifteen minutes. Her shoulders are up near her ears, and her jaw aches from clenching. She drops her shoulders, rolls her neck and lets her jaw hang loose. Near the bridge, out of nowhere, she cries. Two years of it, a little at a time. She walks home slower and lighter, and that night she falls asleep before ten.',
      idea: [
        'Anger and hurt live in the body too: a tight jaw, raised shoulders, a knot in the stomach. Holding a grudge for a long time can keep the body tense and tired.',
        "Moving helps the body let go. A walk, a stretch or a good cry can release what thinking alone can't. Start small, and notice how you feel after.",
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick one way to let your body let go today, then tick it when it's done.",
        options: [
          'Walk for 15 minutes',
          'Stretch my shoulders and jaw',
          'Let myself cry if it comes',
          'Write it down and rip it up',
          'Sweep or clean one room',
          'Shake out my arms and legs',
          'Dance to one loud song',
        ],
      },
      mission:
        'Tonight before bed, drop your shoulders, unclench your jaw and take five slow breaths.',
      carry: 'Your body has carried this too. Give it a way to let go.',
    },
    {
      title: 'Talk to them, or not?',
      story:
        "On the porch after dinner, Ben asks Tess what she wants with Joy now. Tess thinks about it. A big talk, with everything said, still feels like too much. Never seeing Joy again feels wrong too, with Nanay getting older. What she wants, she realizes, is small: a polite hello at Christmas, no fighting, and room for more someday. She says it out loud. Joy's birthday is next week.",
      idea: [
        'Forgiving and reconnecting are two separate choices. You can forgive someone and never speak again. You can choose a short, polite peace, or keep your distance for now.',
        'Ask what you want, and what is safe. If talking to them is unsafe, distance is the right choice. You can change your answer later, and the choice is yours.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'What do you want with them now?',
        options: [
          'To reconnect',
          'A short, polite peace',
          'Distance for now',
          "I'm not ready to decide",
          "It isn't safe to talk",
        ],
        replies: [
          'Go slowly, start with something small, and let trust build back through what they do over time.',
          'A short greeting or a polite hello at family events is enough, and it can grow later if you both want.',
          'Distance can protect your peace while you heal, and you can still forgive from where you are.',
          "That's fine: keep working on your own peace, and come back to this question later.",
          'Your safety comes first, so keep away from them and talk with someone you trust, a counselor or the police, and call the crisis line on this page if you need help now.',
        ],
      },
      mission:
        'Tell one person you trust today, in one sentence, what you want with the person who hurt you, for now.',
      carry:
        'You can forgive and still choose distance. Reconnecting is a separate choice.',
    },
    {
      title: 'If you reach out',
      story:
        'Joy turns 38 on Saturday. During recess, Tess drafts a message: "Happy birthday, Joy. I hope this year is good to you and the kids." No mention of the house, no hints. She waits a day, then shows it to Rina over coffee. Rina reads it twice and nods. "It\'s kind, and it asks for nothing." Tess saves it for Saturday morning, nervous and steady at once.',
      idea: [
        'If you choose to reach out, start small. A short greeting with no hints, no blame and no request for an apology has the best chance of going well.',
        "Draft it, wait a day, and read it again when you're calm. Send it only if you can be at peace with any reply, including none.",
      ],
      practice: {
        kind: 'try',
        prompt: "Pick one small step for today, then tick it when it's done.",
        options: [
          'Draft a short message and wait a day',
          'Ask someone I trust to read it',
          'Send a short greeting',
          'Decide not to reach out yet, and write why',
          "Write what I'll do if no reply comes",
        ],
      },
      mission:
        "Decide before sleep tonight how you'll look after yourself if no reply comes.",
      carry: 'Reach out for your own peace, and let their reply be theirs.',
    },
    {
      title: 'Who helps you heal',
      story:
        'Saturday morning, Tess sends the birthday message. By noon it says Seen. No reply. The old sting comes back, and she feels foolish for trying. Instead of replaying it alone, she calls Rina, who listens and reminds her why she sent it. Then Ben takes the kids to buy merienda so Tess can nap. By evening the sting is still there, and smaller. She did her part.',
      idea: [
        'Healing goes better with people. Pick people who help you calm down and see clearly: a friend who listens, a counselor, a group, an older person you respect.',
        'When it flares, reach out before you replay it alone. Saying it out loud to someone kind often takes away a lot of the weight.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Who helps you heal? Tap all that fit.',
        options: [
          'A close friend',
          'A brother or sister',
          'A parent',
          'My partner',
          'A counselor',
          'A mentor or leader I trust',
          'A support group',
          'A HopeBegins e-coach',
        ],
      },
      mission:
        "Call or meet one person from your list today, and tell them how you're really doing.",
      carry: 'Hurts heal better in company. Let one kind person in today.',
    },
    {
      title: 'Your next steps',
      story:
        'Two days later, Joy replies: "Thanks." Just that. When she started this path, one word would have kept Tess up all night. Today she reads it, puts the phone down and helps Mika with her math homework. Later she writes her next steps in her planner: breathe when it flares, stay out of group chat fights, greet Joy at Christmas. Whatever Joy does next, Tess knows what she\'ll do.',
      idea: [
        'Forgiving keeps going after the big decision. Anger can come back on hard days, at holidays or when someone stirs it up. Each time, you choose peace again, and it tends to get easier.',
        'Choose a few next steps you can really keep. Small and steady works better than big and rare.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'What will you keep doing? Tap your next steps.',
        options: [
          'Cool down when it flares',
          'Keep my boundaries',
          'Choose peace each morning',
          'Talk to a counselor',
          'Stop rehearsing it',
          "Reach out when I'm ready",
          'Remember times I was forgiven',
          'Stay out of fights online',
        ],
      },
      mission:
        'Do one next step from your list before bed tonight, even a small one.',
      carry: 'Peace grows from small steps you keep, one day at a time.',
    },
    {
      title: 'Your plan',
      story:
        'Sunday lunch at the old house. Nanay asks if Joy is coming home for Christmas. Tess answers calmly, "Maybe. If she does, I\'ll say hello." Three weeks ago that question would have ruined her afternoon. Some nights the hurt still stings, and Joy may never say sorry. Tess sleeps better now, laughs more with the kids, and the door to Joy is open a crack. For now, that is enough.',
      idea: [
        'Look back at these 21 days. You named the hurt and what it costs, learned to cool down, set boundaries and chose to stop paying back. That is real work.',
        'The hurt may still flare sometimes. Now you have a plan for it. Keep it close, and come back to it whenever you need. Peace is yours to keep choosing.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is the plan you built. Read it through, and come back to it whenever an old hurt flares.',
      },
      mission:
        "Tonight, read your plan once before bed, and keep a copy where you'll find it easily.",
      carry: 'Your peace is yours to keep choosing, whatever they do.',
    },
  ],
};
