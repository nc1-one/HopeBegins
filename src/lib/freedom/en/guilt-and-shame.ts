import type { FreedomPathContent } from '../types';

export const GUILT_AND_SHAME_EN: FreedomPathContent = {
  slug: 'guilt-and-shame',
  metaTitle: 'How to let go of guilt and shame: 21-day path | HopeBegins',
  metaDescription:
    "A free 21-day path to let go of guilt and shame, a few minutes a day. Own what's yours, make things right, and be kind to yourself again.",
  keywords: [
    'how to let go of guilt',
    'how to deal with shame',
    'how to stop feeling guilty',
    'guilt vs shame',
    'how to forgive yourself',
    'feeling like a failure',
    'how to stop being hard on yourself',
    'self-compassion exercises',
  ],
  intro: [
    "This path is for anyone weighed down by guilt or shame: about a mistake, money lost, a promise broken, or a voice inside that says you're not good enough. Over 21 days you learn to tell guilt from shame, own what is yours, make things right where you can, and treat yourself as a person, not a verdict.",
    "Each day follows one part of Ken's story, then gives you a short idea, one practice you do by tapping, and a small mission for your day. A daily check-in asks if you were kind to yourself. Everything stays on your phone. Miss a day and pick up where you left off. Nothing resets.",
  ],
  hero: {
    name: 'Ken',
    intro:
      "Ken, 31, worked in Dubai for years, then opened a milk tea shop there with his family's savings. It closed. Now he's home in Batangas, skipping Sunday lunch, scrolling until 3 a.m., unable to look his mother in the eye. He wants his seat at the family table back.",
  },
  marker: {
    ask: 'Kind to yourself today?',
    yes: 'I was kind to myself today',
    hard: 'I was hard on myself',
    yesReply:
      'That counts. Being kind to yourself makes it easier to own your mistakes and keep going. Notice what helped today, so you can do it again tomorrow.',
    hardReply:
      'Thanks for being honest. A hard day is information: it shows you where shame got loud. Put a hand on your chest and say one kind line now. Your total stays where it is.',
    count: { one: '{n} kind day', many: '{n} kind days' },
  },
  sos: {
    label: 'Shame spiral?',
    note: 'Two minutes to step back from the thought',
    tool: 'unhook',
  },
  wins: {
    one: '{n} spiral stepped out of',
    many: '{n} spirals stepped out of',
  },
  kit: {
    reasons: "Why I'm doing this",
    triggers: 'When shame hits',
    owned: 'What is mine to own',
    repairs: "How I'll make it right",
    words: 'What I tell myself',
    people: 'Who I can be honest with',
    values: 'Who I want to be',
    signs: "Early signs I'm hiding again",
    steps: 'My next steps',
  },
  help: {
    title: 'When to get more help',
    text: [
      "Guilt and shame often come with low mood. See a doctor, counselor or therapist if you feel down most days for two weeks or more, can't sleep or eat well, pull away from everyone, or can't stop going over what happened.",
      'Talking therapy helps with guilt and shame. Approaches such as CBT and compassion-focused therapy help many people, and a good counselor listens without judging. If what you carry comes from abuse or a frightening event, look for a therapist trained in trauma.',
      'Shame can bring thoughts of ending your life. If you have those thoughts, call a crisis line now. Talking to someone right away can help you get through the next hour, and you are worth that help.',
    ],
  },
  days: [
    {
      title: 'What you want back',
      story:
        'Sunday, noon. Ken lies in his old room in Batangas, listening to his titas laugh over sinigang downstairs. His mother calls his name once, then stops. He texts her that he has a headache. He doesn\'t. Late that night, still scrolling, he types one line into his notes: "I want to sit at that table again." It\'s the first honest thing he has written in months.',
      idea: [
        'Guilt and shame can make your world small. You skip people and plans, and you stay out of sight. Before you work on the feelings, name what you want back.',
        'A reason you chose yourself gives you something to walk toward when shame tells you to hide. Your picks come back on day 21 as the start of your plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'What do you want back? Tap all that matter to you.',
        options: [
          'Sit at the family table again',
          'Look people in the eye',
          'Sleep without replaying everything',
          'Stop hiding from people I love',
          'Make things right with someone',
          'Feel like myself again',
          'Be kinder to myself',
          'Enjoy good things without guilt',
          'Move forward with my life',
        ],
      },
      mission:
        'Before bed tonight, write your top reason on paper and keep it in your wallet.',
      carry:
        'Keep your reason close today. It points the way when shame says hide.',
    },
    {
      title: 'Guilt or shame?',
      story:
        'At breakfast, Ken hears his mother on the phone with a tita: "He\'s resting for now." Two thoughts hit him. "I let my family down." Then, louder: "I\'m a failure." He writes both on the back of a receipt. One is about something he did. The other is about who he is. The second one is the one keeping him in his room.',
      idea: [
        'Guilt says, "I did something bad." It points at an action, and it can lead to repair: a sorry, a change, a plan to pay back. Shame says, "I am bad." It points at your whole self, and it makes people hide.',
        'Guilt that fits what happened can help you grow. Shame rarely helps anyone change. Today, practice hearing which one is talking.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Tap a thought to see if it sounds like guilt or shame.',
        options: [
          'I let my family down',
          "I'm a failure",
          'I hurt someone I love',
          "Everyone can see I'm worthless",
          'I broke a promise',
          "I'm too much for people",
        ],
        replies: [
          'That sounds like guilt, about something you did, so try: "I let them down, and I can start making it right."',
          'That sounds like shame, a verdict on your whole self, so try: "Something I tried failed, and I can learn and try again."',
          'That sounds like guilt, and it shows you care, so try: "I hurt them, and I can own it and ask what they need."',
          'That sounds like shame, a guess about how others see all of you, so try: "I feel exposed right now, and my worth isn\'t up for a vote."',
          'That sounds like guilt about one action, so try: "I broke it, and I can tell the truth and keep the next one."',
          'That sounds like shame about who you are, so try: "I have needs like everyone, and people who care about me can hear them."',
        ],
      },
      mission:
        'Today, when a harsh thought comes, ask yourself quietly: "Is this guilt or shame?"',
      carry:
        'Guilt says I did something bad. Shame says I am bad. Notice which one is talking.',
    },
    {
      title: 'When it hits',
      story:
        'Ken notices a pattern. Shame hits when a batchmate posts a new car at 1 a.m. It hits when his father mentions the electric bill. It hits at the sari-sari store when a neighbor asks, "So what now?" He starts a list on his phone called "When it hits." Written down, it looks like a map he can plan around.',
      idea: [
        'Shame rarely shows up at random. It has cues: people, places, times and questions that set it off. When you know your cues, a wave of shame makes more sense.',
        'You can say, "This is my payday cue," instead of "This proves I\'m worthless." Knowing your cues also lets you plan for them.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'When does shame hit you? Tap all that fit.',
        options: [
          'Family gatherings',
          "Seeing others' success online",
          'Money talk',
          'Someone asking, "So what now?"',
          'Late at night',
          'Payday',
          'A mistake at work',
          'Being around my parents',
          'When someone is kind to me',
        ],
      },
      mission:
        'Today, when one of your cues shows up, name it quietly: "That\'s a cue."',
      carry: 'A cue sets shame off. It says nothing true about your worth.',
    },
    {
      title: 'What shame makes you do',
      story:
        'Ken\'s younger sister Bea knocks with merienda and asks if he\'s okay. "I\'m fine," he snaps, and shuts the door. Then he scrolls until 3 a.m. Lying awake, he counts what shame has made him do this week: hide, snap, skip lunch, numb out. None of it helped. He texts Bea one word: "Sorry." She sends back a heart and a photo of the turon he didn\'t eat.',
      idea: [
        'Shame pushes you to get away from the feeling, fast. People hide, avoid others, overwork, try to please everyone, snap, or numb out with a phone or a drink.',
        'Each move brings a little relief, and each one keeps shame going, because you never get to find out that people might still accept you. Spotting your own moves is the first step to trying something different.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'What does shame make you do? Tap one to see another way.',
        options: [
          'Hide',
          'Avoid people',
          'Overwork',
          'Try to please everyone',
          'Snap at others',
          'Numb out by scrolling or drinking',
          'Say sorry too much',
        ],
        replies: [
          'Hiding feels safe for a moment, so try staying in the room a few minutes longer and see what really happens.',
          'Avoiding brings quick relief, so try one short contact today, even a two-line text.',
          'Working to prove your worth wears you out, so try stopping at a set time and resting with nothing to earn.',
          'Pleasing everyone is shame trying to earn a place, so try one small, honest "no" this week and notice what happens.',
          'Snapping is often shame turned outward, so when you catch it, take a breath and repair it with a short sorry.',
          'Numbing turns the feeling down tonight and up again tomorrow, so try a set time to put the phone or the glass away.',
          'Saying sorry for everything keeps you small, so save it for real mistakes and try "Thanks for waiting" instead.',
        ],
      },
      mission:
        'Tonight, when you feel the pull to hide, stay with the people around you ten more minutes.',
      carry:
        'Hiding brings quick relief and keeps shame going. One small step toward people starts to shrink it.',
    },
    {
      title: 'The inner critic',
      story:
        'Ken offers to cook rice for dinner and burns it. Before the smoke clears, the voice starts: "Useless. You can\'t even do this. No wonder the shop closed." He realizes he would never talk to Bea like that. On the back step, he writes the thought down and checks it. One burnt pot. Two meals he cooked well this week. At dinner, his father scrapes up the tutong and calls it the best part.',
      idea: [
        "Many people carry an inner critic: a harsh voice that turns each mistake into proof that you're worthless. It often sounds like someone from your past, and it feels true because it's loud and familiar.",
        'A thought check tests what the critic says. Write the thought, look at the facts for and against it, and find a fairer, kinder way to say it.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Write one thing your inner critic said today, then check it against the facts.',
      },
      mission:
        'Today, catch your critic once and ask, "Would I say this to a friend?"',
      carry: "Your critic is loud. Loud doesn't make it right.",
    },
    {
      title: 'Step back from the label',
      story:
        'Walking to the palengke, Ken passes a new milk tea shop with a line of students outside. The words land at once: "I\'m a failure." His chest goes tight. He tries something new: "I\'m having the thought that I\'m a failure." The thought is still there. It feels a little further away now, like a jeepney he watches pass from the sidewalk.',
      idea: [
        'Some thoughts stick like labels: "I\'m a failure." "I\'m a disappointment." Arguing with them can make them louder. Unhooking means stepping back and seeing the thought as words passing through your mind.',
        'Try putting "I\'m having the thought that" in front of it. The words are still there, and they lose some of their grip. You get room to choose what to do next.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Pick the label you hear most, and practice stepping back from it.',
      },
      mission:
        'Today, say "I\'m having the thought that" before the next harsh label, out loud or silently.',
      carry:
        'A label is a thought passing through. You are the one who notices it.',
    },
    {
      title: 'Real guilt or false guilt?',
      story:
        "His mother's blood pressure is up again, and Ken is sure it's his fault. In the waiting room at the barangay health center, he blames himself for everything: her pressure, the shop, his business partner walking away. The nurse mentions her pressure has run high for years. On the jeepney home, Ken starts sorting. Some of this was never his to carry. Some of it is. He isn't sure yet which is which.",
      idea: [
        "Real guilt fits something you did or failed to do, and it points to repair. False guilt is guilt for things that were never yours: someone else's choices, being hurt by someone, a loved one's illness, saying no, or resting.",
        "False guilt feels just as heavy, and there is nothing to repair, because you didn't do it. Sorting the two lets you put down what was never yours.",
      ],
      practice: {
        kind: 'pick',
        prompt:
          "Tap something people feel guilty about to see if it's yours to carry.",
        options: [
          "Someone else's choices",
          'Being hurt by someone',
          'A loved one getting sick',
          'Saying no',
          'Resting',
          "Surviving when others didn't",
          'Something I did on purpose to hurt someone',
        ],
        replies: [
          "Other people's choices belong to them, so this was never yours to carry, even when you love them.",
          'Being hurt or abused is never the fault of the person it happened to, and the responsibility belongs to the one who did it.',
          'Illness usually has many causes, most of them beyond your control, so you can care for them and set the blame down.',
          'Saying no is a normal, healthy limit, so this guilt is a feeling to notice, with nothing to repair.',
          'Rest is a basic human need, so you can rest without earning it first.',
          'Surviving is something that happened to you, so let yourself grieve, and talk to a counselor if this guilt stays heavy.',
          'This is real guilt and yours to own, so let it point you to an honest apology and a way to make it right.',
        ],
      },
      mission:
        'Tonight, write down one thing you feel guilty about that was never yours, then cross it out.',
      carry: 'Carry what is yours. Set down what never was.',
    },
    {
      title: 'Your share of it',
      story:
        "Ken takes an old menu from the shop and draws a circle on the back. He fills it with every cause he can think of: the mall closing its wing for repairs, his business partner pulling out, the rent going up. Then his own slices: he never asked anyone for advice, and he hid the losses for eight months. His slice is real. It's also much smaller than the whole circle he's been carrying.",
      idea: [
        "When something goes wrong, shame says it was all your fault. A responsibility pie checks that. Draw a circle and give a slice to every cause: other people's choices, the economy, timing, bad luck. Draw your own slice last.",
        'Your slice is often real, and smaller than shame claimed. Own it and repair it. The other slices were never yours.',
      ],
      practice: {
        kind: 'pick',
        kit: 'owned',
        prompt:
          'Which slices are yours to own? Tap the ones that fit, and be fair.',
        options: [
          "I didn't plan enough",
          "I didn't ask for advice",
          'I hid the problem',
          'I promised too much',
          "I didn't listen to warnings",
          "I broke someone's trust",
          'I said something that hurt someone',
          'I let a problem grow too long',
        ],
      },
      mission:
        'Today, draw your own responsibility pie on paper and shade in only your slice.',
      carry: 'Own your slice fully. Leave the other slices where they belong.',
    },
    {
      title: 'Making it right',
      story:
        "Ken opens a notebook and does the math he's avoided: how much of his parents' savings went into the shop. The number makes him dizzy. He breathes, then writes a payback plan, small and monthly, starting the month he finds work. Above it he writes: \"Tell them the whole truth first.\" For the first time in months, his guilt feels like it's pointing somewhere. He decides to tell them tomorrow, after dinner.",
      idea: [
        'Real guilt has a job: to move you toward repair. Repair means doing something that helps the person you hurt, in a way they can see. It can be telling the truth, saying sorry clearly, paying back a little at a time, or keeping one promise.',
        "Start small. Steady actions rebuild trust better than one big gesture. Once you're repairing, guilt has done its job, and you can let it ease.",
      ],
      practice: {
        kind: 'pick',
        kit: 'repairs',
        prompt: 'How could you start making it right? Tap what fits.',
        options: [
          'Say sorry clearly',
          'Tell the whole truth',
          'Pay back a little at a time',
          'Ask what they need from me',
          'Keep one promise this week',
          'Fix what I can fix',
          'Show up when I say I will',
        ],
      },
      mission:
        "Before bed, write down one repair step and the day you'll take it.",
      carry: 'Guilt is useful when it points you toward making things right.',
    },
    {
      title: 'A real apology',
      story:
        'After dinner, Ken asks his parents to stay at the table. He tells them everything, including the eight months of hiding. Then he faces his mother: "I\'m sorry I hid it, and that I lost the savings you trusted me with. How has it hurt you?" She cries and says the hiding hurt more than the money. Ken listens without defending himself. Then he shows them his payback plan.',
      idea: [
        'A real apology names what you did, says sorry without a "but", asks how it affected them, and offers a way to make it right. "I\'m sorry, but I was stressed" turns it into a defense.',
        "Apologize only for what is yours. Then listen, even when it's hard to hear. Forgiveness may take time, or may never come. Your part is the apology and the repair.",
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick one step toward a real apology, then tick it when it's done.",
        options: [
          'Write one sentence naming what I did',
          'Say sorry without a "but"',
          'Ask how it affected them',
          'Offer one way to make it right',
          'Practice my apology out loud once',
        ],
      },
      mission:
        'Before the day ends, give one clear sorry, with no "but", to someone you owe it to, if it is safe to reach them.',
      carry: "Name it, own it, then listen. That's a real sorry.",
    },
    {
      title: 'Shame grows in hiding',
      story:
        'At Tito Boy\'s birthday, Ken arrives feeling brave. Tito Boy raises his glass: "Our businessman is here. Milk tea for everyone?" People laugh. Ken\'s face burns. He slips out and scrolls until 3 a.m., the old word looping: "Failure." Finally he tries the words from the palengke: "I\'m having the thought that I\'m a failure." The grip loosens. Hiding feeds this. He thinks of Raffy, his best friend, who has messaged three times since he came home.',
      idea: [
        'Shame grows in hiding. In silence, your mind fills in the worst guesses about what people think. When you share it with someone safe, who listens without judging, shame usually gets smaller.',
        "Old habits can come back, even after a good day. That's information, and it's normal. When you catch yourself hiding again, turn toward one person who has been kind to you before.",
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Who could you be honest with? Tap all that fit.',
        options: [
          'A close friend',
          'A brother or sister',
          'A parent',
          'My partner',
          'A counselor',
          'A mentor or leader I trust',
          'A HopeBegins e-coach',
        ],
      },
      mission:
        "Before lunch, write down the name of one person you'll be honest with this week.",
      carry: 'Shame grows in hiding and shrinks when one safe person knows.',
    },
    {
      title: 'Tell one person',
      story:
        'Ken types a message to Raffy and deletes it twice. Finally he sends: "Pare, the shop closed. I lost my family\'s money and I\'ve been hiding. Can we talk?" Raffy calls within a minute. That night they sit on the seawall with two bottles of soft drinks. Raffy listens to all of it. Then he says, "Thanks for telling me, pare. Same time next week?" Ken walks home lighter than he has in months.',
      idea: [
        'Telling one person is often the hardest step, and the one that helps most. Keep it short: what happened, how you feel, and what you\'d like from them, such as "Can you just listen?"',
        'You choose how much to share and when. A message is a good way to start if saying it out loud feels too hard.',
      ],
      practice: {
        kind: 'tool',
        tool: 'message',
        prompt:
          'Write a short, honest message to someone you trust. Send it now or save it for later.',
      },
      mission:
        'Today, send your message or say it face to face to one person you trust.',
      carry: 'Saying it to one person who cares makes it lighter to carry.',
    },
    {
      title: 'Kind words',
      story:
        'Ken opens a job site, and the critic starts: "Who hires a failed businessman?" This time he asks what Raffy would say, and writes it down: "You ran a shop for two years. You learned stock, staff and customers. You messed up, and you\'re still worth hiring." He reads it twice. It feels strange to be on his own side. He saves it in his notes, under the line about the family table.',
      idea: [
        "Shame talks to you in a harsh voice. Self-compassion means talking to yourself the way you'd talk to a good friend who is struggling: honest about the mistake, and kind to the person.",
        "Being kind to yourself makes it easier to own a mistake and try again. Pick words you'd want to hear on a hard day.",
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Tap the words you want to hear on a hard day.',
        options: [
          'I messed up, and I still matter.',
          'I can own this without hating myself.',
          'Mistakes are part of being human.',
          "I'm a person, not a verdict.",
          "I'm learning, and learning takes time.",
          'I can make it right, step by step.',
          'What would I tell a friend right now?',
          'This feeling is heavy, and it will pass.',
        ],
      },
      mission:
        'Tonight, write your favorite kind line on paper and tape it to your mirror.',
      carry: 'Be honest about the mistake and kind to the person who made it.',
    },
    {
      title: 'Be a friend to yourself',
      story:
        'Ken wakes at five with a tight chest, replaying the day the shop\'s lights went off for good. Instead of grabbing his phone, he puts a hand on his chest and whispers, "This is hard, and I\'m human." He feels silly. He does it anyway, for one full minute. His breathing slows. Then, for once, he lets himself sleep another hour without earning it.',
      idea: [
        "Self-compassion has three parts. Notice the pain without blowing it up or pushing it away. Remember that struggling is part of being human. Then give yourself the kindness you'd give a friend.",
        'Your body can help. A hand on your chest and a slow breath can calm the alarm shame sets off. It may feel awkward at first, and it gets easier with practice.',
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick one kind act for yourself today, then tick it when it's done.",
        options: [
          'Put a hand on my chest for one minute',
          'Say "This is hard, and I\'m human"',
          'Write myself one kind line',
          'Rest without earning it',
          'Eat a proper meal slowly',
          'Take a slow walk outside',
          'Pray about it',
        ],
      },
      mission:
        'This afternoon, rest for fifteen minutes away from your phone, without earning it first.',
      carry: "Treat yourself today the way you'd treat a friend in your place.",
    },
    {
      title: "You're human",
      story:
        'Ken helps his father fix the gate. Out of nowhere, Papa tells him about the piggery he started before Ken was born. A sickness took every pig, and he hid the debt from Ken\'s lola for a year. Ken stares. He always thought his father never failed at anything. "Everyone has a shop that closed," Papa says, handing him the pliers. "Most people just never talk about it."',
      idea: [
        "Shame tells you that you're the only one: the only one who failed, who hides, who can't get it together. That belief keeps you apart from people.",
        'In truth, failing, hiding and feeling like a fraud are part of being human. Most people carry something they rarely talk about. Remembering this turns "What\'s wrong with me?" into "This is something people go through."',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Tap a thought to see a kinder, truer answer.',
        options: [
          'Nobody else fails like this',
          'Other people would never do this',
          "I'm the only one who hides",
          'Everyone else has it together',
          'No one would understand',
        ],
        replies: [
          'Businesses close, plans fall apart and people lose money every day, and most of them never post about it.',
          'Most people have done something they regret and kept it quiet, so the people around you may understand more than you think.',
          "Hiding is one of the most common things people do with shame, so it means you're human, and you can start showing up again one step at a time.",
          "You're comparing your inside to their outside, and most people are struggling with something they never show online.",
          'Many people have carried this same weight, and the right person can understand more than you expect once you give them the chance.',
        ],
      },
      mission:
        'Today, ask someone older you trust about a time they failed and what helped them.',
      carry:
        "Failing is part of being human. It doesn't make you less of a person.",
    },
    {
      title: 'Face one thing',
      story:
        'Sunday comes around again, and Ken\'s stomach knots as the relatives arrive. He makes a deal with himself: one hour at the table, then he can go. Tita Linda asks, "So what now?" He breathes. "I\'m looking for work, Tita. The shop didn\'t make it." She nods and passes the kare-kare. The hour turns into two. Nobody mentions milk tea.',
      idea: [
        'Shame keeps you away from the people and places that set it off. Avoiding them feels safer, and it also stops you from learning that you can handle them.',
        "Facing one thing in a small, planned way teaches your mind that you can. Pick something small enough for today. Decide how long you'll stay, and let yourself leave when the time is up.",
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick one thing shame has kept you from, then tick it when it's done.",
        options: [
          'Sit with my family at one meal',
          'Answer one message I ignored',
          'Look at the bills for ten minutes',
          'Reply in the group chat',
          "Walk past a place I've avoided",
          "Say hello to a neighbor I've dodged",
        ],
      },
      mission:
        'Today, go to one place or person shame has kept you from, and stay a set time.',
      carry: 'Shame shrinks a little each time you show up anyway.',
    },
    {
      title: 'Who you want to be',
      story:
        'Ken\'s niece Ella asks for help with a school essay, "A person I look up to." She picks her lola. Later, Ken turns the question on himself: what does he want to be known for? He writes three words on a napkin: honest, dependable, there for them. None of them needs a shop or money. All of them can start today.',
      idea: [
        'Shame keeps your eyes on what you did wrong. Values turn them toward who you want to be on your best days. Unlike goals, values are never finished, and you can act on them today, whatever your past.',
        "Pick a few values that matter to you. Tomorrow you'll take one small step from one of them.",
      ],
      practice: {
        kind: 'pick',
        kit: 'values',
        prompt: 'Who do you want to be? Tap the words that matter most.',
        options: [
          'Honest',
          'Dependable',
          'Kind',
          'Brave',
          'Hardworking',
          'Generous',
          'Someone my family can count on',
          'A good friend',
          'Patient with myself and others',
        ],
      },
      mission:
        'Tonight, write your top value on paper with one thing that person would do tomorrow.',
      carry: "You can't change the past. You can choose who you are today.",
    },
    {
      title: 'One step from your values',
      story:
        'Ken picks "dependable" and asks what a dependable man would do today. He fixes his resume and puts the milk tea shop at the top instead of hiding it. He sends three applications: a resort in Laiya, a café in Lipa, a call center in Batangas City. Then he keeps a small promise to Bea and fetches her from work at six.',
      idea: [
        'Values become real through small actions. Ask, "What would an honest person do in the next hour?" or "What would someone dependable do today?" Then do one small thing.',
        "Shame says you have to fix your whole life first. Values ask for one step. Each step shows you, and the people around you, who you're becoming.",
      ],
      practice: {
        kind: 'try',
        prompt:
          "Pick one step from your values for today, then tick it when it's done.",
        options: [
          'Keep one small promise',
          'Send one job application or message',
          'Help at home without being asked',
          "Do one task I've been putting off",
          'Give ten minutes to someone who needs it',
          'Thank someone who stood by me',
        ],
      },
      mission:
        'Before you sleep tonight, write down one thing you did today that matched your values.',
      carry: 'One small step from your values says more than any label.',
    },
    {
      title: "Early signs you're hiding again",
      story:
        "The resort writes back: they've chosen someone else. Ken says \"Okay lang\" and goes to his room. Two days later he notices it. He's missed Raffy's call twice, he's back on his phone at 2 a.m., and he told his mother he'd already eaten. These are his signs. He goes to the kitchen, eats with her, and texts Raffy: \"Got rejected. Coffee tomorrow?\"",
      idea: [
        "Hiding usually comes back slowly. First you skip a call, then stay up late, then make an excuse to miss lunch. These small changes are early signs, and they're easiest to turn around while they're small.",
        'List your signs now, while you feel steady. When you spot one, take it as a cue to reach out or open your plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: "Tap the early signs you'd want to catch.",
        options: [
          'Skipping calls and messages',
          'Staying up late on my phone',
          'Making excuses to miss family time',
          'Saying "I\'m fine" when I\'m not',
          'Overworking to avoid thinking',
          'Drinking more than usual',
          'Snapping at people close to me',
          'Saying sorry for everything again',
          'Skipping meals',
        ],
      },
      mission:
        'Today, tell one person your early signs and ask them to check on you.',
      carry:
        'Catching a sign early is a win. It keeps a bad day from becoming a bad month.',
    },
    {
      title: 'Your next steps',
      story:
        'Over coffee, Raffy reads Ken\'s rejection email and says, "Their loss. Next." That afternoon the café in Lipa calls. Interview on Monday. Ken\'s first thought is old: "They\'ll find out I failed." His second is new: "They\'ll find out I ran a shop and learned a lot." That night he writes his next steps: payback when he\'s paid, coffee with Raffy each week, Sunday lunch, and a counselor if the nights get heavy again.',
      idea: [
        'Plans work best when they\'re small, specific and written down. "Be better" is hard to act on. "Coffee with a friend every Thursday" is easy to check.',
        "Pick the next steps that fit your life. Try to include one for repair, one for people, and one for hard days. They'll be in your plan tomorrow.",
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: "Tap the next steps you'll take.",
        options: [
          'Keep my repair plan going',
          'Talk to someone I trust each week',
          'Show up to family time',
          'Keep looking for work or study',
          'Use my kind words on hard days',
          'See a counselor if it gets heavy',
          'Rest without guilt',
          'Come back to this plan each week',
        ],
      },
      mission:
        "Tonight, put one next step in your phone's calendar with a day and time.",
      carry: 'Small, clear steps carry you further than big promises.',
    },
    {
      title: 'Your plan',
      story:
        'Sunday lunch, and Ken is at the table. Tito Boy grins: "How\'s our businessman?" The old sting comes. Ken breathes and smiles. "Job hunting, Tito. Interview tomorrow. Know anyone else hiring?" People laugh, with him this time. Across the table, his mother catches his eye, and he holds it. Shame still visits some nights. When it does, Ken has a plan, a friend to text, and a seat at this table.',
      idea: [
        "Look back at these 21 days. You named what you want back, sorted guilt from shame, found your share, and started to make things right. That's real work, whatever the days looked like.",
        'Shame may still visit. When it does, open this plan, use your kind words, and reach out to someone. Coming back to the plan is part of the plan.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Here is the plan you built. Read it through, and come back to it whenever shame tells you to hide.',
      },
      mission:
        'Today, read your plan to one person you trust, or save a screenshot of it.',
      carry: 'You can own your past and still have a seat at the table.',
    },
  ],
};
