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
    "This is for you if porn takes up more of your time than you want it to, whether you'd like to cut back or it already feels out of your control. Over 21 days you work out when and why your urges show up, and you build a plan for those exact moments out of your own answers.",
    "Each day takes about five minutes. It opens with a line about your own day, then one idea, one practice you do by tapping, and one mission for later. A quick check-in asks if you're porn-free today, and each yes adds to a total that never goes down. A missed day or a slip resets nothing, and your answers stay on your phone.",
  ],
  marker: {
    ask: 'Porn-free today?',
    yes: "I'm porn-free today",
    hard: 'Today was hard',
    yesReply: 'Today is marked, and it stays in your total for good.',
    hardReply:
      'Thank you for checking in. What came right before it: the time, the place, the feeling? Open your plan or your swap list now. Your total stays where it is, and tomorrow gets its own mark.',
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
      opener:
        "If you're here after another night that went later than you meant, with the phone still on the pillow, start with why you want this to change. Today you pick the reasons that are actually yours.",
      idea: [
        'This habit got stronger each time you repeated it, and it weakens the same way, each time the cue comes and you do something else. That takes a few weeks.',
        'Today is about why you want to change. A reason you picked yourself holds up better against an urge than a rule someone handed you. If only one option below is true for you, tap only that one.',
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
        'Copy your top reason onto a scrap of paper and slip it inside your phone case.',
      carry:
        'Bring your reason to mind once today, ideally when the phone is already in your hand.',
    },
    {
      title: 'The habit loop',
      opener:
        'Lying down with the phone "just to scroll" is how it starts for a lot of people, and twenty minutes pass before they notice. Today you look at when and where it tends to begin for you.',
      idea: [
        'A habit runs as a loop: cue, urge, routine, then a short stretch of relief. The relief is what keeps the loop going, because it makes the routine feel worth repeating.',
        'Start with the cues, since they repeat and are the easiest part to catch. For most people they are a time and a place, like lying in bed with the phone after a long shift.',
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
        'Jot down the time and where you are when an urge shows up today.',
      carry: 'Catch one cue today, even if you catch it late.',
    },
    {
      title: "What's underneath",
      opener:
        'When you skip a meal and get home wiped out, does the urge show up right on time? Today you learn a quick check for what might be sitting underneath it.',
      idea: [
        'Urges rarely come out of nowhere. Usually a feeling or a need comes first, and the habit has become the fastest way to cover it. HALT is a quick check: am I hungry, angry, lonely or tired?',
        "If the answer is hungry, eat. If it's tired, sleep. The habit covers the feeling for a while and leaves the need where it was.",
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
        "At your riskiest hour today, run HALT and deal with the answer first, even if it's only a snack.",
      carry:
        "When an urge comes today, ask whether you've eaten and slept first.",
    },
    {
      title: 'Make it slower',
      opener:
        "If your phone charges within arm's reach of your bed, the habit is one tap away every night. Today you move a few things around so getting to it takes more steps.",
      idea: [
        "When something is one tap away, the urge gets there before you've had a chance to think. Friction means putting steps between you and the habit.",
        "A charger across the room or a filter you'd have to switch off adds maybe half a minute. That is often long enough for the urge to drop. Set it up now, before you're tired.",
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
        "Find an outlet you can't reach from bed and charge your phone there when you lie down.",
      carry: 'Put one more step between you and the phone today.',
    },
    {
      title: 'Urges are waves',
      opener:
        'An urge at 1 a.m. can feel like it will only get louder until you give in. Today you practice the urge wave while things are quiet, so you already know the steps when a real one comes.',
      idea: [
        'An urge feels like it will keep climbing until you act on it. Left alone, it usually rises, tops out and drops within minutes.',
        'Urge surfing means you neither fight it nor obey it. You find where it sits in your body, often the chest or hands, and breathe slowly while it runs its course. The first few times feel awkward and long.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Try the urge wave now, even with no urge, so it feels familiar later.',
      },
      mission:
        'Next time an urge comes, open the urge wave and keep breathing until it drops.',
      carry:
        'If an urge comes today, time it. Most are shorter than they feel.',
    },
    {
      title: 'A slip is not a restart',
      opener:
        "What do you usually say to yourself the morning after a slip? Most people reach for something harsh, and it rarely helps them stop. Today you choose the words you'd rather hear in that moment.",
      idea: [
        'The riskiest part of a slip is the hour after, when the thought "I\'ve ruined everything, so why stop now" shows up. Believing it is what usually turns one slip into several.',
        'So skip the verdict and look at what happened. What was the cue, and what were you feeling? Then do one thing from your plan, like putting the phone back on its charger across the room. Your porn-free days stay counted.',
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
        "Stick the words you picked beside your phone charger, where you'll see them when you reach for it.",
      carry: 'After a slip, find the cue, then do the next thing on your plan.',
    },
    {
      title: 'Your swap list',
      opener:
        'At 2 a.m. with an urge running, few people can think of anything else to do. Today, while your head is clear, you choose what your hands will do instead and keep the list where you can find it.',
      idea: [
        'An urge pushes you to do something, so give it something else to do. The swaps that work best change your body or your surroundings, like cold water on your face or getting out of the room.',
        'Pick them now, while you can think. In the middle of an urge, deciding is hard, and reading off a list you already made is much easier.',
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
        "Do your first swap once today, while there's no urge, to see how long it really takes.",
      carry:
        'When the urge comes, read the list. You already did the deciding.',
    },
    {
      title: 'Plan your evenings',
      opener:
        'Rest days and long weekends with nothing planned tend to end the same way, in bed with the phone. Today you put one ordinary plan into tonight.',
      idea: [
        "Unplanned free time is where a lot of slips happen. Hours with nothing in them get filled by whatever is closest, and at home that's usually the phone.",
        "The plan can be ordinary. Cook something, or tell someone you'll meet them at five, so there's a time you have to be somewhere. If you work nights, your evening is whenever your shift ends.",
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
        'Get out of your room for half an hour of your free time today, somewhere with other people.',
      carry: 'Decide what your free hours are for before they start.',
    },
    {
      title: 'The thoughts that open the door',
      opener:
        'Some thoughts show up right before a slip sounding perfectly fair, often on the jeepney ride home after a draining day. Which ones does your head use? Today you hear a few and see how to answer them.',
      idea: [
        '"Just this once." "I deserve it." Thoughts like these tend to show up right before a slip, mostly when you\'re tired or low, and they sound reasonable at the time.',
        "Calling it a permission thought, even silently, puts a little distance between you and it. Then answer it the way you'd answer a friend who said it to you, honestly and without a lecture.",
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
          'Give this one ten minutes first. Put the phone in another room and see where the urge is after that.',
          "You do deserve something after today. Pick a treat you'll still be glad about tomorrow, like real food or a long shower.",
          'Maybe nobody will. You started this for reasons of your own, and they still count when no one is watching.',
          'Stopping here keeps it to one slip, and one is a lot easier to come back from than three.',
          'Looking is usually where the loop starts. Closing the app right now takes one tap.',
          'Lying there with the phone usually keeps you awake longer. Get up, go to another room and read until you feel heavy.',
        ],
      },
      mission:
        "Save the permission thought you hear most, plus your answer to it, in your phone's notes.",
      carry:
        'Give a permission thought a name when you hear it, and answer it like a friend would.',
    },
    {
      title: 'Connection over isolation',
      opener:
        'How many people did you actually talk to this week, outside work and the family group chat? If the honest count is small, today you write down who you could reach.',
      idea: [
        "A lot of the time, porn is filling in for people. When you're on your own a lot, whole days pass without a real conversation, and the phone is always there.",
        'Start by listing who you could reach, then talk to one of them about anything, a game or what you had for lunch. Talking often helps more than talking deep, at least at first.',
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
      mission: 'Text one person on your list today about anything except work.',
      carry:
        'Porn has been filling in for people. Give a real person some of that time today.',
    },
    {
      title: 'Tell one person',
      opener:
        "Telling one person you're working on this can feel harder than the habit itself. Today you decide who that could be and what your first sentence would sound like, even if you say it later.",
      idea: [
        'Keeping it secret means carrying it alone, and that tends to keep the habit going. Telling one person you trust makes it easier to stick with the change.',
        'You decide how much to say. "I\'m trying to break a habit, can you check on me?" is plenty. A weekly text from someone who knows helps most on the days you feel like giving up on it.',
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
        "Pick one person you trust and tell them you're working on a habit. How much you say is up to you.",
      carry:
        'A habit is harder to keep going when one person you trust knows about it.',
    },
    {
      title: 'Nights are the hardest',
      opener:
        "Where does your phone spend the night? If it's on the bed with you, it's the last thing you see before sleep and the first thing you reach for. Today you pick sleep habits that keep it off the bed.",
      idea: [
        "For many people the riskiest stretch is the half hour before sleep, whether that's midnight or eight in the morning. You're tired, and the phone is right there. Tired people are worse at saying no to anything.",
        'So the routine before bed does double duty. It helps you sleep, and it keeps the phone out of the bed. Charge it out of reach, and use something else for the alarm.',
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
        "Half an hour before you sleep, put the phone on its charger and do anything that isn't a screen.",
      carry: 'Your phone gets its own spot to sleep, away from the bed.',
    },
    {
      title: 'Burn off the stress',
      opener:
        'When targets go up at work or exams pile up, you can feel it in your neck and shoulders by evening. Today you pick one way to move that fits wherever you are.',
      idea: [
        "Stress sits in the body as tension, and the habit has been one way of letting it out. Moving does that job too, and you don't feel worse afterwards. A ten-minute walk can take the edge off an urge, though it won't always make it go away.",
        'Use whatever is around, like squats beside your bed or the stairs at work.',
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
      carry: 'When your shoulders creep up today, move first and decide after.',
    },
    {
      title: 'Ride the wave again',
      opener:
        'Riding out an urge usually feels long and awkward the first few times. Today you do it again, now or when the next one comes, and notice how long the peak lasts.',
      idea: [
        'Some urges hit harder than others, usually when something stings, like a photo of an ex or a bad day at work. The wave works the same way on those, though it can stay at the top longer.',
        'Each time you ride one out, the habit loses a bit of its hold. Over weeks, many people find urges come less often and pass sooner, with bad days mixed in.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt: 'Ride the wave once more, now or the next time an urge comes.',
      },
      mission:
        'During the next urge, check the clock when it feels strongest and again when it drops.',
      carry:
        'A strong urge can sit at the top for a while and still come down.',
    },
    {
      title: 'What real closeness needs',
      opener:
        "What do you actually want, a partner someday or friends who really know you? Today you name what you'd like more of with the people around you.",
      idea: [
        'Porn can shape what you expect from people without you realizing. On a screen, closeness is instant and only goes one way. With a real person it takes months, and they have moods and opinions of their own.',
        'It helps to know what you want with people, so quitting has something on the other side of it.',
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
        'Ask someone a real question today and let them finish before you say anything.',
      carry: "Real people take time to get to know, and that's normal.",
    },
    {
      title: 'Guilt and shame',
      opener:
        "After a slip there's often a voice saying you'll never change, and it can stay loud all day. Today you learn the difference between guilt and shame, and which one is worth listening to.",
      idea: [
        'Guilt says "I did something wrong," and it can point you to what to do differently. Shame says "I am wrong," and it mostly makes people hide, which keeps the habit going.',
        "People who go easy on themselves after a setback tend to get back on track sooner. Talk to yourself the way you'd talk to a friend who told you the same thing.",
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
        'Before you sleep, read one of the lines you picked out loud, even if it feels awkward.',
      carry:
        "Use the voice on yourself that you'd use with a friend who slipped.",
    },
    {
      title: 'High-risk times',
      opener:
        "By now you probably know your riskiest moments, maybe payday drinks with the team or an empty house on a long weekend. Today you write an if-then plan for them while you're calm.",
      idea: [
        'An if-then plan ties a risky moment to an action you picked in advance: "If I\'m alone tonight, I\'ll call someone." It sounds too simple, and it still works for a lot of people, because the deciding happened earlier, when you were calm.',
        'Start with the moments you tapped on day 2, and write one plan for each.',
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
        'Stand where your riskiest moment usually happens and say your top if-then plan there once.',
      carry:
        'When the moment comes, follow the plan instead of arguing with the urge.',
    },
    {
      title: 'Fill the space',
      opener:
        'Late nights and rest days are usually where the phone takes the most hours. Today you choose what could go into some of that time instead, something that asks a little effort of you.',
      idea: [
        'Cutting back on porn frees up time, often more than people expect. If that time stays empty, boredom tends to drag the old habit back into it.',
        'Fill it on purpose with something that takes a bit of effort, like a sport or a course, and put it on your calendar so it actually happens.',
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
        "Put twenty minutes on today's calendar for one thing you picked, and keep the appointment.",
      carry: 'Give some of the time you get back to something you care about.',
    },
    {
      title: "What's changing",
      opener:
        "Nearly three weeks in, what would you say if a friend asked how it's going? Today you look honestly at what has changed, even slightly, and what hasn't moved yet.",
      idea: [
        "When you're in the middle of changing something, it's hard to see. The hard days stick in memory, and the ordinary good ones blur together.",
        "So check on purpose. Compare a normal morning now with one from the first week, or count the urges you've ridden out. Some things will be better and some won't have moved yet.",
      ],
      practice: {
        kind: 'pick',
        prompt: "What's different so far? Tap anything, even if it's small.",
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
        "On paper, list anything that's different since day 1, even if it's one line.",
      carry:
        "Look for one thing today that's easier than it was three weeks ago.",
    },
    {
      title: 'Early warning signs',
      opener:
        'A new shift schedule or a heavy week can quietly bend your routine before any urge shows up. Today you name the early signs in your own week, so someone you trust can watch for them too.',
      idea: [
        'Most slips start days before they happen, with changes that look harmless, like staying up later or making excuses to skip things. These are early warning signs, and yours will be your own.',
        "They're much easier to handle than an urge at full strength. When you spot one, open your plan and do the first thing on it.",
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
        'Tell someone you trust one of your warning signs, so they know what to ask about.',
      carry: 'A warning sign you spot early is a cue to open your plan.',
    },
    {
      title: 'Your plan',
      opener:
        'Your answers from the last three weeks are now one plan. Today you read it through while things are calm, so you know where everything is on the night you need it.',
      idea: [
        'The plan below is everything you tapped over three weeks, from your reasons to the people you can text. It works best if you read it on ordinary days too, before you need it.',
        "Urges will keep coming for a while, especially after bad days and late nights. If you slip, open the plan and find the moment it didn't cover. Your porn-free days stay counted, and nothing resets.",
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is the plan you built. Read it once now, start to finish.',
      },
      mission:
        'Screenshot your plan, or copy the swaps onto a card that fits in your wallet.',
      carry: 'On a bad night, open the plan before you open anything else.',
    },
  ],
};
