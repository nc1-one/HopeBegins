/**
 * A word of hope at the end of each week of a Freedom path (days 7, 14 and
 * 21): a short reflection that ties the week's work to the gospel, a verse
 * and a prayer to borrow. The owner asked for faith here "in a subtle way",
 * so it reads as an offer: it closes the day after the mission, and the
 * rest of the path stays plain help for anyone.
 *
 * English and Taglish are here; French, German, Spanish and Korean are in
 * each language's faith.ts. Every word is HopeBegins' own except the
 * verses, which come by key from src/lib/blog/verses.ts (read by script:
 * WEB, Ang Dating Biblia, Louis Segond 1910, Luther 1912, Reina-Valera 1909
 * and 개역한글).
 * Paraphrases of Scripture stay unquoted. Evangelical stance: grace is a
 * gift through Jesus, who died and rose again; faith goes alongside help,
 * and a struggle is never blamed on weak faith. Needs Hope's review.
 */
import type { FreedomVerseKey, VerseKey } from '@/lib/blog/verses';

import type { FreedomLang } from './copy';
import { FAITH_DE } from './de/faith';
import { FAITH_ES } from './es/faith';
import { FAITH_FR } from './fr/faith';
import { FAITH_KO } from './ko/faith';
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

export type FaithSet = Record<FaithDay, FreedomFaith>;

