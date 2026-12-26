/**
 * Landing pages for the words people type when they first realise something
 * is wrong (Google Philippines autocomplete, October 2026). Each page names
 * the feeling in the visitor's own words, gives one thing to do in the next
 * two minutes, then offers a person, a plan and prayer.
 *
 * Copy is Taglish for a general (not only Christian) audience. Crisis wording
 * follows WHO safe-messaging guidance: no methods, always hope and a number.
 */

export type FeelingTool =
  | 'breathe'
  | 'ground'
  | 'one-thing'
  | 'game'
  | 'message'
  | 'worry-note';
import type { Lang } from './i18n';

/** Every language the site speaks; see i18n.ts. */
export type FeelingLang = Lang;

/** Which of the real photos in photos.ts heads the page. */
export type FeelingPhoto = 'anxious' | 'tired' | 'alone' | 'sleep' | 'unsure';

export interface FeelingPage {
  slug: string;
  lang: FeelingLang;
  /** The same page in the other language. */
  pair: string;
  /** Search result and browser tab title. */
  metaTitle: string;
  metaDescription: string;
  /** What people search for that the page answers, in its own language. */
  keywords: string[];
  /** Short label for footer links. */
  label: string;
  heading: string;
  intro: string;
  photo: FeelingPhoto;
  /** Show the crisis line near the top, for phrases that can signal suicidal thoughts. */
  safetyFirst?: string;
  toolsHeading: string;
  tools: FeelingTool[];
  /** `hopeAi` adds a link to Hope AI under the tip. */
  tip?: { title: string; body: string; hopeAi?: boolean };
  /**
   * A short, honest explanation (signs, when to get help). Clinical wording:
   * the founder reviews it before it goes live.
   */
  explain?: { title: string; intro: string; points: string[]; note: string };
  /** A medical warning shown near the top, such as chest pain. */
  medicalNote?: string;
  /** Other feeling pages worth reading next, by slug. */
  related?: string[];
  /** Where the explanation comes from. */
  sources?: { label: string; href: string }[];
  /** Short answers to what people ask Google about this feeling. */
  faq?: { q: string; a: string }[];
  /** Show a talk-to-an-e-coach button right under the intro. */
  talkNow?: boolean;
}

