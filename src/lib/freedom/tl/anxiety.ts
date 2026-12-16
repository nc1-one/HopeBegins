import type { FreedomPathContent } from '../types';

export const ANXIETY_TL: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Lumaya sa anxiety at kaba: libreng 21-day path | HopeBegins',
  metaDescription:
    'Libreng 21-day path para sa anxiety at kaba. Ilang minuto kada araw: dahan-dahang paghinga, pag-check sa mga worry, at maliliit na hakbang sa iniiwasan mo.',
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
    'Para sa iyo ang path na ito kung madalas sumasagabal sa araw mo ang worry, ang mabilis na tibok ng puso o ang paninikip ng dibdib. Sa loob ng 21 araw, matututunan mo kung paano gumagana ang anxiety at magpa-practice ka ng mga skill na nagpapahina rito: dahan-dahang paghinga, pag-check sa mga iniisip na nagpapakaba sa iyo, at maliliit na hakbang papunta sa mga iniiwasan mo.',
    'Ilang minuto lang bawat araw: isang eksena mula sa kuwento ni Carla, isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang mission para sa araw mo. May daily check-in na nagtatanong kung may nagawa kang brave: isang maliit na hakbang papunta sa iniiwasan mo dahil sa anxiety, o paggamit ng tool sa halip na tumakas. Na-miss mo ang isang araw? Ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
  hero: {
    name: 'Carla',
    intro:
      'Si Carla, 27, ay bank teller sa Pasig na sumasakay ng MRT papasok sa trabaho. Sumisikip ang dibdib niya bago ang morning huddle, hinahayaan niyang mag-ring ang mga tawag mula sa unknown number, at hindi na siya sumasama sa mga lakad ng barkada. Gusto niyang maging siya ulit.',
  },
  marker: {
    ask: 'May nagawa ka bang brave ngayon?',
    yes: 'May nagawa akong brave ngayon',
    hard: 'Nanalo ang anxiety ngayon',
    yesReply:
      'Bilang iyan. Bawat brave na hakbang, kahit maliit, ay nagtuturo sa alarm mo na kaya mo. Good job ngayong araw.',
    hardReply:
      'Salamat sa pagiging honest. Impormasyon ang isang mahirap na araw: ipinapakita nito kung saan ka magsisimula bukas, baka sa mas maliit na hakbang. Ngayon, subukan ang dalawang minutong dahan-dahang paghinga. Nandiyan pa rin ang mga brave na araw mo.',
    count: { one: '{n} brave na araw', many: '{n} brave na araw' },
  },
  sos: {
    label: 'Kinakabahan ka ngayon?',
    note: 'Dalawang minutong dahan-dahang paghinga',
    tool: 'breathe',
  },
  wins: { one: '{n} alon na nalampasan', many: '{n} alon na nalampasan' },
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
      'Magpakonsulta sa doktor o mental health professional kung ilang linggo ka nang napipigilan ng anxiety na pumasok sa trabaho o school, makatulog o makipagkita sa mga tao, o kung nagkakaroon ka ng panic attacks. Kung may bago kang nararamdaman sa katawan, gaya ng pananakit ng dibdib o hirap huminga, magpatingin muna sa doktor para matiyak na walang pisikal na dahilan.',
      'Epektibo ang therapy para sa anxiety. Ang CBT, ang approach sa likod ng path na ito, ay isa sa mga pinakanasubok na treatment, at maiaangkop ito ng isang counselor o psychologist sa buhay mo. Matalino at matapang na hakbang ang paghingi ng tulong.',
      'Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa isang crisis line. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras.',
    ],
  },
  days: [
    {
      title: 'Ang alarm system mo',
      story:
        'Lunes ng umaga sa bank branch sa Pasig. Habang tinatawag ng manager ang lahat sa huddle, sumisikip ang dibdib ni Carla at nagsisimulang manginig ang mga kamay niya. Na-check na ng doktor ang puso niya last month at wala namang problema, so ano ito? Sa CR, nabasa niya na parang alarm ang anxiety. Tina-tap niya ang nararamdaman niya: paninikip ng dibdib, nanginginig na kamay, mabilis ang takbo ng isip. "So ito pala ang alarm ko," bulong niya. May pangalan na ito ngayon.',
      idea: [
        'Alarm ng katawan mo ang anxiety. Kapag may naramdamang panganib ang utak mo, pinabibilis nito ang tibok ng puso at paghinga mo, at pinaninigas ang mga muscle mo, para handa kang tumakbo o lumaban. Nandiyan ang alarm para protektahan ka.',
        'Minsan tumutunog ito kahit walang sunog: bago ang meeting, pagkatapos ng isang message sa group chat, alas-dos ng madaling-araw. Walang sira sa iyo. Masyado lang sensitive ang alarm, at kaya mong matutong hinaan ito.',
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
      mission:
        'Sa susunod na sumikip ang dibdib mo o bumilis ang tibok ng puso mo ngayon, sabihin nang mahina: ito ang alarm ko.',
      carry: 'Hindi laging may sunog kapag malakas ang alarm.',
    },
    {
      title: 'Mas mahabang hinga palabas',
      story:
        'Huminto ang MRT galing Cubao sa pagitan ng dalawang station, siksikan at mainit. Ramdam ni Carla na umiikli at bumibilis ang hinga niya. Kumakapit siya sa strap, pumipikit at nagbibilang: hinga papasok nang apat, palabas nang anim. Stuck pa rin ang tren. Pero medyo bumabagal na ang tibok ng puso niya. Pagdating ng Ortigas, sampung beses na niya itong nagawa, at bumaba na ang mga balikat niya. Kinagabihan, tina-tap niya ang una niyang brave na araw.',
      idea: [
        'Kapag tumunog ang alarm, bumibilis at bumababaw ang paghinga mo. Ang mabagal at mahabang hinga palabas ay nagsasabi sa katawan mo na ligtas ka, at nagsisimulang bumagal ang tibok ng puso mo.',
        'Ang paghinga ang isang bahagi ng alarm na kaya mong kontrolin nang sadya. Huminga papasok nang mga apat na bilang, tapos palabas nang anim. Sapat na ang dalawang minuto para may mapansin kang pagbabago, sa MRT man o sa desk mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Subukan ang dalawang minutong dahan-dahang paghinga ngayon. Gawing mas mahaba ang bawat hinga palabas kaysa sa hinga papasok.',
      },
      mission:
        'Sa biyahe mo ngayon, huminga papasok nang 4 at palabas nang 6, limang beses.',
      carry:
        'Bago ang isang mahirap na sandali ngayon, huminga nang tatlong beses, dahan-dahan at mahaba ang palabas.',
    },
    {
      title: 'Kailan ito lumalabas',
      story:
        'Pagkatapos ng mahabang Sunday lunch sa bahay ng Lola niya sa Marikina, nasa kama na si Carla pagsapit ng alas-nuwebe, nag-i-scroll. Tapos dumarating ang kaba: ang huddle sa Lunes, ang pila, ang mga tawag na hindi niya sasagutin. Naaalala niyang dumating din ito noong isang Linggo, sa parehong oras. Tina-tap niya ang mga pattern niya: trabaho, ang iniisip ng iba tungkol sa kanya, gabi, social media. Tapos itinatago niya ang phone sa drawer. Darating pa rin ang Lunes. Pero ngayon, nakita niyang paparating ang kaba.',
      idea: [
        'Madalas may pattern ang anxiety. Puwede itong tumaas tuwing Linggo ng gabi bago ang work week, kapag may dumating na bill, o kapag nag-i-scroll ka sa kama. Mas tumitindi ito sa maraming tao kapag pagod o gutom sila.',
        'Kapag alam mo ang pattern mo, nakakapaghanda ka: huminga muna bago ang meeting, itabi ang phone bago matulog. Kung parang bigla na lang itong sumusulpot, magandang malaman din iyon.',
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
      mission:
        'Mamayang gabi, magsulat ng isang linya tungkol sa kung kailan lumabas ang anxiety ngayon at kung ano ang nangyari bago nito.',
      carry:
        'Kung tumaas ang anxiety ngayon, pansinin kung ano ang nangyayari bago nito. Magagamit mo ang impormasyong iyan.',
    },
    {
      title: 'Balik sa ngayon',
      story:
        'Sa teller window, nagtataas ng boses ang isang client dahil sa tagal ng pila. Umaalis siya, at tumatakbo na ang isip ni Carla: complaint, memo, mawawalan siya ng trabaho. Nanginginig ang kamay niya habang binibilang ang susunod na deposit. Huminto siya at tumingin sa paligid: ang asul na ballpen, ang queue number sa screen, ang ugong ng aircon, ang lamig ng counter sa mga palad niya. Nag-good morning ang susunod na client. Ngayon, narinig niya talaga ito.',
      idea: [
        'Nakatira ang anxiety sa future. Paulit-ulit itong nagtatanong ng what if: what if pumalpak ako, what if magalit sila? Tumatalon ang isip mo sa sandaling hindi pa dumarating, at kumikilos ang katawan mo na parang nandito na ito.',
        'Sa present lang gumagana ang senses mo. Kapag pinansin mo ang nakikita, naririnig at nahahawakan mo ngayon, bumabalik ang atensyon mo, at nababawasan ang gatong ng alarm.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Gamitin ang limang senses mo para bumalik sa ngayon. Dahan-dahan lang.',
      },
      mission:
        'Sa lunch mamaya, magbanggit ng limang bagay na nakikita mo bago mo damputin ang phone mo.',
      carry:
        'Kapag tumatalon sa future ang isip mo ngayon, magbanggit ng isang bagay na nakikita mo at isang naririnig mo.',
    },
    {
      title: 'Tumataas at bumababa ito',
      story:
        'Break ni Carla nang mag-buzz ang phone niya: unknown number. Parang nahulog ang sikmura niya. Hinahayaan niya itong mag-ring, gaya ng dati, tapos tatlong beses niyang sine-search online ang number at paulit-ulit na tinitingnan ang missed calls niya. Hindi nagtatagal ang ginhawa. Ngayong gabi, tina-tap niya ang karaniwan niyang ginagawa kapag tumataas ang alon at binabasa ang kapalit ng bawat habit. Naiisip niya: ano kaya ang mangyayari kung manatili siya sa pakiramdam, kahit minsan lang?',
      idea: [
        'Parang alon ang anxiety. Tumataas ito, umaabot sa peak, tapos bumababa, kadalasan sa loob ng ilang minuto, kapag hinayaan mo itong dumaan. Kapag nilabanan mo ito o tinakbuhan, madalas mas tumatagal ang alon.',
        'Nakakatulong sandali ang mga habit na nagbibigay ng mabilis na ginhawa. Pero natututunan din ng utak mo na delikado ang pakiramdam, kaya bumabalik ito nang mas malakas. Ngayon, tingnan kung ano ang karaniwan mong ginagawa.',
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
      mission:
        'Sa susunod na tumaas ang alon ngayon, manatili ka rito nang tatlong minuto bago ka gumawa ng kahit ano.',
      carry:
        'Kung may dumating na alon ngayon, hayaan itong tumaas at panoorin itong kusang bumaba.',
    },
    {
      title: 'Hulihin ang mga what if',
      story:
        'Sa break, may message kay Carla ang supervisor niyang si Ma\'am Joy: "Usap tayo after closing?" Tumalon agad ang isip niya: may mali ako, lagot ako. Bumibilis ang tibok ng puso niya. Binubuksan niya ang thought check. Gaano ba talaga ito kalamang? Balanse ang cash niya araw-araw ngayong buwan. Ano ang sasabihin niya sa isang kaibigan? Pagsapit ng closing, hiniling ni Ma\'am Joy na tulungan niyang i-train ang bagong teller. Napangiti si Carla sa sarili niyang hula.',
      idea: [
        'Nagpapalakas sa isa\'t isa ang mga iniisip mo at ang alarm mo. Kapag naisip mong "What if pumalpak ako rito?", bumibilis ang tibok ng puso mo, at dahil dito, parang mas totoo ang naisip mo.',
        'Hula lang ang mga iniisip, at kaya mo silang i-check gaya ng gagawin ng isang mabuting kaibigan. Gaano ba talaga ito kalamang mangyari? Ano ang sasabihin mo sa kaibigang ganito ang iniisip? Kahit kaunting pag-atras, lumuluwag na ang kapit nito sa iyo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Piliin ang pinakamalakas na worry mo ngayon at i-check ito, isang tap sa bawat hakbang.',
      },
      mission:
        'Kapag may what if na dumating ngayon, isulat ito, tapos isulat sa tabi nito ang mas malamang na mangyari.',
      carry:
        'Kapag may what if na sumulpot ngayon, itanong: ano ang mas malamang na mangyari?',
    },
    {
      title: 'Mga thinking trap',
      story:
        'Biyernes ng gabi, napupuno ang barkada group chat ng photos mula sa videoke night na hindi pinuntahan ni Carla. Nagse-send siya ng heart. Makalipas ang isang oras, wala pa ring nagre-reply. "Sawa na sila sa akin," naiisip niya, at sumisikip ang dibdib niya. Binabalikan niya ang listahan ng thinking traps, at nandoon nga: mind reading. Hindi niya alam ang iniisip nila. Nanghuhula lang siya. Itinataob niya ang phone at nagtitimpla ng salabat.',
      idea: [
        'Kapag anxious tayo, paulit-ulit na nahuhulog ang isip sa parehong mga trap. Inaasahan nito ang pinakamasama, hinuhulaan ang iniisip ng iba, o dalawa lang ang nakikitang pagpipilian. Ginagawa ito ng lahat, lalo na kapag pagod o stressed.',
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
      mission:
        'Mamayang gabi, isulat ang isang worry mo ngayong araw at ang pangalan ng trap nito.',
      carry:
        'Hulihin ang isang thinking trap ngayon. Sapat nang mapangalanan ito.',
    },
    {
      title: 'Bigyan ng oras ang worry',
      story:
        'Buong araw sumisingit ang mga worry ni Carla: ang bill sa kuryente, ang blood pressure ng nanay niya, ang huddle sa Lunes. Ngayon, may sinusubukan siyang bago. Tuwing may dumarating na worry, tina-type niya ito sa notes at sinasabihan, "Mamaya na." Alas-sais y medya, sa dining table, binabasa niya ang listahan. May magagawa siya sa dalawa: bayaran ang bill at i-book ang checkup ng nanay niya. Mukhang mas maliit na ang iba. Ngayon lang ulit siya nakatulog bago mag-midnight.',
      idea: [
        'Bihirang gumana ang pagpilit na tumigil sa pag-aalala. Ibang paraan ang worry time: itinatabi mo ang mga worry mo para sa mga 15 minuto bawat araw, sa parehong oras.',
        'Kapag may worry na sumulpot, isulat ito at sabihin, "Mamaya na." Sa worry time mo, tanungin ang bawat isa: may magagawa ba ako tungkol dito? Pagdating noon, mas maliit na ang marami sa mga worry, at gumagaan ang natitirang bahagi ng araw mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Itabi muna ang mga worry mo ngayong araw, tapos harapin ang mga ito sa worry time mo.',
      },
      mission:
        'Sa worry time mo ngayon, umupo sa mesa, malayo sa kama mo, at isa-isahin ang listahan mo.',
      carry:
        'Kapag may worry na dumating ngayon, sabihin dito: mamaya na, sa worry time ko.',
    },
    {
      title: 'Ang basics ng katawan mo',
      story:
        'Araw ng sweldo. Napapansin ni Carla ang pattern niya: walang almusal, isang malaking iced coffee bago ang huddle, milk tea pagdating ng merienda. Pagsapit ng alas-diyes, bumibilis ang tibok ng puso niya at nanginginig ang mga kamay niya. Anxiety ba ito o caffeine? Malamang pareho. Tina-tap niya ang tatlong pagbabagong susubukan niya. Pauwi, dumadaan siya sa sari-sari store para bumili ng pandesal at itlog, para may almusal siya bukas.',
      idea: [
        'May epekto sa anxiety mo kung paano mo inaalagaan ang katawan mo. Pinabibilis ng kape at energy drinks ang tibok ng puso mo, na parang anxiety ang pakiramdam. Mas nagiging sensitive ang alarm kapag kulang sa tulog. Nanginginig ka kapag nag-i-skip ka ng meals.',
        'Puwede kang pakalmahin ng alak nang isang gabi, tapos madalas mas lumalala ang anxiety kinabukasan. Madaling simulan ang maliliit na pagbabago rito, at dahil sa mga ito, mas gumagana ang ibang skill.',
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
      mission:
        'Mamayang gabi, ihanda na ang almusal mo bukas para makakain ka bago umalis ng bahay.',
      carry:
        'Pumili ng isang basic na pag-aalaga sa katawan ngayon, gaya ng maayos na lunch o mas maagang tulog.',
    },
    {
      title: 'Igalaw ang katawan',
      story:
        'Audit week sa branch. Buong araw, naninigas ang mga balikat ni Carla at tumatapik ang paa niya sa ilalim ng counter. Pag-uwi, humihiga siya para mag-scroll, pero ayaw kumalma ng katawan niya. Kaya bumabangon siya at naglalakad sa barangay nang sampung minuto, dumadaan sa basketball court at sa sari-sari store. Pagod ang mga binti niya. Medyo tumahimik ang isip niya. Tapos may pumasok na message: sa Sabado ang birthday party ng pinsan niyang si Mae.',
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
      mission:
        'Pag-uwi mo mamaya, maglakad nang sampung minuto bago ka umupo o magbukas ng phone.',
      carry:
        'Kapag ramdam mo ang anxiety sa katawan ngayon, gumalaw ka. Kahit maikling lakad, nakakatulong.',
    },
    {
      title: 'Ang mga iniiwasan mo',
      story:
        'Sabado. Paggising pa lang ni Carla, kinakabahan na siya sa party ni Mae: ang mga tita, ang mga tanong tungkol sa trabaho at boyfriend, ang ingay. Pagsapit ng tanghali, masikip na ang dibdib niya. Nagme-message siya kay Mae na masama ang pakiramdam niya, at hindi na siya umaalis ng bahay. Mabilis ang ginhawa, tapos dumarating ang bigat. Kinagabihan, tina-tap niya ang "Nanalo ang anxiety ngayon." Anim pa rin ang brave na araw niya. Tapos, nang hindi pinapagalitan ang sarili, inililista niya ang mga iniiwasan niya. Mas mahaba ito kaysa sa akala niya.',
      idea: [
        'Kapag may nagpapakaba sa atin, iniiwasan natin ito. Hindi tayo sumasagot sa tawag, iniiwan nating unread ang message, ipinagpapaliban ang pagpapatingin sa doktor. Agad na ginhawa ang dala ng pag-iwas, at parang patunay ang ginhawang iyon na tama ang ginawa mo.',
        'Ang problema, hindi natututunan ng utak mo na kaya mo pala ito. Nananatiling malaki ang takot, at humahaba ang listahan ng mga iniiwasan mo. Ang makita ang listahang iyon ang unang hakbang para mabawi mo ang bahaging iyon ng buhay mo.',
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
          'Mga family gathering',
          'Pagsasabi ng saloobin ko',
        ],
      },
      mission:
        'Ngayong araw, tuwing gusto mong umiwas sa isang bagay, isulat kung ano iyon.',
      carry: 'Ang makita ang iniiwasan mo ang unang hakbang para mabawi ito.',
    },
    {
      title: 'Hagdan ng maliliit na hakbang',
      story:
        'Linggo. Tinitingnan ni Carla ang listahan niya kahapon at napapagod siya sa pagbasa pa lang. Kaya nagsisimula siya sa ibaba. Ang pinakamadaling baitang: sagutin ang isang tawag mula sa unknown number. Sunod, mag-reply sa barkada chat. Tapos maikling merienda kasama ang mga officemate. Malapit sa taas: magsabi ng isang bagay sa morning huddle. Sa pinakataas: pumunta sa barkada reunion. Binibilugan niya ang unang baitang. Bukas, sasagot siya.',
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
          'Sagutin ang tawag mula sa unknown number',
          'Ipadala ang message na ipinagpaliban ko',
          'Tumawag nang dalawang minuto',
          'Maglakad papunta sa lugar at pabalik',
          'Simulan ang task nang limang minuto',
          'Magsabi ng isang bagay sa grupo o meeting',
          'I-book ang appointment na ipinagpaliban ko',
          'Pumayag sa isang maliit na get-together',
          'Manatili sa pakiramdam nang dalawang minuto',
        ],
      },
      mission:
        'Mamayang gabi, isulat sa papel ang hagdan mo, pinakamaliit na hakbang sa ibaba, at bilugan ang unang baitang.',
      carry:
        'Piliin ang pinakamaliit na hakbang sa listahan mo. Tamang laki ang maliit para magsimula.',
    },
    {
      title: 'Gumawa ng isang hakbang',
      story:
        'Lunch break, umiilaw ang phone ni Carla: unknown number. Kumakabog ang puso niya. Humihinga siya nang mahaba palabas at sinasagot ito. Ang clinic pala, kino-confirm ang checkup ng nanay niya. Isang minuto lang ang tawag. Umaakyat sa pito out of ten ang anxiety niya, tapos bumababa sa tatlo bago pa niya maubos ang kanin niya. Natitigilan siya sandali, gulat. Kinagabihan, tina-tap niya ang "May nagawa akong brave ngayon" at ramdam niyang totoo iyon.',
      idea: [
        'Ngayon, gagawin mo ang isang hakbang mula sa hagdan mo. Asahan mong tataas ang anxiety pagsimula mo. Normal iyan, at ibig sabihin, tama ang pag-practice mo.',
        'Manatili ka kung kaya mo. Tumataas ang pakiramdam, umaabot sa peak, tapos dahan-dahang bumababa, at natututunan ng utak mo na kaya mo. Kung sobra na ang pakiramdam, huminto, huminga nang dahan-dahan, at pumili ng mas maliit na hakbang sa susunod.',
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
      mission:
        'Gawin ang unang hakbang sa hagdan mo bago mag-lunch ngayon, para kaunti lang ang oras ng worry na lumaki.',
      carry:
        'Kapag tumaas ang anxiety habang ginagawa mo ang hakbang, ibig sabihin nagpa-practice ka. Manatili, at hayaan itong bumaba.',
    },
    {
      title: 'Bitawan ang isang safety habit',
      story:
        'Gusto ni Carla na mag-sorry kay Mae. Nagta-type siya ng message, binubura, isinusulat ulit at binabasa nang anim na beses. Tapos napapansin niya: safety habit ito. Huminto siya, sinend ito nang ganoon lang, at isinilid ang phone sa bag nang isang oras. Buong oras, parang hinahalukay ang sikmura niya. Pagtingin niya, nag-reply si Mae ng heart at photo ng natirang cake na itinabi para sa kanya.',
      idea: [
        'Ang safety habits ay maliliit na bagay na ginagawa natin para mabawasan ang kaba: humingi ng reassurance, mag-check ulit, basahin ulit ang message nang limang beses. Sandaling ginhawa ang dala nila.',
        'Habang tumatagal, pinapanatili nilang sensitive ang alarm, dahil iniisip ng utak mo na ang habit ang nagligtas sa iyo. Kapag binitawan mo ang isa, kahit kaunti, makikita mong okay ka kahit wala ito. Kung inuubos ng pagche-check o pagtatanong ang ilang oras sa araw mo, puwede kang gabayan ng isang counselor dito.',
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
      mission:
        'Ngayong araw, kapag dumating ang urge na mag-check o magtanong ulit, maghintay muna nang sampung minuto.',
      carry:
        'Bawat check na nilalaktawan mo, natututunan ng utak mo na okay ka pala.',
    },
    {
      title: 'Kausapin ang sarili na parang kaibigan',
      story:
        'Sa morning huddle, biglang tinawag ng manager si Carla para i-explain ang bagong savings promo. Uminit ang mukha niya at nanginig ang boses niya habang sumasagot. Pagkatapos, sa pantry, nagsisimula ang lumang boses: "Ano bang problema mo? Nakita ng lahat." Huminto si Carla at sinubukan ang ibang boses: "Anxiety iyon. Lumipas din. Sumagot pa rin ako." Dahan-dahan niyang iniinom ang tubig niya. Mas mahinahon ang bagong boses, at parang boses ng kapatid niya.',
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
      mission:
        'Isulat ang isa sa mga mabait mong salita sa maliit na papel at itago ito sa wallet mo ngayon.',
      carry:
        'Kapag malupit magsalita ang anxiety ngayon, sagutin ito ng isa sa mga mabait mong salita.',
    },
    {
      title: 'Mabuhay kahit hindi sigurado',
      story:
        'Pinost sa barkada chat ang reunion: sa susunod na Sabado, sa isang restaurant sa Kapitolyo. Napupuno ng tanong ang isip ni Carla. Sino ang pupunta? Nagtatampo kaya sila kasi ang dami niyang na-miss? Magiging awkward kaya? Muntik na siyang mag-message kay Bea para magtanong. Sa halip, nagta-type siya ng "Pupunta ako," sinesend ito, at isinisilid ang phone sa bag. Baka awkward. Baka hindi. Malalaman niya sa Sabado.',
      idea: [
        'Malaking bahagi ng anxiety ang pangangailangang makasiguro. Naghahanap tayo, nagche-check at nagtatanong hanggang maging sigurado. Pero walang taong lubos na sigurado sa kalusugan, sa ibang tao o sa future, kaya hindi natatapos ang paghahanap.',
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
      mission:
        'Ngayong araw, pumili ng isang maliit na bagay, gaya ng lunch o daan pauwi, nang hindi muna nagtatanong o nagse-search.',
      carry:
        'Kapag may what if na humihingi ng sagot ngayon, subukang sabihin: siguro. Tapos ituloy ang ginagawa mo.',
    },
    {
      title: 'Isang minuto ng ngayon',
      story:
        'Buong umaga, tumatakbo ang isip ni Carla papunta sa Sabado. Sa MRT, sinusubukan niya ang isang minuto ng ngayon. Ang mainit na cup ng kape sa kamay niya. Ang pag-uga ng tren. Ang mga paa niyang matatag na nakatapak sa sahig. Paulit-ulit na lumilipad ang isip niya sa reunion, at bawat beses, dahan-dahan niya itong ibinabalik. Pagbukas ng pinto sa Ortigas, may konting pahinga siyang nararamdaman, sa unang pagkakataon ngayong araw.',
      idea: [
        'Hinihila ng anxiety ang atensyon mo papunta sa future. Ang mindfulness ay ang dahan-dahang pagbabalik nito sa ginagawa mo ngayon. Puwede mo itong sanayin sa maliliit na sandali sa isang ordinaryong araw.',
        'Isang dahan-dahang higop ng mainit na inumin. Ang mga paa mo habang naglalakad papunta sa sakayan ng jeep. Maligamgam na tubig sa mga kamay mo. Ang isang minutong buong atensyon ay nagbibigay sa isip mo ng maikling pahinga mula sa mga what if.',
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
      mission:
        'Sa susunod mong kain ngayon, nguyain nang dahan-dahan ang unang tatlong subo at pansinin ang lasa.',
      carry:
        'Ibigay ang buong atensyon mo sa isang ordinaryong minuto ngayon. Kapag lumipad ang isip mo, dahan-dahang bumalik.',
    },
    {
      title: 'Magbukas sa isang tao',
      story:
        'Gabi, kumakatok ang kapatid niyang si Ella, may dalang dalawang mug ng hot choco. "Ilang linggo ka nang tahimik, Ate." Muntik nang sabihin ni Carla na okay lang siya. Sa halip, sinabi niya, "Medyo anxious ako lately. Actually, sobra." Umupo si Ella sa kama at nakinig. Hindi niya sinubukang ayusin ito. Tinanong niya kung ano ang nakakatulong, at ipinakita ni Carla ang dahan-dahang paghinga. Sa pinto, lumingon si Ella: "I-text mo ako bago ang reunion."',
      idea: [
        'Gusto ng anxiety na tahimik ka lang. Baka nag-aalala kang maging pabigat, o iniisip mong hindi ka maiintindihan ng iba. Kapag kinikimkim mo ang lahat, madalas mas lumalaki ito kaysa sa totoo.',
        'Puwedeng magbigay ng totoong ginhawa ang pagsasabi sa isang taong pinagkakatiwalaan mo, at may puwedeng kumumusta sa iyo sa mahihirap na araw. Magsimula nang maliit: "Medyo anxious ako lately." Sapat na ang isang pangungusap na iyan para magsimula.',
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
      mission:
        'Bago ka matulog mamaya, sabihin o i-text sa isang taong pinagkakatiwalaan mo: "Medyo anxious ako lately."',
      carry:
        'Kapag may isang taong nakakaalam, gumagaan ang mahihirap na araw.',
    },
    {
      title: 'Ang kinuha sa iyo ng anxiety',
      story:
        'Pagkatapos ng trabaho, dinadalaw ni Carla si Mae na may dalang isang box ng ensaymada at nagso-sorry dahil hindi siya nakapunta sa birthday nito. Niyakap siya ni Mae: "Next time, kahit late ka, pumunta ka lang." Sa jeep pauwi, binibilang ni Carla ang mga kinuha ng anxiety ngayong taon: ang birthday na iyon, ilang gabi kasama ang barkada, maraming tulog, ang Carla na madaling tumawa. Tina-tap niya ang gusto niyang mabawi. Nasa pinakataas: oras kasama ang mga mahal niya.',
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
      mission:
        'Mamayang gabi, isulat ang pinakamahalagang dahilan mo sa maliit na papel at ilagay ito kung saan mo makikita bukas.',
      carry:
        'Alalahanin ang dahilan mo. Hayaan itong tulungan ka sa isang mahirap na sandali ngayon.',
    },
    {
      title: 'Ang gumagana para sa iyo',
      story:
        'Friday huddle. May isang pangungusap na inihanda si Carla: may client na pumuri sa teammate niyang si Paolo ngayong linggo. Kumakabog ang puso niya habang naghihintay. Dalawang beses siyang humihinga nang mahaba palabas, dinadama ang mga paa niya sa sahig at sinasabi sa sarili, "Isa-isa lang." Tapos sinabi na niya. Medyo nanginig ang boses niya. Tumango ang manager, at ngumiti nang malapad si Paolo. Ngayong gabi, pinipili niya ang best tools niya. Bukas na ang reunion.',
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
          'Pagpangalan sa thinking trap',
          'Paglalakad',
          'Pakikipag-usap sa isang tao',
          'Ang mga mabait kong salita',
          'Isang minuto ng buong atensyon',
        ],
      },
      mission:
        'Sa biyahe o break mo ngayon, gamitin ang best tool mo nang dalawang minuto habang kalmado ka.',
      carry:
        'Ang practice sa kalmadong araw ang nagpapagaan sa mahihirap na araw.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Sabado ng gabi, sa labas ng isang restaurant sa Kapitolyo, masikip ang dibdib ni Carla. Humihinga siya papasok nang apat, palabas nang anim, at nagte-text kay Ella: "Nandito na ako." Tapos pumapasok siya. Kinakawayan siya ni Bea. Sa unang oras, tahimik si Carla. Pagdating ng pangalawa, tumatawa na siya sa mga lumang kuwento. Babalik pa ang anxiety, at alam niya iyon. Ngayon, may plano na siya, gawa mula sa sarili niyang mga pinili.',
      idea: [
        'Balikan ang day 1. Mula noon, natutunan mo kung paano gumagana ang alarm mo, paano pakalmahin ang katawan mo, paano i-check ang isang iniisip na nagpapakaba, at paano harapin ang mga iniiwasan mo sa maliliit na hakbang.',
        'Puwedeng bumalik ulit ang anxiety. Bahagi iyan ng pagiging tao. Ang kaibahan ngayon, may plano ka na, gawa mula sa sarili mong mga pinili. Ituloy mo itong gamitin, at balikan ang kahit anong araw kapag kailangan mo ng paalala.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Narito ang plano mo, binuo mula sa mga pinili mo. Balikan ito tuwing tumataas ang anxiety.',
      },
      mission:
        'Ngayong araw, isulat ang susunod mong hakbang sa hagdan at ang araw na gagawin mo ito, at sabihin sa isang tao.',
      carry:
        'Kapag bumalik ang anxiety, buksan ang plano mo at gumamit ng isang tool. Alam mo na kung paano.',
    },
  ],
};
