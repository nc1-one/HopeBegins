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
    "This path is for anyone who wants porn to take up less of their life, whether it's a habit you'd like to cut back or one that feels out of control. Over 21 days you learn how the habit works, what sets it off and how to ride out an urge. Each day takes about five minutes: a short idea, one practice you do by tapping, and a line to carry into your day.",
    'Nothing you tick here leaves your phone, and there is no account. The path counts the steps you take, never "days without". If you miss a day, pick up where you left off. A slip never sends you back to day 1.',
  ],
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
      idea: [
        'Your brain learned this habit by repeating it, again and again. What the brain learned, it can unlearn. That takes practice and patience, and it starts with knowing why you want to change.',
        'This path is about what you want more of: better sleep, clearer focus, closer people, more time. When an urge shows up, a reason you chose yourself holds up better than a rule someone handed you.',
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
          'Have a healthier relationship',
          'Live by what I believe',
          'Feel in control again',
        ],
      },
      carry:
        'Keep one reason in mind today. It belongs to you, and it is worth coming back to.',
    },
    {
      title: 'The habit loop',
      idea: [
        'Habits run in a loop. First comes a cue, like a time, a place or a feeling. Then the urge, then the routine, then a short burst of relief. That relief teaches the brain to run the loop again next time.',
        'Say you often end up scrolling in bed after a long day. Bed, tiredness and the phone in your hand become the cue. Cues are the easiest part of the loop to spot, so once you know yours, you can plan around them.',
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
          'After a stressful day',
          'While scrolling social media',
          'After drinking',
          'On weekends',
          "When I can't sleep",
        ],
      },
      carry:
        'Notice one cue today. Seeing the loop is the first step to changing it.',
    },
    {
      title: "What's underneath",
      idea: [
        'Urges rarely come out of nowhere. Often a feeling comes first, and the habit has become a quick way to escape it for a while. A handy check is HALT: am I hungry, angry, lonely or tired?',
        "Naming the feeling gives you a choice. If you're lonely, a message to a friend meets the real need. If you're tired, sleep does. The habit only covers the feeling up, and it's usually still there afterwards.",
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
      carry:
        'When an urge comes today, pause and ask: what am I feeling right now?',
    },
    {
      title: 'Make it slower',
      idea: [
        'Habits love an easy path. When something is one tap away, the urge wins before you have had time to think. Friction means adding steps between you and the habit.',
        "Every extra step, like a phone charging in another room or a filter you'd have to switch off, gives the thinking part of your brain time to catch up. You're setting things up now for the tired, stressed version of you later.",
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
      carry:
        'Make one thing a little slower today. Small bits of friction add up.',
    },
    {
      title: 'Urges are waves',
      idea: [
        'An urge can feel like it will keep growing until you act on it. It works more like a wave. It rises, peaks and falls, usually within minutes, as long as you leave it alone.',
        'Urge surfing means watching the wave instead of fighting it or obeying it. Notice where you feel it in your body, breathe slowly, and let it pass. With practice, riding it out gets easier.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Try the urge wave now, even with no urge, so it feels familiar when one comes.',
      },
      carry:
        "If an urge comes today, it's a wave. Breathe, watch it, and let it pass.",
    },
    {
      title: 'A slip is not a restart',
      idea: [
        'Slips happen to many people who are changing a habit. What you do next matters most. A common trap is thinking "I\'ve ruined everything" and giving up, which often leads to more slips.',
        'That is why this path counts steps, never days without. A slip is information: what was the cue, the feeling, the time of day? Shame feeds the cycle. Getting back to your plan breaks it.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Tap the words you want to hear after a hard day.',
        options: [
          "One slip doesn't erase my progress.",
          'What led to it? I can learn from that.',
          "I'm back on my plan today.",
          "I'm more than this habit.",
          "Guilt guides me. Shame doesn't get the last word.",
        ],
      },
      carry: 'A slip is one moment. Your plan is still here, and so are you.',
    },
    {
      title: 'Your swap list',
      idea: [
        'An urge pushes you to do something, so it helps to have a different action ready. A swap is what you do instead. The best ones change your body or your place: moving, cold water, stepping outside, talking to someone.',
        'Choose your swaps before you need them. In the middle of an urge, thinking is hard. Following a list you already made is much easier.',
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
      carry:
        'Keep your first swap in mind, so it is ready the moment you need it.',
    },
    {
      title: 'Plan your evenings',
      idea: [
        'Empty evenings are a high-risk time for many people. Boredom, a quiet room and a phone make an easy cue. A plan for the evening gives those hours a shape before the urge does.',
        'It can be small: cooking dinner, a video call with family, a game of basketball, an hour on a hobby. What matters is that something good is waiting, so the habit is no longer the only thing on offer.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one thing for tonight, then tick it when it is done.',
        options: [
          'Plan one thing to do tonight',
          'Message a friend to meet after work or class',
          'Spend 15 minutes on a hobby',
          'Set a bedtime and an alarm for it',
          'Cook something for dinner',
          'Call someone in my family',
        ],
      },
      carry: 'Give tonight a shape before the urge tries to.',
    },
    {
      title: 'The thoughts that open the door',
      idea: [
        'Before a slip, the mind often hands you a permission thought. It sounds reasonable in the moment, like "Just this once" or "I deserve it". These thoughts are part of the habit loop, and they tend to show up when you are tired or low.',
        "Spotting one is often enough to slow things down. It helps to have a calm, honest answer ready, the way you'd answer a friend who said it.",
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
      carry:
        "When a thought gives you permission, name it: that's the habit talking.",
    },
    {
      title: 'Connection over isolation',
      idea: [
        'Porn often fills a gap: loneliness, boredom, or stress with nowhere to go. People fill that gap better. Feeling known, listened to and cared for meets the need that the habit only covers for a while.',
        'Secrecy and isolation make a habit stronger, and connection makes it weaker. Start by naming the people you could reach. A chat about anything at all still counts.',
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
      carry: 'Reach out to one person today, even if it is only to say hello.',
    },
    {
      title: 'Tell one person',
      idea: [
        'Shame grows in secret. Telling one person you trust, even a little, often takes some of the weight off, and the habit starts to feel smaller.',
        'You choose how much to share. "I\'m working on a habit I want to break" is enough. Having someone check in each week, even with one text, makes it easier to keep going on the days you feel like stopping.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one to do today, then tick it when it is done.',
        options: [
          "Tell one person I'm working on a habit",
          'Ask someone to check on me each week',
          'Share my plan with someone I trust',
          'Message a HopeBegins e-coach',
          'Look up a support group',
        ],
      },
      carry: 'Shame gets smaller when someone you trust knows.',
    },
    {
      title: 'Nights are the hardest',
      idea: [
        'For many people, late at night is the riskiest time. You are tired, the house is quiet, and the phone is right there in bed. A tired brain finds it harder to say no to anything.',
        'A calm routine before sleep helps twice: you sleep better, and the urge gets fewer chances. Your bed becomes a place for sleep again, and the phone stays out of reach.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: "Tap the night habits you'll try.",
        options: [
          'Lights out at a set time',
          'A real alarm clock instead of my phone',
          'A paper book instead of a screen',
          'No screens in bed',
          'A calm routine before sleep',
          "I get up if I can't sleep",
        ],
      },
      carry:
        'Tonight, let your bed be for sleep, and give your phone a place of its own.',
    },
    {
      title: 'Burn off the stress',
      idea: [
        'Stress builds up in the body, and the habit can feel like a way to let it out. Moving your body does that job better. Even a short walk can lower stress and take the edge off an urge.',
        'No gym required. Squats in your room, a walk around the block or taking the stairs at work all count.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pick one way to move today, then tick it when it is done.',
        options: [
          'Walk for 15 minutes',
          'Do 20 squats',
          'Go for a short run',
          'Stretch before bed',
          'Shoot hoops or kick a ball around',
          'Dance to two songs',
          'Take the stairs instead of the elevator',
        ],
      },
      carry: 'When stress builds today, move your body first and decide after.',
    },
    {
      title: 'Ride the wave again',
      idea: [
        'Every urge you ride out teaches your brain something new: this feeling rises, peaks and passes, and nothing bad happens when you leave it alone.',
        'That lesson grows with practice. Many people find their urges come less often and pass faster over time. Today, ride the wave again, now or the next time an urge shows up.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt: 'Ride the wave once more, now or the next time an urge comes.',
      },
      carry: 'Each urge you ride out is a step, and every step counts.',
    },
    {
      title: 'What real closeness needs',
      idea: [
        'Porn can quietly shape what we expect from people: that closeness is instant, one-sided and always on demand. Real relationships work at a different pace.',
        'Real closeness grows slowly, from trust, respect, talking and listening, and caring how the other person feels. Thinking about what you want from your relationships gives you something to move toward, as well as something to move away from.',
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
      carry: 'Have one real conversation today, even a short one.',
    },
    {
      title: 'Guilt and shame',
      idea: [
        'Guilt says, "I did something wrong." Shame says, "I am wrong." Guilt can point you toward a better choice. Shame tends to make people hide, and hiding feeds the habit.',
        "Studies on self-compassion find that being kind to yourself after a setback makes change more likely. Talk to yourself the way you'd talk to a good friend who is trying hard.",
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Tap the kind words you want to keep.',
        options: [
          'I can be kind to myself and still change.',
          "I'm learning, and learning takes time.",
          "I'll treat myself like I'd treat a friend.",
          "My worth isn't up for debate.",
          'Today counts, whatever yesterday was.',
        ],
      },
      carry:
        "Speak to yourself today the way you'd speak to a friend who is trying.",
    },
    {
      title: 'High-risk times',
      idea: [
        'An if-then plan links a risky moment to an action you chose ahead of time: "If I\'m alone tonight, I\'ll call someone." Plans like these make the right move more automatic, because the decision is already made.',
        'Choose plans for the moments you tapped on day 2. When the moment comes, you follow the plan instead of arguing with the urge.',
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
          "If I'm away, my phone stays out of bed.",
          "If I'm bored, I'll pick from my swap list.",
        ],
      },
      carry: 'Choose one if-then plan and say it out loud once today.',
    },
    {
      title: 'Fill the space',
      idea: [
        'As a habit takes up less of your time, it leaves a gap. If nothing fills it, boredom tends to pull the old habit back in. New habits need room, and they need something worth doing.',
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
      carry: 'Give some of the time you get back to something you care about.',
    },
    {
      title: "What's changing",
      idea: [
        'Change is easy to miss when you are in the middle of it. The mind tends to remember the hard days and skip over the good ones.',
        "So take a minute to look for what's different, even a little: an evening that went well, a morning with more energy, an urge you rode out. Noticing progress gives you a reason to keep going.",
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
      carry: 'Notice one good thing today, however small, and let it count.',
    },
    {
      title: 'Early warning signs',
      idea: [
        'A slip rarely starts at the moment it happens. It usually begins hours or days earlier, with small changes: staying up later, keeping secrets, pulling back from people. These are early warning signs.',
        'Knowing yours means you can act early, while it is still easy. When you spot a sign, go back to your plan: a swap, a call, an earlier night.',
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
      carry: 'A warning sign you spot early is a cue to open your plan.',
    },
    {
      title: 'Your plan',
      idea: [
        'Look back at these 21 days. You found your reasons, your cues, your swaps and the people you can reach. That is real work, whatever the days looked like.',
        'Urges may still come, and now you have a plan for them. Keep it close, on your phone or written down. If you slip, come back to the plan. You never go back to day 1.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is the plan you built. Read it through, and come back to it whenever you need it.',
      },
      carry:
        'Your plan is ready. Every time you come back to it is a step forward.',
    },
  ],
};