export const feelingPages: FeelingPage[] = [
  {
    slug: 'pagod-na-ako',
    photo: 'tired',
    lang: 'tl',
    pair: 'tired-of-everything',
    metaTitle: 'Pagod na ako: ano ang gagawin sa susunod na 2 minuto',
    metaDescription:
      'Pagod na sa lahat at walang gana? Huminga nang dahan-dahan nang 2 minuto o pumili ng isang maliit na bagay na kaya mo ngayon. May makakausap ka rin, libre.',
    keywords: [
      'pagod na ako',
      'pagod na sa lahat',
      'pagod at walang gana',
      'ano ang gagawin kapag pagod na',
      'paghinga para kumalma',
      'pagod na ako sa buhay',
      'pagod kahit walang ginagawa',
    ],
    label: 'Pagod na ako',
    heading: 'Pagod na ako.',
    intro:
      'Kapag pagod ka na sa lahat, mabigat gawin kahit ang maliliit na bagay. Magsimula sa isang maliit na bagay, o sa dalawang minutong mabagal na paghinga.',
    safetyFirst:
      'Kung pagod ka na sa buhay o naiisip mong ayaw mo nang mabuhay, kausapin mo ang isang tao ngayon.',
    toolsHeading: 'Magsimula sa maliit',
    tools: ['one-thing', 'breathe'],
    related: [
      'depressed-ako',
      'burnout-sa-trabaho',
      'bible-verse-para-sa-malungkot',
    ],
    faq: [
      {
        q: 'Normal lang bang mapagod sa lahat?',
        a: 'Normal lang mapagod paminsan-minsan. Pero kung halos araw-araw kang pagod at walang gana nang dalawang linggo o higit pa, puwedeng senyales na ito ng depression o burnout. Kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Ano ang gagawin kapag pagod na ako sa buhay?',
        a: 'Magsimula sa isang maliit na bagay ngayon: uminom ng tubig, lumabas nang dalawang minuto, o huminga nang dahan-dahan. Sabihin sa isang taong pinagkakatiwalaan mo kung gaano ka na kapagod. Kung umaabot na sa puntong ayaw mo nang mabuhay, tumawag ngayon sa NCMH Crisis Hotline sa 1553, bukas 24/7.',
      },
      {
        q: 'Bakit pagod ako kahit wala naman akong ginagawa?',
        a: 'Puwedeng galing ang pagod sa stress, sobrang pag-iisip, kulang na tulog, o lungkot na matagal mo nang dala. Puwede ring galing ito sa katawan mo mismo. Kung halos araw-araw ka nang ganito nang dalawang linggo o higit pa, magpatingin sa doktor para matingnan pareho.',
      },
    ],
  },
  {
    slug: 'wala-akong-kausap',
    photo: 'alone',
    lang: 'tl',
    pair: 'i-feel-alone',
    metaTitle: 'Wala akong kausap: may makakausap ka ngayon',
    metaDescription:
      'Pakiramdam mo ba wala kang makausap? Mag-message sa e-coach sa Messenger, i-chat si Hope AI anumang oras, o mag-text sa taong pinagkakatiwalaan mo.',
    keywords: [
      'wala akong kausap',
      'walang makausap',
      'kailangan ko ng kausap',
      'e-coach sa Messenger',
      'Hope AI',
      'wala akong makausap',
      'walang nakakaintindi sa akin',
    ],
    label: 'Wala akong kausap',
    heading: 'Wala akong kausap.',
    intro:
      'Mabigat kapag pakiramdam mo walang nakikinig. May makakausap ka ngayon.',
    toolsHeading: 'Isang mensahe lang',
    tools: ['message'],
    tip: {
      title: 'Kung gabi na at gusto mo lang mag-type',
      body: 'AI assistant si Hope AI. Hindi siya makakapag-counsel o makakatulong sa emergency, pero puwede mo siyang i-chat anumang oras, kahit hatinggabi.',
      hopeAi: true,
    },
    faq: [
      {
        q: 'Saan ako puwedeng makipag-usap nang libre?',
        a: 'Puwede kang mag-message nang libre sa isang e-coach mula sa Himala Everyday sa Messenger. Kung nasa crisis ka ngayon, tumawag sa NCMH Crisis Hotline sa 1553, bukas 24/7.',
      },
      {
        q: 'Paano kung pakiramdam ko walang nakakaintindi sa akin?',
        a: 'Sapat na ang isang taong handang makinig, kahit hindi niya alam ang tamang sasabihin. Magpadala ng maikling message sa isang tao, gaya ng "Puwede ba tayong mag-usap this week?" Kung wala kang maisip, mag-message nang libre sa e-coach sa Messenger. Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa NCMH Crisis Hotline sa 1553, bukas 24/7.',
      },
      {
        q: 'Saan ako puwedeng mag-chat kapag gabi na at gising pa ako?',
        a: 'Puwedeng i-chat si Hope AI anumang oras, kahit hatinggabi. Pero AI assistant lang si Hope AI. Kung nasa crisis ka, tumawag sa NCMH Crisis Hotline sa 1553, bukas 24/7.',
      },
    ],
    related: [
      'free-mental-health-help-philippines',
      'ano-ang-sasabihin-sa-kaibigang-depressed',
    ],
    talkNow: true,
  },
  {
    slug: 'paano-mawala-ang-anxiety',
    photo: 'anxious',
    lang: 'tl',
    pair: 'how-to-calm-anxiety',
    // Most people search for "kaba": "paano mawala ang kaba" (Search
    // Console, October to December 2026).
    metaTitle: 'Paano mawala ang kaba at anxiety: ano ang gagawin ngayon',
    metaDescription:
      'Kumakabog ang dibdib? Subukan ngayon ang 2 minutong paghinga, ang 5-4-3-2-1 grounding o isang maikling laro para sa anxiety at kaba. Libre, walang sign-up.',
    keywords: [
      'paano mawala ang anxiety',
      'paano kumalma',
      'anxiety sa Tagalog',
      'breathing exercise para sa anxiety',
      '5-4-3-2-1 grounding',
      'paano maalis ang kaba',
      'paano mawala ang kaba',
      'pampawala ng kaba',
      'paano kontrolin ang anxiety',
    ],
    label: 'Paano mawala ang anxiety',
    heading: 'Paano mawala ang kaba at anxiety?',
    intro:
      'Kapag kumakabog ang dibdib at hindi mapakali ang isip, subukan ang isa sa mga ito. Nakakatulong ang paghinga at ang 5-4-3-2-1 para kumalma ang katawan mo. Ang laro naman, binibigyan ng ibang mapagkakaabalahan ang isip mo.',
    toolsHeading: 'Subukan natin ito ngayon',
    tools: ['breathe', 'ground', 'game'],
    tip: {
      title: 'Bakit nakakatulong ang paghinga',
      body: 'Kapag mas mahaba ang paghinga palabas kaysa papasok, bumabagal ang tibok ng puso mo at kumakalma ang katawan. Kung madalas itong mangyari sa iyo, makakatulong ang isang plano at ang pakikipag-usap sa isang counselor.',
    },
    related: [
      'panic-attack-ano-gagawin',
      'mental-health-sa-tagalog',
      'bible-verse-para-sa-anxiety',
    ],
    faq: [
      {
        q: 'Ano ang anxiety sa Tagalog?',
        a: 'Kadalasan itong tinatawag na pagkabalisa, kaba o nerbiyos: takot o pag-aalala na mahirap pigilan, minsan kasama ang mabilis na tibok ng puso o hirap huminga.',
      },
      {
        q: 'Gaano katagal ang anxiety attack?',
        a: 'Kadalasang pinakamatindi ang kaba sa unang ilang minuto at humuhupa ito sa loob ng mga 5 hanggang 20 minuto. Kung madalas itong mangyari, kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Paano maalis ang kaba?',
        a: 'Huminga nang dahan-dahan: papasok nang 4, palabas nang 6, nang mga dalawang minuto. Ilapat ang mga paa sa sahig at pansinin ang limang bagay na nakikita mo. Kadalasang humuhupa ang kaba sa loob ng ilang minuto. Kung madalas itong bumalik, kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Paano kontrolin ang anxiety araw-araw?',
        a: 'Sanayin ang paghinga habang kalmado ka pa, para madali itong magamit kapag kinakabahan ka. Matulog nang sapat, bawasan ang kape, at isulat ang mga inaalala mo sa parehong oras araw-araw. Kung nakakaabala na ang anxiety sa trabaho, pag-aaral o tulog, magpatingin sa doktor o counselor.',
      },
    ],
  },
  {
    slug: 'hindi-makatulog-sa-kakaisip',
    photo: 'sleep',
    lang: 'tl',
    pair: 'cant-sleep-overthinking',
    metaTitle: 'Hindi makatulog sa kakaisip: ano ang gagawin ngayong gabi',
    metaDescription:
      'Gabi na pero ayaw tumigil ng isip mo? Isulat muna ang iniisip mo, huminga nang dahan-dahan, at subukan ang mga paraan para makatulog ngayong gabi.',
    keywords: [
      'hindi makatulog sa kakaisip',
      'overthinking sa gabi',
      'paano tumigil sa overthinking',
      'hindi makatulog sa gabi',
      'hindi makatulog sa gabi sa kaiisip',
    ],
    label: 'Hindi makatulog sa kakaisip',
    heading: 'Hindi ako makatulog sa kakaisip.',
    intro:
      'Gabi na pero ayaw tumigil ng isip mo. Isulat muna ang paulit-ulit mong iniisip, tapos subukan ang dahan-dahang paghinga.',
    toolsHeading: 'Ilabas muna ang iniisip',
    tools: ['worry-note', 'breathe'],
    tip: {
      title: 'Kung gising ka pa rin pagkalipas ng mga 20 minuto',
      body: 'Bumangon muna at gumawa ng tahimik na bagay sa dim na ilaw, gaya ng pagbabasa, hanggang antukin ka. Iwasan muna ang cellphone. Bukas, subukang gumising sa parehong oras.',
    },
    faq: [
      {
        q: 'Paano tumigil sa overthinking sa gabi?',
        a: 'Isulat muna ang iniisip mo bago matulog para makabitaw ang isip, ilayo ang cellphone, at huminga nang dahan-dahan. Kung gising ka pa rin pagkalipas ng mga 20 minuto, bumangon at gumawa ng tahimik na bagay hanggang antukin ka.',
      },
      {
        q: 'Ano ang overthinking sa Tagalog?',
        a: 'Kadalasan itong tinatawag na sobrang pag-iisip: paulit-ulit na pag-iisip tungkol sa parehong problema nang hindi nakakahanap ng sagot.',
      },
      {
        q: 'Bakit mas malala ang overthinking sa gabi?',
        a: 'Sa araw, abala ang isip sa trabaho at sa mga tao. Pagdating ng gabi, tahimik na, kaya bumabalik ang mga inaalala. Kapag kulang ka pa sa tulog, mas lumalaki ang mga ito sa isip mo.',
      },
    ],
    related: ['paano-mawala-ang-anxiety', 'mental-health-sa-tagalog'],
  },
  {
    slug: 'tired-of-everything',
    photo: 'tired',
    lang: 'en',
    pair: 'pagod-na-ako',
    metaTitle: 'Tired of everything? What to do in the next 2 minutes',
    metaDescription:
      'Tired of everything and running on empty? Breathe slowly for 2 minutes, or pick one small thing you can do now. Someone can talk with you too, free.',
    keywords: [
      'tired of everything',
      'exhausted all the time',
      'emotionally exhausted',
      'what to do when you are tired',
      'breathing exercise',
      'always tired even after rest',
    ],
    label: 'Tired of everything',
    heading: "I'm tired of everything.",
    intro:
      "When you're tired of everything, even small things feel heavy. Start with one small thing, or two minutes of slow breathing.",
    safetyFirst:
      "If you're tired of living or thinking you'd rather not be here, please talk to someone now.",
    toolsHeading: 'Start small',
    tools: ['one-thing', 'breathe'],
    related: ['i-feel-depressed', 'burnout', 'bible-verses-when-you-feel-down'],
    faq: [
      {
        q: 'Is it normal to be tired of everything?',
        a: "Everyone gets worn out sometimes. But if you've felt tired and uninterested in almost everything most days for two weeks or more, it may be depression or burnout. Talk to a doctor or counselor.",
      },
      {
        q: 'Why am I always tired, even after I rest?',
        a: 'Tiredness can come from stress, worry, poor sleep or a low mood that has gone on for a while, as well as from your body. If you feel this way most days for two weeks or more, see a doctor, who can check both.',
      },
    ],
  },
  {
    slug: 'i-feel-alone',
    photo: 'alone',
    lang: 'en',
    pair: 'wala-akong-kausap',
    metaTitle: 'I feel alone: someone can talk with you today',
    metaDescription:
      'Feel like you have no one to talk to? Message an e-coach on Messenger, chat with Hope AI any time, or send one message to someone you trust.',
    keywords: [
      'I feel alone',
      'no one to talk to',
      'feeling lonely',
      'someone to talk to',
      'e-coach on Messenger',
      'nobody cares about me',
      'no one to talk to',
    ],
    label: 'I feel alone',
    heading: 'I feel alone.',
    intro:
      "It's hard when it feels like no one is listening. You can talk to someone today.",
    toolsHeading: 'Just one message',
    tools: ['message'],
    tip: {
      title: "If it's late and you just want to type",
      body: "Hope AI is an AI assistant. It can't counsel you or help in an emergency, but you can chat with it any time, even in the middle of the night.",
      hopeAi: true,
    },
    faq: [
      {
        q: 'Where can I talk to someone for free?',
        a: 'You can message an e-coach from Himala Everyday on Messenger, for free. In a crisis, call the crisis line in your country now: in the Philippines, the NCMH Crisis Hotline on 1553, open 24/7.',
      },
      {
        q: 'What can I do when it feels like nobody cares about me?',
        a: 'Send one short message to someone, even "Can we talk this week?" If no one comes to mind right now, an e-coach on Messenger can listen, free. If you are thinking of ending your life, call the crisis line in your country now: in the Philippines, the NCMH Crisis Hotline on 1553, open 24/7.',
      },
    ],
    related: [
      'free-mental-health-help-philippines',
      'what-to-say-to-a-depressed-friend',
    ],
    talkNow: true,
  },
  {
    slug: 'how-to-calm-anxiety',
    photo: 'anxious',
    lang: 'en',
    pair: 'paano-mawala-ang-anxiety',
    metaTitle: 'How to calm anxiety right now: a 2-minute exercise',
    metaDescription:
      "Heart racing and your mind won't settle? Try 2-minute breathing, 5-4-3-2-1 grounding or a quick game, then make a free plan for anxiety.",
    keywords: [
      'how to calm anxiety',
      'calm anxiety fast',
      'breathing exercise for anxiety',
      '5-4-3-2-1 grounding',
      'anxiety relief',
      'how to manage anxiety every day',
    ],
    label: 'How to calm anxiety',
    heading: 'How do I calm my anxiety?',
    intro:
      "When your heart is racing and your mind won't settle, try one of these. Breathing and 5-4-3-2-1 help your body calm down. The game gives your mind something else to do.",
    toolsHeading: 'Try this now',
    tools: ['breathe', 'ground', 'game'],
    tip: {
      title: 'Why breathing helps',
      body: 'When you breathe out for longer than you breathe in, your heart rate slows and your body starts to settle. If this happens to you often, a plan and talking to a counselor can help.',
    },
    related: ['panic-attack-what-to-do', 'bible-verses-for-anxiety'],
    faq: [
      {
        q: 'What is the fastest way to calm anxiety?',
        a: 'Slow your breathing: in for 4, out for 6, for about two minutes. Then name 5 things you can see, 4 you can hear and 3 you can touch to bring your mind back to the room.',
      },
      {
        q: 'Why do I feel anxious for no reason?',
        a: "Anxiety can build from stress, poor sleep, caffeine or worries you haven't put into words, so it can seem to come from nowhere. If it happens most days, talk to a doctor or counselor.",
      },
      {
        q: 'What helps with anxiety every day?',
        a: 'Practice slow breathing while you are calm, so it comes easily when you need it. Sleep enough, cut back on coffee, and write your worries down at a set time each day. If anxiety gets in the way of work, school or sleep, see a doctor or counselor.',
      },
    ],
  },
  {
    slug: 'cant-sleep-overthinking',
    photo: 'sleep',
    lang: 'en',
    pair: 'hindi-makatulog-sa-kakaisip',
    metaTitle: "Can't sleep from overthinking? What to do tonight",
    metaDescription:
      "It's late and your mind won't stop? Write down what you're thinking, breathe slowly, and try these ways to get to sleep tonight.",
    keywords: [
      "can't sleep overthinking",
      'overthinking at night',
      'how to stop overthinking',
      'racing thoughts at night',
      'why do I overthink at night',
    ],
    label: "Can't sleep from overthinking",
    heading: "I can't sleep. I keep overthinking.",
    intro:
      "It's late and your mind won't stop. Write down what keeps going round in your head, then try the slow breathing.",
    toolsHeading: 'Get it out of your head first',
    tools: ['worry-note', 'breathe'],
    tip: {
      title: "If you're still awake after about 20 minutes",
      body: 'Get up and do something quiet in dim light, like reading, until you feel sleepy. Keep your phone away for now. Tomorrow, try to wake up at the same time.',
    },
    faq: [
      {
        q: 'How do I stop overthinking at night?',
        a: "Write your thoughts down before bed so your mind can let go of them, keep your phone out of reach, and breathe slowly. If you're still awake after about 20 minutes, get up and do something quiet until you feel sleepy.",
      },
      {
        q: 'Why does overthinking get worse at night?',
        a: 'During the day, work and people keep your mind busy. At night it gets quiet, so the worries you pushed aside come back. Being tired also makes them feel bigger.',
      },
    ],
    related: ['how-to-calm-anxiety', 'bible-verses-for-anxiety'],
  },
  {
    slug: 'depressed-ako',
    photo: 'alone',
    lang: 'tl',
    pair: 'i-feel-depressed',
    metaTitle: 'Depressed ako: ano ang gagawin at kailan hihingi ng tulong',
    metaDescription:
      'Malungkot o walang gana sa lahat halos araw-araw? Magsimula sa isang maliit na bagay ngayon, kausapin ang isang e-coach, at alamin kung kailan magpapatingin.',
    keywords: [
      'depressed ako',
      'depression sa Tagalog',
      'senyales ng depression',
      'walang gana sa lahat',
      'saan hihingi ng tulong',
      'paano malalaman kung depressed',
      'nadedepress ako',
    ],
    label: 'Depressed ako',
    heading: 'Depressed ako.',
    intro:
      'Kapag mabigat ang lahat at wala ka nang gana sa kahit ano, mahirap kahit ang bumangon. Puwede kang magsimula sa isang maliit na bagay ngayon, at may makakausap ka.',
    safetyFirst:
      'Kung naiisip mong tapusin na ang buhay mo, kausapin mo ang isang tao ngayon.',
    toolsHeading: 'Magsimula sa isang maliit na bagay',
    tools: ['one-thing', 'message'],
    explain: {
      title: 'Kailan puwedeng depression na ito',
      intro:
        'Lahat tayo may malulungkot na araw. Puwedeng depression na kung dalawang linggo o higit pa, halos buong araw kang malungkot o parang walang laman, o wala ka nang gana sa mga dati mong gusto, kasama ang ilan sa mga ito:',
      points: [
        'sobra o kulang ang tulog mo',
        'sobra o kulang ang kain mo',
        'laging pagod at walang lakas',
        'hirap mag-focus o magdesisyon',
        'pakiramdam mo wala kang kwenta o lagi kang may kasalanan',
        'wala kang nakikitang pag-asa sa hinaharap',
        'naiisip mo ang kamatayan, o naiisip mong tapusin ang buhay mo',
      ],
      note: 'Karaniwan ang depression at nagagamot ito. Matutulungan ka ng doktor, psychologist o counselor na alamin kung ano ang kailangan mo. Kung hindi mo alam kung saan magsisimula, tumawag sa NCMH Crisis Hotline (1553). Libre ito, bukas 24/7, at masasabi nila kung saan ka puwedeng magpatingin.',
    },
    tip: {
      title: 'Bakit nakakatulong ang isang maliit na bagay',
      body: 'Sa depression, parang hinihintay mo munang gumaan ang pakiramdam bago kumilos. Kapag gumawa ka muna ng isang maliit na bagay na kaya mo, gaya ng maligo o maglakad sandali, kadalasang gumagaan nang kaunti ang loob mo, at mas madali na ang susunod.',
    },
    related: [
      'pagod-na-ako',
      'wala-akong-kausap',
      'ano-ang-sasabihin-sa-kaibigang-depressed',
      'mental-health-sa-tagalog',
      'bible-verse-para-sa-malungkot',
    ],
    sources: [
      {
        label: 'WHO: Depressive disorder (depression)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/depression',
      },
    ],
    faq: [
      {
        q: 'Ano ang depression sa Tagalog?',
        a: 'Madalas itong tinatawag na depresyon o matinding lungkot: lungkot o kawalan ng gana na tumatagal nang dalawang linggo o higit pa at nakakaapekto sa tulog, kain, lakas at pag-iisip.',
      },
      {
        q: 'Nawawala ba ang depression nang kusa?',
        a: 'Minsan gumagaan ito, pero mas mabilis at mas sigurado ang paggaling kapag may tulong. Nagagamot ang depression sa counseling, at minsan sa gamot na nireseta ng doktor.',
      },
      {
        q: 'Paano malalaman kung depressed na ako?',
        a: 'Kung halos araw-araw, nang dalawang linggo o higit pa, malungkot ka o wala kang gana sa mga dati mong gusto, at nahihirapan ka sa tulog, pagkain o pag-focus, puwedeng depression ito. Doktor o counselor ang makakapagsabi nang sigurado, at nagagamot ito.',
      },
      {
        q: 'Saan puwedeng humingi ng libreng tulong para sa depression?',
        a: 'Libre at bukas 24/7 ang NCMH Crisis Hotline sa 1553. Puwede ka ring mag-message nang libre sa isang e-coach sa Messenger. Nasa page namin na Free mental health help in the Philippines ang iba pang libreng hotline at counseling.',
      },
    ],
    talkNow: true,
  },
  {
    slug: 'panic-attack-ano-gagawin',
    photo: 'anxious',
    lang: 'tl',
    pair: 'panic-attack-what-to-do',
    metaTitle: 'Panic attack: ano ang gagawin ngayon, hakbang-hakbang',
    metaDescription:
      'Kumakabog ang dibdib, hirap huminga, at parang may masamang mangyayari? Puwedeng panic attack ito. Sabayan kami sa paghinga nang 2 minuto habang lumilipas ito.',
    keywords: [
      'panic attack ano gagawin',
      'panic attack sa Tagalog',
      'sintomas ng panic attack',
      'paano kumalma sa panic attack',
      'paano mapigilan ang panic attack',
    ],
    label: 'Panic attack',
    heading: 'Parang may panic attack ako.',
    intro:
      'Nakakatakot ang panic attack, pero lumilipas ito, kadalasan sa loob ng 5 hanggang 20 minuto. Huminga tayo ngayon: papasok nang 4, palabas nang 6.',
    medicalNote:
      'Kung unang beses ito, o may sakit sa dibdib na umaabot sa braso o panga, o hirap kang huminga at hindi ito gumagaan, tumawag sa 911 o pumunta sa pinakamalapit na emergency room.',
    toolsHeading: 'Huminga tayo ngayon',
    tools: ['breathe', 'ground'],
    explain: {
      title: 'Ano ang puwedeng maramdaman sa panic attack',
      intro: 'Biglang matinding takot, kasama ang ilan sa mga ito:',
      points: [
        'kumakabog o bumibilis ang tibok ng puso',
        'hirap huminga o masikip ang dibdib',
        'nanginginig, pinagpapawisan, o naiinitan o nilalamig',
        'nahihilo o parang mahihimatay',
        'parang tinutusok-tusok o namamanhid ang kamay o mukha',
        'pakiramdam mo may masamang mangyayari o mawawalan ka ng kontrol',
      ],
      note: 'Parang delikado ang pakiramdam, pero hindi nakakasama sa katawan mo ang panic attack mismo, at lumilipas ito. Kung paulit-ulit itong nangyayari, o umiiwas ka na sa mga lugar dahil dito, kausapin ang isang doktor o counselor. Nagagamot ang panic attacks.',
    },
    tip: {
      title: 'Bakit nakakatulong ang mabagal na pagbuga ng hangin',
      body: 'Sa panic attack, mabilis ang paghinga mo, at lalo nitong pinapalala ang hilo at pamamanhid. Kapag mas mahaba ang pagbuga kaysa paghinga papasok, bumabagal ang tibok ng puso at kumakalma ang katawan.',
    },
    related: ['paano-mawala-ang-anxiety', 'mental-health-sa-tagalog'],
    sources: [
      {
        label: 'NHS: Panic disorder',
        href: 'https://www.nhs.uk/mental-health/conditions/panic-disorder/',
      },
      {
        label: 'WHO: Anxiety disorders',
        href: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders',
      },
    ],
    faq: [
      {
        q: 'Gaano katagal ang panic attack?',
        a: 'Kadalasang 5 hanggang 20 minuto ang panic attack, at sa unang ilang minuto ang pinakamatindi.',
      },
      {
        q: 'Nakakasama ba sa katawan ang panic attack?',
        a: 'Nakakatakot ang panic attack, pero hindi ito nakakasama sa katawan. Kung hindi ka sigurado kung panic attack ito o problema sa puso, magpatingin sa doktor.',
      },
      {
        q: 'Paano mapigilan ang panic attack?',
        a: 'Habang nangyayari: huminga nang dahan-dahan, 4 papasok at 6 palabas, ilapat ang paa sa sahig, at sabihin sa sarili na panic attack ito at lilipas din. Para hindi ito madalas bumalik, sanayin ang paghinga araw-araw at kausapin ang isang doktor o counselor.',
      },
    ],
  },
  {
    slug: 'i-feel-depressed',
    photo: 'alone',
    lang: 'en',
    pair: 'depressed-ako',
    metaTitle: 'I feel depressed: what to do today, and when to get help',
    metaDescription:
      'Feeling low most days, with no energy or interest in anything? Start with one small thing today, talk to an e-coach, and learn when to see a doctor.',
    keywords: [
      'I feel depressed',
      'signs of depression',
      'what to do when you feel depressed',
      'when to get help for depression',
      'depression help Philippines',
      'i feel depressed for no reason',
      'i feel depressed and alone',
    ],
    label: 'I feel depressed',
    heading: 'I feel depressed.',
    intro:
      'When everything feels heavy and nothing interests you, even getting up is hard. You can start with one small thing today, and you can talk to someone.',
    safetyFirst:
      "If you've been thinking about ending your life, please talk to someone now.",
    toolsHeading: 'Start with one small thing',
    tools: ['one-thing', 'message'],
    explain: {
      title: 'When it might be depression',
      intro:
        'Everyone has low days. It may be depression when, for two weeks or more, you feel low or empty most of the day, or lose interest in things you used to enjoy, along with some of these:',
      points: [
        'sleeping much more or much less than usual',
        'eating much more or much less than usual',
        'feeling tired, with no energy',
        'finding it hard to focus or make decisions',
        'feeling worthless or guilty',
        'feeling hopeless about the future',
        'thoughts of death or of ending your life',
      ],
      note: "Depression is common and it can be treated. A doctor, psychologist or counselor can help you work out what you need. If you're not sure where to start, a free helpline in your country can point you to help: in the Philippines, the NCMH Crisis Hotline (1553), open 24/7.",
    },
    tip: {
      title: 'Why one small thing helps',
      body: 'Depression makes you wait to feel better before you do anything. Doing one small, doable thing first, like a shower or a short walk, often lifts your mood a little, and that makes the next thing easier.',
    },
    related: [
      'tired-of-everything',
      'i-feel-alone',
      'what-to-say-to-a-depressed-friend',
      'bible-verses-when-you-feel-down',
    ],
    sources: [
      {
        label: 'WHO: Depressive disorder (depression)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/depression',
      },
    ],
    faq: [
      {
        q: 'What is depression in Tagalog?',
        a: "It's usually called depresyon or matinding lungkot: low mood or loss of interest that lasts two weeks or more and affects sleep, appetite, energy and thinking.",
      },
      {
        q: 'Can depression go away on its own?',
        a: 'It sometimes eases, but recovery is faster and more likely with help. Depression can be treated with talking therapy, and sometimes with medicine prescribed by a doctor.',
      },
      {
        q: 'Why do I feel depressed for no reason?',
        a: 'Depression does not always have one clear cause. It can build from stress, loss, poor sleep, health or changes in your body, sometimes all at once. A doctor or counselor can help you sort it out, and depression can be treated.',
      },
      {
        q: 'What should I do if I feel depressed and alone?',
        a: 'Tell one person today, even in a short message. If no one comes to mind, message an e-coach on Messenger, free. If you are thinking of ending your life, call the crisis line in your country now: in the Philippines, the NCMH Crisis Hotline on 1553, open 24/7.',
      },
    ],
    talkNow: true,
  },
  {
    slug: 'panic-attack-what-to-do',
    photo: 'anxious',
    lang: 'en',
    pair: 'panic-attack-ano-gagawin',
    metaTitle: 'Panic attack: what to do right now, step by step',
    metaDescription:
      'Heart pounding, hard to breathe, sure something terrible is happening? It may be a panic attack. Breathe with us for 2 minutes while it passes.',
    keywords: [
      'panic attack what to do',
      'how to stop a panic attack',
      'panic attack symptoms',
      'breathing for panic attacks',
      'how to stop a panic attack fast',
    ],
    label: 'Panic attack',
    heading: "I think I'm having a panic attack.",
    intro:
      "A panic attack is frightening, but it passes, usually within 5 to 20 minutes. Let's breathe now: in for 4, out for 6.",
    medicalNote:
      "If this is your first time, or you have chest pain that spreads to your arm or jaw, or trouble breathing that isn't easing, call your emergency number (911 in the Philippines) or go to the nearest emergency room.",
    toolsHeading: 'Breathe with us now',
    tools: ['breathe', 'ground'],
    explain: {
      title: 'What a panic attack can feel like',
      intro: 'A sudden rush of fear, with some of these:',
      points: [
        'a pounding or racing heart',
        'shortness of breath or a tight chest',
        'shaking, sweating, or feeling hot or cold',
        'dizziness or feeling faint',
        'tingling or numbness in your hands or face',
        'a feeling that something terrible is about to happen, or that you are losing control',
      ],
      note: "It feels dangerous, but a panic attack itself doesn't harm your body, and it passes. If panic attacks keep coming back, or you start avoiding places because of them, talk to a doctor or counselor. Panic attacks can be treated.",
    },
    tip: {
      title: 'Why breathing out slowly helps',
      body: 'During a panic attack you breathe fast, and that makes the dizziness and tingling worse. Breathing out for longer than you breathe in slows your heart and settles your body.',
    },
    related: ['how-to-calm-anxiety'],
    sources: [
      {
        label: 'NHS: Panic disorder',
        href: 'https://www.nhs.uk/mental-health/conditions/panic-disorder/',
      },
      {
        label: 'WHO: Anxiety disorders',
        href: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders',
      },
    ],
    faq: [
      {
        q: 'How long does a panic attack last?',
        a: 'Most panic attacks last between 5 and 20 minutes, and the worst of it usually comes in the first few minutes.',
      },
      {
        q: 'Can a panic attack hurt me?',
        a: "A panic attack is frightening, but it doesn't harm your body. If you're not sure whether it's panic or something like a heart problem, get checked by a doctor.",
      },
      {
        q: 'How do I stop a panic attack fast?',
        a: 'Slow your breathing, in for 4 and out for 6, put your feet flat on the floor, and tell yourself it is a panic attack and it will pass. To have fewer of them, practice the breathing every day and talk to a doctor or counselor.',
      },
    ],
  },
  {
    slug: 'hindi-ko-alam-gagawin-ko-sa-buhay',
    photo: 'unsure',
    lang: 'tl',
    pair: 'i-feel-lost',
    metaTitle: 'Hindi ko alam gagawin ko sa buhay: saan magsisimula ngayon',
    metaDescription:
      'Pakiramdam mo naliligaw ka o parang walang laman ang loob mo? Magsimula sa isang maliit na hakbang ngayon, at kausapin ang taong makakatulong sa iyo.',
    keywords: [
      'hindi ko alam gagawin ko sa buhay',
      'naliligaw sa buhay',
      'walang direksyon sa buhay',
      'parang walang laman ang loob',
      'saan magsisimula',
      'paano magsimula ulit sa buhay',
    ],
    label: 'Hindi ko alam gagawin ko',
    heading: 'Hindi ko alam gagawin ko sa buhay.',
    intro:
      'Kapag hindi mo alam kung saan papunta ang buhay mo, o parang walang laman ang loob mo, mahirap malaman kung saan magsisimula. Puwede kang magsimula sa maliit, ngayon.',
    safetyFirst:
      'Kung kasama ng pakiramdam na ito ang pag-iisip na tapusin na ang buhay mo, kausapin mo ang isang tao ngayon.',
    toolsHeading: 'Magsimula sa maliit',
    tools: ['one-thing', 'message'],
    explain: {
      title: 'Kailan dapat humingi ng tulong',
      intro:
        'Normal ang maligaw paminsan-minsan, lalo na sa malalaking pagbabago gaya ng pagtatapos sa pag-aaral, bagong trabaho o hiwalayan. Kausapin ang doktor o counselor kung dalawang linggo o higit pa:',
      points: [
        'halos buong araw mong nararamdaman na walang laman ang loob mo',
        'wala ka nang gana sa halos lahat',
        'sobra o kulang ang tulog o kain mo',
        'hirap ka nang makaraos sa trabaho, pag-aaral o bahay',
      ],
      note: 'Puwedeng senyales ito ng depression, at nagagamot iyon. Mas mahaba ang paliwanag sa page namin tungkol sa depression.',
    },
    tip: {
      title: 'Isang paraan para magsimula',
      body: 'Isulat ang tatlong bagay na naging mahalaga sa iyo, kahit maliit: isang tao, isang lugar, o isang bagay na dati mong gusto. Pumili ng isa at gumawa ng isang maliit na hakbang para dito ngayong linggo.',
    },
    related: [
      'depressed-ako',
      'pagod-na-ako',
      'wala-akong-kausap',
      'paano-mag-move-on-sa-ex',
    ],
    sources: [
      {
        label: 'WHO: Depressive disorder (depression)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/depression',
      },
    ],
    faq: [
      {
        q: 'Bakit parang walang laman ang loob ko?',
        a: 'Puwedeng galing ito sa stress, pag-iisa, malaking pagkawala o pagbabago, o depression. Kung dalawang linggo na o higit pa, o wala ka nang gana sa halos lahat, kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Paano magsimula ulit kapag naliligaw ka sa buhay?',
        a: 'Pumili ng isang maliit na hakbang para sa araw na ito, at isa pa para bukas. Sabihin sa isang taong pinagkakatiwalaan mo ang nararamdaman mo. Sapat na ang susunod na hakbang; saka na ang buong plano.',
      },
    ],
  },
  {
    slug: 'burnout-sa-trabaho',
    photo: 'tired',
    lang: 'tl',
    pair: 'burnout',
    metaTitle: 'Burnout sa trabaho: 3 senyales at ano ang gagawin ngayon',
    metaDescription:
      'Burnout ba ito o pagod lang? Alamin ang 3 senyales ayon sa WHO, huminga nang 2 minuto, at pumili ng isang limit para sa linggong ito. Libre.',
    keywords: [
      'burnout sa trabaho',
      'senyales ng burnout',
      'pagod sa trabaho',
      'burnout sa Tagalog',
      'ano ang gagawin sa burnout',
    ],
    label: 'Burnout sa trabaho',
    heading: 'Burnout na ako.',
    intro:
      'Kapag naubos ka na ng trabaho, pag-aaral o pag-aalaga sa iba, parang hindi ka na nakakapahinga kahit nagpapahinga ka. Magsimula sa isang totoong break ngayon, kahit sampung minuto.',
    toolsHeading: 'Huminto muna sandali',
    tools: ['breathe', 'one-thing'],
    explain: {
      title: 'Mga senyales ng burnout',
      intro:
        'Ayon sa World Health Organization, galing ang burnout sa matagal na stress sa trabaho na hindi naaayos. Kadalasang ganito ito:',
      points: [
        'laging ubos ang lakas at pagod',
        'lumalayo ang loob mo sa trabaho, o nagiging negatibo ka tungkol dito',
        'kaunti na lang ang natatapos mo kahit pilit mong ginagawa',
      ],
      note: 'Tungkol sa trabaho at matagal na stress ang burnout. Kung halos buong araw ka ring malungkot, o wala ka nang gana kahit sa labas ng trabaho, puwedeng depression na rin ito. Kausapin ang isang doktor o counselor.',
    },
    tip: {
      title: 'Isang limit ngayong linggo',
      body: 'Pumili ng isang bagay na iingatan mo: totoong lunch break, oras na titigil ka sa pagtingin ng messages, o isang araw na pahinga. Sabihin sa isang tao para mas madali mo itong masunod.',
    },
    related: ['pagod-na-ako', 'depressed-ako', 'mental-health-sa-tagalog'],
    sources: [
      {
        label: 'WHO: Burn-out an "occupational phenomenon"',
        href: 'https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases',
      },
    ],
    faq: [
      {
        q: 'Pareho ba ang burnout at depression?',
        a: 'Hindi. Galing ang burnout sa matagal na stress sa trabaho, at kadalasang tungkol sa trabaho ang epekto nito. Sa depression naman, apektado ang buong buhay. Puwedeng magkasabay ang dalawa, kaya kung halos buong araw kang malungkot, kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Ano ang burnout sa Tagalog?',
        a: 'Kadalasan itong tinatawag na sobrang pagod o pagkaubos dahil sa trabaho: pagod na hindi nawawala kahit magpahinga, kasama ang pagkainis o kawalang-gana sa trabaho at pagbaba ng nagagawa.',
      },
    ],
  },
  {
    slug: 'i-feel-lost',
    photo: 'unsure',
    lang: 'en',
    pair: 'hindi-ko-alam-gagawin-ko-sa-buhay',
    metaTitle: 'I feel lost and empty: what to do when nothing makes sense',
    metaDescription:
      'Feel lost in life or empty inside? Start with one small step today, and talk to someone who can help you sort it out. It is free.',
    keywords: [
      'I feel lost',
      'feeling lost in life',
      'I feel empty inside',
      'what to do when you feel lost',
      'no direction in life',
      'what to do when you feel lost in life',
    ],
    label: 'I feel lost',
    heading: 'I feel lost.',
    intro:
      "When you don't know where your life is going, or you feel empty inside, it's hard to know where to start. You can start small, today.",
    safetyFirst:
      'If the emptiness comes with thoughts of ending your life, please talk to someone now.',
    toolsHeading: 'Start small',
    tools: ['one-thing', 'message'],
    explain: {
      title: 'When to get help',
      intro:
        'Feeling lost now and then is part of life, especially at big turns like graduating, a new job or a breakup. Talk to a doctor or counselor if, for two weeks or more:',
      points: [
        'you feel empty most of the day',
        "you've lost interest in almost everything",
        "you're sleeping or eating much more or much less",
        "it's hard to get through work, school or home",
      ],
      note: 'These can be signs of depression, which can be treated. Our page on depression explains more.',
    },
    tip: {
      title: 'One way to start',
      body: 'Write down three things that have mattered to you, even small ones: a person, a place, something you used to enjoy. Pick one and take one small step toward it this week.',
    },
    related: [
      'i-feel-depressed',
      'tired-of-everything',
      'how-to-get-over-a-breakup',
    ],
    sources: [
      {
        label: 'WHO: Depressive disorder (depression)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/depression',
      },
    ],
    faq: [
      {
        q: 'Why do I feel empty inside?',
        a: 'Feeling empty can come from stress, loneliness, a big loss or change, or depression. If it lasts two weeks or more, or comes with losing interest in most things, talk to a doctor or counselor.',
      },
      {
        q: 'What should I do when I feel lost in life?',
        a: 'Pick one small step for today and one for tomorrow, and tell someone you trust how you feel. The next step is enough for now; the bigger plan can come later.',
      },
    ],
  },
  {
    slug: 'burnout',
    photo: 'tired',
    lang: 'en',
    pair: 'burnout-sa-trabaho',
    metaTitle: 'Burnout: the signs, and what to do when work drains you',
    metaDescription:
      'Exhausted, negative about work, and getting less done even when you try? It may be burnout. Take a real break today, set one limit, and make a free plan.',
    keywords: [
      'burnout',
      'signs of burnout',
      'work burnout',
      'burnout recovery',
      'what to do about burnout',
      'burnout in Tagalog',
    ],
    label: 'Burnout',
    heading: "I'm burned out.",
    intro:
      'When work, school or caring for others has drained you, rest stops feeling like rest. Start with a real break today, even ten minutes.',
    toolsHeading: 'Stop for a moment',
    tools: ['breathe', 'one-thing'],
    explain: {
      title: 'Signs of burnout',
      intro:
        'The World Health Organization describes burnout as the result of long-term stress at work that has not been managed. It usually shows up as:',
      points: [
        'feeling drained or exhausted most of the time',
        'feeling distant from your work, or negative and cynical about it',
        'getting less done, even when you try hard',
      ],
      note: 'Burnout is about work and long stretches of stress. If you also feel low most of the day, or have lost interest in things outside work, it may be depression too. Talk to a doctor or counselor.',
    },
    tip: {
      title: 'One limit for this week',
      body: 'Pick one thing to protect: a real lunch break, a time you stop checking messages, or one day off. Tell someone, so it is easier to keep.',
    },
    related: ['tired-of-everything', 'i-feel-depressed'],
    sources: [
      {
        label: 'WHO: Burn-out an "occupational phenomenon"',
        href: 'https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases',
      },
    ],
    faq: [
      {
        q: 'Is burnout the same as depression?',
        a: 'No. Burnout comes from long-term stress at work and mostly affects how you feel about work. Depression affects every part of life. The two can overlap, so if you feel low most of the day, talk to a doctor or counselor.',
      },
      {
        q: 'What is burnout in Tagalog?',
        a: 'People often call it sobrang pagod or pagkaubos sa trabaho: tiredness that rest does not fix, along with feeling fed up with work and getting less done.',
      },
    ],
  },
  {
    slug: 'pagkawala-ng-mahal-sa-buhay',
    photo: 'alone',
    lang: 'tl',
    pair: 'grieving-a-loved-one',
    metaTitle: 'Pagkawala ng mahal sa buhay: paano malalampasan ang lungkot',
    metaDescription:
      'Namatayan ng mahal sa buhay? Paalon-alon ang dating ng lungkot. Gumawa ng isang maliit na bagay ngayon, at kausapin ang taong handang makinig sa iyo.',
    keywords: [
      'pagkawala ng mahal sa buhay',
      'paano malalampasan ang pagkawala ng mahal sa buhay',
      'nagluluksa',
      'pagluluksa',
      'namatayan',
      'paano tanggapin ang pagkamatay ng mahal sa buhay',
    ],
    label: 'Pagkawala ng mahal sa buhay',
    heading: 'Nawalan ako ng mahal sa buhay.',
    intro:
      'Kapag namatayan ka ng mahal mo, parang gumuho ang mundo mo. Paalon-alon ang dating ng lungkot. Ngayong araw, gumawa ng isang maliit na bagay para sa sarili mo, at hayaang may makinig sa iyo.',
    safetyFirst:
      'Kung dahil sa pagkawalang ito ay naiisip mong ayaw mo nang mabuhay, kausapin mo ang isang tao ngayon.',
    toolsHeading: 'Para sa araw na ito',
    tools: ['one-thing', 'message'],
    explain: {
      title:
        'Ang puwedeng maramdaman sa pagluluksa, at kailan hihingi ng tulong',
      intro:
        'Walang tama o maling paraan ng pagluluksa. Marami ang nakakaramdam ng ilan sa mga ito, at puwedeng bumalik ang mga ito nang biglaan:',
      points: [
        'pagkabigla o pamamanhid, na parang lutang ka',
        'matinding lungkot at madalas na pag-iyak',
        'pagod o panghihina',
        'galit sa taong nawala, sa ibang tao, o sa nangyari',
        'guilt sa nasabi mo o hindi mo nasabi, o dahil hindi mo napigilan ang nangyari',
      ],
      note: 'Sa karamihan, unti-unting gumagaan ang pagluluksa habang tumatagal. Kausapin ang isang doktor o counselor kung lalo kang nalulungkot o nababalisa habang tumatagal, o kung ilang buwan na pero hindi pa rin ito gumagaan at hirap ka pa ring bumalik sa araw-araw mong buhay. Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa crisis hotline.',
    },
    tip: {
      title: 'Ituloy ang mga simpleng bagay',
      body: 'Nakakapagod din sa katawan ang pagluluksa. Subukang kumain sa tamang oras, maglakad sandali sa labas, at matulog sa parehong oras. Iwasan muna ang alak, sigarilyo o sugal bilang pampalimot, dahil puwede ka nitong lalong pabigatin.',
    },
    related: [
      'depressed-ako',
      'wala-akong-kausap',
      'bible-verse-para-sa-malungkot',
    ],
    sources: [
      {
        label: 'NHS: Grief after bereavement or loss',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/',
      },
    ],
    faq: [
      {
        q: 'Gaano katagal ang pagluluksa?',
        a: 'Walang takdang panahon. Sa karamihan, unti-unting humuhupa ang sakit sa loob ng ilang buwan, pero puwede itong bumalik tuwing kaarawan, anibersaryo o Pasko. Kung ilang buwan na at hindi pa rin gumagaan, o hirap ka pang bumalik sa araw-araw, kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Normal lang bang magalit o ma-guilty kapag namatayan?',
        a: 'Oo. Karaniwan sa pagluluksa ang galit at guilt, kasama ng lungkot at pamamanhid. Makakatulong na sabihin ang mga ito sa taong pinagkakatiwalaan mo.',
      },
      {
        q: 'Mali ba para sa isang Kristiyano ang magluksa?',
        a: 'Hindi. Natural na reaksyon ang pagluluksa kapag nawalan ka ng mahal sa buhay, at nagluluksa rin ang mga taong may pananampalataya. Puwede mong sabihin nang tapat sa Diyos ang lungkot mo sa dasal, at magpatingin pa rin sa doktor o counselor kapag sobrang bigat na.',
      },
      {
        q: 'Paano dadamayan ang kaibigang namatayan?',
        a: 'Samahan mo siya, kahit hindi mo alam ang sasabihin. Mag-message, magdala ng pagkain, o umupo lang sa tabi niya. Banggitin ang pangalan ng taong nawala, at makinig. Kumustahin pa rin siya pagkatapos ng libing, kapag bumalik na sa dati ang ibang tao.',
      },
    ],
    talkNow: true,
  },
  {
    slug: 'pananakit-sa-sarili',
    photo: 'unsure',
    lang: 'tl',
    pair: 'self-harm-urges',
    metaTitle: 'Pananakit sa sarili: ano ang gagawin sa susunod na 10 minuto',
    metaDescription:
      'Gusto mong saktan ang sarili mo? Lampasan ang susunod na 10 minuto: grounding, mabagal na paghinga at isang taong makakausap. Libre ang hotline, 24/7.',
    keywords: [
      'pananakit sa sarili',
      'self harm sa Tagalog',
      'gusto kong saktan ang sarili ko',
      'sinasaktan ang sarili',
      'paano tumigil sa self harm',
      'self harm urges',
    ],
    label: 'Pananakit sa sarili',
    heading: 'Gusto kong saktan ang sarili ko.',
    intro:
      'Salamat at nandito ka. Mabigat ang ganitong urge, at puwede itong lumipas. Lampasan natin ang susunod na 10 minuto, paisa-isang hakbang.',
    safetyFirst:
      'Kung naiisip mong tapusin ang buhay mo, o hindi ka sigurado kung kaya mong manatiling ligtas ngayon, tumawag ngayon. May makikinig sa iyo.',
    medicalNote:
      'Kung nasaktan mo na ang sarili mo at kailangan mong magpagamot, tumawag sa 911 o pumunta ngayon sa pinakamalapit na emergency room.',
    toolsHeading: 'Para sa susunod na 10 minuto',
    tools: ['ground', 'breathe', 'message'],
    explain: {
      title: 'Bakit dumarating ang urge, at kailan hihingi ng tulong',
      intro:
        'Kadalasan, paraan ang pananakit sa sarili para makayanan ang nararamdamang sobra na. Madalas, nabubuo ang urge mula sa maraming maliliit na bagay, gaya ng:',
      points: [
        'pressure sa school o trabaho',
        'away sa pamilya o problema sa relasyon',
        'pambu-bully',
        'problema sa pera',
        'pagluluksa sa isang pagkawala',
        'pang-aabuso, ngayon man o noon',
        'stress, anxiety o depression',
      ],
      note: 'Kausapin ang isang doktor o counselor kung sinasaktan mo ang sarili mo o naiisip mo ito. Matitingnan nila ang anumang pinsala, at matutulungan ka nilang harapin ang pinanggagalingan ng urge sa pamamagitan ng counseling at iba pang tulong. Kung naiisip mo ring tapusin ang buhay mo, tumawag ngayon sa crisis hotline.',
    },
    tip: {
      title: 'Mga paraan para palipasin ang urge',
      body: 'Mag-set ng timer nang 10 minuto at gumawa muna ng ibang bagay hanggang tumunog ito: maglakad, magpatugtog, maghilamos ng malamig na tubig, o pumunta kung saan may ibang tao. Itabi ang anumang bagay na puwede mong gamitin para saktan ang sarili mo, o ipatago muna ito sa taong pinagkakatiwalaan mo. Pagtunog ng timer, kumustahin ang sarili mo. Kaya mo ulit ang isa pang 10 minuto.',
    },
    related: [
      'depressed-ako',
      'wala-akong-kausap',
      'free-mental-health-help-philippines',
    ],
    sources: [
      {
        label: 'NHS: Why people self-harm',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/self-harm/why-people-self-harm/',
      },
      {
        label: 'NHS: Ways to help avoid self-harm',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/self-harm/ways-help-avoid-self-harm/',
      },
      {
        label: 'NHS: Where to get help for self-harm',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/self-harm/getting-help/',
      },
    ],
    faq: [
      {
        q: 'Paano pigilan ang urge na saktan ang sarili ngayon?',
        a: 'Paisa-isang hakbang. Gawin ang 5-4-3-2-1 grounding, huminga nang dahan-dahan palabas, at mag-set ng timer nang 10 minuto habang gumagawa ng ibang bagay. Lumayo sa anumang bagay na puwede mong gamitin para saktan ang sarili mo, pumunta kung saan may ibang tao, at mag-message o tumawag sa isang tao. Puwedeng humupa ang urge habang lumilipas ang oras.',
      },
      {
        q: 'Kanino ko puwedeng sabihin na sinasaktan ko ang sarili ko?',
        a: 'Sa taong pinagkakatiwalaan mo: kaibigan, kapamilya, teacher o guidance counselor, pastor, o doktor. Kung mahirap itong sabihin nang harapan, isulat muna o i-message. Puwede kang magkuwento nang paunti-unti, ayon sa kaya mo.',
      },
      {
        q: 'Ibig bang sabihin ng self-harm na gusto ko nang mamatay?',
        a: 'Hindi palagi. Marami ang nananakit sa sarili para makayanan ang sakit ng loob, kahit ayaw nilang mamatay. Kaugnay pa rin ng self-harm ang mas mataas na panganib ng pag-iisip ng suicide, kaya mahalagang humingi ng tulong. Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa NCMH Crisis Hotline sa 1553, bukas 24/7.',
      },
      {
        q: 'Ano ang safety plan?',
        a: 'Maikling plano na isusulat mo habang kalmado ka, para magamit kapag dumating ang urge: ang mga senyales mo, ang mga bagay na nakakatulong, mga tao at lugar na nakakalibang sa iyo, kung sino ang tatawagan, ang crisis hotline, at kung paano gagawing mas ligtas ang paligid mo. Siyam na tanong ang libreng plano namin. Kung sasabihin mo roon na naiisip mong saktan ang sarili mo, safety plan ang uunahin nito.',
      },
    ],
  },
  {
    slug: 'paano-mag-move-on-sa-ex',
    photo: 'alone',
    lang: 'tl',
    pair: 'how-to-get-over-a-breakup',
    metaTitle: 'Paano mag move on sa ex: ano ang gagawin kapag masakit pa',
    metaDescription:
      'Broken hearted sa hiwalayan? Gumawa ng isang maliit na bagay ngayon, mag-message muna sa kaibigan bago sa ex, at alamin kung kailan hihingi ng tulong.',
    keywords: [
      'paano mag move on',
      'paano mag move on sa ex',
      'paano mag move on sa taong mahal mo',
      'paano mag move on kahit mahal mo pa',
      'broken hearted',
      'hiwalayan',
      'paano mag move on ng mabilis',
    ],
    label: 'Paano mag move on',
    heading: 'Hindi ako maka-move on.',
    intro:
      'Totoong pagkawala ang hiwalayan, at puwede itong sumakit nang matagal. Unti-unti ang pag-move on. Magsimula sa araw na ito: isang maliit na bagay, at isang taong puwede mong kausapin.',
    safetyFirst:
      'Kung dahil sa hiwalayan ay naiisip mong tapusin ang buhay mo, kausapin mo ang isang tao ngayon.',
    toolsHeading: 'Para sa araw na ito',
    tools: ['message', 'one-thing'],
    explain: {
      title: 'Kailan higit pa ito sa heartbreak',
      intro:
        'Karaniwan pagkatapos ng hiwalayan ang lungkot, pag-iyak, hirap matulog at madalas na pag-iisip sa kanya. Isang pagkawala ang pagtatapos ng relasyon, at natural na magluksa rito. Kausapin ang isang doktor o counselor kung dalawang linggo o higit pa:',
      points: [
        'halos buong araw kang malungkot o parang walang laman ang loob mo',
        'wala ka nang gana sa halos lahat',
        'sobra o kulang ang tulog o kain mo',
        'hirap ka nang makaraos sa trabaho, pag-aaral o bahay',
      ],
      note: 'Puwedeng senyales ito ng depression, at nagagamot iyon. Kung sinaktan, tinakot o kinontrol ka ng karelasyon mo, pang-aabuso iyon, at hindi mo iyon kasalanan. Makakatulong ang page namin tungkol sa hindi ligtas sa bahay. Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa crisis hotline.',
    },
    tip: {
      title: 'Bago mo i-chat ang ex mo',
      body: 'Maghintay muna nang 10 minuto. Isulat muna sa notes ng phone mo ang gusto mong sabihin, tapos mag-message sa isang kaibigan. Sa ngayon, makakatulong na i-mute o i-unfollow muna ang account niya para hindi mo ito tinitingnan bawat oras.',
    },
    related: [
      'depressed-ako',
      'hindi-makatulog-sa-kakaisip',
      'hindi-ako-ligtas-sa-bahay',
      'bible-verse-para-sa-malungkot',
    ],
    sources: [
      {
        label: 'NHS: Grief after bereavement or loss',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/',
      },
      {
        label: 'WHO: Depressive disorder (depression)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/depression',
      },
    ],
    faq: [
      {
        q: 'Gaano katagal bago maka-move on?',
        a: 'Walang takdang panahon. Madalas, depende ito sa tagal ng relasyon at kung paano ito natapos. Sa karamihan, unti-unting humuhupa ang sakit sa loob ng ilang linggo o buwan. Kung halos buong araw kang malungkot nang dalawang linggo o higit pa, kausapin ang isang doktor o counselor.',
      },
      {
        q: 'Paano mag move on kahit mahal mo pa siya?',
        a: 'Hayaan mong maramdaman mo ito, at dumistansya muna sa kanya: bawasan ang chat at ang pagtingin sa profile niya. Punuin ang ilang oras na dati ninyong magkasama ng kaibigan, pamilya at maliliit na plano para sa sarili mo. Kusang humuhupa ang nararamdaman, sa sarili nitong oras.',
      },
      {
        q: 'Bakit lagi ko pa rin siyang naiisip?',
        a: 'Bumabalik ang isip mo sa mga bagay na naging mahalaga sa iyo, lalo na sa gabi o kapag may nagpapaalala sa kanya. Kadalasang humuhupa ito habang tumatagal. Makakatulong na isulat ang iniisip mo at ikuwento ito sa isang kaibigan.',
      },
      {
        q: 'Puwede ko bang ipagdasal ang hiwalayan?',
        a: 'Oo. Puwede mong sabihin nang tapat sa Diyos kung gaano kasakit, at humingi ng tulong para gumaling. Sumandal ka rin sa mga kaibigan at sa church mo. May mga verse para sa ganitong araw sa page namin na Bible verse para sa malungkot.',
      },
    ],
    talkNow: true,
  },
  {
    slug: 'grieving-a-loved-one',
    photo: 'alone',
    lang: 'en',
    pair: 'pagkawala-ng-mahal-sa-buhay',
    metaTitle: 'Grieving a loved one: how to cope, one day at a time',
    metaDescription:
      'Lost someone you love? Grief comes in waves. Take care of one small thing today, talk to someone who will listen, and learn when grief needs more help.',
    keywords: [
      'grieving a loved one',
      'how to cope with the death of a loved one',
      'how to cope with grief',
      'grief and loss',
      'how to cope with losing a parent',
      'how long does grief last',
    ],
    label: 'Grieving a loved one',
    heading: 'I lost someone I love.',
    intro:
      'Losing someone you love can turn your whole world upside down. Grief comes in waves. For today, take care of one small thing, and let someone listen.',
    safetyFirst:
      "If the loss has you thinking you'd rather not be here, please talk to someone now.",
    toolsHeading: 'For today',
    tools: ['one-thing', 'message'],
    explain: {
      title: 'What grief can feel like, and when to get help',
      intro:
        'There is no right or wrong way to grieve. Many people feel some of these, and the feelings can come back without warning:',
      points: [
        'shock or numbness, as if you are in a daze',
        'overwhelming sadness, with a lot of crying',
        'tiredness or exhaustion',
        'anger at the person, at others, or at what happened',
        'guilt about something you said or did not say, or that you could not stop it',
      ],
      note: 'For most people, grief slowly becomes less intense with time. Talk to a doctor or counselor if you feel more and more depressed or anxious as time goes on, or if months later it is no easier and you still cannot get back to daily life. If you have thoughts of ending your life, call a crisis line now.',
    },
    tip: {
      title: 'Keep the basics going',
      body: 'Grief is hard on the body too. Try to eat at regular times, take a short walk outside, and keep to a sleep routine. Try not to lean on alcohol, smoking or gambling to numb the pain, because they can make you feel worse.',
    },
    related: [
      'i-feel-depressed',
      'i-feel-alone',
      'bible-verses-when-you-feel-down',
    ],
    sources: [
      {
        label: 'NHS: Grief after bereavement or loss',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/',
      },
    ],
    faq: [
      {
        q: 'How long does grief last?',
        a: 'There is no set time. For most people the pain slowly eases over months, though birthdays, anniversaries and holidays can bring it back. If months have passed and it is no easier, or you cannot get back to daily life, talk to a doctor or counselor.',
      },
      {
        q: 'Is it normal to feel angry or guilty after someone dies?',
        a: 'Yes. Anger and guilt are common in grief, along with sadness and numbness. It can help to say these feelings out loud to someone you trust.',
      },
      {
        q: 'Is it wrong for a Christian to grieve?',
        a: 'No. Grief is a natural response to losing someone you love, and people of faith grieve too. You can bring your sadness to God honestly in prayer, and still see a doctor or counselor when grief feels too heavy.',
      },
      {
        q: 'How can I help a friend who is grieving?',
        a: 'Show up, even if you do not know what to say. Send a message, bring food, or sit with them. Say the name of the person who died, and listen. Keep checking in after the funeral, when most people go back to their lives.',
      },
    ],
    talkNow: true,
  },
  {
    slug: 'self-harm-urges',
    photo: 'unsure',
    lang: 'en',
    pair: 'pananakit-sa-sarili',
    metaTitle: 'Self-harm urges: how to get through the next 10 minutes',
    metaDescription:
      'Feel the urge to hurt yourself? Get through the next 10 minutes: ground yourself, breathe slowly and reach someone. The crisis line is free and open 24/7.',
    keywords: [
      'self harm urges',
      'self harm urges coping',
      'how to stop self harming',
      'urge to self harm',
      'how to cope with the urge to self harm',
      'self harm help Philippines',
    ],
    label: 'Self-harm urges',
    heading: 'I feel the urge to hurt myself.',
    intro:
      "Thank you for being here. Urges like this are hard, and they can pass. Let's get through the next 10 minutes together, one step at a time.",
    safetyFirst:
      "If you're thinking about ending your life, or you're not sure you can keep yourself safe right now, call now. Someone will listen.",
    medicalNote:
      "If you've already hurt yourself and need medical care, call your emergency number (911 in the Philippines) or go to the nearest emergency room now.",
    toolsHeading: 'For the next 10 minutes',
    tools: ['ground', 'breathe', 'message'],
    explain: {
      title: 'Why the urge comes, and when to get help',
      intro:
        'Self-harm is most often a way to cope with feelings that have become too much. The urge often builds from many smaller things, such as:',
      points: [
        'pressure at school or work',
        'family arguments or relationship problems',
        'being bullied',
        'money worries',
        'grief after a loss',
        'abuse, now or in the past',
        'stress, anxiety or depression',
      ],
      note: 'Talk to a doctor or counselor if you are hurting yourself or thinking about it. They can check any injuries and help you work on what is behind the urge, through talking therapy and other support. If you also have thoughts of ending your life, call a crisis line now.',
    },
    tip: {
      title: 'Ways to wait out the urge',
      body: 'Set a timer for 10 minutes and do something else until it rings: walk, play music, wash your face with cold water, or go where other people are. Put away anything you might use to hurt yourself, or ask someone you trust to keep it for now. When the timer rings, check in with yourself. You can do another 10 minutes.',
    },
    related: [
      'i-feel-depressed',
      'i-feel-alone',
      'free-mental-health-help-philippines',
    ],
    sources: [
      {
        label: 'NHS: Why people self-harm',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/self-harm/why-people-self-harm/',
      },
      {
        label: 'NHS: Ways to help avoid self-harm',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/self-harm/ways-help-avoid-self-harm/',
      },
      {
        label: 'NHS: Where to get help for self-harm',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/self-harm/getting-help/',
      },
    ],
    faq: [
      {
        q: 'How do I stop the urge to self-harm right now?',
        a: 'Take it in small steps. Ground yourself with 5-4-3-2-1, breathe out slowly, and set a timer for 10 minutes of doing something else. Move away from anything you could use to hurt yourself, go where other people are, and message or call someone. The urge can ease as time passes.',
      },
      {
        q: 'Who can I tell about self-harm?',
        a: 'Someone you trust: a friend, a family member, a teacher or guidance counselor, a pastor, or a doctor. If saying it out loud is hard, write it down or send a message first. You can share as much as you are ready to, at your own pace.',
      },
      {
        q: 'Does self-harm mean I want to die?',
        a: 'Not always. Many people hurt themselves to cope with pain inside, without wanting to die. Self-harm is still linked with a higher risk of suicidal thoughts, so getting support matters. If you are thinking about ending your life, call the crisis line in your country now: in the Philippines, the NCMH Crisis Hotline on 1553, open 24/7.',
      },
      {
        q: 'What is a safety plan?',
        a: 'A short plan you write while you are calm, for when the urge comes: your warning signs, things that help, people and places that distract you, who to call, crisis lines, and how to make your space safer. Our free plan asks 9 questions. If you tell it you have had thoughts of hurting yourself, it puts a safety plan first.',
      },
    ],
  },
  {
    slug: 'how-to-get-over-a-breakup',
    photo: 'alone',
    lang: 'en',
    pair: 'paano-mag-move-on-sa-ex',
    metaTitle: 'How to get over a breakup: what to do when it still hurts',
    metaDescription:
      'Heartbroken after a breakup? Take one small step today, message a friend before you message your ex, and learn when the sadness needs more help.',
    keywords: [
      'how to get over a breakup',
      'how to move on from a breakup',
      'how to move on when you still love them',
      'how to move on from your ex',
      'heartbroken',
      'breakup depression',
    ],
    label: 'Getting over a breakup',
    heading: "I can't get over my breakup.",
    intro:
      'A breakup is a real loss, and it can hurt for a long time. Moving on happens a little at a time. Start with today: one small thing, and one person you can talk to.',
    safetyFirst:
      'If the breakup has you thinking about ending your life, please talk to someone now.',
    toolsHeading: 'For today',
    tools: ['message', 'one-thing'],
    explain: {
      title: 'When it is more than heartbreak',
      intro:
        'Sadness, crying, trouble sleeping and thinking about them a lot are common after a breakup. The end of a relationship is a loss, and grief is a natural response to it. Talk to a doctor or counselor if, for two weeks or more:',
      points: [
        'you feel low or empty most of the day',
        "you've lost interest in almost everything",
        "you're sleeping or eating much more or much less",
        "it's hard to get through work, school or home",
      ],
      note: 'These can be signs of depression, which can be treated. If your partner hurt you, threatened you or controlled you, that is abuse, and it is never your fault. Our page on not feeling safe at home can help. If you have thoughts of ending your life, call a crisis line now.',
    },
    tip: {
      title: 'Before you message your ex',
      body: 'Wait 10 minutes. Write what you want to say in your notes app, then message a friend. For now, it can help to mute or unfollow their account so you are not checking it every hour.',
    },
    related: [
      'i-feel-depressed',
      'cant-sleep-overthinking',
      'not-safe-at-home',
      'bible-verses-when-you-feel-down',
    ],
    sources: [
      {
        label: 'NHS: Grief after bereavement or loss',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/',
      },
      {
        label: 'WHO: Depressive disorder (depression)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/depression',
      },
    ],
    faq: [
      {
        q: 'How long does it take to get over a breakup?',
        a: 'There is no set time. It often depends on how long you were together and how it ended. For most people the pain eases over weeks and months, a little at a time. If you feel low most of the day for two weeks or more, talk to a doctor or counselor.',
      },
      {
        q: 'How do I move on when I still love them?',
        a: 'Let yourself feel it, and give yourself space from them for now: fewer messages, less checking their profile. Fill some of the time you used to spend together with friends, family and small plans of your own. Feelings fade at their own pace.',
      },
      {
        q: 'Why do I keep thinking about my ex?',
        a: 'Your mind keeps going back to what mattered to you, most of all at night or when something reminds you of them. It usually eases with time. Writing your thoughts down and talking them through with a friend can help them settle.',
      },
      {
        q: 'Can I pray about a breakup?',
        a: 'Yes. You can tell God honestly how much it hurts and ask for help to heal. Lean on friends and your church too. Our page of Bible verses for when you feel down has verses for days like this.',
      },
    ],
    talkNow: true,
  },
  {
    slug: 'paano-kontrolin-ang-galit',
    photo: 'anxious',
    lang: 'tl',
    pair: 'how-to-control-anger',
    metaTitle: 'Galit na galit ako: paano kontrolin ang galit ngayon',
    metaDescription:
      'Galit na galit at parang sasabog na? Lumayo muna, huminga nang dahan-dahan nang 2 minuto, tapos tingnan ang iniisip sa likod ng galit mo.',
    keywords: [
      'paano kontrolin ang galit',
      'galit na galit ako',
      'paano mawala ang galit',
      'madaling magalit',
      'mainitin ang ulo',
      'anger issues sa Tagalog',
    ],
    label: 'Paano kontrolin ang galit',
    heading: 'Galit na galit ako.',
    intro:
      'Normal na damdamin ang galit. Madalas itong dumarating kapag may nararamdaman kang hindi patas o nakakatakot. Kapag sobra na, lumayo ka muna at pakalmahin ang katawan mo. Saka ka magdesisyon kung ano ang gagawin.',
    safetyFirst:
      'Kung natatakot kang may masaktan ka o masaktan mo ang sarili mo, lumayo ka muna ngayon sa kanya at tumawag sa isang tao.',
    toolsHeading: 'Pakalmahin muna ang katawan',
    tools: ['breathe', 'ground'],
    explain: {
      title:
        'Mga senyales na umiinit na ang ulo mo, at kailan hihingi ng tulong',
      intro:
        'Kadalasan, nararamdaman muna ng katawan ang galit bago ito lumabas sa salita. Pansinin ang mga ito:',
      points: [
        'bumibilis ang tibok ng puso o naninikip ang dibdib',
        'naninigas ang katawan o nakakuyom ang kamao',
        'naiinitan ka',
        'tensyonado ka, madaling mairita, o hindi ka makapag-relax',
        'gusto mong sumigaw, magbasag ng gamit o makipag-away',
      ],
      note: 'Lahat tayo nagagalit paminsan-minsan. Kausapin ang isang doktor o counselor kung hirap kang kayanin ang galit mo, kung hindi gumagana ang mga sinusubukan mo, kung may nasaktan o natakot na sa iyo, o kung higit dalawang linggo ka na ring malungkot. Nakakatulong ang counseling at CBT para matutong kontrolin ang galit.',
    },
    tip: {
      title: 'Tingnan ang iniisip sa likod ng galit',
      body: 'Kapag mas kalmado ka na, tanungin ang sarili: Ano mismo ang ikinagalit ko? Ano ang sinasabi ko sa sarili ko tungkol dito, gaya ng "Sinadya niya iyon" o "Wala silang respeto sa akin"? May iba pa bang paraan para tingnan ito? Tapos pumili ng isang gagawin: pag-usapan ito mamaya, maglagay ng limit, o hayaan muna ito ngayong araw.',
    },
    related: [
      'paano-mawala-ang-anxiety',
      'burnout-sa-trabaho',
      'depressed-ako',
    ],
    sources: [
      {
        label: 'NHS: Get help with anger',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anger/',
      },
    ],
    faq: [
      {
        q: 'Paano kumalma agad kapag galit na galit ka?',
        a: 'Lumayo muna sa sitwasyon kung kaya mo. Magbilang hanggang 10 at huminga nang dahan-dahan, mas mahaba ang pagbuga kaysa sa paghinga papasok. Igalaw ang katawan: maglakad, mag-stretch o maghilamos. Bumalik sa usapan kapag mas kalmado ka na.',
      },
      {
        q: 'Bakit ang bilis kong magalit?',
        a: 'Puwedeng pabilisin ang galit ng stress, sabay-sabay na problema, alak, mga bagay na pakiramdam mo ay hindi patas, at mabibigat na karanasan noon. Kung madalas ito o nasisira na ang mga relasyon mo, matutulungan ka ng doktor o counselor na makita ang pattern at baguhin ito.',
      },
      {
        q: 'Puwede ba akong magdasal kahit galit ako?',
        a: 'Oo. Maraming Awit sa Bibliya ang tapat na dasal na puno ng sakit ng loob at galit. Puwede mong sabihin sa Diyos kung ano talaga ang nararamdaman mo, at humingi ng tulong sa susunod mong gagawin.',
      },
      {
        q: 'Ano ang anger issues sa Tagalog?',
        a: 'Madalas itong tinatawag na mainitin ang ulo o madaling magalit. Kapag madalas ang galit at mahirap itong kontrolin, minsan tinatawag itong anger issues.',
      },
    ],
  },
  {
    slug: 'hindi-ako-ligtas-sa-bahay',
    photo: 'unsure',
    lang: 'tl',
    pair: 'not-safe-at-home',
    metaTitle: 'Hindi ako ligtas sa bahay: sino ang puwedeng tawagan ngayon',
    metaDescription:
      'Kung sinasaktan, tinatakot o kinokontrol ka ng kasama mo sa bahay, tumawag sa 911 kapag nasa panganib ka, tapos sabihin sa taong pinagkakatiwalaan mo.',
    keywords: [
      'hindi ako ligtas sa bahay',
      'sinasaktan ako',
      'sinasaktan ako ng asawa ko',
      'sinasaktan ako ng magulang ko',
      'pang-aabuso sa bahay',
      'takot umuwi sa bahay',
    ],
    label: 'Hindi ako ligtas sa bahay',
    heading: 'Hindi ako ligtas sa bahay.',
    intro:
      'Dapat ligtas ka sa sarili mong bahay. Kung may kasama ka roon na nananakit, nananakot o kumokontrol sa iyo, hindi mo iyon kasalanan, at puwede kang humingi ng tulong simula ngayon.',
    safetyFirst:
      'Kung nasa panganib ka ngayon, tumawag na sa 911. Kung kaya mo, pumunta sa kapitbahay, sa kaibigan o sa lugar na maraming tao. Hindi kami makakapagpadala ng tulong sa iyo, kaya tumawag ka. Kung kailangan mo ng makakausap, libre at bukas 24/7 ang crisis hotline.',
    toolsHeading: 'Kung ligtas ka muna sa ngayon',
    tools: ['message', 'breathe'],
    explain: {
      title: 'Mga senyales na hindi ligtas ang bahay',
      intro:
        'Puwedeng manggaling ang pang-aabuso sa karelasyon, dating karelasyon, magulang o ibang kapamilya, at laging tungkol ito sa kapangyarihan at kontrol. May kasama ka ba sa bahay na:',
      points: [
        'nananakit, nanunulak o nananampal sa iyo, o nambabato ng gamit?',
        'nagbabantang saktan ka, ang mga anak mo, o ang sarili niya?',
        'minamaliit ka, sinisisi ka, o inilalayo ka sa pamilya at mga kaibigan mo?',
        'kinokontrol ang pera mo, ang phone mo, o kung saan ka puwedeng pumunta?',
        'hinahawakan ka o pinipilit sa sex kahit ayaw mo?',
        'kinatatakutan mo, kaya binabago mo ang ginagawa mo para iwasan siya?',
      ],
      note: 'Kung nangyayari ang alinman dito, pang-aabuso ito, at hindi mo ito kasalanan. Puwede kang humingi ng tulong bago pa ito maging emergency: sabihin sa taong pinagkakatiwalaan mo, at kung nasaktan ka, magpatingin sa doktor. Kung wala ka pang 18, sabihin sa teacher, guidance counselor o ibang adult na pinagkakatiwalaan mo. Kung balak mong umalis, mag-ingat kung kanino mo ito sasabihin, para hindi malaman ng nananakit sa iyo kung saan ka pupunta.',
    },
    tip: {
      title: 'Kung tinitingnan ng iba ang phone mo',
      body: 'Buksan ang page na ito sa private o incognito tab para hindi ito maiwan sa history. Panatilihing charged ang phone mo at laging nasa iyo, at gawing madaling matawagan ang 911 at ang crisis hotline.',
    },
    related: ['wala-akong-kausap', 'free-mental-health-help-philippines'],
    sources: [
      {
        label: 'NHS: Domestic violence and abuse',
        href: 'https://www.nhs.uk/live-well/getting-help-for-domestic-violence/',
      },
      {
        label: 'WHO: Violence against women',
        href: 'https://www.who.int/news-room/fact-sheets/detail/violence-against-women',
      },
      {
        label: 'WHO: Child maltreatment',
        href: 'https://www.who.int/news-room/fact-sheets/detail/child-maltreatment',
      },
    ],
    faq: [
      {
        q: 'Ano ang gagawin kapag sinasaktan ako sa bahay?',
        a: 'Kung nasa panganib ka, tumawag sa 911 at pumunta sa kapitbahay, kaibigan o lugar na maraming tao kung kaya mo. Kapag ligtas ka na kahit sandali, sabihin sa taong pinagkakatiwalaan mo ang nangyayari. Kung nasaktan ka, magpatingin sa doktor. Kung kailangan mo ng makakausap, libre at bukas 24/7 ang NCMH Crisis Hotline sa 1553.',
      },
      {
        q: 'Pang-aabuso ba kahit hindi niya ako sinasaktan nang pisikal?',
        a: 'Puwede. Pang-aabuso rin ang pagbabanta, palaging pangmamaliit, pagkontrol sa pera o phone mo, at paglalayo sa iyo sa mga taong nagmamalasakit sa iyo. Kung natatakot ka sa isang kasama mo sa bahay, seryosohin ang takot na iyon at sabihin sa taong pinagkakatiwalaan mo.',
      },
      {
        q: 'Mali bang humingi ng tulong laban sa sarili kong pamilya?',
        a: 'Hindi. Tama ang humingi ng tulong para manatiling ligtas, kahit mahal mo ang taong nananakit sa iyo. Marami ang nahihirapang magdesisyon dito. Mauna ang kaligtasan mo, at ng mga bata sa bahay.',
      },
      {
        q: 'Paano kung bata o teenager ako?',
        a: 'Sabihin sa isang adult na pinagkakatiwalaan mo, gaya ng teacher, guidance counselor, kamag-anak o magulang ng kaibigan mo. Kung nasa panganib ka, tumawag sa 911. Hindi mo kasalanan ang nangyayari, at karapat-dapat kang maging ligtas.',
      },
    ],
  },
  {
    slug: 'paano-tumigil-sa-bisyo',
    photo: 'anxious',
    lang: 'tl',
    pair: 'how-to-stop-an-addiction',
    metaTitle: 'Paano tumigil sa bisyo gaya ng sugal, alak o porn',
    metaDescription:
      'Gusto mo nang tumigil sa sugal, alak o porn pero bumabalik ka pa rin? Palipasin ang urge, sabihin sa isang tao, at alamin kung saan hihingi ng tulong.',
    keywords: [
      'paano tumigil sa bisyo',
      'paano tumigil sa sugal',
      'paano tumigil sa online sugal',
      'adik sa sugal',
      'sign na adik sa sugal',
      'paano tumigil sa pag inom ng alak',
      'paano tumigil sa panonood ng porn',
    ],
    label: 'Paano tumigil sa bisyo',
    heading: 'Gusto ko nang tumigil, pero bumabalik ako.',
    intro:
      'Totoong unang hakbang ang gustong tumigil. Paalon-alon ang urge: tumataas, umaabot sa sukdulan, at humuhupa kapag pinalipas mo. Sa ngayon, palipasin natin ang urge na ito, at sabihin sa isang taong pinagkakatiwalaan mo.',
    safetyFirst:
      'Kung dahil sa utang, alak o hiya ay naiisip mong tapusin ang buhay mo, kausapin mo ang isang tao ngayon.',
    medicalNote:
      'Kung araw-araw kang umiinom nang marami, kausapin muna ang doktor bago tumigil, dahil delikado ang biglang pagtigil. Tumawag sa 911 kapag may matinding panginginig, kombulsyon, o nakakakita o nakakarinig ng mga bagay na wala naman.',
    toolsHeading: 'Palipasin ang urge',
    tools: ['breathe', 'game', 'message'],
    explain: {
      title: 'Kailan nagiging adiksyon ang bisyo',
      intro:
        'Adiksyon na ito kapag hindi mo na makontrol ang paggawa, pag-inom o paggamit ng isang bagay, hanggang sa puntong puwede ka na nitong mapinsala. Puwedeng sugal, alak, porn o iba pa. Kasama sa mga senyales ang:',
      points: [
        'mas madalas o mas matagal mo itong ginagawa kaysa sa balak mo',
        'sinubukan mo nang bawasan o itigil, pero hindi mo nagawa',
        'kailangan mo ng mas marami para sa parehong pakiramdam, gaya ng mas malaking taya o mas maraming inom',
        'sinusubukan mong bawiin ang natalong pera, o nangungutang ka para makapagsugal',
        'hindi ka mapakali, malungkot ka o masama ang pakiramdam mo kapag tumitigil ka',
        'naaapektuhan na nito ang pera, kalusugan, trabaho o pamilya mo',
      ],
      note: 'Karaniwang problema sa kalusugan ang adiksyon, at nagagamot ito. Matutulungan ka ng doktor o counselor na gumawa ng plano para magbawas o tumigil, at makakatulong ang mga support group para manatili ka sa plano. Kung araw-araw kang umiinom nang marami, kausapin muna ang doktor bago tumigil.',
    },
    tip: {
      title: 'Gawing mas mahirap ang pagbalik',
      body: 'I-delete ang mga app at i-block ang mga site, at ilabas ang phone sa kuwarto mo sa gabi. Hayaang tulungan ka muna ng taong pinagkakatiwalaan mo sa paghawak ng pera. Pansinin kung ano ang nauuna sa urge, gaya ng stress, pagkabagot, pag-iisa o araw ng sweldo, at magplano ng ibang gagawin sa mga oras na iyon.',
    },
    related: [
      'depressed-ako',
      'paano-mawala-ang-anxiety',
      'free-mental-health-help-philippines',
    ],
    sources: [
      {
        label: 'NHS: Addiction: what is it?',
        href: 'https://www.nhs.uk/live-well/addiction-support/addiction-what-is-it/',
      },
      {
        label: 'NHS: Help for problems with gambling',
        href: 'https://www.nhs.uk/live-well/addiction-support/gambling-addiction/',
      },
      {
        label: 'NHS: Alcohol support',
        href: 'https://www.nhs.uk/live-well/alcohol-advice/alcohol-support/',
      },
      {
        label: 'WHO: Gambling',
        href: 'https://www.who.int/news-room/fact-sheets/detail/gambling',
      },
    ],
    faq: [
      {
        q: 'Paano tumigil sa sugal?',
        a: 'I-delete ang mga sugal app, i-block ang mga site, at itigil ang paghabol sa talo: kadalasang lumalaki lang ang talo kapag sinusubukan mo itong bawiin. Hayaang tulungan ka muna ng taong pinagkakatiwalaan mo sa paghawak ng pera. Kung nagdulot na ang sugal ng utang, stress o pagsisinungaling, kausapin ang isang doktor o counselor. Nagagamot ang problema sa sugal.',
      },
      {
        q: 'Paano tumigil sa pag-inom ng alak?',
        a: 'Magsimula sa pagbilang kung gaano karami ang iniinom mo, tapos magtakda ng limit o ng araw ng pagtigil. Huwag mag-imbak ng alak sa bahay, at magplano ng ibang gagawin sa mga oras na karaniwan kang umiinom. Kung araw-araw kang umiinom nang marami, magpatingin muna sa doktor bago tumigil, dahil delikado ang biglang pagtigil.',
      },
      {
        q: 'Paano tumigil sa panonood ng porn?',
        a: 'Pansinin kung kailan dumarating ang urge, gaya ng hatinggabi, kapag mag-isa ka, stressed o bored, at magplano ng ibang gagawin sa mga oras na iyon. Ilabas ang phone sa kuwarto mo sa gabi at gumamit ng filter o blocker. Sabihin sa isang taong pinagkakatiwalaan mo na puwedeng kumustahin ka. Kung parang wala na itong kontrol o nakakasama na sa iyo o sa mga relasyon mo, kumausap ng counselor.',
      },
      {
        q: 'Mahina ba ang pananampalataya ko kung may adiksyon ako?',
        a: 'Hindi. Problema sa kalusugan ang adiksyon, at dinadaanan din ito ng mga taong matibay ang pananampalataya. Puwede kang samahan ng dasal at ng mga kasama mo sa church, kasabay ng doktor o counselor. Kung bumalik ka ulit dito, dahilan iyon para humingi ng dagdag na suporta at magsimula ulit.',
      },
    ],
  },
  {
    slug: 'how-to-control-anger',
    photo: 'anxious',
    lang: 'en',
    pair: 'paano-kontrolin-ang-galit',
    metaTitle: 'How to control anger: what to do when it feels too big',
    metaDescription:
      'Angry and about to explode? Step away, breathe out slowly for 2 minutes, then check the thought behind the anger. Learn when to get help with anger.',
    keywords: [
      'how to control anger',
      'how to control anger immediately',
      'anger issues',
      'i get angry easily',
      'how to calm down when angry',
      'anger management',
      'anger issues in Tagalog',
    ],
    label: 'How to control anger',
    heading: 'My anger feels too big.',
    intro:
      'Anger is a normal feeling. It often comes when something feels unfair or threatening. When it gets too big, step away first and let your body calm down. Then you can decide what to do.',
    safetyFirst:
      "If you're afraid you might hurt someone or yourself, move away from them now and call someone.",
    toolsHeading: 'Cool down first',
    tools: ['breathe', 'ground'],
    explain: {
      title: 'Signs anger is building, and when to get help',
      intro:
        'Your body often feels anger before it comes out in words. Watch for:',
      points: [
        'a faster heartbeat or a tight chest',
        'tense muscles or clenched fists',
        'feeling hot',
        'feeling tense, easily irritated or unable to relax',
        'wanting to shout, break things or start a fight',
      ],
      note: 'Most people feel angry sometimes. Talk to a doctor or counselor if anger is hard to cope with, if what you try on your own is not working, if you have hurt or frightened people around you, or if you have also felt low for more than two weeks. Counseling and CBT can help people manage anger.',
    },
    tip: {
      title: 'Check the thought behind the anger',
      body: 'Once you are calmer, ask yourself: What exactly made me angry? What am I telling myself about it, like "They did that on purpose" or "No one respects me"? Is there another way to see it? Then pick one thing to do: talk it through later, set a limit, or let it rest for today.',
    },
    related: ['how-to-calm-anxiety', 'burnout', 'i-feel-depressed'],
    sources: [
      {
        label: 'NHS: Get help with anger',
        href: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anger/',
      },
    ],
    faq: [
      {
        q: 'How do I calm down fast when I am angry?',
        a: 'Step away from the situation if you can. Count to 10 and breathe out slowly, longer than you breathe in. Move your body: walk, stretch or wash your face. Go back to the conversation when you are calmer.',
      },
      {
        q: 'Why do I get angry so easily?',
        a: 'Stress, a lot of problems at once, alcohol, things that feel unfair, and hard experiences from the past can all make anger come faster. If it happens often or hurts your relationships, a doctor or counselor can help you find the pattern and change it.',
      },
      {
        q: 'Can I pray when I am angry?',
        a: 'Yes. Many of the Psalms are honest prayers full of hurt and anger. You can tell God exactly how you feel, and ask for help with what to do next.',
      },
      {
        q: 'What are anger issues in Tagalog?',
        a: 'People often say mainitin ang ulo or madaling magalit. When anger comes often and is hard to control, people sometimes call it anger issues.',
      },
    ],
  },
  {
    slug: 'not-safe-at-home',
    photo: 'unsure',
    lang: 'en',
    pair: 'hindi-ako-ligtas-sa-bahay',
    metaTitle: 'Not safe at home? What to do now, and who to call',
    metaDescription:
      'If someone at home hurts, threatens or controls you, call 911 (or your emergency number) when you are in danger, then tell someone you trust.',
    keywords: [
      'not safe at home',
      "I'm not safe at home",
      'not feeling safe at home',
      'abusive home',
      'abusive parents',
      'abusive partner',
      'domestic violence Philippines',
    ],
    label: 'Not safe at home',
    heading: "I don't feel safe at home.",
    intro:
      'Home should be a place where you are safe. If someone there hurts you, threatens you or controls you, it is not your fault, and you can ask for help starting now.',
    safetyFirst:
      'If you are in danger right now, call your emergency number: 911 in the Philippines. If you can, go to a neighbor, a friend or a busy public place. HopeBegins cannot send help to you, so please call. To talk to someone, the free crisis line is open 24/7.',
    toolsHeading: "If you're safe for the moment",
    tools: ['message', 'breathe'],
    explain: {
      title: 'Signs that home is not safe',
      intro:
        'Abuse can come from a partner, an ex, a parent or another family member, and it is always about power and control. Does someone at home:',
      points: [
        'hit, push or slap you, or throw things at you?',
        'threaten to hurt you, your children or themselves?',
        'put you down, blame you, or keep you from family and friends?',
        'control your money, your phone or where you go?',
        'touch you or pressure you into sex when you do not want to?',
        'make you afraid, so you change what you do to avoid them?',
      ],
      note: 'If any of these are happening, it is abuse, and it is never your fault. You can ask for help before it becomes an emergency: tell someone you trust, and if you have been hurt, see a doctor. If you are under 18, tell a teacher, guidance counselor or another adult you trust. If you plan to leave, be careful who you tell, so the person hurting you does not learn where you are going.',
    },
    tip: {
      title: 'If someone checks your phone',
      body: 'Open this page in a private or incognito tab so it does not stay in your history. Keep your phone charged and with you, with 911 and the crisis line easy to reach.',
    },
    related: ['i-feel-alone', 'free-mental-health-help-philippines'],
    sources: [
      {
        label: 'NHS: Domestic violence and abuse',
        href: 'https://www.nhs.uk/live-well/getting-help-for-domestic-violence/',
      },
      {
        label: 'WHO: Violence against women',
        href: 'https://www.who.int/news-room/fact-sheets/detail/violence-against-women',
      },
      {
        label: 'WHO: Child maltreatment',
        href: 'https://www.who.int/news-room/fact-sheets/detail/child-maltreatment',
      },
    ],
    faq: [
      {
        q: 'What should I do if someone at home hurts me?',
        a: "If you are in danger, call 911 (or your country's emergency number), and get to a neighbor, a friend or a public place if you can. When you are safe for a moment, tell someone you trust what is happening. If you are hurt, see a doctor. If you need someone to talk to, the NCMH Crisis Hotline on 1553 is free and open 24/7.",
      },
      {
        q: 'Is it abuse if they never hit me?',
        a: 'It can be. Threats, constant put-downs, controlling your money or phone, and keeping you from people who care about you are abuse too. If you feel afraid of someone at home, take that fear seriously and tell someone you trust.',
      },
      {
        q: 'Is it wrong to ask for help against my own family?',
        a: 'No. Getting help to stay safe is right, even when you love the person who is hurting you. Many people feel torn about this. Your safety, and the safety of any children at home, comes first.',
      },
      {
        q: 'What if I am a child or a teenager?',
        a: "Tell an adult you trust, like a teacher, guidance counselor, relative or a friend's parent. If you are in danger, call 911. What is happening is not your fault, and you deserve to be safe.",
      },
    ],
  },
  {
    slug: 'how-to-stop-an-addiction',
    photo: 'anxious',
    lang: 'en',
    pair: 'paano-tumigil-sa-bisyo',
    metaTitle: 'How to stop an addiction: gambling, drinking or porn',
    metaDescription:
      'Want to stop gambling, drinking or watching porn, but keep going back? Ride out the urge, tell one person, and learn when and where to get help.',
    keywords: [
      'how to stop an addiction',
      'how to stop gambling addiction',
      'how to stop gambling online',
      'how to stop drinking alcohol',
      'how to quit porn addiction',
      'signs of addiction',
      'addiction help Philippines',
    ],
    label: 'Stopping an addiction',
    heading: 'I want to stop, but I keep going back.',
    intro:
      'Wanting to stop is a real first step. Urges come in waves: they rise, peak and ease if you ride them out. For now, get through this one, and tell one person you trust.',
    safetyFirst:
      'If debts, drinking or shame have you thinking about ending your life, please talk to someone now.',
    medicalNote:
      'If you have been drinking heavily every day, talk to a doctor before you stop, because stopping all at once can be dangerous. Call your emergency number (911 in the Philippines) for severe shaking, a seizure, or seeing or hearing things that are not there.',
    toolsHeading: 'Ride out the urge',
    tools: ['breathe', 'game', 'message'],
    explain: {
      title: 'When a habit has become an addiction',
      intro:
        'An addiction is when you no longer have control over doing, taking or using something, to the point that it could harm you. It can be gambling, alcohol, porn or something else. Signs include:',
      points: [
        'you do it more often, or for longer, than you meant to',
        "you've tried to cut down or stop, and couldn't",
        'you need more to get the same feeling, like bigger bets or more drinks',
        'you try to win back money you lost, or borrow money to gamble',
        'you feel restless, low or unwell when you stop',
        'it is hurting your money, health, work or family',
      ],
      note: 'Addiction is a common health problem, and it can be treated. A doctor or counselor can help you make a plan to cut down or stop, and support groups can help you stick with it. If you drink heavily every day, talk to a doctor before you stop.',
    },
    tip: {
      title: 'Make it harder to start again',
      body: 'Delete the apps, block the sites, and keep your phone out of your room at night. Let someone you trust help you handle your money for a while. Notice what comes before the urge, like stress, boredom, being alone or payday, and plan something else for those times.',
    },
    related: [
      'i-feel-depressed',
      'how-to-calm-anxiety',
      'free-mental-health-help-philippines',
    ],
    sources: [
      {
        label: 'NHS: Addiction: what is it?',
        href: 'https://www.nhs.uk/live-well/addiction-support/addiction-what-is-it/',
      },
      {
        label: 'NHS: Help for problems with gambling',
        href: 'https://www.nhs.uk/live-well/addiction-support/gambling-addiction/',
      },
      {
        label: 'NHS: Alcohol support',
        href: 'https://www.nhs.uk/live-well/alcohol-advice/alcohol-support/',
      },
      {
        label: 'WHO: Gambling',
        href: 'https://www.who.int/news-room/fact-sheets/detail/gambling',
      },
    ],
    faq: [
      {
        q: 'How do I stop gambling?',
        a: 'Delete gambling apps, block the sites, and stop chasing losses: trying to win money back usually makes the losses bigger. Let someone you trust help you manage your money for a while. If gambling has led to debts, stress or lying, talk to a doctor or counselor. Gambling problems can be treated.',
      },
      {
        q: 'How do I stop drinking?',
        a: 'Start by counting how much you drink, then set a limit or a day to stop. Keep alcohol out of the house, and plan what to do at the times you usually drink. If you drink heavily every day, see a doctor before you stop, because stopping all at once can be dangerous.',
      },
      {
        q: 'How do I stop watching porn?',
        a: 'Notice when the urge comes, like late at night or when you are alone, stressed or bored, and plan something else for those times. Keep your phone out of your bedroom at night and use a filter or blocker. Tell one person you trust who can check in with you. If it feels out of control or is hurting you or your relationships, talk to a counselor.',
      },
      {
        q: 'Is addiction a sign of weak faith?',
        a: 'No. Addiction is a health problem, and people with strong faith struggle with it too. Prayer and people at church can walk with you, alongside a doctor or counselor. If you slip, that is a reason to get more support and start again.',
      },
    ],
  },
];

