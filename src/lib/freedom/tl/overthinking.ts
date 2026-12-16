import type { FreedomPathContent } from '../types';

export const OVERTHINKING_TL: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'Paano tumigil sa overthinking: libreng plano | HopeBegins',
  metaDescription:
    'Libreng 21-araw na path para tumigil sa overthinking. Ilang minuto kada araw: maikling idea, CBT practice na ita-tap, at maliit na mission palabas sa loop.',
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
    'Para sa iyo ito kung ayaw bumitaw ng isip mo, kung paulit-ulit mong nire-replay ang isang usapan habang nasa jeep pauwi, o kung nagsisimula ang mga what-if tungkol sa bukas pagkapatay mo ng ilaw. Kapag nag-o-overthink ka, parang inaayos mo ang problema. Kadalasan, napupuyat ka lang. Sa loob ng 21 araw, matututunan mong mahuli nang maaga ang loop at lumabas dito, at may sarili kang plano sa dulo, galing sa mga sagot mo.',
    'Mga limang minuto lang ang bawat araw. Nagsisimula ito sa isang linya tungkol sa sarili mong araw, tapos may isang maikling idea mula sa CBT, isang practice na ita-tap mo, at isang mission para mamaya. Binibilang ng daily check-in ang mga araw na nakalabas ka sa loop, at hindi bumababa ang total na iyon kahit kailan. Walang nare-reset kapag may na-miss kang araw o may gabing nanalo ang loop, at sa phone mo lang naka-save ang mga sagot mo.',
  ],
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
      opener:
        'Ano ang laman ng isip mo kapag patay na ang ilaw at nakataob na ang phone? Para sa iba, usapan kaninang hapon, at sa iba naman, bayarin bago mag-sweldo. Ngayon, papangalanan mo ang mga topic na laging binabalikan ng isip mo.',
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
      opener:
        'Puwedeng magsimula ang replay pagka-send mo ng message, o kapag tahimik na ang bahay at electric fan na lang ang naririnig mo. Ngayong araw, babantayan mo kung kailan nagsisimula ang mga loop mo, at isusulat mo ito.',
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
      opener:
        'Kapag kusang nag-i-scroll pataas ang hinlalaki mo para basahin ulit ang chat kahapon, bago mo pa napagdesisyunan, nagsimula na ang loop. I-practice mo ngayon na hulihin ang moment na iyon at bigyan ito ng pangalan.',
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
      opener:
        'May mga worry na sumasama sa iyo buong linggo, mula sa commute sa umaga hanggang sa dinner. May magagawa ka ba talaga tungkol sa mga iyon ngayong araw? Iyan ang gagamitin mo para paghiwalayin sila, tapos kikilos ka sa mga sinagot mo ng oo.',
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
      opener:
        'Minsan, sinusundan ka ng iniisip na tulad ng "Sablay ako kanina" mula almusal hanggang lunch, paulit-ulit habang ginagawa mo ang iba pa. Susubukan mo ngayon ang isang maikling linya para marinig mo ito nang hindi ka nito hinihila.',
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
      opener:
        'Hindi tinitingnan ng worry kung tamang oras ba. Sumusulpot ito sa gitna ng klase, o habang nagbibilang ka ng sukli sa sari-sari store. Bibigyan mo ito ngayon ng sarili nitong oras, at sasanayin mong sabihan itong maghintay muna.',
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
      opener:
        'Sa isang mahabang paghihintay, gaano katagal ka talagang nandoon mismo? Sa pila sa clinic o habang stuck sa traffic, madalas nasa ibang lugar ang isip natin, nagre-replay o nagre-rehearse. Ngayon, gagamitin mo ang senses mo para bumalik kung nasaan ka talaga.',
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
      opener:
        '"Lagi na lang akong palpak." "Hindi ko na maaayos ang buhay ko." Sa gabi, parang facts ang tunog ng mga ganitong iniisip. Ngayon, iche-check mo ang pinakamaingay sa mga ito laban sa mga talagang alam mo.',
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
      opener:
        'Kayang ubusin ng pag-reword sa iisang linya ang isang buong oras, tapos mukhang second draft lang din pala ang sixth draft mo. Kapag nahuli mo iyan ngayon, isara mo ang laptop at bigyan ang mga kamay mo ng trabahong sampung minuto lang.',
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
      opener:
        'Kapag nasa harap ka ng carinderia at humahaba ang pila sa likod mo, parang desisyong pagsisisihan mo ang bawat kaldero. Ngayong araw, lalagyan mo ng time limit ang maliliit na desisyon, at paninindigan mo ang napili mo.',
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
      opener:
        'Kung tinanong ka ng tito mo sa Sunday lunch kung may trabaho ka na, at napalakas ang tawa mo, puwedeng buong hapon mo iyong i-replay. Ngayon, aalamin mo kung gaano talaga kalaki ang atensyon ng ibang tao sa iyo.',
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
      opener:
        'Ang naka-seen na message, puwedeng mauwi sa sampung beses na pagbasa ulit ng chat bago maghatinggabi, at ilang follow-up na tinype mo tapos binura. Aayusin mo ngayon ang setup ng phone mo para mas mahirap mangyari iyon.',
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
      opener:
        'Kung nakahiga ka sa dilim at paulit-ulit mong iniisip ang bukas para walang makalimutan, trabaho ng notebook ang ginagawa ng isip mo. Mamayang gabi, ipapasa mo ang trabahong iyon sa isang note.',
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
      opener:
        'May bagay ba na kaya mong gawin nang ilang oras nang hindi man lang tumitingin sa phone, gaya ng pag-gitara o pickup game sa barangay court? Ilista mo kung ano ang mga nakakalibang sa iyo nang ganoon, para handa ka na pagsimula ng susunod na loop.',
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
      opener:
        'Paano mo kinakausap ang sarili mo pagkatapos ng rejection email, o ng pagkakamali sa trabaho? Sa marami, biglang nagiging harsh ang boses sa loob ng ulo nila. Pipili ka ngayon ng mga linyang mas gusto mong marinig.',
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
      opener:
        'Pagkatapos ng interview o ng medical test, puwedeng mapuno ng what-if ang buong gabi mo habang naghihintay. Ngayon, ipa-practice mo ang isang maikling sagot sa mga what-if na hindi sinusubukang tapusin ang mga ito.',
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
      opener:
        '"Pero sigurado ka ba?" Kung tatlong beses mo nang naitanong iyan sa ate mo o sa best friend mo tungkol sa iisang desisyon, aalamin mo ngayon kung sino ang puwede mong kausapin, at ipa-practice mong magtanong nang isang beses lang.',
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
      opener:
        'Malaki ang nauubos na oras kapag apat na beses mong binabasa ang message bago i-send, tapos binubuksan mo pa ulit para maghanap ng typo. Ngayon, ipa-practice mong ituring na tapos ang isang maliit na bagay kahit hindi pa ito perfect.',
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
      opener:
        'Higit pa sa tulog ang kinukuha ng overthinking. Puwede nitong kunin ang buong Sunday lunch sa bahay ng lola mo, nandoon ka pero nasa ibang lugar ang kalahati ng isip mo. Sa araw na ito, papangalanan mo kung para saan mo gustong mabawi ang oras na iyon.',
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
      opener:
        'Bago pa lamunin ng loop ang isip mo, puwedeng naninigas na ang panga mo, o pangatlong beses mo nang binubuksan ang parehong email. Hahanapin mo ngayon ang mga senyales na kadalasang unang lumalabas sa iyo.',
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
      opener:
        'Sa gabing pagod ka o may hinihintay kang balita, puwede pa ring magsimula ang loop nang 2 a.m. Sa loob ng 20 araw, pumili ka ng mga nakakatulong sa iyo para makalabas. Ngayon, magiging isang plano ang mga pinili mo, na puwede mong buksan kapag nangyari iyon.',
      idea: [
        'Malamang mag-o-overthink ka pa rin minsan, at may mga gabing mananalo pa rin ang loop. Ang meron ka na ngayon, ilang puwedeng gawin kapag nagsimula ito, gaya ng pagpangalan sa loop o pagtabi nito para sa worry time.',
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
