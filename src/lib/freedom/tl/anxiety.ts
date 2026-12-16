import type { FreedomPathContent } from '../types';

export const ANXIETY_TL: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Lumaya sa anxiety at kaba: libreng 21-day path | HopeBegins',
  metaDescription:
    'Libreng 21-day path para sa anxiety at kaba. Ilang minuto kada araw: dahan-dahang paghinga, pag-check sa mga iniisip na nagpapakaba, at maliliit na hakbang.',
  keywords: [
    'paano mawala ang anxiety',
    'paano mawala ang kaba',
    'paano kumalma',
    'paano labanan ang anxiety',
    'anxiety exercises',
    'CBT para sa anxiety',
    'ano ang gagawin kapag may panic attack',
  ],
  intro: [
    'Para sa iyo ang path na ito kung madalas sumasagabal sa araw mo ang worry, ang mabilis na tibok ng puso o ang paninikip ng dibdib. Sa loob ng 21 araw, matututunan mo kung paano gumagana ang anxiety sa katawan at isip mo, at magpa-practice ka ng mga skill na nagpapahina rito: dahan-dahang paghinga, pag-check sa mga iniisip na nagpapakaba sa iyo, at maliliit na hakbang papunta sa mga iniiwasan mo.',
    'Mga limang minuto lang bawat araw: isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang linyang dadalhin mo. Nasa phone na ito lang ang progress mo. Kung ma-miss mo ang isang araw, ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
  sos: {
    label: 'Kinakabahan ka ngayon?',
    note: 'Dalawang minutong dahan-dahang paghinga',
    tool: 'breathe',
  },
  wins: { one: '{n} alon na napakalma', many: '{n} alon na napakalma' },
  kit: {
    reasons: 'Bakit ko ito ginagawa',
    signs: 'Paano lumalabas ang anxiety sa katawan ko',
    triggers: 'Kailan ito madalas lumabas',
    tools: 'Ang pinakamabilis na nagpapakalma sa akin',
    words: 'Ang sinasabi ko sa sarili ko',
    habits: 'Mga daily habit na nakakatulong',
    steps: 'Maliliit na hakbang papunta sa iniiwasan ko',
    people: 'Sino ang puwede kong lapitan',
  },
  help: {
    title: 'Kailan dapat humingi ng dagdag na tulong',
    text: [
      'Kumausap ng doktor o mental health professional kung ilang linggo ka nang napipigilan ng anxiety na pumasok sa trabaho o school, makatulog o makipagkita sa mga tao, o kung nagkakaroon ka ng panic attacks. Kung may bago kang nararamdaman sa katawan, gaya ng pananakit ng dibdib o hirap huminga, magpatingin muna sa doktor para matiyak na walang pisikal na dahilan.',
      'Epektibo ang therapy para sa anxiety. Ang CBT, ang approach sa likod ng path na ito, ay isa sa mga pinakanasubok na treatment, at maiaangkop ito ng isang counselor o psychologist sa buhay mo. Matalino at matapang na hakbang ang paghingi ng tulong.',
      'Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa isang crisis line. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras.',
    ],
  },
  days: [
    {
      title: 'Ang alarm system mo',
      idea: [
        'Alarm ng katawan mo ang anxiety. Kapag may naramdamang panganib ang utak mo, pinabibilis nito ang tibok ng puso mo, pinaninigas ang mga muscle mo, at bumibilis ang paghinga mo, para handa kang tumakbo o lumaban. Nandiyan ang alarm na iyan para protektahan ka.',
        'Minsan tumutunog ito kahit walang sunog: bago ang exam, pagkatapos ng isang message sa group chat, alas-dos ng madaling-araw. Walang sira sa iyo. Masyado lang sensitive ang alarm, at kaya mong matutong hinaan ito.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt:
          'Paano lumalabas ang anxiety sa katawan mo? I-tap lahat ng tugma.',
        options: [
          'Mabilis na tibok ng puso',
          'Paninikip ng dibdib',
          'Maikli at mabilis na paghinga',
          'Masama ang pakiramdam ng tiyan',
          'Nanginginig na kamay',
          'Naninigas na balikat',
          'Pinagpapawisan',
          'Hindi mapakali',
          'Mabilis ang takbo ng isip',
        ],
      },
      carry:
        'Kapag bumilis ang tibok ng puso mo ngayon, pangalanan ito: tumutunog ang alarm ko.',
    },
    {
      title: 'Mas mahabang hinga palabas',
      idea: [
        'Kapag tumunog ang alarm, bumibilis at bumababaw ang paghinga mo. Puwede mong gamitin ang hininga mo para sumagot sa katawan mo. Sinasabi ng mabagal at mahabang hinga palabas na ligtas ka, at nagsisimulang bumagal ang tibok ng puso mo.',
        'Isa ang paghinga sa iilang bahagi ng alarm na kaya mong kontrolin nang sadya. Huminga papasok nang mga apat na bilang, tapos palabas nang anim. Subukan ito nang dalawang minuto, sa jeep man o sa desk mo, at pansinin kung ano ang nagbabago.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Subukan ang dalawang minutong dahan-dahang paghinga ngayon. Gawing mas mahaba ang bawat hinga palabas kaysa sa hinga papasok.',
      },
      carry:
        'Bago ang isang mahirap na sandali ngayon, huminga nang tatlong beses, dahan-dahan at mahaba ang palabas.',
    },
    {
      title: 'Kailan ito lumalabas',
      idea: [
        'Madalas may pattern ang anxiety. Puwede itong tumaas tuwing Linggo ng gabi bago ang work week, kapag may dumating na bill, o kapag nag-i-scroll ka sa kama. Mas tumitindi ito sa maraming tao kapag pagod o gutom sila.',
        'Dalawa ang tulong ng pag-alam sa pattern mo. Hindi ka na masyadong nagugulat kapag dumating ito, at nakakapaghanda ka: huminga muna bago ang meeting, o itabi ang phone bago matulog. Kung parang bigla na lang itong sumusulpot, magandang malaman din iyon.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'Kailan madalas lumabas ang anxiety mo? I-tap lahat ng tugma.',
        options: [
          'Trabaho o school',
          'Pera',
          'Kalusugan ko',
          'Ang iniisip ng iba tungkol sa akin',
          'Pamilya',
          'Pag-iisip tungkol sa future',
          'Sa gabi',
          'Balita at social media',
          'Bigla na lang',
        ],
      },
      carry:
        'Kung tumaas ang anxiety ngayon, pansinin kung ano ang nangyayari bago nito. Magagamit mo ang impormasyong iyan.',
    },
    {
      title: 'Balik sa ngayon',
      idea: [
        'Nakatira ang anxiety sa future. Paulit-ulit itong nagtatanong ng what if: what if pumalpak ako, what if magalit sila, what if may masamang mangyari. Tumatalon ang isip mo sa isang sandaling hindi pa dumarating, at kumikilos ang katawan mo na parang nandito na ito.',
        'Sa kasalukuyan lang gumagana ang senses mo. Kapag pinansin mo ang nakikita, naririnig at nahahawakan mo ngayon, bumabalik ang atensyon mo sa kinaroroonan mo, at nababawasan ang gatong ng alarm.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Gamitin ang limang senses mo para bumalik sa ngayon. Dahan-dahan lang.',
      },
      carry:
        'Kapag tumatalon sa future ang isip mo ngayon, magbanggit ng isang bagay na nakikita mo at isang naririnig mo.',
    },
    {
      title: 'Tumataas at bumababa ito',
      idea: [
        'Parang alon ang anxiety. Tumataas ito, umaabot sa rurok, tapos bumababa, kadalasan sa loob ng ilang minuto, kapag hinayaan mo itong dumaan. Kapag nilabanan mo ito o tinakbuhan, madalas mas tumatagal ang alon.',
        'Karamihan sa atin ay may mga habit na nagbibigay ng mabilis na ginhawa kapag tumataas ang alon. Nakakatulong ito sandali, tapos natututunan ng utak na delikado ang pakiramdam, kaya bumabalik ito nang mas malakas. Ngayon, tingnan kung ano ang karaniwan mong ginagawa.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang karaniwan mong ginagawa kapag tumataas ang alon? I-tap ang isa para makita ang epekto nito.',
        options: [
          'Umaalis o umiiwas sa sitwasyon',
          'Tinitingnan ang phone ko',
          'Nagtatanong sa iba kung okay lang ba',
          'Paulit-ulit itong iniisip',
          'Pinipigilan ang nararamdaman',
          'Nag-i-scroll para makalimot',
          'Nagpapaka-busy',
        ],
        replies: [
          'Mabilis na ginhawa ang hatid ng pag-alis, at mas humihirap ang susunod na beses; subukang manatili nang isa pang minuto at panoorin ang pagbaba ng alon.',
          'Sandaling nalilihis ang isip mo kapag tumingin ka sa phone, tapos bumabalik ang worry; subukang huminga nang dahan-dahan nang tatlong beses bago mo ito abutin.',
          'Kumakalma ka sandali kapag nagtanong ka kung okay lang ang lahat, at maya-maya kailangan mo ulit magtanong; subukang maghintay nang sampung minuto at tingnan kung kusang humuhupa ang pakiramdam.',
          'Parang nilulutas mo ang problema kapag inuulit-ulit mo ito sa isip, pero kadalasan, tuloy-tuloy lang nitong pinatutunog ang alarm; subukang isulat ang worry at balikan ito mamaya.',
          'Gumagana sandali ang pagpigil sa nararamdaman, tapos madalas bumabalik ito nang mas malakas; subukang pangalanan ito: anxiety ito, at lilipas ito.',
          'Namamanhid sandali ang pakiramdam kapag nag-i-scroll ka, at madalas nadadagdagan pa ang worries mo; subukang maglakad nang dalawang minuto o uminom ng isang basong tubig.',
          'Nakakatulong sandali ang pagpapaka-busy, at madalas naghihintay sa iyo ang worry pagdating ng katahimikan; subukang huminto nang isang minuto at hayaang tumaas at bumaba ang pakiramdam.',
        ],
      },
      carry:
        'Kung may dumating na alon ngayon, hayaan itong tumaas at panoorin itong kusang bumaba.',
    },
    {
      title: 'Hulihin ang mga what if',
      idea: [
        'Nagpapalakas sa isa\'t isa ang mga iniisip mo at ang alarm mo. Kapag naisip mong "What if pumalpak ako rito?", bumibilis ang tibok ng puso mo, at dahil mabilis ang tibok ng puso mo, parang mas totoo ang naisip mo.',
        'Hula ang mga iniisip, at kaya mo silang i-check gaya ng gagawin ng isang mabuting kaibigan. Gaano ba talaga ito kalamang mangyari? Ano ang sasabihin mo sa kaibigang ganito ang iniisip? Kahit kaunting pag-atras, lumuluwag na ang kapit ng iniisip sa iyo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Piliin ang pinakamalakas na worry mo ngayon at i-check ito, isang tap sa bawat hakbang.',
      },
      carry:
        'Kapag may what if na sumulpot ngayon, itanong: ano ang mas malamang na mangyari?',
    },
    {
      title: 'Mga thinking trap',
      idea: [
        'Kapag anxious tayo, paulit-ulit na nahuhulog ang isip sa iilang parehong trap. Inaasahan nito ang pinakamasama, hinuhulaan ang iniisip ng iba, o dalawa lang ang nakikitang pagpipilian. Ginagawa ito ng lahat, lalo na kapag pagod o stressed.',
        'Mabilis na paraan palabas ang pagbibigay ng pangalan sa trap. Kapag nasabi mong "mind reading iyan", mas nagmumukhang habit ng isip ang iniisip kaysa fact. Tapos puwede mo na itong tanungin ng isang magandang tanong.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Alin sa mga trap ang pamilyar sa iyo? I-tap ang isa para makita kung paano ito hulihin.',
        options: [
          'Pag-expect ng pinakamasama',
          'Panghuhula sa future',
          'Mind reading',
          'All or nothing',
          'Puro "dapat" at "kailangan"',
          'Pag-take nang personal',
        ],
        replies: [
          'Tumatalon ka agad sa pinakamasama, gaya ng isang mali sa trabaho na para sa iyo ay mawawalan ka na ng trabaho; tanungin ang sarili: ano ang pinakamalamang na mangyari, at kakayanin ko ba kung mangyari ito?',
          'Sigurado ka nang papalpak ang isang bagay kahit hindi pa ito nangyayari; tanungin ang sarili: gaano kadalas talagang nagkatotoo ang mga hula ng worry ko?',
          'Sigurado kang alam mo ang iniisip ng iba tungkol sa iyo, at kadalasan ang pinakamasama; tanungin ang sarili: ano ang talagang alam ko, at ano ang hula ko lang?',
          'Perpektong tagumpay o palpak lang ang tingin mo, walang gitna; tanungin ang sarili: ano kaya ang itsura ng gitna?',
          'Mahigpit ang mga patakaran mo sa sarili, gaya ng "Hindi ako dapat magkamali kahit kailan"; tanungin ang sarili: hihingin ko ba ito sa isang kaibigan?',
          'Sinisisi mo ang sarili mo sa mga bagay na maraming dahilan, gaya ng bad mood ng isang kaibigan; tanungin ang sarili: ano pa ang puwedeng paliwanag dito?',
        ],
      },
      carry:
        'Humuli ng isang thinking trap ngayon. Sapat nang mapangalanan ito.',
    },
    {
      title: 'Bigyan ng oras ang worry',
      idea: [
        'Bihirang gumana ang pagpilit na tumigil sa pag-aalala. Ibang paraan ang worry time: itinatabi mo ang mga worry mo para sa mga 15 minuto bawat araw, sa parehong oras.',
        'Kapag may worry na sumulpot, isulat ito at sabihin sa sarili, "Mamaya na." Sa worry time mo, tanungin ang bawat isa: may magagawa ba ako tungkol dito? Pagdating ng oras na iyon, mas maliit na ang marami sa mga worry, at gumagaan ang natitirang bahagi ng araw mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Itabi muna ang mga worry mo ngayong araw, tapos harapin ang mga ito sa worry time mo.',
      },
      carry:
        'Kapag may worry na dumating ngayon, sabihin dito: mamaya na, sa worry time ko.',
    },
    {
      title: 'Ang basics ng katawan mo',
      idea: [
        'May epekto sa anxiety mo kung paano mo inaalagaan ang katawan mo. Pinabibilis ng kape at energy drinks ang tibok ng puso mo, na puwedeng maramdamang parang anxiety. Mas nagiging sensitive ang alarm kapag kulang sa tulog. Puwede kang manginig at maging tensyonado kapag nag-i-skip ka ng meals.',
        'Puwede kang pakalmahin ng alak nang isang gabi, tapos madalas mas lumalala ang anxiety kinabukasan. Ang maliliit na pagbabago rito ang kadalasang pinakamadaling simulan, at dahil sa mga ito, mas gumagana ang lahat ng ibang skill sa path na ito.',
      ],
      practice: {
        kind: 'pick',
        kit: 'habits',
        prompt:
          'Anong maliliit na pagbabago ang puwede mong subukan ngayong linggo? I-tap ang mga tugma.',
        options: [
          'Bawas kape pagkatapos ng tanghalian',
          'Regular na oras ng pagtulog',
          'Maayos na kain, kasama ang almusal',
          'Maikling lakad araw-araw',
          'Bawas alak',
          'Walang phone isang oras bago matulog',
          'Mas maraming tubig sa buong araw',
        ],
      },
      carry:
        'Pumili ng isang basic na pag-aalaga sa katawan ngayong araw, gaya ng maayos na tanghalian o mas maagang tulog.',
    },
    {
      title: 'Igalaw ang katawan',
      idea: [
        'Pinupuno ng anxiety ang katawan mo ng enerhiya para tumakbo o lumaban. Kapag nakaupo ka lang habang nararamdaman ito, walang mapuntahan ang enerhiya, kaya umiikot ito bilang tensyon at hindi mapakaling isip.',
        'Kapag gumalaw ka, nagagamit ang ilan sa enerhiyang iyon, at mas madali kang kumalma pagkatapos. Bilang ang kahit anong galaw: mabilis na lakad, ilang stretch, o pagsayaw sa isang kanta sa kuwarto mo.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang paraan para gumalaw ngayon, tapos i-tick kapag tapos na.',
        options: [
          'Maglakad nang 10 minuto',
          'Mag-stretch nang 5 minuto',
          'Sumayaw sa isang kanta',
          'Gumamit ng hagdan',
          'Mag-jumping jacks nang isang minuto',
          'Maglinis ng isang kuwarto, mabilis',
        ],
      },
      carry:
        'Kapag ramdam mo ang anxiety sa katawan ngayon, gumalaw ka. Kahit maikling lakad, nakakatulong.',
    },
    {
      title: 'Ang mga iniiwasan mo',
      idea: [
        'Kapag may nagpapakaba sa atin, iniiwasan natin ito. Hindi tayo tumatawag, iniiwan nating unread ang message, ipinagpapaliban natin ang pagpapatingin sa doktor. Agad na ginhawa ang dala ng pag-iwas, at parang patunay ang ginhawang iyon na tama ang ginawa mo.',
        'Ang problema, hindi natututunan ng utak mo na kaya mo pala ang bagay na iyon. Kaya nananatiling malaki ang takot, at habang tumatagal, humahaba ang listahan ng mga iniiwasan mo. Ang pagpansin sa mga iniiwasan mo ang unang hakbang para mabawi mo ang bahaging iyon ng buhay mo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang mga iniiwasan mo nitong mga nakaraang araw? I-tap lahat ng tugma. Ngayon, pansinin mo lang muna.',
        options: [
          'Isang tawag o message',
          'Isang lugar',
          'Isang pag-uusap',
          'Isang task o deadline',
          'Pagpapatingin sa doktor',
          'Paglabas kasama ang ibang tao',
          'Pagsasabi ng saloobin ko',
        ],
      },
      carry:
        'Pansinin ang isang sandali ngayon na gusto mong umiwas. Ang pagpansin ang unang hakbang.',
    },
    {
      title: 'Hagdan ng maliliit na hakbang',
      idea: [
        'Ang paraan palabas sa pag-iwas ay harapin ang mga bagay nang paunti-unti, simula sa pinakamaliit. Dapat medyo hindi komportable ang bawat hakbang pero kaya pa rin, gaya ng unang baitang ng hagdan.',
        'Kapag nanatili ka sa isang hakbang hanggang humupa ang anxiety, natututunan ng utak mo na kaya mo ito. Gumagaan ang hakbang na iyon, at nagsisimulang maging posible ang susunod. Ganito lumiliit ang takot, paisa-isang baitang.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Anong maliliit na hakbang ang puwede mong gawin? I-tap ang mga mahirap pero kaya.',
        options: [
          'Ipadala ang message na ipinagpaliban ko',
          'Tumawag nang dalawang minuto',
          'Maglakad papunta sa lugar at pabalik',
          'Simulan ang task nang limang minuto',
          'Magsabi ng isang bagay sa grupo',
          'Mag-book ng appointment',
          'Manatili sa pakiramdam nang dalawang minuto',
        ],
      },
      carry:
        'Piliin ang pinakamaliit na hakbang sa listahan mo. Tamang laki ang maliit para magsimula.',
    },
    {
      title: 'Gumawa ng isang hakbang',
      idea: [
        'Ngayon, gagawin mo ang isang hakbang mula sa hagdan mo. Asahan mong tataas ang anxiety pagsimula mo. Normal iyan, at ibig sabihin, tama ang pag-practice mo.',
        'Manatili ka kung kaya mo, at panoorin ang mangyayari. Tumataas ang pakiramdam, umaabot sa rurok, tapos dahan-dahang bumababa. Tuwing makikita mo iyon, natututunan ng utak mo na ligtas ka at kaya mo. Ganyan natututong tumahimik ang alarm. Kung sobra na ang pakiramdam, huminto, huminga nang dahan-dahan, at pumili ng mas maliit na hakbang sa susunod.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Piliin kung paano mo gagawin ang hakbang mo ngayon, tapos i-tick kapag tapos na.',
        options: [
          'Gawin ang pinakamaliit na hakbang sa listahan ko',
          'Gawin ito nang dalawang minuto lang',
          'Gawin ito nang may kasama sa tabi ko',
          'Gawin, tapos i-rate ang anxiety ko out of 10',
        ],
      },
      carry:
        'Kapag tumaas ang anxiety habang ginagawa mo ang hakbang, ibig sabihin nagpa-practice ka. Manatili, at hayaan itong bumaba.',
    },
    {
      title: 'Bitawan ang isang safety habit',
      idea: [
        'Ang safety habits ay maliliit na bagay na ginagawa natin para mabawasan ang kaba: humingi ng reassurance, mag-check ulit, basahin ulit ang message nang limang beses, maghanda nang sobra-sobra. Nagbibigay ang mga ito ng sandaling ginhawa.',
        'Habang tumatagal, pinapanatili nilang sensitive ang alarm, dahil iniisip ng utak mo na ang habit ang nagligtas sa iyo. Kapag binitawan mo ang isa, kahit kaunti lang, nakikita ng utak mo na okay ka kahit wala ito. Kung inaabot ng ilang oras sa araw mo ang pagche-check o pagtatanong, puwede kang gabayan ng isang counselor dito.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang safety habit na bibitawan mo ngayon, kahit kaunti lang.',
        options: [
          'Bawasan nang isa ang paghingi ng reassurance',
          'Mag-check nang isang beses, tapos tumigil',
          'Ipadala ang message nang hindi binabasa ulit',
          'Manatili nang limang minuto pa bago umalis',
          'Laktawan ang sobrang paghahanda',
        ],
      },
      carry:
        'Kapag dumating ang urge na mag-check ngayon, maghintay nang kaunti. Lilipas ang pakiramdam kahit hindi ka mag-check.',
    },
    {
      title: 'Kausapin ang sarili na parang kaibigan',
      idea: [
        'Madalas may kasamang malupit na boses sa loob ang mga anxious na sandali: "Ano bang problema mo? Umayos ka nga." Nagdadagdag ang boses na iyan ng takot sa ibabaw ng takot, at pinalalakas nito ang alarm.',
        'Subukang kausapin ang sarili mo gaya ng gagawin ng isang mabuting kaibigan. Nakakatulong ang mahinahon at mabait na salita para kumalma ang katawan mo, at mas madali mo silang magagamit kapag pinili mo na sila nang maaga. Pumili ng ilan na totoo para sa iyo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Anong mga salita ang makakatulong sa iyo sa isang anxious na sandali? I-tap ang mga totoo para sa iyo.',
        options: [
          'Anxiety ito. Lilipas din ito.',
          'Nalampasan ko na ito dati.',
          'Kahit ramdam ko ito, kaya kong gawin ang mahalaga.',
          'Isa-isa lang.',
          'Sinusubukan akong protektahan ng katawan ko.',
          'Kaya ko kahit hindi ko pa alam.',
          'Kaya ko pa ang isa pang dahan-dahang hinga.',
        ],
      },
      carry:
        'Kapag malupit magsalita ang anxiety ngayon, sagutin ito ng isa sa mga mabait mong salita.',
    },
    {
      title: 'Mabuhay kahit hindi sigurado',
      idea: [
        'Malaking bahagi ng anxiety ang pagkauhaw na makasiguro. Naghahanap tayo, nagche-check at nagtatanong hanggang maging sigurado. Pero walang sinumang lubos na sigurado sa kalusugan, sa ibang tao o sa future, kaya hindi natatapos ang paghahanap.',
        'Skill ang kayanin ang hindi pa alam, at lumalakas ito sa practice. Kapag sinanay mo ito sa maliliit na bagay araw-araw, gaya ng paghihintay nang isang oras sa reply, mas gumagaang dalhin ang mas malalaking hindi mo pa alam.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang maliit na paraan para masanay ngayon na hindi muna alam ang sagot.',
        options: [
          'Magdesisyon sa maliit na bagay nang hindi nagre-research',
          'Mag-send ng message, tapos itabi ang phone',
          'Iwanang bukas ang isang plano',
          'Maghintay nang isang oras bago mag-check',
          'Sagutin ng "siguro" ang isang what if',
        ],
      },
      carry:
        'Kapag may what if na humihingi ng sagot ngayon, subukang sabihin: siguro. Tapos ituloy ang ginagawa mo.',
    },
    {
      title: 'Isang minuto ng ngayon',
      idea: [
        'Hinihila ng anxiety ang atensyon mo papunta sa future. Ang mindfulness ay ang practice ng dahan-dahang pagbabalik nito sa ginagawa mo ngayon. Puwede mo itong sanayin sa maliliit na sandali sa isang ordinaryong araw.',
        'Isang dahan-dahang higop ng mainit na inumin. Ang pakiramdam ng mga paa mo habang naglalakad papunta sa sakayan ng jeep. Maligamgam na tubig sa mga kamay mo. Ang isang minutong buong atensyon ay nagbibigay sa isip mo ng maikling pahinga mula sa mga what if.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang pang-araw-araw na sandali na gagawin mo nang dahan-dahan ngayon, buo ang atensyon.',
        options: [
          'Uminom nang dahan-dahan',
          'Makinig sa limang tunog',
          'Kumain ng isang subo nang dahan-dahan',
          'Damhin ang mga paa ko habang naglalakad',
          'Maghugas ng kamay nang dahan-dahan',
        ],
      },
      carry:
        'Ibigay ang buong atensyon mo sa isang ordinaryong minuto ngayon. Kapag lumipad ang isip mo, dahan-dahang bumalik.',
    },
    {
      title: 'Magbukas sa isang tao',
      idea: [
        'Gusto ng anxiety na tahimik ka lang. Baka nag-aalala kang maging pabigat, o iniisip mong hindi ka maiintindihan ng iba. Kapag kinikimkim mo ang lahat, madalas mas lumalaki ito kaysa sa totoo.',
        'Puwedeng magbigay ng totoong ginhawa ang pagsasabi sa isang taong pinagkakatiwalaan mo, at may puwedeng kumumusta sa iyo sa mahihirap na araw. Puwede kang magsimula nang maliit: "Medyo anxious ako lately." Sapat na ang isang pangungusap na iyan para magsimula.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Sino ang puwede mong lapitan? I-tap ang sinumang maisip mo.',
        options: [
          'Isang kaibigan',
          'Isang kapamilya',
          'Ang partner ko',
          'Isang katrabaho o kaklase',
          'Isang mentor o leader na pinagkakatiwalaan ko',
          'Isang counselor',
          'Isang HopeBegins e-coach',
        ],
      },
      carry:
        'Mag-send ng isang message ngayon sa isang tao sa listahan mo. Bilang na kahit simpleng hello.',
    },
    {
      title: 'Ang kinuha sa iyo ng anxiety',
      idea: [
        'Tahimik na kumukuha ang anxiety ng mga bagay sa atin: isang party na hindi pinuntahan, isang pagkakataong pinalampas, tulog na nawala dahil sa mga what if. Madaling hindi na mapansin ang mga isinuko mo.',
        'Kapag alam mo kung ano ang mahalaga sa iyo, may dahilan kang gawin ang mahihirap na bagay sa path na ito. Kapag nakakatakot ang isang hakbang, nakakatulong na alalahanin kung bakit mo ito ginagawa, para magawa mo pa rin.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Ano ang gusto mong mabawi mula sa anxiety? I-tap lahat ng mahalaga sa iyo.',
        options: [
          'Oras kasama ang mga mahal ko',
          'Mas maayos na tulog',
          'Magandang performance sa trabaho o school',
          'Pagsubok ng mga bagong bagay',
          'Pag-enjoy sa sandali',
          'Ang kalusugan ko',
          'Maging ako ulit',
        ],
      },
      carry:
        'Alalahanin ang isang dahilan kung bakit mo ito ginagawa. Hayaan itong tulungan ka sa isang mahirap na sandali ngayon.',
    },
    {
      title: 'Ang gumagana para sa iyo',
      idea: [
        'Sa mga linggong ito, marami ka nang nasubukang tool. Malamang may mga mas nakatulong kaysa sa iba. Normal iyan: may sariling paraan ng pagkalma ang alarm ng bawat tao.',
        'Kapag alam mo ang best tools mo, mabilis mo silang magagamit kapag tumaas ang anxiety, sa halip na maghanap habang kumakabog ang dibdib mo. Piliin ang mga nakatulong, kahit kaunti. Mapupunta sila sa plano mo bukas.',
      ],
      practice: {
        kind: 'pick',
        kit: 'tools',
        prompt:
          'Aling mga tool ang pinakanakatulong sa iyo? I-tap ang mga gusto mong isama sa plano mo.',
        options: [
          'Dahan-dahang paghinga',
          '5-4-3-2-1 gamit ang senses ko',
          'Worry time',
          'Pag-check sa mga iniisip ko',
          'Paglalakad',
          'Pakikipag-usap sa isang tao',
          'Ang mga mabait kong salita',
          'Isang tahimik na sandali',
        ],
      },
      carry:
        'Gamitin ang isang best tool mo ngayon habang kalmado ka. Pinapadali ng practice sa kalmadong araw ang mahihirap na araw.',
    },
    {
      title: 'Ang plano mo',
      idea: [
        'Balikan ang day 1. Mula noon, natutunan mo kung paano gumagana ang alarm mo, paano pakalmahin ang katawan mo, paano i-check ang isang iniisip na nagpapakaba, at paano harapin ang mga iniiwasan mo sa maliliit na hakbang.',
        'Puwedeng bumalik ulit ang anxiety. Bahagi iyan ng pagiging tao. Ang kaibahan ngayon, may plano ka na, gawa mula sa sarili mong mga pinili. Ituloy mo itong gamitin, at balikan ang kahit anong araw kapag kailangan mo ng paalala.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Narito ang plano mo, binuo mula sa mga pinili mo. Balikan ito tuwing tumataas ang anxiety.',
      },
      carry:
        'Kapag bumalik ang anxiety, buksan ang plano mo at gumamit ng isang tool. Alam mo na kung paano.',
    },
  ],
};