export const feelingSlugs = feelingPages.map((page) => `/${page.slug}`);

/** Interface text for the feeling pages and their tools, per language. */
export const feelingUi = {
  tl: {
    htmlLang: 'tl',
    switchLabel: 'Read in English',
    talkNow: 'Kausapin ang isang e-coach ngayon',
    hopeAi: 'Kausapin si Hope AI',
    nextHeading: 'Ano ang susunod?',
    ecoachTitle: 'Kausapin ang isang e-coach',
    ecoachText: 'Totoong tao mula sa Himala Everyday, sa Messenger.',
    planTitle: 'Gumawa ng sarili mong plano',
    planText:
      '9 na tanong, libre. Makakakuha ka ng mga hakbang para sa linggong ito.',
    prayerTitle: 'Gusto mo bang ipagdasal ka namin?',
    prayerText:
      'Magpadala ng prayer request. Ipagdadasal ka ng isang Hope Carrier.',
    nextStepHeading: 'Ang susunod mong hakbang',
    askPrayer: 'Magpadasal',
    startPlan: 'Simulan ang libreng plano mo',
    seeAll: 'Tingnan lahat ng maitutulong namin',
    allTools: 'Tingnan lahat ng tool',
    alsoRead: 'Basahin din:',
    sources: 'Mga pinagkunan:',
    faqHeading: 'Mga madalas itanong',
  },
  en: {
    htmlLang: 'en',
    switchLabel: 'Basahin sa Taglish',
    talkNow: 'Talk to an e-coach now',
    hopeAi: 'Talk to Hope AI',
    nextHeading: 'What next?',
    ecoachTitle: 'Talk to an e-coach',
    ecoachText: 'A real person from Himala Everyday, on Messenger.',
    planTitle: 'Make your own plan',
    planText: "9 questions, free. You'll get small steps for this week.",
    prayerTitle: 'Would you like us to pray for you?',
    prayerText: 'Send a prayer request. A Hope Carrier will pray for you.',
    nextStepHeading: 'Your next step',
    askPrayer: 'Ask for prayer',
    startPlan: 'Start your free plan',
    seeAll: 'See all the ways we can help',
    allTools: 'See all the tools',
    alsoRead: 'Also read:',
    sources: 'Sources:',
    faqHeading: 'Common questions',
  },
  // French, German, Spanish and Korean have no e-coach: their e-coach links
  // go to the help page, so these lines offer someone to talk to at a free
  // helpline. switchLabel is not shown on their pages.
  fr: {
    htmlLang: 'fr',
    switchLabel: 'Lire en anglais',
    talkNow: 'Parler à quelqu’un maintenant',
    hopeAi: 'Parler à Hope AI',
    nextHeading: 'Et maintenant ?',
    ecoachTitle: 'Parler à quelqu’un',
    ecoachText:
      'Une ligne gratuite de ton pays, où une vraie personne t’écoute.',
    planTitle: 'Faire ton propre plan',
    planText:
      '9 questions, gratuit. Tu recevras de petites étapes pour cette semaine.',
    prayerTitle: 'Veux-tu qu’on prie pour toi ?',
    prayerText:
      'Envoie une demande de prière. Un Hope Carrier priera pour toi.',
    nextStepHeading: 'Ta prochaine étape',
    askPrayer: 'Demander une prière',
    startPlan: 'Commencer ton plan gratuit',
    seeAll: 'Voir toutes les façons dont on peut t’aider',
    allTools: 'Voir tous les outils',
    alsoRead: 'À lire aussi :',
    sources: 'Sources :',
    faqHeading: 'Questions fréquentes',
  },
  de: {
    htmlLang: 'de',
    switchLabel: 'Auf Englisch lesen',
    talkNow: 'Jetzt mit jemandem reden',
    hopeAi: 'Mit Hope AI reden',
    nextHeading: 'Wie geht es weiter?',
    ecoachTitle: 'Mit jemandem reden',
    ecoachText:
      'Kostenlose Hilfetelefone in deinem Land, bei denen ein echter Mensch zuhört.',
    planTitle: 'Deinen eigenen Plan machen',
    planText:
      '9 Fragen, kostenlos. Du bekommst kleine Schritte für diese Woche.',
    prayerTitle: 'Sollen wir für dich beten?',
    prayerText:
      'Schick uns dein Gebetsanliegen. Ein Hope Carrier betet für dich.',
    nextStepHeading: 'Dein nächster Schritt',
    askPrayer: 'Um Gebet bitten',
    startPlan: 'Deinen kostenlosen Plan starten',
    seeAll: 'Alle Wege ansehen, wie wir helfen können',
    allTools: 'Alle Übungen ansehen',
    alsoRead: 'Lies auch:',
    sources: 'Quellen:',
    faqHeading: 'Häufige Fragen',
  },
  es: {
    htmlLang: 'es-419',
    switchLabel: 'Leer en inglés',
    talkNow: 'Hablar con alguien ahora',
    hopeAi: 'Hablar con Hope AI',
    nextHeading: '¿Y ahora qué?',
    ecoachTitle: 'Hablar con alguien',
    ecoachText:
      'Una línea gratuita de tu país, donde una persona real te escucha.',
    planTitle: 'Haz tu propio plan',
    planText: '9 preguntas, gratis. Recibirás pasos pequeños para esta semana.',
    prayerTitle: '¿Quieres que oremos por ti?',
    prayerText: 'Envía una petición de oración. Un Hope Carrier orará por ti.',
    nextStepHeading: 'Tu siguiente paso',
    askPrayer: 'Pedir oración',
    startPlan: 'Empieza tu plan gratis',
    seeAll: 'Ver todas las formas en que podemos ayudarte',
    allTools: 'Ver todas las herramientas',
    alsoRead: 'Lee también:',
    sources: 'Fuentes:',
    faqHeading: 'Preguntas frecuentes',
  },
  ko: {
    htmlLang: 'ko',
    switchLabel: '영어로 읽기',
    talkNow: '지금 누군가와 이야기하기',
    hopeAi: 'Hope AI와 이야기하기',
    nextHeading: '이제 무엇을 해 볼까요?',
    ecoachTitle: '누군가와 이야기하기',
    ecoachText: '실제 사람이 이야기를 들어 주는 무료 상담 전화예요.',
    planTitle: '나만의 계획 만들기',
    planText: '질문 9개, 무료예요. 이번 주에 해 볼 작은 걸음을 알려 드려요.',
    prayerTitle: '저희가 기도해 드려도 될까요?',
    prayerText: '기도 제목을 보내 주세요. Hope Carrier가 기도해 줄 거예요.',
    nextStepHeading: '다음 한 걸음',
    askPrayer: '기도 부탁하기',
    startPlan: '무료 계획 시작하기',
    seeAll: '저희가 도울 수 있는 모든 방법 보기',
    allTools: '모든 도구 보기',
    alsoRead: '함께 읽어 보세요:',
    sources: '출처:',
    faqHeading: '자주 묻는 질문',
  },
} as const;

export function getFeelingPage(slug: string) {
  return feelingPages.find((page) => page.slug === slug);
}
