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
      'Migo is 24 and works the night shift at a call center in Cebu. He lives in a boarding house. After shifts, wired and alone, he watches porn on his phone. He wants to stop. It eats into his sleep, and he wants a real relationship someday.',
  },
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
      story:
        'Migo\'s shift at the call center ends at six in the morning. Yesterday he slept three hours, and the phone took the rest. Back in his room he opens this path and taps two reasons: sleep, and a real relationship someday. He writes "sleep" on a sticky note, sticks it to the wall above his pillow, and plugs in his phone right next to it out of habit.',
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
      story:
        'Today Migo watches how it usually starts. The shift ends with one angry caller still in his head, and he rides home wired. His boardmates are asleep or out. He lies down with his phone "just to scroll," and twenty minutes go by before he catches himself. He sits up and taps the cues that were there, after shift and alone in bed. Then he puts the phone face down on the floor, still in reach.',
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
      story:
        'At half past seven the urge shows up, right on schedule. Migo runs through HALT in his head and gets two clear answers: he skipped his meal break, and he is very tired. He goes down to the sari-sari store, eats four pandesal standing at the counter, and sends a meme to the barkada group chat. Nobody replies yet. Back upstairs the urge is still there, though weaker.',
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
      story:
        'Before sleep, Migo moves his charger to the shelf by the door, four steps from his bed. He deletes the browser he used most and sets a screen limit for his sleeping hours. Lying down without the phone feels strange. After a while he gets up, checks the time, and takes the phone back to bed. He watches basketball highlights for half an hour, then carries it back to the shelf.',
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
      story:
        'On his three a.m. break, Migo sits in the office pantry and tries the urge wave with no urge at all, just to learn the steps. A coworker heating pancit asks what he\'s doing. "Breathing," he says. Hours later, in bed, a real urge comes. He breathes and waits. It takes closer to ten minutes than three, and he is bored by the end. He taps "I\'m porn-free today" for the fifth time.',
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
      story:
        'A customer shouts at Migo for twenty minutes, and his team lead flags the call. At dawn he is wired and alone, and he takes the phone to bed "just for a minute." He slips. A voice in his head says he\'s ruined everything. He opens the path anyway and taps "Today was hard." The total still says five. He writes "bad call, no breakfast" on a receipt and puts the phone back on its charger by the door.',
      idea: [
        'The riskiest part of a slip is the hour after, when the thought "I\'ve ruined everything, so why stop now" shows up. Believing it is what usually turns one slip into several.',
        'So skip the verdict and look at what happened. What was the cue, and what were you feeling? Then do one thing from your plan, like putting the phone back by the door. Your porn-free days stay counted.',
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
      story:
        "Before his shift, while his head is clear, Migo writes a swap list in his phone's notes. Cold water and push-ups go at the top, because he can do both at the boarding house without waking anyone. The urge comes after the shift, as usual. He does the push-ups, gets to twelve instead of twenty, splashes his face at the shared sink and lies down. It takes a while, but he sleeps.",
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
      story:
        "It's Migo's rest day. Empty rest days used to end one way, so this time he posts in the barkada group chat first: basketball at the barangay court at five? Three say yes. He plays until the court lights come on and eats barbecue with them after. Walking home, Jomar, his best friend, asks why he's been so quiet lately. Migo says it's the night shift, which is partly true.",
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
      story:
        'Walking home from the jeepney stop after a rough shift, Migo catches himself thinking, "I deserve it after today." It sounds fair, which is the problem. It\'s the kind of thought the habit uses to get permission. He does deserve something after that shift, so he stops at the carinderia and orders champorado with extra tuyo. The thought is still there when he gets home. He leaves the phone by the door and showers.',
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
          'Maybe nobody will. You started this for your own sleep and peace of mind, and those count even when no one sees them.',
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
      story:
        "On his rest day Migo counts how many people he has actually talked to this week, outside of callers. It's two. His boardmates work other shifts, and his family is back in Bohol. He calls his kuya Jun, who is driving and can only talk for ten minutes, mostly about their mother's new dog. Afterwards he taps Jomar and Jun into his list. He isn't sure yet what he would say to either of them.",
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
      story:
        'After basketball, Migo and Jomar sit outside the sari-sari store with two cold drinks. Migo\'s heart is pounding. "Bai, I\'m trying to quit something. Porn. It\'s wrecking my sleep." Jomar nods. "Same, bai, a couple of years back. Want me to check on you every week?" Migo says yes before he can talk himself out of it. Then they argue about the Ginebra game until the store closes.',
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
      story:
        "Migo's night starts at eight in the morning, with the sun already up. He pins an old dark blanket over the window and buys a cheap alarm clock at the mall so the phone can stay on the shelf. In bed he reads a boardmate's old mystery novel and gets four pages in. He wakes twice to tricycle noise and still sleeps about five hours.",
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
      story:
        "A new account starts at work, and the targets go up. By the end of his shift Migo's shoulders are up near his ears, and he wants the phone badly. He gets off the jeepney two stops early and walks the rest in the heat. It helps less than he hoped. In his room he does twenty squats, then lies down with his shoulders still tight and the phone on the shelf.",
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
      story:
        'Rest day, two in the morning, and Migo\'s body clock still thinks he\'s at work. Scrolling, he sees a photo of his ex with someone new, and the urge comes hard. He opens the urge wave and sits on the floor. It peaks around the third minute and then hangs there longer than he wants. He splashes his face, texts Jomar "rough night," and is still awake at four.',
      idea: [
        'Some urges hit harder than others, usually when something stings, like a photo of an ex or a bad call. The wave works the same way on those, though it can stay at the top longer.',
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
      story:
        'On his break at three in the morning, Migo eats with Lea from the next team. She tells him about her younger sisters in Dumaguete, and he keeps asking questions until the break runs four minutes over. His team lead gives him a look. Migo has no idea yet whether Lea likes him or just likes to talk, and he is in no hurry to find out.',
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
      story:
        'Payday. The team goes drinking after the shift, and Migo gets home at ten in the morning, tired and a little drunk. The phone comes to bed, and he slips. He wakes at three with a headache and the thought "You\'ll never change." He drinks a glass of water, then answers it: "I don\'t like what I did, and I can see the drinks led there." He taps "Today was hard." His total stays at fourteen.',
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
      story:
        'Migo looks at what led to the hard day, and it\'s mostly the drinks and the phone in bed. He writes two if-then plans for those exact moments. "If I\'ve been drinking, my phone sleeps by the door." "If a call goes bad, I walk before I go home." He says the first one out loud in his empty room and feels ridiculous. Next payday is in two weeks, and he sets a reminder with the plan in it.',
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
      story:
        'With more sleep, Migo has hours he used to lose. He signs up for the barangay basketball league with Jomar and starts a free online spreadsheet course before each shift, because a team lead spot opens in March. The course is duller than he expected. He gets through the first module on his third try, mostly on coffee.',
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
      story:
        'Jomar checks in like he promised: "How\'s it going, bai?" Migo has to think about it. He sleeps six hours most days now, and urges still come but pass faster. Lea said yes to coffee this weekend, which he is trying not to overthink. "Better," he types, then deletes it and writes "Okay, mostly." Jomar replies with a thumbs up and a basketball meme.',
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
      story:
        "Migo's shift moves two hours later, and his sleep gets messy. Within three days the phone is back in bed with him, and he has skipped basketball twice, telling Jomar he's busy. He hasn't slipped. He moves the phone back to the shelf and tells Jomar the real reason. The new schedule still messes up his sleep for most of the week.",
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
      story:
        'Day 21. On his break, Migo reads through the plan he built and copies the swaps onto the back of an old payslip for his wallet. His total says 19 porn-free days. The two hard days were a bad call and a payday, and both are in the plan now. He still gets urges after rough shifts. Coffee with Lea is on Saturday, and he has already changed his mind twice about which shirt to wear.',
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