const EN: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'A crowded mind',
      body: [
        "When your mind fills a silence with the worst guess, Psalm 94 knows the feeling. Its writer had a head full of anxious thoughts, and he says God's comfort met him right in the middle of them.",
        "You can pray with the messy thoughts still there. God doesn't ask you to sort them out first.",
      ],
      verse: 'psa-94-19',
      prayer:
        "God, my thoughts keep running ahead of me. Help me tell a guess from what's true. Amen.",
    },
    14: {
      title: 'Afraid and trusting',
      body: [
        "This week you've done things anxiety told you to skip, probably with your stomach churning. Psalm 56 was written by someone who was scared too. When he was afraid, he chose to trust God, with the fear still there.",
        "On a hard day, faith often looks like that. You take the step while you're still scared, and you ask God to stay close.",
      ],
      verse: 'psa-56-3',
      prayer:
        "Lord, I'm scared of this step. I'm taking it anyway. Stay close. Amen.",
    },
    21: {
      title: 'Come to me',
      body: [
        "Jesus once looked at a crowd of tired, worried people and invited them to come to him for rest. He didn't ask them to calm down first.",
        'Christians believe he meant it. He died on the cross and rose again so that anyone can come to God as they are, anxious or not. That rest is a gift, and it goes alongside your plan and any help you get.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        "Jesus, I'm tired of carrying this. I'm coming to you as I am. Give me your rest. Amen.",
    },
  },
  overthinking: {
    7: {
      title: 'Just today',
      body: [
        "Bringing your mind back to what's in front of you is an old idea. Jesus pointed people to the present too. He told them to look at the birds and the wildflowers, and said each day has enough trouble of its own.",
        "Tomorrow is in God's hands. Today is the one you can live.",
      ],
      verse: 'mat-6-34',
      prayer:
        'God, my mind keeps running into tomorrow. Bring me back to today. Amen.',
    },
    14: {
      title: 'Hand it over',
      body: [
        'Busy hands can buy you an hour away from a loop. Peter gives another place to put a worry: on God.',
        "He says to cast it, the way you'd throw down a load you can't carry anymore. His reason is short. God cares for you, about the 2 a.m. worries too.",
      ],
      verse: '1pe-5-7',
      prayer:
        "Lord, here's the loop I keep replaying. I'm handing it to you. Amen.",
    },
    21: {
      title: 'Guarded',
      body: [
        "Paul wrote to the church in Philippi from prison. He told them to bring every worry to God in prayer, with thanks, and said God's peace would guard their hearts and minds, the way soldiers guard a city.",
        'That peace comes through Jesus, who died and rose again to bring people back to God. You can ask for it tonight, and again tomorrow night.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jesus, guard my mind tonight when the loops start. Thank you for bringing me back to God. Amen.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'What to do with real guilt',
      body: [
        "Some of what you carry was never yours. Some of it was. For the part that's really yours, John gives a plain way through: tell God the truth about it. He promises God will forgive and make you clean, because God is faithful.",
        'False guilt goes a different way. Name it and put it down. God never handed it to you.',
      ],
      verse: '1jn-1-9',
      prayer:
        "God, this part is mine. I'm sorry. Thank you for forgiving me. Help me put down what was never mine. Amen.",
    },
    14: {
      title: 'New every morning',
      body: [
        "Being kind to yourself can feel strange, even undeserved. Lamentations was written after Jerusalem burned, and in the middle of that grief the writer says God's mercies are new every morning.",
        "If God meets you with mercy each morning, you can try some of it on yourself. A hand on your chest and the words you'd say to a friend are a good place to start.",
      ],
      verse: 'lam-3-22-23',
      prayer:
        "God, I'm hard on myself. Thank you that your mercy is new this morning. Teach me to talk to myself the way you talk to me. Amen.",
    },
    21: {
      title: 'A seat at the table',
      body: [
        'Jesus told a story about a son who spent his share of the family money and came home ashamed, rehearsing an apology. His father saw him a long way off, ran to him, hugged him and threw a party. The son got his place at the table back.',
        'Jesus was describing God. He died and rose again so anyone can come home that way, whatever they spent.',
      ],
      verse: '2co-5-17',
      prayer:
        "Father, I've come home. Thank you for running to meet me. Help me take my place at your table. Amen.",
    },
  },
  unforgiveness: {
    7: {
      title: 'Near the broken-hearted',
      body: [
        'Saying out loud what hurt most is hard. The Psalms are full of people saying exactly that to God: who betrayed them, which friend turned on them. None of it is too raw for him.',
        'You can tell him exactly what happened, in your own words.',
      ],
      verse: 'psa-34-18',
      prayer:
        'God, this is what hurt most. You saw it happen. Stay close while it heals. Amen.',
    },
    14: {
      title: "As far as it's up to you",
      body: [
        "When someone stirs up an old hurt, choosing your words takes real effort. Paul wrote about peace with a condition: if it's possible, as much as it's up to you.",
        "Some of peace is up to you and some of it isn't. You can do your part, keep your boundaries and leave the rest with God. Choosing peace never means letting someone keep hurting you.",
      ],
      verse: 'rom-12-18',
      prayer:
        'Lord, the old anger came back. Help me do my part and leave the rest to you. Keep me safe. Amen.',
    },
    21: {
      title: 'Forgiven first',
      body: [
        'In the Bible, forgiving others starts with being forgiven. Christians believe Jesus took the cost of every wrong on the cross, ours included, and rose again, so forgiveness could be a gift.',
        'Many people find the strength to forgive there, slowly. It can happen from a safe distance, and it never asks you to pretend the hurt was small.',
      ],
      verse: 'eph-4-32',
      prayer:
        'Jesus, thank you for forgiving me. Help me forgive, even slowly. Heal what still hurts. Amen.',
    },
  },
  porn: {
    7: {
      title: 'A way out',
      body: [
        "A swap list can work faster than you'd expect. Paul wrote that the temptations we face are common to everyone, and that with each one God gives a way out.",
        'Sometimes the way out is cold water or a walk to the sari-sari store. Taking it counts, and you can thank God for it.',
      ],
      verse: '1co-10-13',
      prayer:
        'God, when the urge comes, show me the way out and help me take it. Amen.',
    },
    14: {
      title: 'Help at 2 a.m.',
      body: [
        'Riding out an urge at two in the morning can feel lonely. Hebrews says Jesus was tempted in every way we are, so he knows that moment from the inside.',
        'So you can pray in the middle of an urge and ask for help right then, without waiting until you feel better.',
      ],
      verse: 'heb-4-15-16',
      prayer: 'Jesus, you know what this is like. Help me right now. Amen.',
    },
    21: {
      title: 'Free indeed',
      body: [
        "Your plan is ready. Keep it where you'll see it, like a card in your wallet. In John 8, Jesus talks about a freedom that goes deeper than habits: being forgiven and made part of God's family.",
        "He died and rose again to make that possible, and it's a gift. It never depended on a perfect record, and a slip doesn't cancel it.",
      ],
      verse: 'jhn-8-36',
      prayer:
        "Jesus, I want the freedom you give. Thank you that your love doesn't reset when I slip. Amen.",
    },
  },
};

