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
    'Para ito sa mga panahong ayaw bumitaw ng isip mo: paulit-ulit mong binabalikan ang isang usapan, binabasa ulit ang isang chat, o iniisip ang lahat ng puwedeng pumalpak bukas. Kapag nag-o-overthink ka, parang inaayos mo ang problema. Kadalasan, napupuyat at napapagod ka lang.',
    'Mga limang minuto lang kada araw: isang eksena sa kuwento ni Paolo, isang maikling idea mula sa CBT, isang practice na ita-tap mo, at isang maliit na mission para sa araw mo. Binibilang ng daily check-in ang mga araw na nakalabas ka sa loop. Sa day 21, magiging sarili mong plano ang mga pinili mo. Na-miss ang isang araw? Ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
  hero: {
    name: 'Paolo',
    intro:
      '23 na si Paolo, fresh grad sa Davao na naghihintay ng tawag mula sa job interviews. Binabasa niya ulit ang chats niya para i-check ang tono, nire-replay ang bawat sagot sa interview nang 2 a.m., at isang oras bago makapili ng o-orderin. Gusto lang niyang makatulog at tumigil sa kakaisip.',
  },
  marker: {
    ask: 'Nakalabas ka ba sa loop ngayon?',
    yes: 'Nakalabas ako sa loop ngayon',
    hard: 'Nanalo ang loop ngayon',
    yesReply:
      'Ang galing. Bawat beses na nakakalabas ka, mas madali mo nang mapapansin ang susunod na loop.',
    hardReply:
      'May mga araw talagang nananalo ang loop. Impormasyon ang mahirap na araw: ipinapakita nito kung kailan pinakamalakas ang loop. Ngayon mismo, lagyan ng "Napapansin kong iniisip ko na" ang unahan ng iniisip mo, tapos lumayo nang kaunti. Ganoon pa rin ang total mo.',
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
        '2 a.m. na sa Davao, at gising pa rin si Paolo. Nire-replay niya ang isang sagot niya sa interview sa bangko kahapon: "Bakit ko pa sinabing I work best under pressure?" Binabalikan niya ulit, sigurado siyang konting isip pa, maaayos na rin. Umuugong ang electric fan. Makalipas ang isang oras, wala pa ring naaayos, at mahapdi na ang mga mata niya. Sa unang pagkakataon, pinangalanan niya ito: loop ito, at gusto na niyang lumabas.',
      idea: [
        'Kapag nag-o-overthink ka, parang may inaayos ka. Paulit-ulit mo itong binabalikan, akala mo konting isip pa at makukuha mo na ang sagot. Makalipas ang isang oras, nasa simula ka pa rin.',
        'Dalawa ang klase nito. Rumination ang pag-replay ng nakaraan: ang sinabi mo, ang dapat sana ginawa mo. Worry naman ang pag-rehearse ng future: paano kung pumalpak. Pareho silang paikot-ikot at walang napupuntahan. Ang mapansin ang loop ang unang hakbang palabas.',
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
        'Mamayang gabi bago matulog, isulat sa papel ang isang bagay na pinakamadalas umikot sa isip mo ngayong araw.',
      carry:
        'Ngayong araw, pansinin kapag nagsisimula nang umikot ang isip mo. Sapat na muna ang mapansin ito.',
    },
    {
      title: 'Kailan ito nagsisimula',
      story:
        'Binabantayan na ni Paolo kung kailan nagsisimula ang mga loop niya. Dumating ang una sa jeep pauwi, pagka-send niya ng thank-you text sa isang recruiter. Mukha ba akong atat? Nagsimula ang isa pa nang alas-diyes, pagkapatay niya ng ilaw. Kita na niya ang pattern: pagkatapos mag-message, at sa kama. Ngayong alam na niya kung kailan sila dumarating, hindi na siya gaanong nagugulat.',
      idea: [
        'Madalas, sa parehong oras dumarating ang mga loop. Sa marami, habang nakahiga sa kama at patay na ang ilaw. Sa iba, pagkatapos ng isang usapan, sa biyahe, o kapag mag-isa at hawak ang phone.',
        'Kapag alam mo ang mga oras mo, may head start ka. Inaasahan mo na ang loop at may handa ka nang gagawin. Sa mga susunod na araw, bubuuin mo ang planong iyon.',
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
        'Bantayan ang mga oras ng loop mo ngayon. Kapag dumating ang isa, alam mo na kung ano ito.',
    },
    {
      title: 'Pangalanan ito',
      story:
        'Sa jeep papuntang Bankerohan market, nahuli ni Paolo ang hinlalaki niyang nag-i-scroll pataas para basahin ulit ang chat nila ng recruiter kahapon. Sumikip ang dibdib niya. Sinabi niya sa isip, "Ayan na naman ang loop." Medyo nakakatawa pakinggan. Nandoon pa rin ang hila, pero ngayon, siya na ang nanonood dito. Ibinulsa niya ang phone at pinanood na lang ang traffic. Pagsapit ng gabi, apat na loop na ang napangalanan niya.',
      idea: [
        'Kapag nasa loop ka, parang ang iniisip na iyon na ang buong mundo. Kapag pinangalanan mo ito, medyo nagbabago iyon. Sa isang tahimik na "Ayan na naman ang loop," ikaw na ang nakakapansin sa iniisip, imbes na ikaw ang naiipit dito.',
        'Puwedeng manatili pa nang kaunti ang iniisip. Pero kapag pinangalanan mo ito, nagkakaroon ka ng maliit na puwang, at sa puwang na iyon, makakapili ka kung ano ang susunod mong gagawin.',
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
        'Isinulat ni Paolo ang mga worry niya sa likod ng lumang resibo. "Tatawag pa kaya ang bangko?" "Bastos ba ang dating ng email ko?" "Paano kung walang tumanggap sa akin?" Tinanong niya ang bawat isa: may magagawa ba ako ngayon? Isa lang ang nakakuha ng oo. Sabi ng isang logistics company, magre-reply sila sa loob ng isang linggo, pero sampung araw na. Nag-send siya ng maikli at magalang na email, tapos tinulungan ang mama niya sa pagluluto ng lunch.',
      idea: [
        'May mga worry na nakakatulong. Kung may exam ka sa Biyernes, puwedeng ang worry ang magtulak sa iyong mag-aral ngayong gabi. Sa ibang worry naman, wala kang puwedeng gawin, gaya ng ibig sabihin ng maikling reply ng kaibigan mo.',
        'Paghiwalayin sila. Ang worry na may magagawa ka, gawin mong isang hakbang, at gawin ito. Ang worry na wala kang magagawa, itabi muna, at bumalik ka sa araw mo.',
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
          'Kung ganoon, pumili ng pinakamaliit na hakbang na kaya mo, at gawin ito ngayong araw.',
          'Isulat ito kasama ang araw at oras, at hayaan muna itong maghintay hanggang doon.',
          'Sanayin ang sarili na hayaan ito, at ibuhos ang lakas mo kung saan may magagawa ka.',
          'Magdesisyon kung kailan ka may mas malalaman, at itabi muna ang worry hanggang doon.',
        ],
      },
      mission:
        'Kunin ang isang worry na may magagawa ka, at gawin ang pinakamaliit nitong hakbang bago mag-dinner.',
      carry:
        'Itanong nang isang beses: may magagawa ba ako dito ngayon? Kung oo, gawin. Kung wala, bitawan muna.',
    },
    {
      title: 'Lumayo nang kaunti sa iniisip',
      story:
        '"Pinalpak ko ang interview." Buong umaga itong sumusunod kay Paolo, habang nagwawalis siya sa bakuran at nagpapakain sa aso. Kapag kinokontra niya, lalo lang itong lumalakas. Kaya may sinubukan siyang bago: "Napapansin kong iniisip ko na pinalpak ko ang interview." Weird pakinggan sa una, tapos gumaan. Nandoon pa rin ang iniisip, pero parang radyo na lang ito ng kapitbahay sa background. Tinapos niya ang pagwawalis.',
      idea: [
        'May mga iniisip na kumakapit na parang kawit: "Napahiya ako." "Galit sila sa akin." Habang kinokontra mo sila, lalo silang kumakapit.',
        'Subukang pansinin ang iniisip bilang iniisip lang, gaya ng pagpansin mo sa dumaraang jeep. Lagyan ito ng "Napapansin kong iniisip ko na" sa unahan. Nagbibigay iyon ng kaunting espasyo. Puwedeng manatili ang iniisip habang tuloy ang araw mo.',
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
        'Ngayong araw, kapag may iniisip na kumapit sa iyo, pansinin ito bilang iniisip at ituloy ang araw mo.',
    },
    {
      title: 'May sariling oras ang worry',
      story:
        'Buong araw, tuwing may dumarating na worry, sinasabihan ito ni Paolo ng "Mamaya na," at nagsusulat siya ng isang salita sa notebook. Pagkatapos mag-dinner, umupo siya sa mesa at nag-set ng timer nang 15 minuto. Binasa niya ang listahan: bangko, email, pera, ang itatanong ni Tito Ben sa Linggo. Mas maliit na ang kalahati. Pagtunog ng timer, isinara niya ang notebook at sinamahan ang papa niyang nanonood ng game sa TV.',
      idea: [
        'Bihirang gumana ang pagsabi sa sarili na tumigil mag-alala. Mas gumagana kapag binigyan mo ang worry ng sariling oras. Pumili ng 15 minuto sa parehong oras araw-araw, halimbawa pagkatapos mag-dinner at malayo pa sa tulog, at doon mo itabi ang mga worry mo.',
        'Kapag may biglang worry, pansinin ito at sabihing, "Mamaya na." Marami ang lumiliit na pagdating ng oras nila. May ilan pang naayos na nang kusa.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Itabi para sa worry time ang nasa isip mo, o simulan na ang worry time mo ngayon.',
      },
      mission:
        'Pagkatapos mag-dinner mamaya, mag-set ng timer nang 15 minuto, at doon lang ibuhos ang mga worry mo.',
      carry:
        'Kapag may dumating na worry ngayon, sabihin mo: mamaya na, sa worry time.',
    },
    {
      title: 'Labas muna sa isip',
      story:
        'Nakaupo si Paolo sa malamig na lobby sa Lanang, naghihintay ng second interview sa logistics company na sumagot sa email niya. Ang bilis ng takbo ng isip niya: paano kung tanungin nila ang grades ko? Ibinalik niya ang atensyon sa paligid. Nakita niya ang halaman sa paso, ang orasan, ang makintab na sapatos ng guard. Narinig niya ang ugong ng aircon. Ramdam niya ang folder sa ilalim ng hinlalaki niya. Bumagal ang paghinga niya. Tapos, may tumawag sa pangalan niya.',
      idea: [
        'Nakatira ang overthinking sa nakaraan o sa future. Ang senses mo, sa ngayon lang gumagana. Kapag pinansin mo ang nakikita, naririnig at nararamdaman mo ngayon mismo, lumuluwag ang kapit ng loop.',
        'Puwede mo itong gawin kahit saan: ang ugong ng electric fan, ang mga paa mo sa sahig, ang amoy ng sinaing. Mahirap i-replay ang kahapon habang abala ka sa pagpansin sa ngayon.',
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
        'Wala pa ring balita mula sa bangko. Pagsapit ng gabi, may isang iniisip na sumisigaw: "Wala talagang tatanggap sa akin." Tiningnan ni Paolo ang ebidensya gaya ng gagawin ng isang patas na kaibigan. Tatlong interview sa loob ng isang buwan. Second round sa logistics company, kahapon lang. Apat na buwan bago nakahanap ng trabaho ang classmate niyang si Jenny. Mas tahimik ang bagong iniisip, at kaya niya itong paniwalaan: "Mabagal, pero may tumatawag pa rin sa akin."',
      idea: [
        'Madalas, tumatakbo ang loop sa mga iniisip na parang totoo pero hindi pa nasusuri. "Sinira ko ang lahat." "Iniisip nilang nakakainis ako." Thinking traps ang tawag dito, gaya ng biglang pag-conclude o pag-expect agad ng pinakamasama.',
        'Kapag sinuri mo ang iniisip, tinitingnan mo ang ebidensya gaya ng gagawin ng isang patas na kaibigan. Hinahanap mo ang mas balanseng iniisip na kaya mong paniwalaan, kahit kaunti. Sa paglipas ng panahon, humihina ang dating iniisip.',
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
        'Isang oras nang binabago ni Paolo ang unang linya ng resume niya. Mukhang version two lang ang version six. Isinara niya ang laptop at inayos ang maluwag na trangka ng gate na ilang linggo nang ipinapaayos ng mama niya. Isang screwdriver, dalawang turnilyo, sampung minuto. Mas tahimik na ang isip niya. Pagbalik niya sa upuan, nakapili siya ng version sa loob ng isang minuto at ni-save ang file.',
      idea: [
        'Kapag naiipit ka sa isip mo, bihirang makatulong ang dagdag na pag-iisip. Ang pagkilos ang nakakatulong. Kapag may maliit kang ginawa, gaya ng paghuhugas ng pinggan o pag-send ng email na iyon, napupunta ang atensyon mo sa mga kamay mo.',
        'Nagbibigay din ng bagong impormasyon ang pagkilos. Ang gawaing ayaw mong harapin, madalas lumiliit kapag nasimulan mo na. Pumili ng isang bagay na matatapos mo sa sampung minuto, at hayaang ang paggawa ang pumutol sa loop.',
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
        'Sa carinderia malapit sa terminal, nakatitig si Paolo sa mga kaldero: adobo, monggo, pinakbet, pritong tilapia. Naghihintay ang server. May pila na sa likod niya. Kadalasan, sampung minuto siya rito, at nagsisisi pa rin siya sa pinili niya. Ngayon, nagbilang lang siya hanggang sampu. Adobo, isang rice. Umupo siya. Masarap. Bukas, Sunday lunch kina Lola, at laging nagtatanong si Tito Ben tungkol sa trabaho.',
      idea: [
        'Dahil sa overthinking, puwedeng umabot ng kalahating oras ang pagpili ng kakainin. Parang maingat ang pagkumpara sa bawat option. Pero lampas sa isang punto, dagdag stress na lang ito, at sa maliliit na pagpili, halos pare-pareho lang naman ang mga option.',
        'Bigyan ng limit ang maliliit na desisyon, gaya ng dalawang minuto o pagbilang hanggang sampu. Pumili, tapos tigilan na ang pag-check. Totoong desisyon din ang good enough, at naitatabi nito ang lakas mo para sa mas mahahalagang desisyon.',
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
        'Sa Sunday lunch kina Lola, sumigaw si Tito Ben mula sa kabilang dulo ng mesa, "So, Paolo, working na?" Masyadong malakas ang tawa ni Paolo, tapos may binulong siyang "waiting po." Buong hapon niya itong nire-replay. Sa isip niya, narinig ng lahat, at iniisip ng lahat na palpak siya. Tapos, pag-merienda, nakita niyang abalang-abala si Tito Ben sa pakikipagtalo kay Papa tungkol sa PBA. Walang nag-iisip sa sagot ni Paolo. Nang gabing iyon, nag-message siya sa kaibigan niyang si Kyle.',
      idea: [
        'Pagkatapos ng isang awkward na sandali, parang nakita at naaalala ito ng lahat. Spotlight effect ang tawag dito ng mga psychologist. Abala ang mga tao sa sarili nilang mga alalahanin, at mas kaunti ang napapansin nila tungkol sa atin kaysa sa inaakala natin.',
        'Iyong sandaling paulit-ulit mong nire-replay? Malamang nakalimutan na iyon ng kausap mo. Kapag alam mo ito, mas madaling bitawan ang replay.',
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
          'Halos hindi napapansin ng karamihan ang isang awkward na linya, at malamang naka-move on na sila.',
          'Kadalasan, mas may kinalaman ang mabagal na reply sa busy nilang araw kaysa sa iyo.',
          'Mas kaunti ang napapansin ng iba sa mga pagkakamali mo kaysa sa napapansin mo, at lahat naman nagkakamali.',
          'Abala ang karamihan sa pag-iisip tungkol sa sarili nilang itsura, kaya malamang hindi nila napansin ang napansin mo.',
          'Malamang galing sa sarili nilang araw ang mood nila, at kung bothered ka pa rin, puwede mo silang tanungin nang maayos.',
        ],
      },
      mission:
        'Sa susunod mong kain kasama ang iba, pansinin kung ano ang pinag-uusapan nila, at gaano kadalas ikaw ang topic.',
      carry:
        'Mas kaunti ang iniisip ng iba tungkol sa iyo kaysa sa kinakatakutan mo. Puwede mo nang bitawan ang replay.',
    },
    {
      title: 'Mga screen na nagpapalala ng loop',
      story:
        'Alas-otso, nag-message si Paolo kay Kyle tungkol sa isang job lead. Seen. Walang reply. Pagdating ng hatinggabi, mga sampung beses na niyang nabasa ulit ang chat. Chineck niya kung online si Kyle. Tatlong follow-up ang tinype niya, tapos binura rin. Sigurado siyang sawa na sa kanya si Kyle. Lampas alas-dos na nang bitawan niya ang phone. Kinaumagahan, pagod siya, pero hindi niya pinagalitan ang sarili. May ipinakita sa kanya ang gabing iyon: ginagatungan ng phone niya ang loop na ito. Pumili siya ng dalawang babaguhin.',
      idea: [
        'Magaling ang phone sa paggatong ng loop. Binabasa mo ulit ang lumang chat para i-check ang tono mo. Nagse-search ka ng sintomas nang hatinggabi. Chine-check mo kung online ang isang tao. Akala mo mapapakalma ka ng bawat isa, pero lalo lang nitong ginagatungan ang worry.',
        'May maliliit na pagbabago sa phone mo na puwedeng pumigil sa loop bago pa ito magsimula. Pumili ng isa o dalawa na kaya mong gawin ngayong linggo.',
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
        'Mamayang alas-diyes, i-charge ang phone sa labas ng kuwarto, o sa kabilang dulo ng kuwarto, hanggang umaga.',
      carry:
        'Bago magbasa ulit o mag-search, huminto at itanong: mapapakalma ba nito ang worry, o gagatungan lang?',
    },
    {
      title: 'Ilabas muna ang iniisip bago matulog',
      story:
        'Nang gabing iyon, bago iwan ang phone na naka-charge sa kusina, pinangalanan ni Paolo ang nasa isip niya: si Kyle, ang bangko, ang pakiramdam na naiiwan na siya. Ngayong may pangalan na sila, mas maliit na silang tingnan. Kapag may dumating na iniisip sa dilim, sinasabi niya, "Nasa listahan ka na." Nakatulog siya bago mag-hatinggabi, unang beses sa loob ng ilang linggo. Kinaumagahan, nag-reply na si Kyle: "Sorry bai, nakatulog ako agad. Basketball mamaya?"',
      idea: [
        'Sa gabi lumalakas ang mga loop. Tahimik ang bahay, walang nakakaabala sa iyo, at pinapalaki ng pagod na utak ang bawat worry.',
        'Bago matulog, maglaan ng isang minuto para pangalanan ang nasa isip mo. Kapag pinangalanan mo ang worry, kahit sa isang tap lang, nalalaman ng utak mo na hindi ito makakalimutan. Tapos puwede na itong maghintay hanggang umaga, kapag nakapagpahinga ka na.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          'Ngayong gabi, pangalanan ang nasa isip mo para makapaghintay ito hanggang umaga.',
      },
      mission:
        'Maglagay ng ballpen at papel sa tabi ng kama mo mamayang gabi. Kapag may dumating na worry, magsulat ng isang salita, tapos magpahinga.',
      carry:
        'Mas malaki ang itsura ng worry sa gabi. Pangalanan ito, itabi, at harapin sa umaga.',
    },
    {
      title: 'Mga bagay na nakakalibang sa iyo',
      story:
        'Pagkatapos mag-basketball kasama si Kyle sa barangay court, hinugot ni Paolo ang luma niyang gitara sa ilalim ng kama. Hindi pa ito nagagamit mula noong thesis season. Dahan-dahan niya itong in-tune at hinanap ang chords ng isang kanta noong college. Mahapdi ang mga daliri niya. Lumipas ang isang oras nang hindi niya namamalayan. Pag-angat niya ng tingin, napansin niyang ni minsan hindi niya naisip ang bangko. Iniwan niya ang gitara sa labas, kung saan makikita niya ito.',
      idea: [
        'Kailangan ng isip mo ng mas magandang mapupuntahan. Kapag buo ang atensyon mo sa isang gawain, gaya ng pagluluto, sports o pag-aayos ng isang bagay, halos walang puwang na natitira para sa loop. Pinakamaganda ang mga gumagamit ng kamay mo, katawan mo o focus mo.',
        'Isipin ang mga pagkakataong nalibang ka nang husto at hindi mo namalayan ang oras. Iyon ang mga daan mo palabas. Maghanda ng ilan para kapag nagsimula ang loop.',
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
        'May email mula sa bangko: "We regret to inform you." Agad na nagsalita ang dating boses: "Siyempre naman. Ano bang mali sa iyo?" Huminto si Paolo at sinubukan ang linyang pinili niya kaninang umaga: "Nakayanan ko na ang mahihirap na bagay dati." Dahan-dahan niya itong sinabi, dalawang beses. Masakit pa rin, at hinayaan niya. Tapos, kinuha niya ang gitara. Sa Huwebes, final interview na niya sa logistics company.',
      idea: [
        'Mahalaga kung paano mo kinakausap ang sarili mo kapag nasa loop ka. Kapag sinabi mong "Bakit hindi ko ito matigilang isipin?", may dagdag ka lang na worry sa ibabaw ng una. Mas gumagana ang kalmado at mabait na linya, gaya ng isang mabuting kaibigan na nagpapakalma sa iyo.',
        'Pumili ng mga linyang talagang masasabi mo sa sarili mo. Mas maganda ang maiikli, dahil bumabalik ang mga ito sa iyo kahit abala ang isip mo.',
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
        'Sa tingin ni Paolo, maayos ang final interview. Sa jeep pauwi, nagsimula ang mga what-if. Paano kung iba ang piliin nila? Paano kung napasobra ang daldal niya? Pareho ang sagot ni Paolo sa bawat isa: "Baka oo, baka hindi." Nang gabing iyon, hindi niya binuksan ang email niya, at tinulungan ang mama niya sa pagbabalot ng lumpia para sa birthday ng kapitbahay. Hinayaan niyang walang sagot ang tanong. Kinaumagahan, nag-ring ang phone niya.',
      idea: [
        'Madalas, kasiguraduhan ang hinahanap ng overthinking. Gusto mong malaman nang sigurado na okay ang exam mo, na hindi nagtatampo ang kaibigan mo. Pero karamihan sa buhay, hindi masisiguro, kaya walang katapusan ang paghahanap.',
        'Kapag sinagot mo ang isang what-if ng "baka oo, baka hindi," nagpa-practice kang mamuhay nang hindi alam ang lahat. Bawat beses na hinayaan mong walang sagot ang isang tanong, medyo dumadali ito, at nababawasan ang gatong ng loop.',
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
        'Inalok ng logistics company si Paolo ng trabaho. Medyo mas mababa ang sweldo kaysa sa inaasahan niya, at dalawampung minuto ang opisina mula sa bahay. May parte sa kanya na gustong mag-research muna nang dalawang linggo. Pero nag-video call siya kay Ate Bea sa Cebu, at ikinuwento ang lahat, isang beses lang. Nakinig si Ate Bea at sinabi ang totoo niyang opinyon. Nang pangatlong beses na siyang magtatanong ng "Pero sigurado ka ba?", nahuli niya ang sarili, natawa, at nagpasalamat.',
      idea: [
        'Puwedeng lumiit ang worry kapag sinabi mo ito nang malakas sa taong pinagkakatiwalaan mo. Kapag narinig mo ito sa sarili mong boses, at narinig mo ang pananaw nila, bumabalik ito sa totoong laki nito.',
        'Pero may catch. Kapag paulit-ulit mong itinatanong ang parehong bagay, lalong lumalakas ang loop. Ilang minuto lang ang ginhawa, tapos bumabalik ang duda. Ikuwento ito nang isang beses, makinig, at tanggapin na ang sagot nila.',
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
        'Ikuwento ngayon ang isang worry sa taong pinagkakatiwalaan mo. Sabihin ito nang isang beses, tapos tanggapin na ang sagot nila.',
      carry:
        'Sabihin nang isang beses, pakinggan sila, at hayaang sapat na ang sagot nila.',
    },
    {
      title: 'Puwedeng magkamali',
      story:
        'Binigyan ni Paolo ang sarili ng isang araw para magdesisyon, wala nang forums o reviews. Tinimbang niya ang mahalaga: ang trabaho, ang biyahe, ang opinyon ni Ate Bea. Pagsapit ng gabi, isinulat niya ang oo niya sa HR, binasa nang isang beses, at ni-send. Tapos, may nakita siyang typo. Bumalik ang dating urge: mag-send ng correction, mag-sorry. Hinayaan niya. Nag-reply ang HR ng start date at isang smiley. Walang bumanggit sa typo.',
      idea: [
        'Magkasama ang perfectionism at overthinking. Kung dapat perfect ang bawat message at desisyon, paulit-ulit itong iche-check ng isip mo. Sobrang taas ng standard, kaya parang walang natatapos.',
        'Practice ang daan palabas. Sadyang hayaang hindi perfect ang maliliit na bagay, at tingnan kung ano ang mangyayari. Kadalasan, walang masamang nangyayari, at natututunan ng isip mo na safe ang good enough.',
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
        'Mas mabuti ang tapos kaysa perfect. Hayaang good enough ang isang bagay ngayon.',
    },
    {
      title: 'Ano ang gagawin mo sa oras?',
      story:
        'Sa birthday ni Lola, nagtanong ulit si Tito Ben tungkol sa trabaho. Ngayon, natawa si Paolo at ikinuwento ang bago niyang trabaho. Pagkatapos kumain, umupo siya sa tabi ni Lola at pinakinggan ang buong kuwento kung paano niya nakilala si Lolo. Buo ang atensyon niya, nakikinig lang. Nang gabing iyon, inisip niya kung gaano karami ang nawala sa kanya dahil sa mga loop. Sumulat siya ng tatlong dahilan sa isang card.',
      idea: [
        'Isipin ang mga oras na napupunta sa loop bawat linggo: nakahiga pero gising, nagbabasa ulit ng chats, iniisip ang mga what-if. Ngayon, isipin na makukuha mo ulit ang ilan sa oras na iyon. Ano ang gagawin mo dito?',
        'Kapag alam mo kung bakit mo ito ginagawa, tuloy ka kahit sa mahihirap na araw. Kapag hinihila ka ng loop, alalahanin ang "Gusto kong makatulog" o "Gusto kong present ako para sa pamilya ko." Doon mo makikitang sulit ang paglabas.',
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
          'Para gumaan ang pakiramdam ko',
          'Para mas mabilis magdesisyon',
          'Para maging mas mabait sa sarili ko',
        ],
      },
      mission:
        'Isulat ang pinakamahalaga mong dahilan sa isang card mamayang gabi, at ilagay ito sa tabi ng charger ng phone mo.',
      carry:
        'Dalhin mo ang dahilan mo ngayon. Dahil dito, sulit ang hirap ng paglabas sa loop.',
    },
    {
      title: 'Mga unang senyales',
      story:
        'Dalawang araw bago ang first day niya, nahuli ni Paolo ang sarili nang alas-kuwatro ng hapon. Pang-apat na beses na niyang binabasa ang email ng HR, naninigas ang panga, at nagse-search ng "what to wear first day office." Three weeks ago, 2 a.m. na sana bago niya ito napansin. Ngayon, maaga niyang napansin. Isinara niya ang browser, idinagdag ang "first day" sa listahan para sa worry time, at pinlantsa ang polo niya.',
      idea: [
        'Bihirang todo agad ang loop. Unti-unti itong lumalakas. Una, binabasa mo ulit ang isang message, tapos naninigas ang balikat mo, tapos lampas hatinggabi na at gising ka pa rin. Kapag nahuli mo ang mga unang senyales, mas madaling lumabas.',
        'Iba-iba ang senyales ng bawat tao. May mga bagay na ginagawa mo, gaya ng pag-check ulit. May mga nasa katawan mo, gaya ng naninigas na panga. Piliin ang mga kadalasang una mong napapansin.',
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
        'Kapag may napansin kang unang senyales ngayon, lumabas na sa loop habang maliit pa ito.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Gabi bago ang first day niya, ginawa ni Paolo ang worry time niya pagkatapos mag-dinner, tumugtog ng dalawang kanta, at iniwan ang phone na naka-charge sa kusina. Alas-onse, nagsimula ang isang loop: paano kung malaman nilang wala akong alam? Napansin niya ito, pinangalanan, at sinagot ng "Baka oo, baka hindi." Dumarating pa rin ang mga loop, pero mas mabilis na siyang nakakalabas. May mahahabang gabi pa rin. Ngayong gabi, bago mag-hatinggabi, tulog na siya.',
      idea: [
        'Balikan ang nakaraang tatlong linggo. Natutunan mong mapansin ang mga loop mo, pangalanan ang mga ito, suriin ang mga ito, bigyan ng sariling oras ang worry, at ibalik ang sarili mo sa ngayon. Ang dami mong na-practice.',
        'Darating pa rin minsan ang mga loop. Ganoon talaga ang abalang isip. Ngayon, alam mo na kung paano lumabas. Panatilihing malapit ang plano mo, at balikan ang kahit anong araw kapag kailangan mo.',
      ],
      practice: {
        kind: 'plan',
        prompt: 'Ito ang planong nabuo mo mula sa mga pinili mo. Itabi mo ito.',
      },
      mission:
        'Kopyahin sa papel ang tatlong linya mula sa plano mo mamayang gabi, at idikit ito kung saan mo makikita tuwing umaga.',
      carry:
        'Darating ang mga loop. Ngayon, alam mo na kung paano lumabas sa mga ito.',
    },
  ],
};
