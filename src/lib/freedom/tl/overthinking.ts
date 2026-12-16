import type { FreedomPathContent } from '../types';

export const OVERTHINKING_TL: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'Paano tumigil sa overthinking: libreng plano | HopeBegins',
  metaDescription:
    'Libreng 21-araw na plano para tumigil sa overthinking. Ilang minuto lang kada araw ng CBT practice na ita-tap mo sa phone, para makalabas sa kakaisip.',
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
    'Para ito sa mga panahong ayaw bumitaw ng isip mo: paulit-ulit mong binabalikan ang isang usapan, ang isang pagkakamali, o lahat ng puwedeng pumalpak bukas. Kapag nag-o-overthink ka, parang inaayos mo ang problema. Kadalasan, napupuyat at napapagod ka lang.',
    'Mga limang minuto lang ang bawat isa sa 21 araw: isang maikling idea mula sa CBT, isang practice na ita-tap mo, at isang linya na dadalhin mo sa araw mo. Sa day 21, magiging sarili mong plano ang mga pinili mo. Na-miss ang isang araw? Ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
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
      idea: [
        'Kapag nag-o-overthink ka, parang may inaayos ka. Paulit-ulit mo itong binabalikan, akala mo konting isip pa at makukuha mo na ang sagot. Tapos lumipas na ang isang oras, at nasa simula ka pa rin.',
        'Kadalasan, dalawa ang klase nito. Ang rumination ay pag-replay sa nakaraan: ang sinabi mo, ang dapat sana ginawa mo. Ang worry ay pag-rehearse ng future: paano kung pumalpak. Pareho silang paikot-ikot at walang pinupuntahan. Ang mapansin ang loop ang unang hakbang palabas.',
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
      carry:
        'Ngayong araw, pansinin kapag nagsisimula nang umikot ang isip mo. Sapat na muna ang mapansin ito.',
    },
    {
      title: 'Kailan ito nagsisimula',
      idea: [
        'Madalas, sa parehong oras dumarating ang mga loop. Sa marami, habang nakahiga sa kama at patay na ang ilaw. Sa iba, pagkatapos ng isang usapan, sa mahabang biyahe pauwi, o kapag mag-isa at hawak ang phone.',
        'Kapag alam mo ang mga oras mo, may head start ka. Imbes na mabigla, inaasahan mo na ang loop at may handa ka nang gagawin. Sa mga susunod na araw, bubuuin mo ang planong iyon.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Kailan kadalasang nagsisimula ang loop mo? I-tap lahat ng tugma.',
        kit: 'times',
        options: [
          'Habang nakahiga sa kama',
          'Pagkatapos makipag-usap sa iba',
          'Kapag mag-isa ako',
          'Habang nag-i-scroll',
          'Habang naliligo',
          'Sa biyahe',
          'Pagkatapos kong magkamali',
          'Kapag pagod ako',
        ],
      },
      carry:
        'Bantayan ang mga oras ng loop mo ngayon. Kapag dumating ang isa, alam mo na kung ano ito.',
    },
    {
      title: 'Pangalanan ito',
      idea: [
        'Kapag nasa loop ka, parang ang iniisip na iyon na ang buong mundo. Kapag pinangalanan mo ito, medyo nagbabago iyon. Sa isang tahimik na "Ayan na naman ang loop," ikaw na ang nakakapansin sa iniisip, imbes na ikaw ang naiipit dito.',
        'Labeling ang tawag dito ng mga therapist. Puwedeng manatili pa nang kaunti ang iniisip. Kapag pinangalanan mo ito, nagkakaroon ka ng maliit na puwang, at sa puwang na iyon, makakapili ka kung ano ang susunod mong gagawin.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang susubukan ngayon, tapos i-tick kapag tapos na.',
        options: [
          'Sabihin sa isip ko: "Ayan ang loop"',
          'Pangalanan ang topic sa tatlong salita',
          'Kamay sa dibdib, tapos huminga nang isang beses',
          'Bilangin ang mga loop na mapapansin ko ngayon',
        ],
      },
      carry:
        'Ayan na naman ang loop. Pangalanan ito, tapos balikan ang ginagawa mo.',
    },
    {
      title: 'May magagawa ba ako ngayon?',
      idea: [
        'May mga worry na nakakatulong. Kung may exam ka sa Biyernes, puwedeng ang worry pa ang magtulak sa iyong mag-aral ngayong gabi. May magagawa ka sa problemang iyon. Sa ibang worry naman, wala kang puwedeng gawin: ano ang ibig sabihin ng maikling reply ng kaibigan mo, o ano ang puwedeng mangyari sa susunod na taon.',
        'Nakakatulong na paghiwalayin ang dalawa. Ang worry na may magagawa ka, gawin mong isang hakbang. Sa worry na wala kang magagawa, iba ang sagot: hayaan muna ito, at bumalik sa araw mo.',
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
      carry:
        'Itanong nang isang beses: may magagawa ba ako dito ngayon? Kung oo, gawin. Kung wala, bitawan muna.',
    },
    {
      title: 'Lumayo nang kaunti sa iniisip',
      idea: [
        'May mga iniisip na kumakapit na parang kawit: "Napahiya ako." "Galit sila sa akin." Habang kinokontra mo sila, lalo silang kumakapit.',
        'May ibang paraan. Puwede mong mapansin ang iniisip bilang iniisip lang, gaya ng pagpansin mo sa dumaraang jeep sa kalsada. Kapag nilagyan mo ito ng "Napapansin kong iniisip ko na" sa unahan, may kaunting distansya sa pagitan mo at ng mga salita. Puwedeng manatili ang iniisip habang tuloy ang araw mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Pumili ng iniisip na kumakapit sa iyo, at lumayo nang kaunti dito.',
      },
      carry:
        'Ngayong araw, kapag may iniisip na kumapit sa iyo, pansinin ito bilang iniisip at ituloy ang araw mo.',
    },
    {
      title: 'May sariling oras ang worry',
      idea: [
        'Bihirang gumana ang pagsabi sa sarili na tumigil mag-alala. Mas gumagana kapag binigyan mo ang worry ng sariling oras. Pumili ng 15 minuto sa parehong oras araw-araw, halimbawa pagkatapos ng merienda, at doon mo muna itabi ang mga worry mo.',
        'Kapag may biglang worry sa gitna ng araw, pansinin ito at sabihing, "Mamaya na." Marami sa mga worry ang lumiliit na pagdating ng oras nila. May ilan pang naayos na nang kusa.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Itabi para sa worry time ang nasa isip mo, o simulan na ang worry time mo ngayon.',
      },
      carry:
        'Kapag may dumating na worry ngayon, sabihin mo: mamaya na, sa worry time.',
    },
    {
      title: 'Labas muna sa isip',
      idea: [
        'Nakatira ang overthinking sa nakaraan o sa future. Ang senses mo, sa ngayon lang gumagana. Kapag pinansin mo ang nakikita, naririnig at nararamdaman mo ngayon mismo, lumuluwag ang kapit ng loop.',
        'Kaya nakakatulong ang grounding. Pansinin ang ilang bagay sa paligid mo: ang ugong ng electric fan, ang mga paa mo sa sahig, ang amoy ng sinaing. Mahirap i-replay ang kahapon habang abala ka sa pagpansin sa ngayon.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt: 'Gamitin ang limang senses mo para bumalik sa kung nasaan ka.',
      },
      carry:
        'Kapag naiipit ka sa isip mo, tumingin sa paligid at pangalanan ang tatlong bagay na nakikita mo.',
    },
    {
      title: 'Totoo ba?',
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
      carry:
        'Kahit parang totoo ang iniisip, suriin pa rin. Itanong: ano ang sasabihin ko sa isang kaibigan?',
    },
    {
      title: 'Kumilos imbes na mag-analyze',
      idea: [
        'Kapag naiipit ka sa isip mo, bihirang makatulong ang dagdag na pag-iisip. Ang pagkilos ang nakakatulong. Kapag may maliit kang ginawa, gaya ng paghuhugas ng pinggan o pag-send ng email na iyon, napupunta ang atensyon mo sa mga kamay mo at sa ngayon.',
        'Nagbibigay din ng bagong impormasyon ang pagkilos. Ang gawaing ayaw mong harapin, madalas lumiliit kapag nasimulan mo na. Pumili ng isang bagay na matatapos mo sa sampung minuto, at hayaang ang paggawa ang pumutol sa loop.',
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt:
          'Pumili ng isang maliit na bagay at gawin ito, imbes na isipin pa.',
      },
      carry:
        'Kapag nahuli mo ang sarili mong nag-a-analyze, gumawa ng isang maliit na bagay gamit ang mga kamay mo.',
    },
    {
      title: 'Good enough na desisyon',
      idea: [
        'Dahil sa overthinking, puwedeng umabot ng kalahating oras ang pagpili ng kakainin. Parang maingat ang pagkumpara sa bawat option. Pero lampas sa isang punto, dagdag stress na lang ito, at sa maliliit na pagpili, halos pare-pareho lang naman ang mga option.',
        'Subukang bigyan ng dalawang minutong limit ang maliliit na desisyon. Pumili, tapos tigilan na ang pag-check. Totoong desisyon din ang "puwede na," at naitatabi nito ang lakas mo para sa mas mahahalagang desisyon.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang maliit na desisyon na gagawin mo nang mabilis ngayon.',
        options: [
          'Pumili ng kakainin sa loob ng dalawang minuto',
          'Mag-reply sa isang message nang walang rewrite',
          'Pumili ng papanoorin at huwag nang magpalit',
          'Bilhin na ang item, o hayaan na lang',
          'Sumagot ng oo o hindi sa isang lakad ngayon',
        ],
      },
      carry:
        'Sa maliliit na pagpili, sapat na ang dalawang minuto. Pumili, tapos hayaan na.',
    },
    {
      title: 'Mas maliit ang spotlight',
      idea: [
        'Pagkatapos ng isang awkward na sandali, parang nakita at naaalala ito ng lahat. Spotlight effect ang tawag dito ng mga psychologist. Sa totoong buhay, abala ang mga tao sa sarili nilang mga alalahanin, at mas kaunti ang napapansin at naaalala nila tungkol sa atin kaysa sa inaakala natin.',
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
      carry:
        'Mas kaunti ang iniisip ng iba tungkol sa iyo kaysa sa kinakatakutan mo. Puwede mo nang bitawan ang replay.',
    },
    {
      title: 'Mga screen na nagpapalala ng loop',
      idea: [
        'Magaling ang phone sa pagpapalala ng loop. Binabasa mo ulit ang lumang chat para i-check ang tono mo. Nagse-search ka ng sintomas nang hatinggabi. Nag-i-scroll ka sa balita hanggang sumikip ang dibdib mo. Sa bawat isa, akala mo mapapakalma ka. Pero kadalasan, lalo lang nitong ginagatungan ang worry.',
        'May maliliit na pagbabago sa setup ng phone mo na puwedeng pumigil sa loop bago pa ito magsimula. Pumili ng isa o dalawa na kaya mong gawin ngayong linggo.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Piliin ang mga pagbabagong susubukan mo ngayong linggo.',
        kit: 'setup',
        options: [
          'Sa labas ng kuwarto nagcha-charge ang phone',
          'Walang pagbabasa ulit ng lumang chats',
          'Naka-mute ang isang maingay na group chat',
          'Isang beses lang kada araw ang balita',
          'Walang pagse-search ng sintomas',
          'Isang oras na walang screen bago matulog',
          'Naka-off ang notifications sa gabi',
        ],
      },
      carry:
        'Bago magbasa ulit o mag-search, huminto at itanong: mapapakalma ba nito ang worry, o gagatungan lang?',
    },
    {
      title: 'Ilabas muna ang iniisip bago matulog',
      idea: [
        'Sa gabi lumalakas ang mga loop. Tahimik ang bahay, walang nakakaabala sa iyo, at pinapalaki ng pagod na utak ang bawat worry.',
        'Bago matulog, maglaan ng isang minuto para pangalanan ang nasa isip mo. Kapag pinangalanan mo ang worry, kahit sa isang tap lang, nalalaman ng utak mo na hindi ito makakalimutan. Tapos puwede na itong maghintay hanggang umaga, kapag nakapagpahinga ka na at mas kaya mo na itong harapin.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          'Ngayong gabi, pangalanan ang nasa isip mo para makapaghintay ito hanggang umaga.',
      },
      carry:
        'Mas malaki ang itsura ng worry sa gabi. Pangalanan ito, itabi, at harapin sa umaga.',
    },
    {
      title: 'Mga bagay na nakakalibang sa iyo',
      idea: [
        'Bihirang gumana ang pagsabi sa isip na tumigil mag-isip. Mas gumagana kapag binigyan mo ito ng mas magandang mapupuntahan. Kapag buo ang atensyon mo sa isang gawain, gaya ng pagluluto, paglalaro ng sports o pag-aayos ng isang bagay, halos walang puwang na natitira para sa loop.',
        'Pinakamaganda ang mga gumagamit ng kamay mo, katawan mo o focus mo. Isipin ang mga pagkakataong nalibang ka nang husto at hindi mo namalayan ang oras. Iyon ang mga humihila sa iyo palabas. Maghanda ng ilan para kapag nagsimula ang loop.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang nakakalibang sa iyo nang husto na tumatahimik ang loop? I-tap lahat ng tugma.',
        kit: 'swaps',
        options: [
          'Pagluluto',
          'Music',
          'Pagdo-drawing o pagsusulat',
          'Paglalaro ng game',
          'Sports',
          'Pag-aayos ng isang bagay',
          'Pagtatanim',
          'Pagbabasa',
          'Paglalakad kasama ang isang tao',
        ],
      },
      carry:
        'Kapag nagsimula ang loop, gumawa ng bagay na aabala sa kamay o isip mo.',
    },
    {
      title: 'Mas mabait na boses',
      idea: [
        'Mahalaga kung paano mo kinakausap ang sarili mo kapag nasa loop ka. Kapag sinabi mong "Bakit hindi ko ito matigilang isipin?", may dagdag ka lang na worry sa ibabaw ng una. Mas gumagana ang kalmado at mabait na linya, gaya ng isang mabuting kaibigan na nagpapakalma sa iyo.',
        'Pumili ng ilang linya na parang talagang masasabi mo sa sarili mo. Mas maganda ang maiikli, dahil bumabalik ang mga ito sa iyo kahit abala ang isip mo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Piliin ang mga linyang gusto mong marinig kapag nagsisimula ang loop.',
        kit: 'words',
        options: [
          'Iniisip ko lang ito, hindi ko ito sino-solve',
          'Puwede itong maghintay hanggang worry time',
          'Okay na ang good enough',
          'Hindi ko pa iyan alam, at okay lang iyon',
          'Hindi facts ang mga iniisip ko',
          'Balik sa nasa harap ko',
          'Nakayanan ko na ang mahihirap na bagay dati',
        ],
      },
      carry:
        'Kapag nagsimula ang loop ngayon, sabihin sa sarili ang isa sa mga linya mo, dahan-dahan.',
    },
    {
      title: 'Baka oo, baka hindi',
      idea: [
        'Madalas, kasiguraduhan ang hinahanap ng overthinking. Gusto mong malaman nang sigurado na okay ang exam mo, na hindi nagtatampo ang kaibigan mo, na walang masamang mangyayari. Pero karamihan sa buhay, hindi masisiguro, kaya walang katapusan ang paghahanap.',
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
      carry:
        'Kapag may dumating na what-if, sagutin: baka oo, baka hindi. Tapos bumalik sa araw mo.',
    },
    {
      title: 'Ikuwento, isang beses lang',
      idea: [
        'Puwedeng lumiit ang worry kapag sinabi mo ito nang malakas sa taong pinagkakatiwalaan mo. Kapag narinig mo ito sa sarili mong boses, at narinig mo ang pananaw nila, madalas bumabalik ito sa totoong laki nito.',
        'Pero may catch. Kapag paulit-ulit mong itinatanong ang parehong bagay, gaya ng "Sigurado ka bang okay lang tayo?", lalong lumalakas ang loop. Ilang minuto lang ang ginhawa, tapos bumabalik ang duda. Ikuwento ito nang isang beses, makinig, at tanggapin na ang sagot nila.',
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
      carry:
        'Ikuwento ang worry nang isang beses sa taong pinagkakatiwalaan mo, tapos hayaang sapat na ang sagot nila.',
    },
    {
      title: 'Puwedeng magkamali',
      idea: [
        'Magkasama ang perfectionism at overthinking. Kung dapat perfect ang bawat message, gawain at desisyon, paulit-ulit itong iche-check ng isip mo. Sobrang taas ng standard, kaya parang walang natatapos.',
        'Practice ang daan palabas. Sadyang hayaang hindi perfect ang maliliit na bagay, at tingnan kung ano ang mangyayari. Kadalasan, walang masamang nangyayari, at natututunan ng isip mo na safe ang good enough.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pumili ng isang maliit na hindi perfect na gagawin mo ngayon.',
        options: [
          'I-send ang isang bagay nang walang huling check',
          'Sadyang iwanang hindi tapos ang isang maliit na bagay',
          'Magtanong sa trabaho o school',
          'I-share ang idea bago pa ito maging perfect',
          'Tawanan ang isang maliit na pagkakamali',
        ],
      },
      carry:
        'Mas mabuti ang tapos kaysa perfect. Hayaang good enough ang isang bagay ngayon.',
    },
    {
      title: 'Ano ang gagawin mo sa oras?',
      idea: [
        'Isipin ang mga oras na napupunta sa loop bawat linggo: nakahiga pero gising, nagbabasa ulit ng chats, iniisip ang mga what-if. Ngayon, isipin na makukuha mo ulit ang ilan sa oras na iyon. Ano ang gagawin mo dito?',
        'Kapag alam mo kung bakit mo ito ginagawa, tuloy ka kahit sa mahihirap na araw. Kapag hinihila ka ng loop, alalahanin ang "Gusto kong makatulog nang maayos" o "Gusto kong present ako para sa pamilya ko." Doon mo makikitang sulit ang paglabas.',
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
      carry:
        'Dalhin mo ang dahilan mo ngayon. Dahil dito, sulit ang hirap ng paglabas sa loop.',
    },
    {
      title: 'Mga unang senyales',
      idea: [
        'Bihirang todo agad ang loop. Unti-unti itong lumalakas. Una, binabasa mo ulit ang isang message, tapos naninigas ang balikat mo, tapos lampas hatinggabi na at gising ka pa rin. Kapag nahuli mo ang mga unang senyales, makakalabas ka habang madali pa.',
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
      carry:
        'Kapag may napansin kang unang senyales ngayon, lumabas na sa loop habang maliit pa ito.',
    },
    {
      title: 'Ang plano mo',
      idea: [
        'Balikan ang nakaraang tatlong linggo. Natutunan mong mapansin ang mga loop mo, pangalanan ang mga ito, suriin ang mga ito, bigyan ng sariling oras ang worry, at ibalik ang sarili mo sa ngayon. Ang dami mong na-practice.',
        'Darating pa rin minsan ang mga loop. Ganoon talaga ang abalang isip. Ngayon, alam mo na kung paano lumabas. Panatilihing malapit ang plano mo, at balikan ang kahit anong araw kapag kailangan mo.',
      ],
      practice: {
        kind: 'plan',
        prompt: 'Ito ang planong nabuo mo mula sa mga pinili mo. Itabi mo ito.',
      },
      carry:
        'Darating ang mga loop. Ngayon, alam mo na kung paano lumabas sa mga ito.',
    },
  ],
};
