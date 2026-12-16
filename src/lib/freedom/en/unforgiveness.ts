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
    'This path is for anyone carrying an old hurt, like a family fight or words that still sting years later. Here, forgiving means putting down the grudge for your own peace. It never means saying it was okay, forgetting, trusting again or making up. You can keep your boundaries, your safety comes first, and you decide if and when.',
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
      'That counts, even if it still hurt. You left the grudge alone today, with no replaying and no paying back. Days like that add up.',
    hardReply:
      'Thanks for saying so. What set it off today? Try two minutes with the breathing tool, then do something kind for yourself. Your total stays where it is, and you can choose again tomorrow.',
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
        "It is past midnight in the old family house in Jaro, and Tess is awake again while Ben sleeps. In her head she is back at Tatay's wake, with Joy's voice loud over the coffin: \"You took the house.\" Two years later, Tess still argues with her in the dark. At dinner she snapped at Mika just for saying Tita Joy's name. It is nearly two now, and she has a class at seven.",
      idea: [
        'An old hurt can follow you for years. You replay it at night, and someone saying a name at dinner is enough to make your jaw tight. Carrying that every day wears you out.',
        'This path is about putting some of it down, for your own sake. Start with why. On a bad day, a reason you picked yourself is easier to hold on to than one someone handed you.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Why do you want to be free of this? Tap all that matter to you.',
        options: [
          'Sleep through the night',
          'Feel at peace again',
          'Be more patient with my family',
          'Look after my health',
          'Stop replaying it in my head',
          'Be myself again',
          'Enjoy family events again',
          'Give my energy to what matters',
        ],
      },
      mission:
        'Write your top reason on a scrap of paper and leave it by your pillow.',
      carry: 'You can want peace and still be angry about what happened.',
    },
    {
      title: 'What forgiveness is not',
      story:
        "In the faculty room, Tess's friend Rina says, \"Maybe it's time to forgive Joy.\" Tess bristles. Forgive? That sounds like saying the wake was fine, or inviting Joy to Sunday lunch and pretending. That evening she reads that forgiving doesn't mean excusing, forgetting or making up. She isn't sure what that leaves. She puts the phone down and goes to check Enzo's homework.",
      idea: [
        "Forgiving, as this path uses the word, means two things. You stop letting the hurt run your days, and you stop trying to make the other person pay. It doesn't mean excusing them, forgetting, trusting them again or making up.",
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
          'They may never even know about it, and you are the one who gets your nights back.',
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
        'Waiting for the jeepney after class, Tess opens Facebook. There is Joy, posting an old photo of Tatay in front of the house: "Some people forget who was there first." Tess\'s chest goes tight and her hands shake. She doesn\'t comment. She puts the phone in her bag and counts the stops home. Four stops in, she takes it out and reads the post again.',
      idea: [
        "Old hurts tend to flare at the same few times, like the holidays or a certain kind of post. Those are your triggers. Your body reacts first, and the anger is up before you've had a single thought.",
        'Once you know your usual ones, they stop catching you off guard. You can mute an account before Christmas, or decide ahead of time to leave a party early.',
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
        'When the next flare comes, say quietly, "That\'s a trigger," and take one slow breath.',
      carry: 'A flare tells you where the wound still is.',
    },
    {
      title: 'Cool the body first',
      story:
        "On Undas, Tess takes the kids to the cemetery early to light candles for Tatay before the rest of the family comes. Then she sees Joy's family walking up the path. Her face burns. Tess tells the kids she'll be right back, walks to the gate and breathes slowly, out longer than in. After two minutes her hands are steadier. She goes back and nods at Joy. Joy looks away. Tess lights the last candle, and they leave early.",
      idea: [
        "When an old hurt flares, your body acts as if there's a fight on. Your heart speeds up and it's hard to think straight. That is a bad time to reply to anything.",
        "Breathe out longer than you breathe in, for about two minutes. It slows your heart down. The anger may still be there afterward, and you'll be clearer about what to do with it.",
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
        "Saturday at the palengke, Tess runs into Tita Nene, who asks if she'll come to the family reunion. Tess says she's busy. On the tricycle home she counts what this grudge has taken from her, starting with two Christmases with her cousins and a lot of sleep. At home she writes the list in the back of her lesson planner. It runs to eleven lines. She closes the planner and starts on dinner.",
      idea: [
        "A grudge feels like it punishes the other person. Most of the time they barely feel it. You're the one lying awake and skipping the reunion.",
        'Writing down what it costs gives you a plain reason to set it down. Pick one cost to win back first. Sleep is usually a good place to start.',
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
        'Take back one thing the grudge took from you tonight, like an early night or a game of cards with the kids.',
      carry: 'The grudge costs you more than it costs them.',
    },
    {
      title: 'The replay',
      story:
        'Tess is checking test papers when the replay starts again: Joy pointing at her, and the relatives going quiet. Her red pen stops. This time she says in her head, "I\'m having the thought that everyone believed Joy." It helps a little, and she marks the next paper. The replay comes back twice before lunch. The first time she names it. The second time she is ten minutes in before she remembers to.',
      idea: [
        'Replaying a hurt can feel like working it out. Usually it just reopens the wound, and the anger starts over. The word for this is rumination.',
        'One way out is to put "I\'m having the thought that..." in front of the replay. It turns the scene into a thought you are having, instead of something happening to you right now. Then go back to what your hands were doing.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt: 'Try the unhook tool with the scene that replays most.',
      },
      mission:
        'When the replay starts, put "I\'m having the thought that..." in front of it and go back to your task.',
      carry: "A replay is a memory. It isn't happening to you right now.",
    },
    {
      title: 'Name the hurt',
      story:
        "Over merienda, Rina asks Tess what hurt most about the wake. Tess starts with the house, which was always Nanay's anyway, then stops. What hurt most was Joy, the big sister who used to braid her hair, accusing her in front of the whole family while Tatay lay there. Tess says it out loud, and her eyes fill. Rina slides the plate of turon across the table and waits.",
      idea: [
        'It\'s hard to let go of a hurt you haven\'t named. "It hurt" is too vague. "She shamed me in front of our relatives" gives you something to work with.',
        'Saying it plainly often takes some of the sting out, and it shows you what needs looking after. What happened was real, and being hurt was never your fault.',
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
        'Write one honest sentence about what hurt most, and put it somewhere only you will look.',
      carry: 'Say exactly what hurt. A vague hurt is harder to put down.',
    },
    {
      title: 'Your boundaries',
      story:
        'The family group chat lights up. Tita Nene writes: "Joy says the house should be sold. Tess, what do you say?" Tess types three angry paragraphs, then stops. She deletes them and writes: "I love you all. I won\'t talk about the house here anymore." She mutes the chat for a week. Her stomach is in knots all evening, and twice she opens the chat to see who replied.',
      idea: [
        'A boundary is a decision about what you will do, like leaving the chat when the house comes up. It depends on your actions, so it works whether or not the other person cooperates.',
        'Say it once in one calm sentence, then act on it. Long explanations invite arguments. You can forgive someone and keep boundaries with them at the same time.',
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
        'Mute one chat or account that keeps the hurt flaring, and leave it muted for a week.',
      carry: 'You can forgive someone and still leave the group chat.',
    },
    {
      title: 'If it is still happening',
      story:
        "Nanay says Joy might visit her at the house next month. Tess's first thought is to be away that day. Then she asks herself whether Joy is still hurting her. The wake was two years ago, and since then there have been posts and silence, nothing more. Tess is safe in her own home. She decides that if Joy comes, she will say hello and step outside if voices rise.",
      idea: [
        'Before you work on forgiving, ask whether the harm is over. A hurt from the past and a hurt that keeps happening need different things from you.',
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
        'Your safety comes first. Forgiving can wait as long as it needs to.',
    },
    {
      title: 'Their side, without excusing',
      story:
        "Grading at the kitchen table, Tess remembers something Nanay said: Joy's husband lost his job the year Tatay died. Joy was in Manila, far from Tatay's hospital bed, with bills and three kids. Tess pictures her sister at the wake, broke and scared of being left with nothing. That doesn't make what Joy said okay. Tess is still angry, and she goes back to grading.",
      idea: [
        'This step is about guessing what was going on for the other person at the time. Grief and money trouble make people say things they would never say on an ordinary day.',
        "Understanding why doesn't excuse it. You can see why someone did something and still say it was wrong. Often the anger cools a little once the other person looks like a person again.",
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
          'People in grief often hit out at whoever is nearest. That can explain the timing, and the hurt it caused you is still real.',
          "When money is tight, people feel cornered and grab at what's left, and you still deserved to be treated fairly.",
          'Maybe someone else in the family was pushing them. The words still came out of their mouth.',
          'People often pass on the hurt they carry, and that explains it without making it okay.',
          "Pride makes saying sorry very hard for some people, so don't wait for an apology before you start feeling better.",
          'Some people never see the damage they do. Your pain counts whether they see it or not.',
          "You may never know, and you can still leave room for a reason you can't see.",
        ],
      },
      mission:
        'Write two sentences, one about what they might have been going through and one about what still hurts you.',
      carry: 'You can understand why and still say it was wrong.',
    },
    {
      title: 'When you were forgiven',
      story:
        "Tess finds an old photo of herself and Rina from their first year of teaching. She remembers snapping at Rina in front of the whole faculty over a mix-up that was Tess's own fault. Rina was hurt for a week. Then she brought pancit to Tess's classroom and said, \"We're okay now.\" Tess tries to picture doing the same for Joy. She can't get there yet.",
      idea: [
        'Think of a time someone let something go for you, like a promise you broke or something harsh you said. Try to remember the day they told you it was okay.',
        "Remembering that won't make you forgive anyone on the spot. It reminds you that you have been on the other side, and it makes it harder to see the other person as all bad.",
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
      mission: "Thank someone who once forgave you, even if it's just a text.",
      carry: 'Someone once let something go for you.',
    },
    {
      title: 'Decide',
      story:
        'Sunday night, after the kids are asleep, Tess sits on the front steps of the old house and asks herself how she has been paying Joy back. Mostly it is the silence, and liking comments that make fun of Joy. She can\'t make the hurt go away tonight. She can stop liking those comments. Tess writes the date in her planner and one line: "I stop paying Joy back."',
      idea: [
        "Forgiving usually comes in two parts. The first is deciding to stop paying the other person back, whether that's revenge or a silence meant to punish. You can make that decision today, even while you're still angry.",
        'The feelings take longer, sometimes months. When the anger comes back, you return to the decision you already made instead of starting from zero.',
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
        'Stick a note that says "I chose peace" wherever you look first in the morning.',
      carry: 'Decide first. The feelings can take months to catch up.',
    },
    {
      title: 'The unsent letter',
      story:
        'At the kitchen table, after the dishes, Tess writes to Joy. She will never send it. Three lines come out: "You shamed me at Tatay\'s wake. It broke something between us. I wish you had said sorry." Then a fourth: "I\'m letting go of needing you to." She cries a little, folds the page and tucks it into an old lesson book. She isn\'t sure the last line is true yet.',
      idea: [
        "A letter you won't send lets you say all of it with nobody answering back. Writing about a hurt this way helps a lot of people think more clearly about it.",
        "Four lines is plenty: what happened, how it hurt, what you wish they'd said, and what you're letting go of. Keep it or tear it up afterward, whichever you like.",
      ],
      practice: {
        kind: 'try',
        prompt: "Pick the parts you'll do today. Saying it out loud works too.",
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
        'After the letter, do something calming, like a warm shower or an early night.',
      carry: 'Write all of it down. Sending anything is a separate decision.',
    },
    {
      title: 'Words for when it flares',
      story:
        'Tess goes to a cousin\'s birthday, her first family party in two years. By the lechon, cousin Liza leans in: "Joy says you only cared for Tatay to get the house." Tess\'s face burns. That night the replay is back, loud as ever. In the morning she snaps at Enzo over his shoes, then kneels and says sorry. On the jeepney she starts a list of things she could say next time.',
      idea: [
        "When anger floods in, nothing wise comes to mind. So pick a few short lines now, while you're calm, and one will be ready when a cousin leans in with gossip.",
        'A flare after a few good weeks is common. Someone touched a sore spot, and the decision you made still stands.',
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
          'This is a flare, and my decision stands.',
          'I can answer this later, or never.',
        ],
      },
      mission:
        'Copy your favorite line onto a small card and keep it in your wallet or bag.',
      carry: "One bad day doesn't undo your decision.",
    },
    {
      title: 'Put down the scorecard',
      story:
        'Still stung by Liza\'s words, Tess drafts a Facebook post: "Some people only remember you when there\'s property involved." Her thumb hovers over Post. Joy would know exactly who it was about, and so would every tita. Tess saves it as a draft and takes Mika and Enzo for halo-halo by the river. Twice she opens the draft again. That night she deletes it.',
      idea: [
        "Paying someone back is often quiet, like a pointed post or the silent treatment. It feels fair for about a minute. After that it keeps the fight going, and you're the one who has to keep it up.",
        'Pick the one you do most. When you catch yourself at it, have a swap ready.',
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
          'A post lets every relative weigh in and keeps the fight public. Write it on paper instead, then throw it away.',
          'Listing their faults keeps you reliving the hurt, so tell one trusted person how you feel instead of what they did.',
          'A silence meant to punish keeps you tense as well. If you need distance, say it once, calmly: "I need some space for now."',
          'Wishing them bad luck keeps them in your head all day. Put that time into something of your own.',
          'The score never comes out even. When you catch yourself counting, breathe out slowly and drop it.',
          'Sarcasm in a group chat pulls the whole family in, so type it in your notes, wait a day, then delete it.',
        ],
      },
      mission:
        'Skip your usual way of paying them back today, and spend that time on something you enjoy.',
      carry:
        'Paying them back keeps the fight going. You can stop your side of it.',
    },
    {
      title: 'Let the body let go',
      story:
        "After school, Tess walks the Esplanade along the river for fifteen minutes. Her jaw aches from clenching, and her shoulders are up near her ears. She drops them, and a minute later they are up again. Near the bridge she starts crying, which surprises her, and she turns toward the water so the joggers won't see. She still sleeps badly that night, though her jaw doesn't ache in the morning.",
      idea: [
        "A long grudge usually shows up in the body, often as a tight jaw or a stomach that's always in a knot. Thinking about it harder won't undo that.",
        'Moving helps more. A fifteen-minute walk or a shoulder stretch gives the tension somewhere to go, and crying counts too if it comes.',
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
      mission: 'Before bed, unclench your jaw and take five slow breaths.',
      carry: 'Your jaw and shoulders have been carrying this too.',
    },
    {
      title: 'Talk to them, or not?',
      story:
        "On the porch after dinner, Ben asks Tess what she actually wants with Joy. A big talk where everything gets said still feels like too much. Never seeing her again feels wrong too, with Nanay getting older. After a while Tess says she would settle for a polite hello at Christmas and no fighting. Ben nods. Joy's birthday is next week.",
      idea: [
        'Forgiving someone and getting back in touch are separate decisions. Plenty of people forgive and never speak again. Others settle for a polite hello at family events.',
        "Think about what you want and what is safe. If talking to them isn't safe, distance is the right choice. Whatever you pick now, you can change it later.",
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
          'Then leave the question for now and keep working on your own peace. It will still be there next month.',
          'Your safety comes first, so keep away from them and talk with someone you trust, a counselor or the police, and call the crisis line on this page if you need help now.',
        ],
      },
      mission:
        'In one sentence, tell someone you trust what you want with this person for now.',
      carry:
        'Forgiving them and seeing them again are two different decisions.',
    },
    {
      title: 'If you reach out',
      story:
        'Joy turns 38 on Saturday. During recess, Tess drafts a message: "Happy birthday, Joy. I hope this year is good to you and the kids." No mention of the house, no hints. She waits a day, then shows it to Rina over coffee. Rina nods. "It\'s kind, and it asks for nothing." Tess saves it for Saturday morning, then changes "good to you" to "kind to you" and back again.',
      idea: [
        'If you decide to reach out, start with a short greeting. Leave out the old argument and any request for an apology. A plain hello has the best chance of going well.',
        "Write it, wait a day, and read it again when you're calm. Before you send it, think about how you'll handle it if nobody replies at all.",
      ],
      practice: {
        kind: 'try',
        prompt: "Pick one thing to do today, then tick it when it's done.",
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
      carry: 'Send it for your own sake. Whether they reply is up to them.',
    },
    {
      title: 'Who helps you heal',
      story:
        'Saturday morning, Tess sends the birthday message. By noon it says Seen. No reply. The old sting comes back, and she feels foolish for trying. Instead of replaying it alone, she calls Rina, who listens and reminds her why she sent it. Then Ben takes the kids out for merienda so Tess can nap. By evening it still stings. She checks the phone once more, then leaves it charging in the bedroom.',
      idea: [
        'Replaying a hurt alone at night tends to make it bigger. Pick one or two people who calm you down instead of stirring things up, like a friend who listens or a counselor.',
        "When it flares, call one of them before the replay gets going. Saying it out loud to someone who won't take sides usually shrinks it.",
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
        'Call one person from your list and tell them honestly how this week has been.',
      carry: 'Call someone before the replay starts, instead of after.',
    },
    {
      title: 'Your next steps',
      story:
        'Two days later, Joy replies: "Thanks." Just that. Not long ago one word from Joy would have kept Tess up all night. She reads it, puts the phone face down and helps Mika with her fractions. Later she writes two next steps in her planner: stay out of group chat fights, and say hello to Joy at Christmas. She underlines the second one.',
      idea: [
        'The anger will come back now and then, usually around the holidays or when someone stirs it up. Each time, you make the same choice you made before. For most people it gets easier, though not in a straight line.',
        "Pick next steps you'd actually do on an ordinary Tuesday. One or two are plenty.",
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
      mission: 'Pick one step from your list and do it before bed.',
      carry: 'Choose steps you can keep on a busy week.',
    },
    {
      title: 'Your plan',
      story:
        'Sunday lunch at the old house. Nanay asks if Joy is coming home for Christmas. "Maybe," Tess says. "If she does, I\'ll say hello." She means it, mostly. Some nights she still argues with Joy in the dark, and Joy may never say sorry. After lunch Tess helps Nanay count the good plates for Christmas. She counts enough for Joy\'s family too.',
      idea: [
        "Below is everything you picked over these three weeks, from your reasons on the first day to the people you'd call.",
        'The old hurt will still come back at odd times, at a family party or when a name comes up. When it does, open this and use the part that fits. The other person may never apologize. Nothing in this plan depends on them.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is the plan you built. Open it again the next time the old hurt flares.',
      },
      mission:
        'Screenshot your plan, or copy the part you need most onto the card in your wallet.',
      carry: 'They may never say sorry. You can still have your nights back.',
    },
  ],
};