const TL: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'Masikip na isip',
      body: [
        'Kapag pinupuno ng isip mo ng pinakamasamang hula ang katahimikan, kilala ng Psalm 94 ang pakiramdam na iyan. Punong-puno ng balisang isip ang sumulat nito, at doon mismo siya inaliw ng Diyos.',
        'Puwede kang magdasal kahit magulo pa ang isip mo. Hindi hinihintay ng Diyos na ayusin mo muna ito.',
      ],
      verse: 'psa-94-19',
      prayer:
        'Diyos ko, laging nauuna ang isip ko. Tulungan mo akong makilala ang hula sa totoo. Amen.',
    },
    14: {
      title: 'Takot pero nagtitiwala',
      body: [
        'Ngayong linggo, ginawa mo ang mga bagay na sinabi ng anxiety na iwasan mo, malamang habang kumakabog ang sikmura mo. Isinulat ang Psalm 56 ng taong takot din. Kapag natatakot siya, pinipili niyang magtiwala sa Diyos, kahit nandiyan pa ang takot.',
        'Sa mabigat na araw, madalas ganyan ang pananampalataya. Gagawin mo ang hakbang kahit takot ka pa, at hihilingin mo sa Diyos na samahan ka.',
      ],
      verse: 'psa-56-3',
      prayer:
        'Panginoon, takot ako sa hakbang na ito. Gagawin ko pa rin. Samahan mo ako. Amen.',
    },
    21: {
      title: 'Lumapit kayo',
      body: [
        'Minsan, tumingin si Jesus sa maraming taong pagod at balisa at inanyayahan silang lumapit sa kanya para magpahinga. Hindi niya hiniling na kumalma muna sila.',
        'Naniniwala ang mga Kristiyano na totoo iyon. Namatay siya sa krus at muling nabuhay para makalapit sa Diyos ang kahit sino kung ano siya, balisa man o hindi. Regalo ang pahingang iyon, at kasabay ito ng plan mo at ng anumang tulong na nakukuha mo.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        'Jesus, pagod na akong pasanin ito. Lumalapit ako sa iyo kung ano ako. Bigyan mo ako ng pahinga. Amen.',
    },
  },
  overthinking: {
    7: {
      title: 'Ngayon lang',
      body: [
        'Hindi bagong idea ang pagbalik ng isip sa nasa harap mo. Doon din itinuro ni Jesus ang mga tao. Pinatingin niya sila sa mga ibon at sa mga bulaklak sa parang, at sinabi niyang may sapat nang problema ang bawat araw.',
        'Nasa kamay ng Diyos ang bukas. Ang ngayon ang kaya mong isabuhay.',
      ],
      verse: 'mat-6-34',
      prayer:
        'Diyos ko, laging tumatakbo ang isip ko papunta sa bukas. Ibalik mo ako sa ngayon. Amen.',
    },
    14: {
      title: 'Ibigay mo na',
      body: [
        'Kapag abala ang mga kamay mo, puwede kang makalayo sa loop nang isang oras. May isa pang lugar na sinasabi si Pedro para sa alalahanin: sa Diyos.',
        'Ihagis daw ito sa kanya, gaya ng pagbaba mo ng bigat na hindi mo na kayang buhatin. Maikli ang dahilan niya. May malasakit sa iyo ang Diyos, pati sa mga alalahanin mo nang alas-dos ng madaling-araw.',
      ],
      verse: '1pe-5-7',
      prayer:
        'Panginoon, heto ang loop na paulit-ulit kong nire-replay. Ibinibigay ko na ito sa iyo. Amen.',
    },
    21: {
      title: 'May bantay',
      body: [
        'Sumulat si Pablo sa simbahan sa Filipos mula sa kulungan. Sinabi niyang dalhin sa Diyos sa dasal ang bawat alalahanin, nang may pasasalamat, at babantayan ng kapayapaan ng Diyos ang puso at isip nila, gaya ng mga sundalong nagbabantay sa isang lungsod.',
        'Dumarating ang kapayapaang iyon sa pamamagitan ni Jesus, na namatay at muling nabuhay para ibalik ang tao sa Diyos. Puwede mo itong hingin ngayong gabi, at ulit bukas ng gabi.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jesus, bantayan mo ang isip ko ngayong gabi kapag nagsimula ang mga loop. Salamat at ibinalik mo ako sa Diyos. Amen.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'Kapag talagang iyo',
      body: [
        'May mga pinapasan ka na hindi naman sa iyo. May mga talagang iyo. Para sa bahaging talagang iyo, simple ang daan na binibigay ni Juan: sabihin mo sa Diyos ang totoo. Nangako siyang magpapatawad at maglilinis ang Diyos, dahil tapat siya.',
        'Iba ang false guilt. Pangalanan mo ito at ibaba. Hindi ito kailanman ipinasan sa iyo ng Diyos.',
      ],
      verse: '1jn-1-9',
      prayer:
        'Diyos ko, akin ang bahaging ito. Patawad. Salamat sa pagpapatawad mo. Tulungan mo akong ibaba ang hindi naman akin. Amen.',
    },
    14: {
      title: 'Bago tuwing umaga',
      body: [
        'Puwedeng nakakailang, o parang hindi mo deserve, ang maging mabait sa sarili. Isinulat ang Panaghoy matapos masunog ang Jerusalem, at sa gitna ng pagdadalamhating iyon, sinabi ng sumulat na bago tuwing umaga ang awa ng Diyos.',
        'Kung sinasalubong ka ng Diyos ng awa tuwing umaga, puwede mo ring subukan ang kaunti nito sa sarili mo. Magandang simula ang kamay sa dibdib at ang mga salitang sasabihin mo sa isang kaibigan.',
      ],
      verse: 'lam-3-22-23',
      prayer:
        'Diyos ko, mahigpit ako sa sarili ko. Salamat at bago ang awa mo ngayong umaga. Turuan mo akong kausapin ang sarili ko gaya ng pagkausap mo sa akin. Amen.',
    },
    21: {
      title: 'May upuan ka sa mesa',
      body: [
        'May ikinuwento si Jesus tungkol sa isang anak na inubos ang parte niya sa pera ng pamilya at umuwing hiyang-hiya, pinapraktis ang paghingi ng tawad. Nakita siya ng tatay niya mula sa malayo, tumakbo, niyakap siya at nagpahanda ng salu-salo. Nakabalik ang anak sa upuan niya sa mesa.',
        'Ang Diyos ang inilalarawan ni Jesus. Namatay at muling nabuhay siya para makauwi nang ganoon ang kahit sino, anuman ang naubos nila.',
      ],
      verse: '2co-5-17',
      prayer:
        'Ama, umuwi na ako. Salamat at tumakbo ka para salubungin ako. Tulungan mo akong umupo ulit sa mesa mo. Amen.',
    },
  },
  unforgiveness: {
    7: {
      title: 'Malapit sa sugatang puso',
      body: [
        'Mahirap sabihin nang malakas kung ano ang pinakamasakit. Puno ang Psalms ng mga taong ganyan mismo ang sinabi sa Diyos: kung sino ang nagtaksil, kung aling kaibigan ang tumalikod. Walang masyadong hilaw para sa kanya.',
        'Puwede mong sabihin sa kanya ang eksaktong nangyari, sa sarili mong salita.',
      ],
      verse: 'psa-34-18',
      prayer:
        'Diyos ko, ito ang pinakamasakit. Nakita mo ang nangyari. Manatili ka sa tabi ko habang naghihilom ito. Amen.',
    },
    14: {
      title: "Hangga't nasa iyo",
      body: [
        'Kapag may humalukay ng lumang sakit, kailangan ng totoong pagsisikap para piliin ang mga salita mo. Isinulat ni Pablo ang tungkol sa kapayapaan na may kondisyon: kung maaari, ayon sa makakaya mo.',
        'May bahagi ng kapayapaan na nasa iyo at may bahaging wala. Puwede mong gawin ang parte mo, panatilihin ang boundaries mo, at ipaubaya sa Diyos ang iba. Kailanman, hindi ibig sabihin ng pagpili ng kapayapaan na hahayaan mong saktan ka ulit.',
      ],
      verse: 'rom-12-18',
      prayer:
        'Panginoon, bumalik ang lumang galit. Tulungan mo akong gawin ang parte ko at ipaubaya sa iyo ang iba. Ingatan mo ako. Amen.',
    },
    21: {
      title: 'Pinatawad muna tayo',
      body: [
        'Sa Bible, nagsisimula ang pagpapatawad sa kapwa sa pagiging pinatawad. Naniniwala ang mga Kristiyano na pinasan ni Jesus sa krus ang bigat ng bawat kasalanan, pati ang atin, at muling nabuhay, para maging regalo ang kapatawaran.',
        'Diyan kumukuha ng lakas magpatawad ang maraming tao, nang dahan-dahan. Puwede itong mangyari mula sa ligtas na distansya, at hindi ka nito pinagpapanggap na maliit lang ang sakit.',
      ],
      verse: 'eph-4-32',
      prayer:
        'Jesus, salamat sa pagpapatawad mo sa akin. Tulungan mo akong magpatawad, kahit dahan-dahan. Pagalingin mo ang masakit pa. Amen.',
    },
  },
  porn: {
    7: {
      title: 'May daan palabas',
      body: [
        'Puwedeng mas mabilis gumana ang swap list kaysa inaasahan mo. Isinulat ni Pablo na karaniwan sa lahat ng tao ang mga tuksong hinaharap natin, at sa bawat isa, nagbibigay ang Diyos ng daan palabas.',
        'Minsan, malamig na tubig lang ang daang iyon, o lakad papunta sa sari-sari store. Bilang iyon, at puwede kang magpasalamat sa Diyos para dito.',
      ],
      verse: '1co-10-13',
      prayer:
        'Diyos ko, kapag dumating ang urge, ipakita mo ang daan palabas at tulungan mo akong tahakin ito. Amen.',
    },
    14: {
      title: 'Tulong nang alas-dos',
      body: [
        'Puwedeng pakiramdam mo mag-isa ka habang hinihintay mong lumipas ang urge nang alas-dos ng madaling-araw. Sabi ng Hebrews, tinukso si Jesus sa lahat ng paraan gaya natin, kaya alam niya ang ganoong sandali mula sa loob.',
        'Kaya puwede kang magdasal sa gitna mismo ng urge at humingi agad ng tulong, nang hindi hinihintay na gumaan muna ang pakiramdam mo.',
      ],
      verse: 'heb-4-15-16',
      prayer:
        'Jesus, alam mo ang pakiramdam na ito. Tulungan mo ako ngayon. Amen.',
    },
    21: {
      title: 'Tunay na laya',
      body: [
        'Handa na ang plan mo. Itabi mo ito kung saan mo makikita, gaya ng card sa wallet mo. Sa Juan 8, nagsalita si Jesus tungkol sa kalayaang mas malalim pa sa mga habit: ang mapatawad at maging bahagi ng pamilya ng Diyos.',
        'Namatay at muling nabuhay siya para maging posible iyon, at regalo ito. Hindi ito kailanman nakasalalay sa perpektong record, at hindi ito binubura ng isang slip.',
      ],
      verse: 'jhn-8-36',
      prayer:
        'Jesus, gusto ko ang kalayaang ibinibigay mo. Salamat at hindi nagre-reset ang pagmamahal mo kapag nag-slip ako. Amen.',
    },
  },
};

const FAITH: Record<FreedomLang, Record<FreedomSlug, FaithSet>> = {
  en: EN,
  tl: TL,
  fr: FAITH_FR,
  de: FAITH_DE,
  es: FAITH_ES,
  ko: FAITH_KO,
};

/** The three words of hope of one path in one language. */
export const faithSet = (lang: FreedomLang, slug: FreedomSlug): FaithSet =>
  FAITH[lang][slug];
