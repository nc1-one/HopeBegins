/**
 * A word of hope at the end of each week of a Freedom path (days 7, 14 and
 * 21): a short reflection that ties the hero's day to the gospel, a verse
 * and a prayer to borrow. The owner asked for faith here "in a subtle way",
 * so it reads as an offer: it closes the day after the mission, and the
 * rest of the path stays plain help for anyone.
 *
 * Every word here is HopeBegins' own except the verses, which come by key
 * from src/lib/blog/verses.ts (WEB and Ang Dating Biblia, read by script).
 * Paraphrases of Scripture stay unquoted. Evangelical stance: grace is a
 * gift through Jesus, who died and rose again; faith goes alongside help,
 * and a struggle is never blamed on weak faith. Needs Hope's review.
 */
import {
  FREEDOM_VERSES,
  VERSES,
  type FreedomVerseKey,
  type VerseKey,
} from '@/lib/blog/verses';

import type { FreedomLang } from './copy';
import type { FreedomSlug } from './types';

export const FAITH_DAYS = [7, 14, 21] as const;
export type FaithDay = (typeof FAITH_DAYS)[number];

export interface FreedomFaith {
  title: string;
  /** One or two short paragraphs. */
  body: string[];
  verse: VerseKey | FreedomVerseKey;
  prayer: string;
}

type FaithSet = Record<FaithDay, FreedomFaith>;

