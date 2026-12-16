import type { FreedomPathContent } from '../types';

export const PORN_EN: FreedomPathContent = {
  slug: 'porn',
  metaTitle: 'How to stop watching porn: a free 21-day path | HopeBegins',
  metaDescription:
    'A free, private 21-day path to break a porn habit, a few minutes a day. Learn your cues, ride out urges and build a plan. A slip never resets it.',
  keywords: [
    'how to stop watching porn',
    'how to quit porn',
    'porn habit',
    'how to stop porn urges',
    'porn addiction help',
    'how to stop watching porn at night',
    'quit porn self help',
  ],
  intro: [
    "This path is for anyone who wants porn to take up less of their life, whether it's a habit you'd like to cut back or one that feels out of control. Over 21 days you learn how the habit works, what sets it off, how to ride out an urge and who can help.",
    "Each day takes about five minutes: a scene from Migo's story, one short idea, one practice you do by tapping, and one mission for later in your day. Every day, a quick check-in asks if you're porn-free today, and each yes adds to a total that never goes down. Miss a day or slip, and you pick up where you left off. Nothing resets, and your answers stay on your phone.",
  ],
  hero: {
    name: 'Migo',
    intro:
      'Migo is 24 and works the night shift at a call center in Cebu. He lives in a boarding house. After shifts, wired and alone, he watches porn on his phone. He wants to stop: it is eating his sleep, and he wants a real relationship.',
  },
  marker: {
    ask: 'Porn-free today?',
    yes: "I'm porn-free today",
    hard: 'Today was hard',
    yesReply:
      'Today is marked, and it counts forever. Nothing can take it away.',
    hardReply:
      'Thank you for checking in. A hard day is information: what was the cue, the feeling, the time? Open your plan or your swap list now. Your total stays, and tomorrow is a fresh mark.',
    count: { one: '{n} porn-free day', many: '{n} porn-free days' },
  },
  sos: {
    label: 'Urge right now?',
    note: 'Ride it out for three minutes',
    tool: 'urge',
  },
  wins: { one: '{n} urge ridden out', many: '{n} urges ridden out' },
  kit: {
    reasons: "Why I'm doing this",
    triggers: 'My high-risk moments',
    feelings: 'Feelings that come before',
    signs: 'Early warning signs',
    setup: 'How my phone and room are set up',
    plans: 'My if-then plans',
    swaps: 'What I do instead',
    words: 'What I tell myself after a hard day',
    people: 'Who I can reach',
  },
  help: {
    title: 'When to get more help',
    text: [
      'Sometimes a habit needs more help than a phone can give. Talk to a counselor, therapist or doctor if it feels out of control, takes hours of your day, hurts your relationships, work or sleep, or keeps going even though you want to stop.',
      'This is more common than people think, and it gets better with help. Talking therapy such as CBT helps many people change habits like this one, and a good counselor listens without judging.',
      'If low mood or thoughts of ending your life come with it, call a crisis line now. Talking to someone right away can help you get through the next hour.',
    ],
  },
  days: [
    {
      title: "Why you're here",
      story:
        "Migo's shift at the call center ends at six in the morning. On the jeepney home, he sees his face in the window: tired again. Yesterday he slept three hours, and the phone took the rest. In his room, he opens this path and taps his reasons: sleep better, a real relationship someday, feel in control again. He writes the first on a sticky note. Next, he wants to know why the phone keeps winning.",
      idea: [
        'Your brain learned this habit by repeating it. What the brain learned, it can unlearn, with practice and patience. It starts with knowing why you want to change.',
        'Think about what you want more of: better sleep, clear focus, closer people, more time. When an urge shows up, a reason you chose yourself holds up better than a rule someone handed you.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'Why do you want to change? Tap all that matter to you.',
        options: [
          'Be present with people I love',
          'Sleep better',
          'Focus on work or study',
          'Respect myself',
          'Have more time',
          'Have a real, healthy relationship',
          'Live by what I believe',
          'Feel in control again',
        ],
      },
      mission:
        'Write your top reason on paper today and keep it in your wallet or by your bed.',
      carry:
        'Keep one reason in mind today. It belongs to you, and it is worth coming back to.',
    },
    {
      title: 'The habit loop',
      story:
        'Today Migo watches for the pattern. The shift ends with angry callers still ringing in his head, and he rides home wired. At the boarding house, his boardmates are asleep or at work. He lies down with his phone, "just to scroll." There it is: after shift, alone, in bed, phone in hand. He taps those cues one by one. Written down, the loop looks smaller. He wonders what sits underneath it.',
      idea: [
        'Habits run in a loop: a cue, then the urge, then the routine, then a short burst of relief. That relief teaches the brain to run the loop again.',
        'A cue can be a time, a place or a feeling, like lying in bed with your phone after a long day. Cues are the easiest part of the loop to spot, so start there.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'When does the urge tend to show up? Tap all that fit.',
        options: [
          'Late at night',
          'Alone in my room',
          'In bed with my phone',
          "When I'm bored",
          'After a stressful day or shift',
          'While scrolling social media',
          'After drinking',
          'On weekends or rest days',
          "When I can't sleep",
        ],
      },
      mission:
        'Note the time, the place and your feeling the next time an urge shows up today.',
      carry:
        'Notice one cue today. Seeing the loop is the first step to changing it.',
    },
    {
      title: "What's underneath",
      story:
        'At half past seven, the urge shows up right on time. This time Migo stops and runs HALT. Hungry: yes, he skipped his meal break. Angry: a little, at one caller. Lonely: the room is silent. Tired: very. He buys pandesal at the sari-sari store downstairs, eats it slowly, and sends a meme to his barkada group chat. The urge is still there, and quieter now.',
      idea: [
        'Urges rarely come out of nowhere. Often a feeling comes first, and the habit has become a quick escape from it. A handy check is HALT: am I hungry, angry, lonely or tired?',
        "Naming the feeling gives you a choice. If you're lonely, a message to a friend meets the real need. If you're tired, sleep does. The habit only covers the feeling for a while.",
      ],
      practice: {
        kind: 'pick',
        kit: 'feelings',
        prompt: 'Which feelings often come before an urge? Tap all that fit.',
        options: [
          'Bored',
          'Stressed',
          'Lonely',
          'Sad',
          'Anxious',
          'Angry',
          'Tired',
          'Rejected',
          'Restless',
        ],
      },
      mission:
        'At your riskiest hour today, run HALT and meet that need first: eat, call someone, cool down or sleep.',
      carry:
        'When an urge comes today, pause and ask: what am I feeling right now?',
    },
    {
      title: 'Make it slower',
      story:
        'Before sleep, Migo moves his charger to the shelf by the door, four steps from his bed. He deletes the browser he used most and sets a screen limit for his sleeping hours. Lying down without the phone feels strange. He stares at the ceiling, restless, and thinks about getting up for it. Four steps are just enough to make him think twice. He falls asleep before he decides.',
      idea: [
        'Habits love an easy path. When something is one tap away, the urge wins before you have time to think. Friction means adding steps between you and the habit.',
        "A phone charging in another room or a filter you'd have to switch off gives the thinking part of your brain time to catch up. Set it up now, for the tired you later.",
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: "Tap the changes you'll make. Start with one today.",
        options: [
          'My phone charges outside my bedroom',
          'Content filters or screen limits are on',
          'Apps that lead there are deleted',
          'Accounts that trigger me are unfollowed',
          'I use my devices in shared spaces',
          'I put my phone away at a set time',
        ],
      },
      mission:
        'Tonight, or after your shift, leave your phone charging by the door before you lie down.',
      carry:
        'Make one thing a little slower today. Small bits of friction add up.',
    },
    {
      title: 'Urges are waves',
      story:
        'On his break at three in the morning, Migo sits in the office pantry and tries the urge wave with no urge at all, just to learn it. It feels a little silly. Hours later, in bed, a real urge comes. He finds it in his chest and his hands, breathes slowly, and watches. It climbs, peaks and fades within a few minutes. He taps "I\'m porn-free today" for the fifth time.',
      idea: [
        'An urge can feel like it will keep growing until you act on it. It works more like a wave: it rises, peaks and falls, usually within minutes, if you leave it alone.',
        'Urge surfing means watching the wave instead of fighting it or obeying it. Notice where you feel it in your body, breathe slowly, and let it pass. It gets easier with practice.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Try the urge wave now, even with no urge, so it feels familiar later.',
      },
      mission:
        'Use the urge wave the next time an urge comes today, and watch it fall.',
      carry:
        "If an urge comes today, it's a wave. Breathe, watch it, and let it pass.",
    },
    {
      title: 'A slip is not a restart',
      story:
        'A customer shouts at Migo for twenty minutes, and his team lead flags the call. At dawn he is wired and alone, and he takes the phone to bed "just for a minute." He slips. The old voice says, "You\'ve ruined everything." Migo opens the path and treats the slip as information: bad call, no breakfast, phone in bed. He taps "Today was hard." His total stays at five. The charger goes back by the door.',
      idea: [
        'Slips happen to many people who are changing a habit. What you do next matters most. The trap is thinking "I\'ve ruined everything" and giving up, which often leads to more slips.',
        'Treat a slip as information: what was the cue, the feeling, the time? Shame feeds the cycle. Getting back to your plan breaks it. Your porn-free days stay counted.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Tap the words you want to hear after a hard day.',
        options: [
          "One slip doesn't erase my progress.",
          'What led to it? I can learn from that.',
          "I'm back on my plan today.",
          'My porn-free days still count.',
          "I'm more than this habit.",
          "Guilt guides me. Shame doesn't get the last word.",
        ],
      },
      mission:
        'Write the words you picked on paper and put them by your phone charger tonight.',
      carry: 'A slip is one moment. Your plan is still here, and so are you.',
    },
    {
      title: 'Your swap list',
      story:
        "Before his shift, while his head is clear, Migo writes his swap list. Cold water on his face. Twenty push-ups. A walk to the sari-sari store. A message to his barkada. He keeps it in his phone's notes. At eight in the morning, after a long shift, the urge comes again. He skips the debate and follows the list: push-ups, cold water, sleep. It works faster than he expected.",
      idea: [
        'An urge pushes you to act, so have a different action ready. A swap is what you do instead. The best ones change your body or your place: moving, cold water, stepping outside, talking to someone.',
        'Choose your swaps now. In the middle of an urge, thinking is hard, and following a list you already made is much easier.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: "Tap the swaps you'd really do.",
        options: [
          'Go for a walk',
          'Splash cold water on my face',
          'Message or call someone',
          'Take a shower',
          'Do push-ups or squats',
          'Leave the room',
          'Make tea or a snack',
          'Listen to music',
          'Pray',
        ],
      },
      mission:
        'Try your first swap once today, before any urge comes, so your body knows it.',
      carry:
        'Keep your first swap in mind, so it is ready the moment you need it.',
    },
    {
      title: 'Plan your evenings',
      story:
        "It's Migo's rest day, and empty rest days used to end the same way. Today he gives the evening a shape first. He posts in the barkada group chat: basketball at the barangay court at five? Three say yes. He plays until the court lights come on and eats barbecue with them after. As they leave, Jomar, his best friend, asks why he's been so quiet lately.",
      idea: [
        'Empty evenings are a high-risk time. Boredom, a quiet room and a phone make an easy cue. A plan gives those hours a shape before the urge does.',
        'Keep it small: cooking dinner, a call with family, a game of basketball, an hour on a hobby. What matters is that something good is waiting. If you work nights, plan your hours off the same way.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pick one thing to do for tonight, then tick it when it is done.',
        options: [
          'Plan one good thing for tonight',
          'Message a friend to meet up',
          'Spend 10 minutes on a hobby',
          'Set a bedtime and an alarm for it',
          'Call someone in my family',
          'Pick a simple dinner to cook',
        ],
      },
      mission:
        'This evening, spend 30 minutes out of your room: a walk, a game or a visit.',
      carry: 'Give tonight a shape before the urge tries to.',
    },
    {
      title: 'The thoughts that open the door',
      story:
        'Walking home from the jeepney stop after a rough shift, Migo hears a thought: "I deserve it after today." It sounds fair. Then he recognizes it as a permission thought, the habit talking. He answers it the way he would answer a friend: you do deserve something good, so pick something that helps tomorrow too. He stops at the carinderia for hot champorado, eats it slowly, and goes home to sleep.',
      idea: [
        'Before a slip, the mind often hands you a permission thought. It sounds reasonable in the moment: "Just this once" or "I deserve it." These thoughts are part of the loop, and they show up most when you\'re tired or low.',
        "Spotting one is often enough to slow things down. Have a calm, honest answer ready, the way you'd answer a friend who said it.",
      ],
      practice: {
        kind: 'pick',
        prompt: "Tap a thought you've heard in your head to see a calm answer.",
        options: [
          'Just this once',
          'I deserve it after today',
          'No one will know',
          'I already slipped, so why not',
          "Looking isn't a big deal",
          "I can't sleep anyway",
        ],
        replies: [
          'Once is how the habit keeps itself going, and this urge will fade in a few minutes if you ride it out.',
          'You do deserve something good after today, so pick a treat that leaves you feeling better tomorrow.',
          "You're doing this for yourself, so what counts is how you'll feel afterwards.",
          'One slip stays one slip if you stop here, and your plan is right where you left it.',
          'Looking is often the first step of the loop, and right now is the easiest moment to step away.',
          'Get up, go to another room and read for a bit, since sleep usually comes back sooner that way.',
        ],
      },
      mission:
        "Write down one permission thought you hear today and the calm answer you'll give it.",
      carry:
        "When a thought gives you permission, name it: that's the habit talking.",
    },
    {
      title: 'Connection over isolation',
      story:
        "On his rest day, Migo notices how quiet his life has become. His boardmates work other shifts, and his family is back home in Bohol. He lists the people he could reach: Jomar, his kuya Jun, an e-coach. Then he calls his kuya about nothing much, basketball and their mother's new dog. They laugh for half an hour. Jomar's question from the court is still on his mind.",
      idea: [
        'Porn often fills a gap: loneliness, boredom, or stress with nowhere to go. People fill that gap better. Feeling known and cared for meets the need the habit only covers for a while.',
        'Secrecy makes a habit stronger, and connection makes it weaker. Start by naming the people you could reach. A chat about anything at all counts.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Who could you reach out to? Tap all that fit.',
        options: [
          'A close friend',
          'A brother or sister',
          'A parent or relative',
          'My partner',
          'A mentor or leader I trust',
          'A support group',
          'A counselor',
          'A HopeBegins e-coach',
        ],
      },
      mission:
        'Send one message today to someone on your list, about anything at all.',
      carry: 'People meet the need that the habit only covers for a while.',
    },
    {
      title: 'Tell one person',
      story:
        'After basketball, Migo and Jomar sit outside the sari-sari store with two cold drinks. Migo\'s heart is pounding. "Bai, I\'m trying to quit something. Porn. It\'s wrecking my sleep." Jomar nods slowly. "Respect, bai. I\'ve had that fight too. Want me to check on you every week?" Migo laughs, mostly from relief. Walking home under the streetlights, the habit feels a size smaller.',
      idea: [
        'Shame grows in secret. Telling one person you trust, even a little, often takes some of the weight off, and the habit starts to feel smaller.',
        'You choose how much to share. "I\'m working on a habit I want to break" is enough. A weekly check-in, even one text, helps on the days you feel like stopping.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one to do now, then tick it when it is done.',
        options: [
          "Choose the one person I'll tell",
          "Write the first sentence I'll say",
          'Ask someone to check on me each week',
          'Share my plan with someone I trust',
          'Message a HopeBegins e-coach',
          'Look up a support group',
        ],
      },
      mission:
        "Tell one person you trust today, in your own words, that you're working on a habit.",
      carry: 'Shame gets smaller when someone you trust knows.',
    },
    {
      title: 'Nights are the hardest',
      story:
        "Migo's night starts at eight in the morning, with the sun already up. Today he builds a real sleep routine for it: a dark cloth pinned over the window, a cheap alarm clock from the mall, the phone on the shelf by the door, and ten minutes with a paper book. He sleeps six hours straight for the first time in weeks, and wakes up hungry and clear-headed.",
      idea: [
        "For many people, the riskiest time is just before sleep, whether that's midnight or eight in the morning after a night shift. You're tired, the room is quiet, and the phone is right there. A tired brain finds it harder to say no.",
        'A calm routine before sleep helps twice: you sleep better, and the urge gets fewer chances. Let your bed be for sleep, with the phone out of reach.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: "Tap the sleep habits you'll try.",
        options: [
          'Lights out at a set time',
          'A real alarm clock instead of my phone',
          'A paper book instead of a screen',
          'No screens in bed',
          'A dark, quiet room, even by day',
          'A calm routine before sleep',
          "I get up if I can't sleep",
        ],
      },
      mission:
        'Put your phone down 30 minutes before lights out tonight and do one calm thing instead.',
      carry:
        'Let your bed be for sleep, and give your phone a place of its own.',
    },
    {
      title: 'Burn off the stress',
      story:
        "A new account starts at work, and the targets get tougher. By the end of his shift, Migo's shoulders are up near his ears. He knows this feeling now: stress looking for a way out. Instead of heading straight to bed, he gets off the jeepney two stops early and walks the rest. In his room he does twenty squats. When he lies down, the stress has somewhere else to go.",
      idea: [
        'Stress builds up in the body, and the habit can feel like a way to let it out. Moving your body does that job better. Even a short walk can lower stress and take the edge off an urge.',
        'No gym needed. Squats in your room, a walk around the block or the stairs at work all count.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one way to move in the next hour, then tick it.',
        options: [
          'Walk for 10 minutes',
          'Do 20 squats',
          'Do 10 push-ups',
          'Stretch for five minutes',
          'Shoot hoops or kick a ball around',
          'Dance to two songs',
          'Take the stairs instead of the elevator',
        ],
      },
      mission:
        'After work or class today, move for 15 minutes before you sit down at home.',
      carry: 'When stress builds today, move your body first and decide after.',
    },
    {
      title: 'Ride the wave again',
      story:
        "Rest day, two in the morning. Migo's body clock still thinks it's work, and he can't sleep. Scrolling, he sees a photo of his ex with someone new. The urge comes hard and fast. He opens the urge wave, sits on the floor, and breathes. It peaks around the third minute, and he keeps breathing. He splashes cold water on his face and texts Jomar: \"Rough night. Made it.\" By three, it has passed.",
      idea: [
        'Every urge you ride out teaches your brain something: this feeling rises, peaks and passes, and nothing bad happens when you leave it alone.',
        'That lesson grows with practice. Many people find their urges come less often and pass faster over time. Use the urge wave again today, now or when the next urge shows up.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt: 'Ride the wave once more, now or the next time an urge comes.',
      },
      mission:
        'Use the urge wave the next time an urge comes, and notice the moment it peaks.',
      carry: 'Each urge you ride out is a step, and every step counts.',
    },
    {
      title: 'What real closeness needs',
      story:
        'On his break at three in the morning, Migo eats with Lea from the next team. They talk about home, her younger sisters, his plan to save for a small business. He listens and asks more, and she laughs at his bad jokes. Nothing about it is fast. Walking back to his desk, he knows what he wants more of: real conversations, and closeness that goes both ways.',
      idea: [
        'Porn can quietly shape what we expect from people: that closeness is instant, one-sided and always on demand. Real relationships move at a slower pace.',
        'Real closeness grows from trust, respect, talking, listening and caring how the other person feels. Knowing what you want with people gives you something to move toward, as well as something to move away from.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'What do you want more of with the people in your life?',
        options: [
          'More real conversations',
          'Closeness that goes both ways',
          'Trust with the people I love',
          'Confidence around people',
          'Respect, given and received',
          'Patience with others and myself',
          'More fun with friends',
        ],
      },
      mission:
        'Have one real conversation today: ask someone a question and listen to the whole answer.',
      carry: 'Real closeness grows slowly, and it is worth the wait.',
    },
    {
      title: 'Guilt and shame',
      story:
        'Payday. After shift, the team goes out for drinks, and Migo gets home at ten in the morning, tired and a little drunk. The phone comes to bed. He slips. When he wakes, shame starts shouting: "You\'ll never change, so why try?" He catches it. Guilt sounds different: "I don\'t like that choice, and I can see what led to it." He taps "Today was hard." His total stays at fourteen.',
      idea: [
        'Guilt says, "I did something wrong." Shame says, "I am wrong." Guilt can point you toward a better choice. Shame makes people hide, and hiding feeds the habit.',
        "Being kind to yourself after a setback makes change more likely. Talk to yourself the way you'd talk to a good friend who is trying hard.",
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Tap the kind words you want to keep.',
        options: [
          'I can be kind to myself and still change.',
          "I'm learning, and learning takes time.",
          "I'll treat myself like I'd treat a friend.",
          "A bad choice doesn't make me a bad person.",
          "My worth isn't up for debate.",
          'Today counts, whatever yesterday was.',
        ],
      },
      mission:
        "Tonight before sleep, say one kind sentence to yourself out loud, the way you'd say it to a friend.",
      carry:
        "Speak to yourself today the way you'd speak to a friend who is trying.",
    },
    {
      title: 'High-risk times',
      story:
        'Migo looks at what led to his hard day: drinks, no plan, the phone in bed. He writes if-then plans for those exact moments: "If I\'ve been drinking, my phone sleeps by the door." "If a call goes bad, I walk before I go home." He says the first one out loud in his empty room. It feels silly, so he says it twice.',
      idea: [
        'An if-then plan links a risky moment to an action you chose ahead of time: "If I\'m alone tonight, I\'ll call someone." The decision is already made, so the right move comes more easily.',
        'Make plans for the moments you tapped on day 2. When the moment comes, you follow the plan instead of arguing with the urge.',
      ],
      practice: {
        kind: 'pick',
        kit: 'plans',
        prompt: 'Tap the if-then plans that fit your life.',
        options: [
          "If I'm alone tonight, I'll call someone.",
          "If I can't sleep, I'll get up and read.",
          "If I'm stressed, I'll walk first.",
          "If something triggers me online, I'll close the app.",
          "If it's bedtime, my phone stays outside.",
          "If I've been drinking, my phone sleeps outside.",
          "If I'm bored, I'll pick from my swap list.",
        ],
      },
      mission:
        "Say your top if-then plan out loud once today, in the place where you'll need it.",
      carry:
        'When the moment comes, follow the plan instead of arguing with the urge.',
    },
    {
      title: 'Fill the space',
      story:
        'With more sleep, Migo has hours he used to lose. He joins the barangay basketball league with Jomar and starts a free online spreadsheet course, an hour before each shift, hoping for a team lead spot someday. On his rest day he cooks adobo for his boardmates. The empty hours are filling up with things he chose, and the old habit has less room to come back.',
      idea: [
        'As the habit takes up less of your time, it leaves a gap. If nothing fills it, boredom tends to pull the old habit back in.',
        "Think of what you've wanted to try and never had time for: a skill, a sport, a project, more time with friends. A life you enjoy is one of the best ways to keep a habit small.",
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: "Tap what you'd like to make room for.",
        options: [
          'Learn a new skill',
          'Join a sport or class',
          'Volunteer',
          'Start a creative project',
          'Spend time with friends',
          'Read more',
          'Work toward a goal',
        ],
      },
      mission:
        'Block 20 minutes today for one thing you want more of in your life, and do it.',
      carry: 'Give some of the time you get back to something you care about.',
    },
    {
      title: "What's changing",
      story:
        'Jomar checks in like he promised: "How\'s it going, bai?" Migo thinks before he answers. He sleeps six hours most days now. Urges still come, and they pass faster. His boardmate says he looks less like a zombie. Lea said yes to coffee this weekend. "Better," he types. "Still learning." Jomar sends back a basketball and a thumbs up, and Migo goes to work smiling.',
      idea: [
        "Change is easy to miss when you're in the middle of it. The mind remembers the hard days and skips over the good ones.",
        "So look for what's different, even a little: an evening that went well, a morning with more energy, an urge you rode out. Noticing progress gives you a reason to keep going.",
      ],
      practice: {
        kind: 'pick',
        prompt: "What have you noticed? Tap anything, even if it's small.",
        options: [
          'Sleeping better',
          'More focus',
          'Less guilt',
          'More time',
          'Closer to people',
          'More energy',
          'More confident',
          'Urges pass faster',
          "Too early to tell, and that's fine",
        ],
      },
      mission:
        "Before bed tonight, write down three small changes you've noticed since day 1.",
      carry: 'Notice one good thing today, however small, and let it count.',
    },
    {
      title: 'Early warning signs',
      story:
        "Migo's shift moves two hours later, and his sleep gets messy. Within three days he notices old signs: staying up late with his phone, skipping basketball twice, telling himself it's fine. No slip, only signs. He acts early: phone back by the door, a message to Jomar, the court at five. By the end of the week, things have settled. Catching it early took ten minutes.",
      idea: [
        'A slip rarely starts at the moment it happens. It usually begins hours or days earlier, with small changes: staying up later, keeping secrets, pulling back from people. These are early warning signs.',
        "Knowing yours means you can act early, while it's still easy. When you spot one, open your plan: a swap, a call, an earlier night.",
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: "Tap the signs you'd want to catch early.",
        options: [
          'Staying up late with my phone',
          'Hiding what I do',
          'Browsing "just to look"',
          'Pulling away from people',
          'Skipping sleep',
          'Feeling restless',
          "Telling myself it's fine",
          'Dropping the things that help me',
        ],
      },
      mission:
        'Tell someone you trust one of your early warning signs today, so they can ask about it.',
      carry: 'A warning sign you spot early is a cue to open your plan.',
    },
    {
      title: 'Your plan',
      story:
        "Day 21. On his break, Migo reads the plan he built: his reasons, his cues, his swaps, Jomar's name. He screenshots it and copies the swaps onto a card for his wallet. His total says 19 porn-free days. Two days were hard, and both taught him something. Urges still come. He sleeps better, laughs more, and has coffee with Lea this weekend. He is still learning, and he knows what to do next.",
      idea: [
        'Look back at these 21 days. You found your reasons, your cues, your swaps and the people you can reach. That is real work, whatever the days looked like.',
        'Urges may still come, and now you have a plan for them. Keep it close. If you slip, come back to the plan. Your porn-free days stay counted, and nothing resets.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is the plan you built. Read it through, and come back to it whenever you need it.',
      },
      mission:
        'Save your plan today: screenshot it or copy it onto a card for your wallet.',
      carry:
        'Your plan is ready. Every time you come back to it is a step forward.',
    },
  ],
};
