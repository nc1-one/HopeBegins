import type { FreedomPathContent } from '../types';

export const OVERTHINKING_TL: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'Paano tumigil sa overthinking: libreng plano | HopeBegins',
  metaDescription:
    'Libreng 21-araw na path para tumigil sa overthinking. Ilang minuto kada araw: maikling kuwento, CBT practice na ita-tap, at maliit na mission palabas sa loop.',
  keywords: [
    'paano tumigil sa overthinking',
    'overthinking',
    'overthinking sa gabi',
    'hindi makatulog sa kakaisip',
    'paano tumigil mag-alala',
    'sobrang pag-iisip',
    'overthinking tagalog',
  ],
  intro: [
    'Para ito sa mga panahong ayaw bumitaw ng isip mo: paulit-ulit mong binabalikan ang isang usapan, o iniisip ang lahat ng puwedeng pumalpak bukas. Kapag nag-o-overthink ka, parang inaayos mo ang problema. Kadalasan, napupuyat at napapagod ka lang.',
    'Mga limang minuto lang kada araw: isang eksena sa kuwento ni Paolo, isang maikling idea mula sa CBT, isang practice na ita-tap mo, at isang maliit na mission para sa araw mo. Binibilang ng daily check-in ang mga araw na nakalabas ka sa loop. Sa day 21, magiging sarili mong plano ang mga pinili mo. Na-miss ang isang araw? Ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
  hero: {
    name: 'Paolo',
    intro:
      '23 na si Paolo, fresh grad sa Davao na naghihintay ng tawag mula sa job interviews. Binabasa niya ulit ang chats niya para i-check ang tono, at nire-replay ang mga sagot niya sa interview nang 2 a.m. Ang gusto lang niya, makatulog nang buong gabi.',
  },
  marker: {
    ask: 'Nakalabas ka ba sa loop ngayon?',
    yes: 'Nakalabas ako sa loop ngayon',
    hard: 'Nanalo ang loop ngayon',
    yesReply:
      'Ang galing. Bawat beses na nakakalabas ka, mas madali mo nang mapapansin ang susunod na loop.',
    hardReply:
      'May mga araw talagang nananalo ang loop. Tandaan kung anong oras ka nito nahuli. Doon ka maghanda bukas. Ngayon mismo, lagyan ng "Napapansin kong iniisip ko na" ang unahan nito, tapos lumayo nang kaunti. Ganoon pa rin ang total mo.',
    count: {
      one: '{n} araw na nakalabas sa loop',
      many: '{n} araw na nakalabas sa loop',
    },
  },
  sos: {
    label: 'Na-stuck sa loop?',
    note: 'Lumayo nang kaunti sa iniisip, dalawang minuto lang',
    tool: 'unhook',
  },
  wins: {
    one: '{n} beses kang nakalabas sa loop',
    many: '{n} beses kang nakalabas sa loop',
  },
  kit: {
    reasons: 'Bakit ko ito ginagawa',
    loops: 'Mga paulit-ulit kong iniisip',
    times: 'Kailan nagsisimula ang loop',
    signs: 'Mga unang senyales na naglo-loop ako',
    swaps: 'Mga humihila sa akin palabas',
    words: 'Ang sinasabi ko sa sarili ko',
    setup: 'Paano ko inayos ang phone at gabi ko',
    people: 'Sino ang puwede kong kausapin',
  },
  help: {
    title: 'Kailan hihingi ng dagdag na tulong',
    text: [
      'Kausapin ang isang doktor o mental health professional kung may kasamang lungkot ang overthinking mo halos araw-araw nang dalawang linggo o higit pa, o kung ilang linggo nang hindi maayos ang tulog mo. Humingi rin ng tulong kung nakakatakot o ayaw tumigil ang mga iniisip mo, o kung napipigilan ka na nitong gawin ang trabaho, pag-aaral o mga gawain mo araw-araw.',
      'Malaki ang naitutulong ng therapy sa overthinking. Sa CBT kasama ang isang trained na professional, matututunan mo ang parehong klase ng skills na nasa path na ito, at may kasama kang tutulong na iakma ang mga ito sa buhay mo.',
      'Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa isang crisis line, o pumunta sa pinakamalapit na emergency room. Nasa page na ito ang number, at may handang makinig sa iyo.',
    ],
  },
  days: [
    {
      title: 'Ang loop',
      story:
        '2 a.m. na sa Davao, at gising pa rin si Paolo. Nire-replay niya ang isang sagot niya sa interview sa bangko kahapon: "Bakit ko pa sinabing I work best under pressure?" Binabalikan niya ulit, sigurado siyang konting isip pa, maaayos na rin. Makalipas ang isang oras, wala pa ring naaayos, at mahapdi na ang mga mata niya. Bandang alas-tres, nag-search siya ng "how to stop replaying things," nabasa ang kalahati ng isang article, tapos nakatulog nang nasa dibdib pa ang phone.',
      idea: [
        'Kapag nag-o-overthink ka, parang may inaayos ka, na para bang konting isip na lang at makukuha mo na ang sagot. Kadalasan, natatapos ang isang oras kung saan ito nagsimula, at mas pagod ka pa.',
        'Dalawa ang klase nito. Rumination ang pag-replay ng nakaraan, gaya ng nasabi mo o dapat sana ginawa mo. Worry naman ang pag-rehearse ng future at kung ano ang puwedeng pumalpak. Pareho silang paikot-ikot at walang napupuntahan. Para makalabas, makakatulong na alam mo kung anong mga topic ang laging binabalikan ng isip mo.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Saan pinakamadalas umikot ang isip mo? I-tap lahat ng tugma.',
        kit: 'loops',
        options: [
          'Mga sinabi o ginawa ko',
          'Mga pagkakamali ko',
          'Ano ang tingin ng iba sa akin',
          'Ang future',
          'Pera',
          'Mga relasyon',
          'Mga desisyon',
          'Kalusugan ko',
          'Trabaho o school',
        ],
      },
      mission:
        'Sa kahit anong pirasong papel, isulat ang isang bagay na pinakamadalas mong ni-replay ngayong araw. Kahit ilang salita lang.',
      carry:
        'Hulihin mo ang isip mo kapag nagsisimula na itong umikot ngayon. Iyon lang ang trabaho sa day one.',
    },
    {
      title: 'Kailan ito nagsisimula',
      story:
        'Binabantayan na ni Paolo kung kailan nagsisimula ang mga loop niya. Dumating ang una sa jeep pauwi, pagka-text niya ng thank you sa isang recruiter. Mukha ba akong atat? Nagsimula ang isa pa nang alas-diyes, pagkapatay niya ng ilaw. May mga nalampasan siya na naalala na lang niya mamaya. Pagdating ng gabi, anim na ang nakalista sa notes niya, at apat doon, pagkatapos mag-message o habang nakahiga.',
      idea: [
        'May sariling schedule ang mga loop. Sa marami, habang nakahiga sa kama at patay na ang ilaw. Sa iba, pagkatapos ng isang usapan, o sa biyahe pauwi.',
        'Kapag alam mo ang mga oras mo, puwede kang may handa na bago pa dumating ang loop. Iyan ang ihahanda natin sa mga susunod na araw.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Kailan kadalasang nagsisimula ang loop mo? I-tap lahat ng tugma.',
        kit: 'times',
        options: [
          'Habang nakahiga sa kama',
          'Pagkatapos makipag-usap sa iba',
          'Pagkatapos mag-send ng message',
          'Kapag mag-isa ako',
          'Habang nag-i-scroll',
          'Habang naliligo',
          'Sa biyahe',
          'Pagkatapos kong magkamali',
          'Kapag pagod ako',
        ],
      },
      mission:
        'Tuwing may loop na nagsisimula ngayong araw, isulat ang oras at kung nasaan ka.',
      carry:
        'Kapag nagsimula ang loop ngayon, tingnan ang oras. Malamang may sariling schedule ang mga loop mo.',
    },
    {
      title: 'Pangalanan ito',
      story:
        'Sa jeep papuntang Bankerohan market, nahuli ni Paolo ang hinlalaki niyang nag-i-scroll pataas para basahin ulit ang chat nila ng recruiter kahapon. Sinabi niya sa isip, "Ayan na naman ang loop." Medyo nakakatawa pakinggan. Ibinulsa niya ang phone. Dalawang stop lang ang lumipas, hawak na naman niya ito, at binasa pa rin niya ulit ang chat. Pagsapit ng gabi, apat na loop ang napangalanan niya sa tally. Dalawang beses niyang nabasa ulit ang chat.',
      idea: [
        'Parang masyadong simple para gumana ang pagpangalan sa loop. Kapag sinabi mo sa isip na "Ayan na naman ang loop," parang nakaapak ka na nang isang hakbang palabas sa iniisip. Ikaw na ang nagkukuwento tungkol dito, imbes na ikaw ang nasa loob nito.',
        'Kadalasan, hindi agad umaalis ang iniisip. Ang nakukuha mo, isa o dalawang segundo para pumili kung ano ang susunod mong gagawin, at may mga araw na sapat na iyon para ibaba ang phone.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pumili ng isang paraan para pangalanan ang loop ngayon.',
        options: [
          'Sabihin sa isip: "Ayan ang loop"',
          'Bigyan ng nickname ang lagi kong loop',
          'Pangalanan ang topic sa tatlong salita',
          'Huminga nang dahan-dahan pagkatapos itong pangalanan',
        ],
      },
      mission:
        'Bilangin sa papel ang mga loop na mapapangalanan mo ngayon, at tingnan ang total mamayang gabi.',
      carry:
        'Ayan na naman ang loop. Pangalanan ito, tapos balikan ang ginagawa mo.',
    },
    {
      title: 'May magagawa ba ako ngayon?',
      story:
        'Isinulat ni Paolo ang mga worry niya sa likod ng lumang resibo. Tatawag pa kaya ang bangko? Nakalimutan na ba siya ng logistics company? Sabi nila, magre-reply sila sa loob ng isang linggo, pero sampung araw na. Tinanong niya ang bawat worry kung may magagawa ba siya ngayong araw. Sa bangko, wala. Sa logistics company, meron. Nag-send siya ng maikli at magalang na email, tapos tinulungan ang mama niya sa pagluluto ng lunch.',
      idea: [
        'May mga worry na nakakatulong. Kung may exam ka sa Biyernes, puwedeng ang worry ang magtulak sa iyong mag-aral ngayong gabi. Sa ibang worry naman, wala kang puwedeng gawin, gaya ng ibig sabihin ng maikling reply ng kaibigan mo.',
        'Kaya paghiwalayin sila. Kung may magagawa ka, nagiging task ang worry, at gagawin mo ang task. Kung wala, itabi muna ito at ituloy ang araw mo.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Mag-isip ng isang worry. Alin ang pinakatugma dito?',
        options: [
          'Kaya kong gawan ng paraan ngayong araw',
          'Kaya kong gawan ng paraan sa ibang araw',
          'Wala ito sa kamay ko',
          'Hindi ko pa alam',
        ],
        replies: [
          'Puwede itong gawing task. Hanapin ang parte na kaya mong gawin sa sampung minuto, at gawin iyon ngayon.',
          'Ilagay ito sa calendar mo, may araw at oras. Hanggang doon, puwede itong maghintay.',
          'Ito ang pinakamahirap bitawan. Itabi muna, at ibuhos ang lakas mo sa bagay na kaya mong baguhin ngayon.',
          'Alamin kung kailan ka may mas malalaman, gaya ng petsa ng reply, at itabi muna ang worry hanggang sa araw na iyon.',
        ],
      },
      mission:
        'Piliin ang isang worry na may magagawa ka, at simulan ang unang parte nito bago mag-dinner.',
      carry:
        'Itanong nang isang beses: may magagawa ba ako dito ngayon? Kung oo, gawin. Kung wala, bitawan muna.',
    },
    {
      title: 'Lumayo nang kaunti sa iniisip',
      story:
        '"Pinalpak ko ang interview." Buong umaga itong sumusunod kay Paolo habang nagwawalis siya sa bakuran. Kapag kinokontra niya, lalo lang itong lumalakas. Kaya iba ang sinubukan niyang sabihin: "Napapansin kong iniisip ko na pinalpak ko ang interview." Weird pakinggan. Tumahimik ang iniisip nang ilang minuto, tapos bumalik, kaya inulit niya ang sinabi niya. Natapos niya ang bakuran. Pagdating ng lunch, limang beses na niya itong nasabi.',
      idea: [
        'May mga iniisip na kumakapit na parang kawit: "Napahiya ako." "Galit sila sa akin." Habang kinokontra mo sila, lalo silang kumakapit.',
        'Imbes na kontrahin, lagyan ito ng "Napapansin kong iniisip ko na" sa unahan. Parehong salita, pero ngayon, pinapanood mo na lang itong dumaan, parang jeep na hindi mo sasakyan. Puwedeng bumalik-balik pa ito. Ituloy mo pa rin ang araw mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Pumili ng iniisip na kumakapit sa iyo, at lumayo nang kaunti dito.',
      },
      mission:
        'Isulat sa papel ang pinakamakapit na iniisip mo ngayon, simula sa "Napapansin kong iniisip ko na", tapos tiklupin at itabi.',
      carry:
        'Kapag may iniisip na kumapit sa iyo ngayon, lagyan ito ng "Napapansin kong iniisip ko na" sa unahan.',
    },
    {
      title: 'May sariling oras ang worry',
      story:
        'Buong araw, tuwing may dumarating na worry, sinasabihan ito ni Paolo ng "Mamaya na," at nagsusulat siya ng isang salita sa notebook. Pagkatapos mag-dinner, nag-set siya ng 15-minute timer sa mesa at binasa ang listahan: bangko, email, pera, si Tito Ben sa Linggo. Hindi na niya maalala kung bakit parang urgent ang "email." Ang pera, urgent pa rin. Pagtunog ng timer, hindi pa siya tapos sa pera, pero isinara niya ang notebook at sinamahan ang papa niyang nanonood ng game.',
      idea: [
        'Bihirang gumana ang pagsabi sa sarili na tumigil mag-alala. Mas gumagana kapag binigyan mo ang worry ng appointment: 15 minuto sa parehong oras araw-araw, pagkatapos mag-dinner at malayo pa sa tulog.',
        'Sa maghapon, kapag may biglang worry, magsulat ng isang salita para dito at sabihing, "Mamaya na." Pagdating ng worry time, isa-isahin ang listahan. Pagtunog ng timer, tumigil na, kahit hindi ka pa tapos.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Itabi para sa worry time ang nasa isip mo, o simulan na ang worry time mo ngayon.',
      },
      mission:
        'Mag-set ng 15-minute timer para sa worry time mo ngayon, at tumigil pagtunog nito, kahit nasa gitna ka pa ng worry.',
      carry:
        'Kapag may dumating na worry ngayon, sabihin mo: mamaya na, sa worry time.',
    },
    {
      title: 'Labas muna sa isip',
      story:
        'Naghihintay si Paolo sa malamig na lobby sa Lanang para sa second interview sa logistics company na sumagot sa email niya. Paano kung tanungin nila ang grades niya? Pinilit niyang pangalanan ang mga nakikita niya, at hanggang orasan lang ang naabot niya, na nagsasabing labing-isang minuto pa. Tapos, balik na naman siya sa grades. Nagsimula ulit siya sa orasan. Pangatlong subok na niya nang tawagin siya ng receptionist.',
      idea: [
        'Nasa nakaraan o nasa future ang overthinking. Ang mata at tainga mo, sa ngayon lang nakakapag-report. Kapag pinilit mong pangalanan ang nasa harap mo, mas kaunti ang natitirang puwang para sa replay.',
        'Malamang babalik ka sa loop sa kalagitnaan. Kapag nangyari iyon, magsimula ulit sa huling bagay na napangalanan mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt: 'Gamitin ang limang senses mo para bumalik sa kung nasaan ka.',
      },
      mission:
        'Sa susunod mong biyahe o pila ngayon, pangalanan ang tatlong bagay na nakikita mo at dalawang naririnig mo.',
      carry:
        'Kapag naiipit ka sa isip mo, tumingin sa paligid at pangalanan ang tatlong bagay na nakikita mo.',
    },
    {
      title: 'Totoo ba?',
      story:
        'Wala pa ring balita mula sa bangko. Pagsapit ng gabi, may isang iniisip na sumisigaw: "Wala talagang tatanggap sa akin." Sinubukan ni Paolo na tingnan ito gaya ng gagawin ng isang patas na kaibigan. Tatlong interview na siya ngayong buwan, at apat na buwan bago nakahanap ng trabaho ang classmate niyang si Jenny. Isinulat niya, "Mabagal, pero may tumatawag pa rin sa akin." Medyo naniniwala na siya, hindi pa buo. Binasa niya ito nang dalawang beses at pinatay ang ilaw.',
      idea: [
        'Madalas, tumatakbo ang loop sa mga iniisip na parang totoo pero hindi pa nasusuri. "Sinira ko ang lahat." "Iniisip nilang nakakainis ako." Thinking traps ang tawag dito, gaya ng biglang pag-conclude o pag-expect agad ng pinakamasama.',
        'Para suriin ang isa, ilista kung ano ang sumusuporta dito at ano ang hindi, na parang kaibigan mo ang nagsabi nito tungkol sa sarili niya. Tapos, sumulat ng bersyong tugma sa dalawang listahan. Hanapin ang bersyong kaya mong paniwalaan, kahit kaunti.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Piliin ang pinakamaingay na iniisip mo ngayon at suriin kung gaano ito katotoo.',
      },
      mission:
        'Sa lunch mamaya, isulat ang isang fact na hindi tugma sa pinakamaingay mong iniisip.',
      carry:
        'Kahit parang totoo ang iniisip, suriin pa rin. Itanong: ano ang sasabihin ko sa isang kaibigan?',
    },
    {
      title: 'Kumilos imbes na mag-analyze',
      story:
        'Isang oras nang binabago ni Paolo ang unang linya ng resume niya, at mukhang version two lang ang version six. Isinara niya ang laptop at inayos ang trangka ng gate na ilang linggo nang ipinapaayos ng mama niya. Dalawang turnilyo at sampung minuto lang. Pagbalik niya sa upuan, hindi pa rin siya makapili, kaya version two na lang, kasi iyon ang nauna, at ni-save niya ang file.',
      idea: [
        'Bihirang makalabas sa loop sa dagdag na pag-iisip. Puwedeng makatulong ang paghuhugas ng pinggan o ang pag-send ng email na iyon, kasi kailangang mapunta muna sa mga kamay mo ang atensyon mo.',
        'Pumili ng isang bagay na matatapos mo sa mga sampung minuto. Madalas, lumiliit ang kinatatakutang gawain kapag nasimulan mo na, at kahit hindi, at least hugas na ang pinggan.',
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt:
          'Pumili ng isang maliit na bagay at gawin ito, imbes na isipin pa.',
      },
      mission:
        'Bago mag-dinner, ayusin o tapusin ang isang maliit na bagay sa bahay na matagal mo nang ipinagpapaliban.',
      carry:
        'Kapag nahuli mo ang sarili mong nag-a-analyze, gumawa ng isang maliit na bagay gamit ang mga kamay mo.',
    },
    {
      title: 'Good enough na desisyon',
      story:
        'Sa carinderia malapit sa terminal, nakatitig si Paolo sa mga kaldero habang humahaba ang pila sa likod niya. Kadalasan, sampung minuto siya rito, at nagsisisi pa rin siya sa pinili niya. Ngayon, nagbilang siya hanggang sampu sa isip, at sinabing "adobo" pagdating ng walo. Sa kalagitnaan ng pagkain, naisip niyang sana tilapia na lang. Inubos pa rin niya ang adobo. Bukas, Sunday lunch kina Lola, at laging nagtatanong si Tito Ben tungkol sa trabaho.',
      idea: [
        'Dahil sa overthinking, puwedeng umabot ng kalahating oras ang pagpili ng kakainin. Parang maingat ang pagkumpara sa bawat option. Pero sa maliliit na pagpili, halos pare-pareho lang naman ang mga option, kaya dagdag stress lang ang sobrang pagkumpara.',
        'Bigyan ng limit ang maliliit na desisyon, gaya ng dalawang minuto o pagbilang hanggang sampu, at tigilan na ang pag-check kapag nakapili ka na. Minsan, mas pangit ang mapipili mo. Sa lunch, ang kapalit lang noon ay isang so-so na lunch.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang maliit na desisyon na gagawin mo nang mabilis ngayon.',
        options: [
          'Mag-reply sa isang message nang walang rewrite',
          'Pumili ng isusuot sa loob ng isang minuto',
          'Pumili ng papanoorin at huwag nang magpalit',
          'Bilhin na ang item, o hayaan na lang',
          'Sumagot ng oo o hindi sa isang lakad',
        ],
      },
      mission:
        'Sa susunod mong kain, pumili ng kakainin bago ka makabilang ng sampu.',
      carry:
        'Sa maliliit na pagpili, sapat na ang dalawang minuto. Pumili, tapos hayaan na.',
    },
    {
      title: 'Mas maliit ang spotlight',
      story:
        'Sa Sunday lunch kina Lola, sumigaw si Tito Ben mula sa kabilang dulo ng mesa, "So, Paolo, working na?" Masyadong malakas ang tawa ni Paolo, tapos may binulong siyang "waiting po." Buong hapon niya itong nire-replay, sigurado siyang narinig ng buong mesa at iniisip nilang palpak siya. Pag-merienda, abala si Tito Ben sa pakikipagtalo kay Papa tungkol sa PBA, at ni minsan hindi tumingin kay Paolo. Nire-replay pa rin ito ni Paolo sa biyahe pauwi. Nang gabing iyon, nag-message siya sa kaibigan niyang si Kyle.',
      idea: [
        'Pagkatapos ng isang awkward na sandali, parang nakita ng lahat at maaalala ng lahat. Spotlight effect ang tawag dito ng mga psychologist. Abala ang karamihan sa sarili nilang mga alalahanin, at mas kaunti ang atensyon nila sa atin kaysa sa inaakala natin.',
        'Iyong sandaling paulit-ulit mong nire-replay, malamang kupas na iyon sa kausap mo, kahit sariwa pa sa iyo.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Alin dito ang paulit-ulit mong nire-replay? I-tap ito.',
        options: [
          'May awkward akong nasabi',
          'Message na hindi pa nila sinasagot',
          'Pagkakamali sa trabaho o school',
          'Ang itsura ko',
          'Mukhang may naiinis sa akin',
        ],
        replies: [
          'Kadalasan, wala na sa isip nila ang awkward na linya pagdating ng susunod na topic. Ikaw na lang ang nagre-replay.',
          'Kapag seen pero walang reply, madalas busy lang sila o naubusan ng data. Kung importante, puwede kang mag-follow up bukas, isang beses.',
          'Kung sino man ang nakakita ng pagkakamali, malamang marami na siyang nakitang ganoon. Mas matagal mo itong maaalala kaysa sa kanya.',
          'Abala ang karamihan sa pag-check ng sarili nilang itsura, kaya malamang hindi na nila napansin ang ikinabahala mo sa itsura mo.',
          'Malamang galing sa sarili nilang araw ang mood nila. Kung bothered ka pa rin, tanungin mo sila nang diretso.',
        ],
      },
      mission:
        'Sa susunod mong kain kasama ang iba, bilangin kung ilang beses napunta sa iyo ang usapan.',
      carry:
        'Mas kaunti ang iniisip ng iba tungkol sa iyo kaysa sa kinakatakutan mo. Bitawan ang replay kapag nahuli mo ito.',
    },
    {
      title: 'Mga screen na nagpapalala ng loop',
      story:
        'Alas-otso, nag-message si Paolo kay Kyle tungkol sa isang job lead. Seen, walang reply. Pagdating ng hatinggabi, mga sampung beses na niyang nabasa ulit ang chat, at tatlong follow-up na ang tinype at binura niya. Sigurado siyang sawa na sa kanya si Kyle. Lampas alas-dos na nang bitawan niya ang phone. Kinaumagahan, pumili siya ng dalawang babaguhin: sa kusina na magcha-charge ang phone, at bawal na ang pagbabasa ulit ng chats.',
      idea: [
        'Ang daling gatungan ng loop kapag hawak mo ang phone. Binabasa mo ulit ang lumang chat para i-check ang tono mo, o nagse-search ka ng sintomas nang hatinggabi. Akala mo mapapakalma ka nito, pero kadalasan, lalo lang nitong pinapalala ang worry.',
        'Mas gumagana ang pag-ayos ng setup ng phone mo kaysa umasa sa willpower nang 1 a.m. Pumili ng isa o dalawang pagbabago na talagang kaya mong panindigan ngayong linggo.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Piliin ang mga pagbabagong susubukan mo ngayong linggo.',
        kit: 'setup',
        options: [
          'Sa labas ng kuwarto nagcha-charge ang phone',
          'Walang pagbabasa ulit ng lumang chats',
          'Walang pag-check kung online ang isang tao',
          'Naka-mute ang isang maingay na group chat',
          'Isang beses lang kada araw ang balita',
          'Walang pagse-search ng sintomas',
          'Isang oras na walang screen bago matulog',
          'Naka-off ang notifications sa gabi',
        ],
      },
      mission:
        'Maghanap ng saksakan sa labas ng kuwarto mo, o sa kabilang dulo nito, at doon iwan ang phone mo mamayang gabi.',
      carry:
        'Bago magbasa ulit o mag-search, huminto at itanong: mapapakalma ba nito ang worry, o gagatungan lang?',
    },
    {
      title: 'Ilabas muna ang iniisip bago matulog',
      story:
        'Bago iwan ang phone na naka-charge sa kusina, isinulat ni Paolo ang nasa isip niya: si Kyle, ang bangko. Kapag may dumating na iniisip sa dilim, sinasabi niya, "Nasa listahan ka na." Gumana iyon nang dalawang beses. Sa pangatlo, gising pa rin siya nang matagal, at nakatulog na lang siya lampas ala-una. Kinaumagahan, nag-reply na si Kyle: "Sorry bai, nakatulog ako agad. Basketball mamaya?"',
      idea: [
        'Sa gabi lumalakas ang mga loop. Tahimik ang bahay, at pinapalaki ng pagod na utak ang bawat worry, mas malaki pa kaysa sa itsura nito pagdating ng almusal.',
        'Isang minuto bago matulog, gawing isa o dalawang salita ang bawat worry, kahit sa isang tap lang. Kapag nakasulat na ito, mas kaunti ang dahilan para paulit-ulit itong isipin sa dilim para lang hindi makalimutan.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          'Ngayong gabi, pangalanan ang nasa isip mo para makapaghintay ito hanggang umaga.',
      },
      mission:
        'Maglagay ng ballpen at papel sa tabi ng kama mo. Kapag may dumating na worry sa gabi, magsulat ng isang salita at humiga ulit.',
      carry:
        'Mas malaki ang itsura ng worry sa gabi. Isulat ang salita, at harapin ito sa umaga.',
    },
    {
      title: 'Mga bagay na nakakalibang sa iyo',
      story:
        'Pagkatapos mag-basketball kasama si Kyle sa barangay court, hinugot ni Paolo ang luma niyang gitara sa ilalim ng kama. Hindi pa ito nagagamit mula noong thesis season. In-tune niya ito at kinapa ang chords ng isang kanta noong college, sablay-sablay pa. Mahapdi ang mga daliri niya. Isang oras ang lumipas bago niya naisipang tingnan ang phone. Isinandal niya ang gitara sa pader sa tabi ng kama.',
      idea: [
        'Kailangan ng loop ang atensyon mo para tumakbo. Kapag buo ang atensyon mo sa isang bagay, gaya ng pagluluto o pag-aayos ng sira, mas kaunti ang natitira para sa loop. Pinakamaganda ang mga gumagamit ng kamay mo.',
        'Isipin ang huling beses na nalibang ka nang husto at hindi mo namalayan ang oras. Kung ano man ang ginagawa mo noon, isama mo sa listahan para sa susunod na magsimula ang loop.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang nakakalibang sa iyo nang husto na tumatahimik ang loop? I-tap lahat ng tugma.',
        kit: 'swaps',
        options: [
          'Pagluluto',
          'Pagtugtog o pagkanta',
          'Pagdo-drawing o pagsusulat',
          'Paglalaro ng game',
          'Sports',
          'Pag-aayos ng isang bagay',
          'Pagtatanim',
          'Pagbabasa',
          'Paglalakad kasama ang isang tao',
        ],
      },
      mission:
        'Maglaan ng 20 minuto ngayon sa isang bagay na nakakalibang sa iyo, habang nasa ibang kuwarto ang phone mo.',
      carry:
        'Kapag nagsimula ang loop, gumawa ng bagay na aabala sa kamay o isip mo.',
    },
    {
      title: 'Mas mabait na boses',
      story:
        'May email mula sa bangko: "We regret to inform you." Agad na nagsalita ang dating boses: "Siyempre naman. Ano bang mali sa iyo?" Sinubukan ni Paolo ang linyang pinili niya kaninang umaga: "Nakayanan ko na ang mahihirap na bagay dati." Dahan-dahan niya itong sinabi, dalawang beses. Hindi pa ito parang totoo. Nag-gitara siya nang kaunti, tapos binasa ulit ang email, na hindi rin nakatulong. Sa Huwebes, final interview na niya sa logistics company.',
      idea: [
        'Mukhang tanong ang "Bakit hindi ko ito matigilang isipin?" Pero kapag nasa loop ka, para itong pangalawang worry na ipinatong sa una. Mas nakakatulong ang kalmadong linya, iyong klase ng sasabihin ng kaibigan para pakalmahin ka.',
        'Pumili ng mga linyang talagang sasabihin mo. Mas madaling maalala ang maiikli kapag abala ang isip mo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Piliin ang mga linyang gusto mong marinig kapag nagsisimula ang loop.',
        kit: 'words',
        options: [
          'Hindi ito maaayos ng kakaisip',
          'Puwede itong maghintay hanggang worry time',
          'Okay na ang good enough',
          'Hindi ko pa iyan alam, at okay lang iyon',
          'Hindi facts ang mga iniisip ko',
          'Balik sa nasa harap ko',
          'Nakayanan ko na ang mahihirap na bagay dati',
        ],
      },
      mission:
        'Isulat ngayon ang paborito mong linya sa maliit na papel, at isingit ito sa wallet mo.',
      carry:
        'Kapag nagsimula ang loop ngayon, sabihin sa sarili ang isa sa mga linya mo, dahan-dahan.',
    },
    {
      title: 'Baka oo, baka hindi',
      story:
        'Sa tingin ni Paolo, maayos ang final interview. Sa jeep pauwi, nagsimula ang mga what-if: paano kung iba ang piliin nila, paano kung napasobra ang daldal niya? Sinagot ni Paolo ang bawat isa ng "Baka oo, baka hindi." Gumana ito sa ilan. Nang gabing iyon, hindi niya binuksan ang email niya, at tinulungan ang mama niya sa pagbabalot ng lumpia para sa birthday ng kapitbahay. Isang beses niyang chineck ang email bago matulog. Wala pa.',
      idea: [
        'Madalas, kasiguraduhan ang hinahanap ng overthinking: na okay ang exam mo, na hindi nagtatampo ang kaibigan mo. Pero karamihan sa buhay, hindi masisiguro, kaya walang katapusan ang paghahanap.',
        'Kapag sinagot mo ang isang what-if ng "baka oo, baka hindi," sadya mong iniiwang bukas ang tanong. Parang bitin ito. Ang kagustuhang tapusin ito ang nagpapatakbo sa loop, kaya ang masanay sa bitin na pakiramdam na iyon ang practice.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang paraan para masanay ngayon na walang kasiguraduhan.',
        options: [
          'Sagutin ang isang what-if ng "baka oo, baka hindi"',
          'Hayaang walang sagot ang isang tanong ngayon',
          'Huwag munang i-search ang isang tanong',
          'Gumawa ng plano nang walang backup plan',
          'Pagtiwalaan ang desisyong nagawa ko na',
        ],
      },
      mission:
        'Isara ang email at chats mo nang isang oras mamayang gabi, at gumawa ng isang bagay gamit ang mga kamay mo.',
      carry:
        'Kapag may dumating na what-if, sagutin: baka oo, baka hindi. Tapos bumalik sa araw mo.',
    },
    {
      title: 'Ikuwento, isang beses lang',
      story:
        'Inalok ng logistics company si Paolo ng trabaho. Mas mababa ang sweldo kaysa sa inaasahan niya, at dalawampung minuto ang opisina mula sa bahay. May parte sa kanya na gustong mag-research muna nang dalawang linggo. Pero nag-video call siya kay Ate Bea sa Cebu, at ikinuwento ang lahat. Sinabi ni Ate Bea ang totoo niyang opinyon. Tatlong beses nagtanong si Paolo ng "Pero sigurado ka ba?" bago sinabi ni Ate Bea, "Pao, sinagot ko na iyan." Nagpasalamat siya, tapos nagbasa pa rin ng dalawa pang review.',
      idea: [
        'Puwedeng lumiit ang worry kapag sinabi mo ito nang malakas sa taong pinagkakatiwalaan mo. Kapag narinig mo ito sa sarili mong boses, at narinig mo ang pananaw nila, bumabalik ito sa totoong laki nito.',
        'Ang catch ay ang paulit-ulit na pagtatanong ng parehong bagay. Ilang minuto lang ang ginhawa sa bawat sagot, tapos bumabalik ang duda at magtatanong ka ulit. Sabihin ito nang isang beses, at tanggapin na ang sagot nila.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Sino ang puwede mong kausapin kapag bumibigat ang worry? I-tap lahat ng tugma.',
        kit: 'people',
        options: [
          'Isang kaibigan',
          'Isang kapamilya',
          'Ang partner ko',
          'Isang mentor o leader na pinagkakatiwalaan ko',
          'Isang counselor',
          'Isang HopeBegins e-coach',
        ],
      },
      mission:
        'Ikuwento ngayon ang isang worry sa taong pinagkakatiwalaan mo, at isang beses mo lang itanong ang tanong mo.',
      carry: 'Isang beses magtanong, at hayaang sapat na ang sagot nila.',
    },
    {
      title: 'Puwedeng magkamali',
      story:
        'Binigyan ni Paolo ang sarili ng isang araw para magdesisyon, wala nang forums o reviews. Pagsapit ng gabi, isinulat niya ang oo niya sa HR, binasa nang isang beses, at ni-send. Tapos, nakita niya ang "Thnak you" sa huling linya. Nag-type siya ng correction at sorry, binura pareho, at kumain na lang. Kinaumagahan, nag-reply ang HR ng start date at isang smiley.',
      idea: [
        'Magkasama ang perfectionism at overthinking. Kung dapat perfect ang bawat message at desisyon, paulit-ulit itong iche-check ng isip mo. Sobrang taas ng standard, kaya parang walang natatapos.',
        'Sadyang hayaang hindi perfect ang maliliit na bagay, i-send o i-post mo pa rin, tapos tingnan kung ano ang mangyayari. Kadalasan, wala. Pagkalipas ng ilang ulit, parang sapat na ang isang beses na pag-check.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pumili ng isang maliit na hindi perfect na gagawin mo ngayon.',
        options: [
          'Mag-post ng photo nang walang retake',
          'Sadyang iwanang hindi tapos ang isang maliit na bagay',
          'Magtanong sa trabaho o school',
          'I-share ang idea bago pa ito maging perfect',
          'Tawanan ang isang maliit na pagkakamali',
        ],
      },
      mission:
        'Mag-send ngayon ng isang message o email pagkatapos itong basahin nang isang beses lang, at huwag na itong buksan ulit.',
      carry:
        'Isang basa lang, tapos i-send. Gawin ito kahit sa isang bagay lang ngayon.',
    },
    {
      title: 'Ano ang gagawin mo sa oras?',
      story:
        'Sa birthday ni Lola, nagtanong ulit si Tito Ben tungkol sa trabaho, at ngayon, may sagot na si Paolo. Pagkatapos kumain, umupo siya sa tabi ni Lola habang ikinukuwento nito, siguro pang-sampung beses na, kung paano niya nakilala si Lolo sa isang fiesta sa Digos. Pinakinggan niya ang buong kuwento nang hindi dinudukot ang phone. Nang gabing iyon, isinulat niya sa isang card kung bakit niya ito ginagawa. "Makatulog" ang una.',
      idea: [
        'Subukang bilangin ang mga oras na kinuha sa iyo ng loop ngayong linggo, nakahiga pero gising, o nagbabasa ulit ng chats. Ano ang gagawin mo kung maibabalik sa iyo kahit kalahati noon?',
        'Isulat ang sagot mo. Sa masamang gabi, mas madaling sundin ang "Gusto kong makatulog" kaysa sa "Dapat tumigil na ako sa overthinking."',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Bakit mo gustong makalabas sa mga loop? I-tap lahat ng tugma.',
        kit: 'reasons',
        options: [
          'Para makatulog nang mas maayos',
          'Para maging present sa mga mahal ko',
          'Para matapos ang mga dapat gawin',
          'Para ma-enjoy ang free time ko',
          'Para hindi na mabigat ang loob ko',
          'Para mas mabilis magdesisyon',
          'Para maging mas mabait sa sarili ko',
        ],
      },
      mission:
        'Ilagay ang pinakamahalaga mong dahilan sa isang card, sa tabi ng pinagcha-chargan ng phone mo sa gabi.',
      carry:
        'Kapag hinihila ka ng loop ngayon, alalahanin kung para saan mo gustong mabawi ang oras.',
    },
    {
      title: 'Mga unang senyales',
      story:
        'Dalawang araw bago ang first day niya, nahuli ni Paolo ang sarili nang alas-kuwatro ng hapon, pang-apat na beses nang binabasa ang email ng HR, naninigas ang panga. Dalawang beses na rin niyang na-search ang "what to wear first day office." Isinara niya ang browser at idinagdag ang "first day" sa listahan niya para sa worry time. Pagdating ng worry time, napagpasyahan niyang ang blue polo na lang, at pinlantsa niya ito.',
      idea: [
        'Unti-unting lumalakas ang loop. Puwedeng magsimula ito sa pagbabasa ulit ng isang message, tapos makalipas ang isang oras, nire-replay mo na ang buong linggo. Mas madaling lumabas sa unang ilang minuto.',
        'May mga senyales na ginagawa mo, gaya ng pag-check ulit. May mga nasa katawan mo, gaya ng naninigas na panga. Piliin ang mga kadalasang unang lumalabas sa iyo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang senyales na nagsisimula na ang loop? I-tap lahat ng tugma.',
        kit: 'signs',
        options: [
          'Binabasa ko ulit ang mga message',
          'Nire-replay ko ang isang usapan sa isip ko',
          'Hindi ako makatulog',
          'Tinatanong ko ulit ang parehong tanong',
          'Paulit-ulit akong nagche-check',
          'Ipinagpapaliban ko ang mga desisyon',
          'Naninigas ang panga o balikat ko',
          'Nag-i-scroll pero walang talagang nakikita',
        ],
      },
      mission:
        'Pag-lunch at pag-dinner ngayon, huminto nang sampung segundo at i-check kung may unang senyales ka na.',
      carry:
        'Kapag may nakita kang unang senyales ngayon, lumabas na sa loop habang maliit pa ito.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Gabi bago ang first day niya, ginawa ni Paolo ang worry time niya pagkatapos mag-dinner, at iniwan ang phone na naka-charge sa kusina. Alas-onse, nagsimula ang isang loop: paano kung malaman nilang wala akong alam? Pinangalanan niya ito at sinagot ng "Baka oo, baka hindi." Dalawang beses itong bumalik. Sa pangalawa, bumangon siya para uminom ng tubig at binasa ang linyang nasa wallet niya. Nakatulog siya lampas hatinggabi na, naka-set ang alarm nang alas-sais.',
      idea: [
        'Nag-o-overthink pa rin si Paolo, at may mga gabing matatalo pa rin siya. Ang meron siya ngayon, ilang puwedeng gawin kapag nagsimula ito, gaya ng pagpangalan sa loop o pagtabi nito para sa worry time.',
        'Nabuo ang plano mo sa ibaba mula sa mga pinili mo. Kapag bumalik ang loop, buksan ito at subukan ang unang tugma. Kung nakalimutan mo kung paano gumagana ang isang tool, puwede mong buksan ulit ang kahit alin sa 21 araw.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong nabuo mo mula sa mga pinili mo sa loob ng 21 araw.',
      },
      mission:
        'Kopyahin sa papel ang mga linya sa plano mo na kakailanganin mo nang 2 a.m., at idikit ito malapit sa kama mo.',
      carry:
        'Kapag nagsimula ang susunod na loop, buksan ang plano mo at subukan ang unang nakalista.',
    },
  ],
};