const EN: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'Comfort for a crowded mind',
      body: [
        "Carla's mind filled the silence with the worst guess. Minds do that, and the Bible is honest about it. One psalm talks about a head full of anxious thoughts, and God's comfort meeting the writer right there.",
        'God is happy to come close before your thoughts are tidy. Bring him the messy ones, traps and all.',
      ],
      verse: 'psa-94-19',
      prayer:
        'God, my thoughts keep running ahead of me. Meet me in the middle of them, and help me tell a guess from the truth. Amen.',
    },
    14: {
      title: 'Afraid and trusting',
      body: [
        'Carla sent the message with her stomach churning. Brave rarely feels brave from the inside. The psalm writer says that when he is afraid, he will trust God. The fear was there, and trust stood right next to it.',
        'Faith often works like that. You take the small step with the fear still there, leaning on God while your hands shake. Jesus often told his friends to take courage, and he said it while staying right beside them.',
      ],
      verse: 'psa-56-3',
      prayer:
        "Lord, I'm scared of this step. I'll take it anyway, leaning on you. Stay close while my heart races. Amen.",
    },
    21: {
      title: 'An open invitation',
      body: [
        "Your plan is yours to keep. Here's one more thing to hold, if you'd like it. Jesus once looked at a crowd of tired, worried people and invited them to come to him for rest. He didn't ask them to calm down first.",
        'Christians believe he meant it all the way. He gave his life on the cross and rose again, so anyone can come to God as they are, anxious heart included. That rest is a gift that never runs out, and it sits alongside your plan, your people and any help you need.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        "Jesus, I'm tired of carrying this. Thank you for inviting me as I am. I'm coming to you. Give me your rest. Amen.",
    },
  },
  overthinking: {
    7: {
      title: 'Just today',
      body: [
        'In that cold lobby, Paolo came back to the plant, the clock and the hum of the aircon. Jesus pointed people to the same place. He talked about birds and wildflowers, things you can see right now, and said each day has enough in it. Tomorrow can wait until it gets here.',
        'God is in this moment with you. Tomorrow is already in his hands, so for now, today is enough.',
      ],
      verse: 'mat-6-34',
      prayer:
        "God, my mind keeps running into tomorrow. Bring me back to today, and remind me you're already there in my tomorrow. Amen.",
    },
    14: {
      title: 'Set it down',
      body: [
        'Paolo found an hour of rest in an old guitar. The Bible offers one more place to put a loop: hand it to God. The word it uses is casting, what you do with something too heavy to hold.',
        'The reason it gives is simple: he cares for you. Your worries matter to God, the small ones too, and the ones that keep you up at 2 a.m.',
      ],
      verse: '1pe-5-7',
      prayer:
        "Lord, here's the loop I keep replaying. I'm handing it to you. Thank you for caring about the small stuff too. Amen.",
    },
    21: {
      title: 'A guard for your thoughts',
      body: [
        "Loops will still come sometimes, and you know how to step out. Here's one more promise to keep near your plan. Writing from prison, Paul said God's peace would guard people's hearts and thoughts, like a guard at a gate.",
        'Christians believe that peace comes through Jesus, who died and rose again to bring us back to God. It is a gift, freely given. You can ask for it tonight, and again tomorrow, as often as your mind needs it.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jesus, guard my mind tonight. When the loops start, let your peace stand at the gate. Thank you for bringing me back to God. Amen.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'Somewhere to take it',
      body: [
        'Some of what Ken carried was never his. Some of it was. For the part that is really yours, the Bible offers a door: tell God the truth about it. He promises to forgive and make you clean, because he is faithful, whatever you think you deserve.',
        'False guilt is different. You can name it and set it down. God never asked you to carry it.',
      ],
      verse: '1jn-1-9',
      prayer:
        "God, here's what is really mine. I'm sorry. Thank you for forgiving me. Help me set down what was never mine to carry. Amen.",
    },
    14: {
      title: 'New every morning',
      body: [
        'At five in the morning, Ken tried something new: kindness toward himself. The Bible describes God that way. His mercies are new every morning, it says, and they keep coming on the days you feel least worth them.',
        "If God meets you with that much kindness, you can try a little of it on yourself. A hand on your chest, a slow breath, and the words you'd say to a friend.",
      ],
      verse: 'lam-3-22-23',
      prayer:
        "God, I'm hard on myself. Thank you that your mercy is new this morning. Teach me to speak to myself the way you speak to me. Amen.",
    },
    21: {
      title: 'A seat at the table',
      body: [
        "Jesus told a story about a son who spent his share of the family's money and came home ashamed, practicing his apology on the road. His father saw him from far away, ran to him, hugged him and threw a party. The son got his seat at the table back.",
        'Christians believe that is what God is like. Jesus died and rose again so anyone can come home, and Paul wrote that there is no condemnation for those who belong to him. Your past is part of your story. With Jesus, the story keeps going.',
      ],
      verse: '2co-5-17',
      prayer:
        "Father, I've come home. Thank you for running to meet me. Make me new, and help me take my seat at your table. Amen.",
    },
  },
  unforgiveness: {
    7: {
      title: 'Close to the hurting',
      body: [
        'Tess finally said out loud what hurt most, and something in her loosened. The Psalms are full of people doing that with God: naming the betrayal, the shame, the friend who turned on them. Nothing is too raw to say to him.',
        'God is patient with a hurt like this, and he comes near to it.',
      ],
      verse: 'psa-34-18',
      prayer:
        'God, this is what hurt most. You saw it happen. Stay close to me while it heals. Amen.',
    },
    14: {
      title: "As far as it's up to you",
      body: [
        "When Liza stirred up the old hurt, Tess still chose her words. Paul wrote about peace with a small, kind condition: if it's possible, as much as it is up to you. Some of peace is in your hands. Some of it depends on the other person.",
        'So you can do your part, keep your boundaries and leave the rest with God. Choosing peace never means letting someone keep hurting you.',
      ],
      verse: 'rom-12-18',
      prayer:
        'Lord, the old anger came back. Help me do my part and leave the rest with you. Guard my heart, and keep me safe. Amen.',
    },
    21: {
      title: 'Forgiven first',
      body: [
        'Forgiving is hard, and the Bible never pretends otherwise. It roots forgiveness in something that happened first: God forgave us. Christians believe Jesus took the cost of every wrong on the cross, ours included, and rose again, so forgiveness could be a gift.',
        "That's where many people find the strength to forgive. It can take a long time. It can happen while you keep a safe distance, and it never asks you to pretend the hurt was small. Before you forgive anyone, God's forgiveness is already there for you.",
      ],
      verse: 'eph-4-32',
      prayer:
        'Jesus, thank you for forgiving me. I want to forgive the way you did, even if it takes time. Heal what still hurts, and give me your peace. Amen.',
    },
  },
  porn: {
    7: {
      title: 'A way out',
      body: [
        "Migo's swap list worked faster than he expected. The Bible has a promise that fits. What you face is common to people everywhere, it says, and with every temptation God makes a way out.",
        'Often the way out looks ordinary: cold water, twenty push-ups, a text to a friend. When you take one, you can thank God for it.',
      ],
      verse: '1co-10-13',
      prayer:
        'God, when the urge comes, show me the way out and give me the strength to take it. Thank you for staying faithful to me. Amen.',
    },
    14: {
      title: 'Help in the moment',
      body: [
        'At two in the morning, Migo sat on the floor and rode it out. The Bible says Jesus knows that kind of moment from the inside: he was tempted in every way we are. He understands, and he stays.',
        'So you can come to God in the middle of an urge, with confidence, and ask for help right then. Mercy and grace are there for the moment you need them, two in the morning included.',
      ],
      verse: 'heb-4-15-16',
      prayer:
        'Jesus, you know what this feels like. I need help right now. Give me grace to ride this out. Amen.',
    },
    21: {
      title: 'Free indeed',
      body: [
        "Migo has a plan in his wallet and a count that keeps growing. Here's one more thing for the road, if you'd like it. Jesus said that when he sets someone free, they are free indeed.",
        'Christians believe Jesus died and rose again to make that freedom possible, and that it is a gift. It never depended on a perfect record, and a slip never cancels it. You can come to him as you are, today and every day after.',
      ],
      verse: 'jhn-8-36',
      prayer:
        "Jesus, I want the freedom you give. Thank you that your love doesn't reset when I slip. Keep setting me free. Amen.",
    },
  },
};

