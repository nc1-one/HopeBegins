import type { FreedomPathContent } from '../types';

export const ANXIETY_TL: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Lumaya sa anxiety at kaba: libreng 21-day path | HopeBegins',
  metaDescription:
    'Libreng 21-day path para sa anxiety at kaba. Ilang minuto kada araw: dahan-dahang paghinga, pag-check sa mga worry, at paisa-isang pagharap sa iniiwasan mo.',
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
    'Para sa iyo ang path na ito kung madalas sumasagabal sa araw mo ang worry, ang mabilis na tibok ng puso o ang paninikip ng dibdib. Sa loob ng 21 araw, matututunan mo kung paano gumagana ang anxiety at magpa-practice ka ng mga skill na nagpapahina rito: dahan-dahang paghinga, pag-check sa mga iniisip na nagpapakaba sa iyo, at paisa-isang pagharap sa mga iniiwasan mo.',
    'Ilang minuto lang bawat araw: isang eksena mula sa kuwento ni Carla, isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang mission para sa araw mo. May daily check-in na nagtatanong kung may nagawa kang brave, gaya ng isang hakbang papunta sa iniiwasan mo dahil sa anxiety, o paggamit ng tool sa halip na tumakas. Na-miss mo ang isang araw? Ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
  hero: {
    name: 'Carla',
    intro:
      '27 na si Carla, bank teller sa Pasig na nag-e-MRT papasok sa trabaho. Sumisikip ang dibdib niya bago ang morning huddle, at hinahayaan lang niyang mag-ring ang mga tawag galing sa unknown number. Matagal na rin siyang hindi sumasama sa lakad ng barkada, at nami-miss na niya sila.',
  },
  marker: {
    ask: 'May nagawa ka bang brave ngayon?',
    yes: 'May nagawa akong brave ngayon',
    hard: 'Nanalo ang anxiety ngayon',
    yesReply:
      'Bilang iyan. Bawat brave na hakbang, kahit maliit, ay nagtuturo sa alarm mo na kaya mo. Good job ngayong araw.',
    hardReply:
      'Salamat sa pagsabi ng totoo. Isipin kung saan nanalo ang anxiety ngayon, tapos bukas, subukan ang mas maliit na bahagi nito. Sa ngayon, makakatulong ang dalawang minutong dahan-dahang paghinga. Nandiyan pa rin ang mga brave na araw mo.',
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
    steps: 'Mga hakbang papunta sa iniiwasan ko',
    people: 'Sino ang puwede kong lapitan',
  },
  help: {
    title: 'Kailan dapat humingi ng dagdag na tulong',
    text: [
      'Magpakonsulta sa doktor o mental health professional kung ilang linggo ka nang napipigilan ng anxiety na pumasok sa trabaho o school, makatulog o makipagkita sa mga tao, o kung nagkakaroon ka ng panic attacks. Kung may bago kang nararamdaman sa katawan, gaya ng pananakit ng dibdib o hirap huminga, magpatingin muna sa doktor para matiyak na walang pisikal na dahilan.',
      'Epektibo ang therapy para sa anxiety. Ang CBT, ang approach sa likod ng path na ito, ay isa sa mga pinakanasubok na treatment, at maiaangkop ito ng isang counselor o psychologist sa buhay mo. Kung matagal mo nang pinapaliban ang pag-book ng session, puwede iyang maging isa sa mga hakbang mo rito.',
      'Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa isang crisis line. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras.',
    ],
  },
  days: [
    {
      title: 'Ang alarm system mo',
      story:
        'Lunes ng umaga sa bank branch sa Pasig. Habang tinatawag ng manager ang lahat sa huddle, sumisikip ang dibdib ni Carla at nanginginig ang mga kamay niya. Na-check na ng doktor ang puso niya last month at wala namang problema, so ano ito? Sa CR, nababasa niya na parang alarm ang anxiety, at tina-tap niya ang mga sign na meron siya. Tapos inaayos niya ang ID lace niya at bumabalik sa labas. Nagsimula na pala ang huddle nang wala siya.',
      idea: [
        'Alarm ng katawan mo ang anxiety. Kapag may naramdamang panganib ang utak mo, pinabibilis nito ang tibok ng puso at paghinga mo para makatakbo ka o makalaban. Useful iyan kapag may totoong panganib.',
        'Ang problema, tumutunog din ang alarm mo nang alas-dos ng madaling-araw, o kapag tinawag ng manager mo ang pangalan mo. Walang sira sa iyo. Masyado lang sensitive ang alarm, at iyan ang gagawin natin sa susunod na 20 araw: hinaan ito.',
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
        'Tuwing sumisikip ang dibdib mo ngayon, sabihin nang mahina sa sarili mo: ito ang alarm ko.',
      carry: 'Hindi laging may sunog kapag malakas ang alarm.',
    },
    {
      title: 'Mas mahabang hinga palabas',
      story:
        'Huminto ang MRT galing Cubao sa pagitan ng dalawang station, siksikan at mainit. Umiikli at bumibilis ang hinga ni Carla. Kumakapit siya sa strap at nagbibilang: hinga papasok nang apat, palabas nang anim. Eleven minutes na hindi umaandar ang tren. Dalawang beses siyang nawawala sa bilang at umuulit. Bumabagal nang kaunti ang tibok ng puso niya, hindi gaano. Sa Ortigas, bumababa siya kasabay ng dagsa ng tao, nagbibilang pa rin nang pabulong. Kinagabihan, tina-tap niya ang una niyang brave na araw.',
      idea: [
        'Kapag tumunog ang alarm, bumibilis at bumababaw ang paghinga mo. Ang mabagal at mahabang hinga palabas ay nagsasabi sa katawan mo na ligtas ka, at nagsisimulang bumagal ang tibok ng puso mo.',
        'Ang paghinga ang isang bahagi ng alarm na kaya mong kontrolin nang sadya. Huminga papasok nang mga apat na bilang, tapos palabas nang anim. Kadalasan, sa dalawang minuto nito, humihina nang kaunti ang alarm, sa MRT man o sa desk mo.',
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
        'Pagkatapos ng mahabang Sunday lunch sa bahay ng Lola niya sa Marikina, nasa kama na si Carla pagsapit ng alas-nuwebe, nag-i-scroll. Tapos dumarating ang kaba tungkol sa huddle sa Lunes. Dumating din ito noong isang Linggo, halos parehong oras. Tina-tap niya ang mga pattern niya: trabaho, gabi, social media at ang iniisip ng iba tungkol sa kanya. Itinatago niya ang phone sa drawer ng side table. Makalipas ang twenty minutes, kinukuha niya ulit ito at nag-i-scroll hanggang alas-onse.',
      idea: [
        'Madalas may schedule ang anxiety. Sa maraming tao, tumataas ito tuwing Linggo ng gabi o sa araw na dumating ang bill, at mas lumalala kapag pagod o gutom sila.',
        'Kapag alam mo na ang oras mo, makakapagplano ka: huminga muna bago ang meeting, i-charge ang phone sa labas ng kuwarto. Kung parang bigla na lang itong sumusulpot, i-tap mo rin iyon, at balikan mo pagkalipas ng isang linggo.',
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
        'Bago matulog, magsulat ng isang linya tungkol sa kung kailan lumabas ang anxiety ngayon at kung ano ang nangyari bago nito.',
      carry:
        'Kung tumaas ang anxiety ngayon, tingnan ang oras at kung ano ang ginagawa mo bago nito.',
    },
    {
      title: 'Balik sa ngayon',
      story:
        'Sa teller window, nagtataas ng boses ang isang client dahil sa tagal ng pila. Umaalis siya, at tumatakbo na ang isip ni Carla papunta sa complaint at sa memo na may pangalan niya. Nanginginig ang kamay niya habang binibilang ang susunod na deposit, at nawawala siya sa bilang sa kalagitnaan. Inilalapat niya ang dalawang palad sa malamig na counter nang ilang segundo, tapos inuulit ang bilang mula sa umpisa. Nasa window na ang susunod na client.',
      idea: [
        'Halos puro tungkol sa future ang anxiety. Paulit-ulit itong nagtatanong ng what if: what if pumalpak ako, what if magalit sila? Kumikilos ang katawan mo na parang nandito na ang sandaling iyon.',
        'Sa present lang gumagana ang senses mo. Kapag pinangalanan mo ang nakikita mo at ang nasa ilalim ng mga kamay mo, bumabalik ang atensyon mo sa kuwarto, at nababawasan ang gatong ng alarm.',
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
        'Break ni Carla nang mag-buzz ang phone niya: unknown number. Parang nahulog ang sikmura niya. Hinahayaan niya itong mag-ring, gaya ng dati, tapos tatlong beses niyang sine-search online ang number. Walang lumalabas. Chine-check niya ulit ang missed calls sa MRT at isa pa bago mag-dinner, at nandoon pa rin ang worry tuwing titingin siya. Kinagabihan, tina-tap niya ang dalawang habit na kilalang-kilala niya: pagtingin sa phone at paulit-ulit na pag-iisip dito.',
      idea: [
        'Parang alon ang anxiety. Tumataas ito, umaabot sa peak, tapos bumababa, kadalasan sa loob ng ilang minuto, kapag hinayaan mo itong dumaan. Kapag nilabanan mo ito o tinakbuhan, madalas mas tumatagal ang alon.',
        'Nakakatulong sandali ang mga quick-relief habit gaya ng pag-check o pag-alis. Pero sinasabi rin nila sa alarm mo na delikado ang pakiramdam, kaya sa susunod, mas maaga itong tumutunog. I-tap ang karaniwan mong ginagawa.',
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
          'Mabilis gumana ang pag-alis, at mas hirap ka sa susunod. Subukang manatili nang isang minuto nang mas matagal kaysa gusto mo, at panoorin ang ginagawa ng alon.',
          'Sandaling nalilihis ang isip mo sa phone, tapos nandoon pa rin ang worry pag-angat ng tingin mo. Bago mo ito abutin, huminga nang dahan-dahan nang tatlong beses.',
          'Kumakalma ka hanggang sa susunod na duda, tapos kailangan mo ulit magtanong. Maghintay muna nang sampung minuto, at tingnan kung kusang bababa ang pakiramdam.',
          'Parang nilulutas mo ang problema kapag inuulit-ulit mo ito sa isip, pero kadalasan, pinatutunog lang nito ang alarm. Isulat ang worry at balikan ito mamaya, sa nakatakdang oras.',
          'Ang pinigilang pakiramdam, madalas bumabalik nang mas malakas. Pangalanan mo na lang ito, malakas kung kaya mo: anxiety ito, at lilipas ito.',
          'Namamanhid sandali ang pakiramdam sa pag-scroll, at madalas may bago ka pang maiisip na ika-worry. Subukan ang dalawang minutong lakad o isang basong tubig.',
          'Gumagana ang pagpapaka-busy hanggang huminto ka, tapos naghihintay na ang worry sa katahimikan. Sadyang huminto nang isang minuto at hayaang tumaas at bumaba ang pakiramdam.',
        ],
      },
      mission:
        'Kapag tumaas ang alon ngayon, mag-set ng three-minute timer at huwag munang gumawa ng kahit ano hanggang tumunog ito.',
      carry:
        'Kung may dumating na alon ngayon, hayaan itong tumaas at panoorin itong kusang bumaba.',
    },
    {
      title: 'Hulihin ang mga what if',
      story:
        'Mid-morning, may message kay Carla ang supervisor niyang si Ma\'am Joy: "Usap tayo after closing?" Tumatalon agad ang isip niya: may mali ako, lagot ako. Binubuksan niya ang thought check. Gaano ba talaga ito kalamang? Balanse ang cash niya araw-araw ngayong buwan. Medyo nakakatulong iyon, pero masikip pa rin ang sikmura niya buong hapon. Pagsapit ng closing, hinihiling ni Ma\'am Joy na tulungan niyang i-train ang bagong teller. Umoo si Carla at bumalik sa pag-balance ng drawer niya.',
      idea: [
        'Nagpapalakas sa isa\'t isa ang mga iniisip mo at ang alarm mo. Kapag naisip mong "What if pumalpak ako rito?", bumibilis ang tibok ng puso mo, at dahil dito, parang mas totoo ang naisip mo.',
        'Hula lang ang isang iniisip na nagpapakaba sa iyo, at puwedeng i-check ang hula. Gaano ba talaga ito kalamang? Ano ang sasabihin mo sa kaibigang ganito rin ang iniisip? Itanong mo pareho bago ka maniwala.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Piliin ang pinakamalakas na worry mo ngayon at i-check ito, isang tap sa bawat hakbang.',
      },
      mission:
        'Isulat ang isang what if ngayon, at sa tabi nito, ang mas malamang na mangyari.',
      carry:
        'Kapag may what if na sumulpot ngayon, itanong: ano ang mas malamang na mangyari?',
    },
    {
      title: 'Mga thinking trap',
      story:
        'Biyernes ng gabi, napupuno ang barkada group chat ng photos mula sa videoke night na hindi pinuntahan ni Carla. Nagse-send siya ng heart. Makalipas ang isang oras, wala pa ring nagre-reply. "Sawa na sila sa akin," naiisip niya, at sumisikip ang dibdib niya. Binubuksan niya ang listahan ng thinking traps at humihinto sa mind reading. Hindi naman niya talaga alam ang iniisip nila. Itinataob niya ang phone at nagtitimpla ng salabat. Hatinggabi, nag-reply si Bea ng sleeping emoji.',
      idea: [
        'Kapag anxious, paulit-ulit na nahuhulog ang isip sa parehong mga trap, gaya ng pag-expect ng pinakamasama o panghuhula sa iniisip ng iba. Mas madalas ito kapag pagod ka.',
        'Kapag nasabi mong "mind reading iyan," mas tunog lumang habit mo na lang ang iniisip. May tanong para mahuli ang bawat trap. I-tap ang isa sa ibaba para makita ito.',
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
          'Ang isang mali sa trabaho, nagiging pagkawala ng trabaho. Itanong: ano ang pinakamalamang, at kakayanin ko ba kung mangyari nga ang pinakamasama?',
          'Sigurado ka nang papalpak ang isang bagay kahit hindi pa ito nangyayari. Bilangin kung ilang beses talagang nagkatotoo ang mga hula ng worry mo.',
          'Akala mo alam mo ang iniisip ng iba tungkol sa iyo, at kadalasan ang pinakamasama pa. Ano ang talagang alam mo, at ano ang hula lang?',
          'Perfect o palpak lang ang tingin mo, walang gitna. Ano kaya ang itsura ng six out of ten dito?',
          'Mga patakarang gaya ng "Hindi ako dapat magkamali kahit kailan" ang nagpapatakbo sa araw mo. Ganyan ka rin ba kahigpit sa isang kaibigan?',
          'Sinisisi mo ang sarili mo sa bad mood ng isang kaibigan, kahit maraming puwedeng dahilan. Mag-isip ng dalawa pang paliwanag.',
        ],
      },
      mission:
        'Sa papel mamayang gabi, isulat ang isang worry mo ngayong araw at ang pangalan ng trap nito.',
      carry:
        'Hulihin ang isang thinking trap ngayon at tawagin ito sa pangalan nito.',
    },
    {
      title: 'Bigyan ng oras ang worry',
      story:
        'Buong araw sumisingit ang mga worry ni Carla, mula sa bill sa kuryente hanggang sa blood pressure ng nanay niya. Tina-type niya ang bawat isa sa notes at sinasabihan, "Mamaya na." Hindi laging gumagana; dalawang beses pa rin siyang nagse-search ng blood pressure numbers sa desk niya. Alas-sais y medya, sa dining table, binabasa niya ang listahan. May magagawa siya sa dalawa: bayaran ang bill at i-book ang checkup ng nanay niya. Ginagawa niya pareho bago mag-dinner. Naiiwan sa listahan ang iba.',
      idea: [
        'Bihirang gumana ang pagpilit na tumigil sa pag-aalala. Ibang paraan ang worry time: itinatabi mo ang mga worry mo para sa mga 15 minuto bawat araw, sa parehong oras.',
        'Kapag may worry na sumulpot, isulat ito at sabihin, "Mamaya na." Sa worry time, tanungin ang bawat isa: may magagawa ba ako tungkol dito? Kung oo, piliin ang unang gagawin. Kung wala, i-cross out muna ito para sa araw na iyon.',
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
        'Sabihin sa bawat worry na dumating ngayon: mamaya na, sa worry time ko.',
    },
    {
      title: 'Ang basics ng katawan mo',
      story:
        'Araw ng sweldo. Hindi na naman nag-almusal si Carla, at isang malaking iced coffee ang iniinom niya bago ang huddle. Pagsapit ng alas-diyes, bumibilis ang tibok ng puso niya at nanginginig ang mga kamay niya habang nagbibilang ng pera. Anxiety ba ito o caffeine? Malamang pareho. Pagdating ng merienda, nag-order siya ng milk tea dahil nakasanayan na, at kalahati na ang naiinom niya bago niya naisip. Pauwi, dumadaan siya sa sari-sari store para bumili ng pandesal at itlog para bukas.',
      idea: [
        'Pinabibilis ng kape at energy drinks ang tibok ng puso mo, at parang anxiety ang pakiramdam ng mabilis na tibok. Ganoon din ang panginginig kapag nag-skip ka ng meal. Kapag kulang sa tulog, mas madaling tumunog ang alarm.',
        'Napapakalma ng alak ang ibang tao nang isang gabi, tapos mas mabigat ang kinabukasan. Kadalasan, hindi ito ang sanhi ng anxiety. Pero nilalakasan nila ang volume, at mas madali silang baguhin kaysa sa karamihan ng bagay.',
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
        'Ihanda na mamayang gabi ang almusal mo bukas para makakain ka bago umalis ng bahay.',
      carry:
        'Pumili ng isang basic na pag-aalaga sa katawan ngayon, gaya ng maayos na lunch o mas maagang tulog.',
    },
    {
      title: 'Igalaw ang katawan',
      story:
        'Audit week sa branch. Buong araw, tumatapik ang paa ni Carla sa ilalim ng counter. Pag-uwi, humihiga siya para mag-scroll, pero ayaw kumalma ng katawan niya. Bumabangon siya at naglalakad sa barangay nang sampung minuto, dalawang beses dumadaan sa parehong basketball court. Busy pa rin ang isip niya, pero pagod na rin sa wakas ang mga binti niya. Pagbalik sa bahay, may message ang pinsan niyang si Mae: sa Sabado ang birthday party.',
      idea: [
        'Pinupuno ng anxiety ang katawan mo ng enerhiya para tumakbo o lumaban. Kapag hindi ka gumagalaw, walang mapuntahan ang enerhiya, kaya umiikot ito bilang tensyon at hindi mapakaling isip.',
        'Kapag gumalaw ka, nagagamit ang ilan dito, at mas madali kang kumalma pagkatapos. Hindi kailangang exercise ito. Bilang ang mabilis na lakad, pati ang pagsayaw sa isang kanta sa kuwarto mo.',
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
        'Sabado. Paggising pa lang ni Carla, kinakabahan na siya sa party ni Mae, lalo na sa mga titang magtatanong tungkol sa boyfriend. Pagsapit ng tanghali, masikip na ang dibdib niya. Nagme-message siya kay Mae na masama ang pakiramdam niya, at hindi na siya umaalis ng bahay. Mabilis ang ginhawa. Pagsapit ng gabi, mabigat na ang pakiramdam niya at paulit-ulit niyang tinitingnan ang stories ni Mae. Tina-tap niya ang "Nanalo ang anxiety ngayon," at anim pa rin ang brave na araw niya. Inililista niya ang mga iniiwasan niya, at tumitigil siya pagdating sa eleven.',
      idea: [
        'Gumagana agad ang pag-iwas. Hindi mo sinasagot ang tawag o pinapaliban mo ang pagpapatingin sa doktor, at parang patunay ang ginhawa na tama ang pag-iwas.',
        'Pero dahil hindi ka pumupunta, hindi mo nalalaman na kaya mo pala. Ganoon pa rin kalaki ang takot, at humahaba ang listahan ng mga iniiwasan mo. Para lang sa pagtingin sa listahan ang araw na ito.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang mga iniiwasan mo nitong mga nakaraang araw? I-tap lahat ng tugma, at hayaan mo muna sila diyan ngayon.',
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
        'Isulat agad ang bawat bagay na gusto mong iwasan ngayon, habang nangyayari.',
      carry:
        'Kahit ano ang iwasan mo ngayon, isama sa listahan. Bukas, magsisimula ka sa pinakababa.',
    },
    {
      title: 'Buuin ang hagdan mo',
      story:
        'Linggo. Tinitingnan ni Carla ang listahan niya kahapon at napapagod siya sa pagbasa pa lang. Kinokopya niya ito sa likod ng isang resibo, pinakamadali sa ibaba. Una ang pagsagot sa isang tawag mula sa unknown number. Sunod ang pag-reply sa barkada chat, tapos merienda kasama ang mga officemate. Malapit sa taas ang pagsasabi ng isang bagay sa morning huddle, at ang barkada reunion ang pinakamataas na baitang. Binibilugan niya ang pinakababa at isinisilid ang resibo sa wallet niya.',
      idea: [
        'Para makalabas sa pag-iwas, harapin ang mga bagay nang paisa-isa, simula sa pinakamadali. Dapat medyo nakakakaba ang unang baitang pero kayang-kaya pa rin. Kung sobra kang natatakot dito, hatiin mo pa.',
        'Manatili sa bawat hakbang hanggang humupa ang anxiety, at ulitin ito nang ilang beses bago umakyat. Kadalasan, mas madali na ang pangalawang beses kaysa sa una, at senyales iyon na puwede ka nang umakyat.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Anong mga hakbang ang puwede mong gawin? I-tap ang mga mahirap pero kaya.',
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
        'Isulat sa papel ang hagdan mo, pinakamadali sa ibaba, at bilugan ang unang baitang.',
      carry:
        'Magsimula sa pinakababang baitang, kahit mukhang masyadong madali.',
    },
    {
      title: 'Gumawa ng isang hakbang',
      story:
        'Lunch break, umiilaw ang phone ni Carla: unknown number. Kumakabog ang puso niya. Hinahayaan niya itong mag-ring nang dalawang beses, humihinga nang mahaba palabas at sinasagot ito. Ang clinic pala, kino-confirm ang checkup ng nanay niya sa Huwebes. Isang minuto lang ang tawag. Umaakyat sa seven out of ten ang anxiety niya habang nagsasalita siya, at three na lang bago pa niya maubos ang kanin niya. Kinagabihan, tina-tap niya ang "May nagawa akong brave ngayon."',
      idea: [
        'Ngayon, gagawin mo ang pinakababang hakbang sa hagdan mo. Asahan mong tataas ang anxiety pagsimula mo. Ibig sabihin noon, gumagana ang practice.',
        'Manatili hanggang magsimula itong bumaba, na kadalasan ay mas maaga kaysa inaasahan mo. I-rate ito out of ten sa simula at sa dulo. Kung sobra na, huminto, huminga nang dahan-dahan, at pumili ng mas maliit na hakbang sa susunod.',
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
        'Gusto ni Carla na mag-sorry kay Mae dahil hindi siya nakapunta sa party. Nagta-type siya ng message, binubura, at nagsisimula ulit. Pang-anim na beses na niyang binabasa ito nang tumigil siya at i-send na lang nang ganoon. Tapos isinisilid niya ang phone sa bag nang isang oras, at iyon ang mahirap. Buong oras, parang hinahalukay ang sikmura niya. Pagtingin niya, seen na ni Mae pero wala pang reply.',
      idea: [
        'Safety habits ang tawag sa mga ginagawa mo para mabawasan ang kaba, gaya ng paghingi ng reassurance o pagbasa ulit ng message bago i-send. Sandali lang ang ginhawang dala nila.',
        'Habang tumatagal, iniisip ng alarm mo na ang habit ang nagligtas sa iyo, kaya naka-high pa rin ito. Bitawan ang isa, kahit kaunti, at makikita mong okay ka kahit wala ito. Kung inuubos ng pagche-check o pagtatanong ang ilang oras sa araw mo, puwede kang gabayan ng isang counselor dito.',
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
        'Maghintay nang sampung minuto sa susunod na gusto mong mag-check o magtanong ulit.',
      carry:
        'Laktawan ang isang check ngayon at tingnan kung kumusta ka kahit wala ito.',
    },
    {
      title: 'Kausapin ang sarili na parang kaibigan',
      story:
        'Sa morning huddle, biglang tinawag ng manager si Carla para i-explain ang bagong savings promo. Uminit ang mukha niya at nanginig ang boses niya, pero natapos niya. Pagkatapos, sa pantry, nagsisimula ang lumang boses: "Ano bang problema mo? Nakita ng lahat." Sinasagot ito ni Carla gaya ng sasabihin ng kapatid niyang si Ella: "Anxiety iyon, at sumagot ka pa rin." Medyo peke ang dating sa kanya. Inuulit niya ito habang nire-refill ang water bottle niya.',
      idea: [
        'Madalas may kasamang malupit na boses sa loob ang mga anxious na sandali: "Ano bang problema mo? Umayos ka nga." Nagdadagdag ang boses na iyan ng takot sa ibabaw ng takot, at pinalalakas nito ang alarm.',
        'Subukang sagutin ito gaya ng gagawin ng isang mabuting kaibigan. Piliin na ang mga salita nang maaga, kasi mahirap silang hanapin sa mismong sandali. Pumili ng mga linyang pinaniniwalaan mo, kahit parang weird pa silang sabihin sa unang ilang beses.',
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
        'Kopyahin ang isa sa mga mabait mong salita sa maliit na papel at itago ito sa wallet mo.',
      carry:
        'Kapag nagsalita ang malupit na boses ngayon, sagutin ito ng isa sa mga mabait mong salita.',
    },
    {
      title: 'Mabuhay kahit hindi sigurado',
      story:
        'Pinost sa barkada chat ang reunion: sa susunod na Sabado, sa isang restaurant sa Kapitolyo. Napupuno ng tanong ang isip ni Carla, lalo na kung nagtatampo sila kasi ang dami niyang na-miss. Nagsisimula siyang mag-message kay Bea para itanong kung sino ang pupunta, tapos binubura niya. Nagta-type siya ng "Pupunta ako" sa group chat at sinesend bago pa niya mabasa ulit. Tapos apat na beses niyang chine-check ang chat bago matulog. Dalawa ang nag-react ng thumbs up.',
      idea: [
        'Malaking bahagi ng anxiety ang pangangailangang makasiguro. Naghahanap at nagtatanong tayo hanggang maging sigurado, pero hindi tumatagal ang pakiramdam na iyon, kasi walang makakasiguro tungkol sa ibang tao o sa future.',
        'Habang pina-practice mo, mas nasasanay kang hindi alam ang sagot. Magsimula kung saan maliit ang taya, gaya ng paghihintay nang isang oras bago mag-check ng reply. Mas kaya mo na pagkatapos ang mas malalaking hindi mo pa alam.',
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
        'Pumili ng lunch o daan pauwi ngayon nang hindi nagtatanong o nagse-search muna.',
      carry:
        'Sagutin ng "siguro" ang isang what if ngayon, tapos ituloy ang ginagawa mo.',
    },
    {
      title: 'Isang minuto ng ngayon',
      story:
        'Buong umaga, tumatakbo ang isip ni Carla papunta sa Sabado. Sa MRT, sinusubukan niyang ibigay ang isang minuto sa kape sa kamay niya, kung gaano kainit ang cup at kung gaano kapait ang unang higop. Anim na beses lumilipad ang isip niya sa reunion sa loob ng minutong iyon, at bawat beses, ibinabalik niya ito sa cup. Pagdating ng Ortigas, Sabado na ulit ang iniisip niya. Inuubos niya ang kape habang naglalakad papunta sa branch.',
      idea: [
        'Sa mindfulness, ibinabalik mo ang atensyon mo sa ginagawa mo ngayon tuwing hinihila ito ng anxiety papunta sa future. Mawawala ulit ito agad. Ang pagbabalik mismo ang exercise.',
        'Pinakamaganda itong gawin sa mga ordinaryong sandali, gaya ng unang higop ng kape o ng lakad papunta sa sakayan ng jeep. Maikling pahinga na ng isip mo mula sa mga what if ang isang minutong buong atensyon.',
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
        'Kainin nang dahan-dahan ang unang tatlong subo ng susunod mong kain, at tikman talaga ang lasa.',
      carry:
        'Ibigay ang buong atensyon mo sa isang ordinaryong minuto ngayon. Kapag lumipad ang isip mo, ibalik ito.',
    },
    {
      title: 'Magbukas sa isang tao',
      story:
        'Gabi, kumakatok ang nakababatang kapatid ni Carla na si Ella, may dalang dalawang mug ng hot choco. "Ilang linggo ka nang tahimik, Ate." Muntik nang sabihin ni Carla na ayos lang siya. Sa halip, sinabi niya, "Anxious ako lately. Sobra." Awkward ang pagkakasabi. Umupo si Ella sa kama, halos nakikinig lang, tapos tinanong kung ano ang nakakatulong. Ipinakita ni Carla ang dahan-dahang paghinga, at mali ang pagkakagawa ni Ella, kaya tinatawanan niya ang sarili. Bago lumabas, pinag-promise niya si Carla na magte-text bago ang reunion.',
      idea: [
        'Gusto ng anxiety na tahimik ka lang. Nag-aalala kang maging pabigat, o baka hindi ka maintindihan, at kapag kinikimkim, madalas mas lumalaki ito kaysa sa totoo.',
        'Kadalasan, may ginhawang dala ang pagsasabi sa isang taong pinagkakatiwalaan mo, at may puwedeng kumumusta sa iyo sa mahihirap na araw. Puwedeng maikli ang unang sasabihin mo: "Medyo anxious ako lately."',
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
        'Sabihin o i-text sa isang taong pinagkakatiwalaan mo mamayang gabi: "Medyo anxious ako lately."',
      carry:
        'Magsabi sa isang tao. Saka mo na pag-isipan kung gaano pa karami ang ikukuwento mo.',
    },
    {
      title: 'Ang kinuha sa iyo ng anxiety',
      story:
        'Wala pa ring reply si Mae, kaya pagkatapos ng trabaho, nagdadala si Carla ng isang box ng ensaymada sa bahay nito at personal na nagso-sorry. Niyakap siya ni Mae: "Next time, kahit late ka, pumunta ka lang." Sa jeep pauwi, binibilang ni Carla ang mga kinuha ng anxiety ngayong taon. Kasama ang birthday ni Mae, at karamihan ng barkada nights mula March. Tina-tap niya ang gusto niyang mabawi at inilalagay sa pinakataas ang oras kasama ang mga mahal niya.',
      idea: [
        'Sobrang dahan-dahan kumuha ang anxiety kaya tumitigil ka nang magbilang: isang party na nilaktawan dito, isang gabing walang tulog dahil sa what if doon.',
        'Kapag alam mo ang gusto mong mabawi, may dahilan kang gawin ang mahihirap na hakbang sa path na ito. Kapag nakakatakot ang isang hakbang, nakakatulong na alalahanin kung bakit mo ito ginagawa para matuloy mo.',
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
        'Isulat ang pinakamahalagang dahilan mo sa maliit na papel at ilagay sa may pinto, kung saan mo ito makikita bukas.',
      carry:
        'Sa isang mahirap na sandali ngayon, alalahanin muna ang dahilan mo.',
    },
    {
      title: 'Ang gumagana para sa iyo',
      story:
        'Friday huddle. May isang pangungusap na inihanda si Carla: may client na pumuri sa teammate niyang si Paolo ngayong linggo. Kumakabog ang puso niya habang naghihintay ng tiyempo. Dalawang beses siyang humihinga nang mahaba palabas at sinasabi sa sarili, "Isa-isa lang." Tapos sinasabi na niya, medyo mabilis. Tumatango ang manager at lumilipat sa cash count. Sa lunch, nagpapasalamat si Paolo, medyo nahihiya. Bukas na ang reunion.',
      idea: [
        'Marami ka nang nasubukang tool sa loob ng tatlong linggo, at malamang iilan lang talaga ang tumulong nang husto. Iba-iba iyon sa bawat tao.',
        'Piliin na ang sa iyo ngayon habang kalmado ka, para hindi mo na sila hinahanap habang kumakabog ang dibdib mo. Isama ang tool na nakatulong kahit kaunti. Mapupunta sila sa plano mo bukas.',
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
        'Sabado ng gabi, sa labas ng restaurant sa Kapitolyo, masikip ang dibdib ni Carla. Humihinga siya papasok nang apat, palabas nang anim, at nagte-text kay Ella: "Nandito na ako." Sa loob, kinakawayan siya ni Bea. Sa unang oras, halos nakikinig at kumakain lang si Carla. May nagtanong tungkol sa bangko, at sumagot siya nang hindi nire-rehearse. Umuuwi siya bago magsimula ang videoke. Sa jeep pauwi, inilalabas niya ang resibo at ine-ekisan ang pinakamataas na baitang.',
      idea: [
        'Three weeks ago, mabilis na tibok lang ng puso ang anxiety na hindi mo maipaliwanag. Ngayon, alam mo nang alarm ito na masyadong madaling tumunog, at may mga paraan ka nang hinaan ito.',
        'Tutunog ulit ito, baka sa isang Linggo ng gabi o bago ang isang bagong bagay. Kapag nangyari iyon, buksan ang plano sa ibaba. Gawa ito mula sa sarili mong mga pinili, at nandiyan ang susunod na baitang ng hagdan mo.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang plano mo, gawa mula sa mga pinili mo. Buksan ito kapag tumunog ang alarm.',
      },
      mission:
        'Piliin ang susunod mong baitang, lagyan ng petsa, at sabihin sa isang tao kung ano ito.',
      carry:
        'Kapag tumunog ulit ang alarm, buksan ang plano mo at gumamit ng isang tool mula rito.',
    },
  ],
};