const TL: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'Aliw sa magulong isip',
      body: [
        'Pinunan ng isip ni Carla ng pinakamasamang hula ang katahimikan. Ganyan talaga ang isip, at tapat ang Bible tungkol dito. May isang psalm tungkol sa taong punong-puno ng balisang isip, at doon mismo siya inaliw ng Diyos.',
        'Lumalapit ang Diyos kahit hindi pa maayos ang isip mo. Dalhin mo sa kanya pati ang magugulo, kasama ang mga trap.',
      ],
      verse: 'psa-94-19',
      prayer:
        'Diyos ko, laging nauuna ang isip ko. Samahan mo ako sa gitna nito, at tulungan mo akong makilala ang hula sa totoo. Amen.',
    },
    14: {
      title: 'Takot pero nagtitiwala',
      body: [
        'Pinadala ni Carla ang message kahit kumakabog ang sikmura niya. Bihirang maramdamang brave ang pagiging brave. Sabi ng sumulat ng psalm, kapag natatakot siya, magtitiwala siya sa Diyos. Nandoon ang takot, at katabi nito ang tiwala.',
        'Madalas, ganyan ang pananampalataya. Ginagawa mo ang maliit na hakbang kahit nandiyan pa ang takot, nakasandal sa Diyos habang nanginginig ang kamay mo. Madalas sabihin ni Jesus sa mga kaibigan niya na lakasan ang loob, at sinabi niya iyon habang nasa tabi nila siya.',
      ],
      verse: 'psa-56-3',
      prayer:
        'Panginoon, takot ako sa hakbang na ito. Gagawin ko pa rin, nakasandal sa iyo. Samahan mo ako habang kumakabog ang dibdib ko. Amen.',
    },
    21: {
      title: 'Bukas na imbitasyon',
      body: [
        'Sa iyo ang plan mo. Heto pa ang isang bagay na puwede mong hawakan, kung gusto mo. Minsan, tumingin si Jesus sa maraming taong pagod at balisa at inanyayahan silang lumapit sa kanya para magpahinga. Hindi niya hiniling na kumalma muna sila.',
        'Naniniwala ang mga Kristiyano na buo niyang pinanindigan iyon. Ibinigay niya ang buhay niya sa krus at muling nabuhay, para makalapit sa Diyos ang kahit sino kung ano siya, kasama ang balisang puso. Regalo ang pahingang iyon na hindi nauubos, at kasabay ito ng plan mo, ng mga tao mo, at ng anumang tulong na kailangan mo.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        'Jesus, pagod na akong pasanin ito. Salamat at inaanyayahan mo ako kung ano ako. Lumalapit ako sa iyo. Bigyan mo ako ng pahinga. Amen.',
    },
  },
  overthinking: {
    7: {
      title: 'Ngayon lang muna',
      body: [
        'Sa malamig na lobby na iyon, bumalik si Paolo sa halaman, sa orasan at sa ugong ng aircon. Doon din itinuro ni Jesus ang mga tao. Nagkuwento siya tungkol sa mga ibon at mga bulaklak sa parang, mga bagay na nakikita mo ngayon, at sinabi niyang sapat na ang laman ng bawat araw. Makakapaghintay ang bukas hanggang dumating ito.',
        'Kasama mo ang Diyos sa sandaling ito. Nasa kamay na niya ang bukas, kaya sa ngayon, sapat na ang ngayon.',
      ],
      verse: 'mat-6-34',
      prayer:
        'Diyos ko, laging tumatakbo ang isip ko papunta sa bukas. Ibalik mo ako sa ngayon, at ipaalala mong nandoon ka na sa bukas ko. Amen.',
    },
    14: {
      title: 'Ibaba mo na',
      body: [
        'Nakahanap si Paolo ng isang oras na pahinga sa lumang gitara. May isa pang lugar na itinuturo ang Bible para sa loop: ibigay mo sa Diyos. Parang paghagis ang salitang gamit nito, ang ginagawa mo sa bagay na sobrang bigat para hawakan.',
        'Simple ang dahilan: may malasakit siya sa iyo. Mahalaga sa Diyos ang mga alalahanin mo, pati ang maliliit, at pati ang mga iniisip mo nang alas-dos ng madaling-araw.',
      ],
      verse: '1pe-5-7',
      prayer:
        'Panginoon, heto ang loop na paulit-ulit kong nire-replay. Ibinibigay ko na ito sa iyo. Salamat at may malasakit ka pati sa maliliit na bagay. Amen.',
    },
    21: {
      title: 'Bantay sa isip mo',
      body: [
        'Darating pa rin minsan ang mga loop, at alam mo na kung paano lumabas. Heto pa ang isang pangako na puwedeng itabi sa plan mo. Mula sa kulungan, isinulat ni Pablo na babantayan ng kapayapaan ng Diyos ang puso at isip ng tao, parang guwardiya sa gate.',
        'Naniniwala ang mga Kristiyano na dumarating ang kapayapaang iyon sa pamamagitan ni Jesus, na namatay at muling nabuhay para ibalik tayo sa Diyos. Regalo ito, libre. Puwede mo itong hingin ngayong gabi, at ulit bukas, gaano man kadalas kailangan ng isip mo.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jesus, bantayan mo ang isip ko ngayong gabi. Kapag nagsimula ang mga loop, ang kapayapaan mo ang bumantay sa gate. Salamat at ibinalik mo ako sa Diyos. Amen.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'May mapagdadalhan',
      body: [
        'May mga pinapasan si Ken na hindi naman kanya. May mga talagang kanya. Para sa bahaging talagang iyo, may pinto ang Bible: sabihin mo sa Diyos ang totoo tungkol dito. Nangako siyang magpapatawad at maglilinis, dahil tapat siya, anuman ang tingin mo sa sarili mo.',
        'Iba ang false guilt. Puwede mo itong pangalanan at ibaba. Hindi ito kailanman ipinapasan sa iyo ng Diyos.',
      ],
      verse: '1jn-1-9',
      prayer:
        'Diyos ko, heto ang talagang akin. Patawad. Salamat sa pagpapatawad mo. Tulungan mo akong ibaba ang hindi ko naman dapat pasanin. Amen.',
    },
    14: {
      title: 'Bago tuwing umaga',
      body: [
        'Alas-singko ng umaga, may sinubukang bago si Ken: maging mabait sa sarili. Ganyan din inilalarawan ng Bible ang Diyos. Bago tuwing umaga ang awa niya, sabi nito, at patuloy itong dumarating kahit sa mga araw na pakiramdam mo, hindi ka karapat-dapat.',
        'Kung ganoon kabait ang Diyos sa iyo, puwede mo ring subukan ang kaunti nito sa sarili mo. Kamay sa dibdib, mabagal na hinga, at ang mga salitang sasabihin mo sa isang kaibigan.',
      ],
      verse: 'lam-3-22-23',
      prayer:
        'Diyos ko, mahigpit ako sa sarili ko. Salamat at bago ang awa mo ngayong umaga. Turuan mo akong kausapin ang sarili ko gaya ng pagkausap mo sa akin. Amen.',
    },
    21: {
      title: 'May upuan ka sa mesa',
      body: [
        'May ikinuwento si Jesus tungkol sa isang anak na inubos ang parte niya sa pera ng pamilya at umuwing hiyang-hiya, pinapraktis sa daan ang paghingi ng tawad. Nakita siya ng tatay niya mula sa malayo, tumakbo, niyakap siya at nagpahanda ng salu-salo. Nakabalik ang anak sa upuan niya sa mesa.',
        'Naniniwala ang mga Kristiyano na ganyan ang Diyos. Namatay at muling nabuhay si Jesus para makauwi ang kahit sino, at isinulat ni Pablo na wala nang hatol sa mga kay Jesus. Bahagi ng kuwento mo ang nakaraan mo. Kasama si Jesus, nagpapatuloy ang kuwento.',
      ],
      verse: '2co-5-17',
      prayer:
        'Ama, umuwi na ako. Salamat at tumakbo ka para salubungin ako. Gawin mo akong bago, at tulungan mo akong umupo ulit sa mesa mo. Amen.',
    },
  },
  unforgiveness: {
    7: {
      title: 'Malapit sa nasasaktan',
      body: [
        'Sa wakas, nasabi ni Tess nang malakas kung ano ang pinakamasakit, at may lumuwag sa dibdib niya. Puno ang Psalms ng mga taong ganyan din ang ginawa sa harap ng Diyos: pinangalanan ang pagtataksil, ang hiya, ang kaibigang tumalikod. Walang masyadong hilaw para sabihin sa kanya.',
        'Matiyaga ang Diyos sa ganitong sakit, at lumalapit siya rito.',
      ],
      verse: 'psa-34-18',
      prayer:
        'Diyos ko, ito ang pinakamasakit. Nakita mo ang nangyari. Manatili ka sa tabi ko habang naghihilom ito. Amen.',
    },
    14: {
      title: "Hangga't nasa iyo",
      body: [
        'Nang hinalukay ni Liza ang lumang sakit, pinili pa rin ni Tess ang mga salita niya. Isinulat ni Pablo ang tungkol sa kapayapaan na may maliit at mabait na kondisyon: kung maaari, ayon sa makakaya mo. May bahagi ng kapayapaan na nasa kamay mo. May bahagi na nakasalalay sa kabilang tao.',
        'Kaya puwede mong gawin ang parte mo, panatilihin ang boundaries mo, at ipaubaya sa Diyos ang iba. Kailanman, hindi ibig sabihin ng pagpili ng kapayapaan na hahayaan mong saktan ka ulit.',
      ],
      verse: 'rom-12-18',
      prayer:
        'Panginoon, bumalik ang lumang galit. Tulungan mo akong gawin ang parte ko at ipaubaya sa iyo ang iba. Bantayan mo ang puso ko, at ingatan mo ako. Amen.',
    },
    21: {
      title: 'Pinatawad muna tayo',
      body: [
        'Mahirap magpatawad, at hindi ito itinatago ng Bible. Nakaugat ang pagpapatawad sa isang bagay na nauna: pinatawad tayo ng Diyos. Naniniwala ang mga Kristiyano na pinasan ni Jesus sa krus ang bigat ng bawat kasalanan, pati ang atin, at muling nabuhay, para maging regalo ang kapatawaran.',
        'Diyan kumukuha ng lakas magpatawad ang maraming tao. Puwede itong tumagal. Puwede itong mangyari habang may ligtas kang distansya, at hindi ka nito pinagpapanggap na maliit lang ang sakit. Bago ka pa magpatawad ng kahit sino, nandiyan na ang kapatawaran ng Diyos para sa iyo.',
      ],
      verse: 'eph-4-32',
      prayer:
        'Jesus, salamat sa pagpapatawad mo sa akin. Gusto kong magpatawad gaya mo, kahit matagal. Pagalingin mo ang masakit pa, at bigyan mo ako ng kapayapaan mo. Amen.',
    },
  },
  porn: {
    7: {
      title: 'May daan palabas',
      body: [
        'Mas mabilis gumana ang swap list ni Migo kaysa inaasahan niya. May pangako sa Bible na bagay dito. Karaniwan sa tao ang hinaharap mo, sabi nito, at sa bawat tukso, gumagawa ang Diyos ng daan palabas.',
        'Madalas, ordinaryo lang ang hitsura ng daang iyon: malamig na tubig, twenty push-ups, text sa kaibigan. Kapag ginamit mo ang isa, puwede kang magpasalamat sa Diyos para dito.',
      ],
      verse: '1co-10-13',
      prayer:
        'Diyos ko, kapag dumating ang urge, ipakita mo ang daan palabas at bigyan mo ako ng lakas na tahakin ito. Salamat at tapat ka sa akin. Amen.',
    },
    14: {
      title: 'Tulong sa mismong sandali',
      body: [
        'Alas-dos ng madaling-araw, umupo si Migo sa sahig at hinintay na lumipas ang urge. Sabi ng Bible, alam ni Jesus ang ganoong sandali mula sa loob: tinukso siya sa lahat ng paraan gaya natin. Naiintindihan ka niya, at nananatili siya.',
        'Kaya puwede kang lumapit sa Diyos sa gitna mismo ng urge, nang may lakas ng loob, at humingi agad ng tulong. Nandiyan ang awa at biyaya sa sandaling kailangan mo, kahit alas-dos ng madaling-araw.',
      ],
      verse: 'heb-4-15-16',
      prayer:
        'Jesus, alam mo ang pakiramdam na ito. Kailangan ko ng tulong ngayon mismo. Bigyan mo ako ng biyaya para malampasan ito. Amen.',
    },
    21: {
      title: 'Tunay na laya',
      body: [
        'May plan si Migo sa wallet niya at bilang na patuloy na lumalaki. Heto pa ang isang bagay para sa daan, kung gusto mo. Sinabi ni Jesus na kapag siya ang nagpalaya sa isang tao, tunay itong malaya.',
        'Naniniwala ang mga Kristiyano na namatay at muling nabuhay si Jesus para maging posible ang kalayaang iyon, at regalo ito. Kailanman, hindi ito nakasalalay sa perpektong record, at hindi ito binubura ng isang slip. Puwede kang lumapit sa kanya kung ano ka, ngayon at sa bawat araw pagkatapos nito.',
      ],
      verse: 'jhn-8-36',
      prayer:
        'Jesus, gusto ko ang kalayaang ibinibigay mo. Salamat at hindi nagre-reset ang pagmamahal mo kapag nag-slip ako. Patuloy mo akong palayain. Amen.',
    },
  },
};

const FAITH: Record<FreedomLang, Record<FreedomSlug, FaithSet>> = {
  en: EN,
  tl: TL,
};

export const isFaithDay = (day: number): day is FaithDay =>
  (FAITH_DAYS as readonly number[]).includes(day);

/** The word of hope for a day, if that day closes a week. */
export const faithFor = (
  lang: FreedomLang,
  slug: FreedomSlug,
  day: number
): FreedomFaith | undefined =>
  isFaithDay(day) ? FAITH[lang][slug][day] : undefined;

/** A word of hope's verse, from either list in verses.ts. */
export const faithVerse = (key: FreedomFaith['verse'], lang: FreedomLang) =>
  key in FREEDOM_VERSES
    ? FREEDOM_VERSES[key as FreedomVerseKey][lang]
    : VERSES[key as VerseKey][lang];
