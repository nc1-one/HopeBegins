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
    'Para sa iyo ang path na ito kung lagi nang sumasagabal ang anxiety sa araw mo, mula sa paninikip ng dibdib bago pumasok hanggang sa mga imbitasyong lagi mong tinatanggihan. Sa loob ng 21 araw, matututunan mo kung paano gumagana ang anxiety sa katawan at isip mo, at magpa-practice ka ng mga skill na nagpapahina rito, simula sa dahan-dahang paghinga hanggang sa pagharap sa mga iniiwasan mo, pinakamadali muna.',
    'Ilang minuto lang bawat araw. Nagsisimula ito sa isang linya tungkol sa sarili mong araw, tapos isang idea, isang practice na gagawin mo sa pag-tap, at isang mission para mamaya, malayo sa phone. May daily check-in na nagtatanong kung may nagawa kang brave, gaya ng isang hakbang papunta sa iniiwasan mo dahil sa anxiety, o paggamit ng tool sa halip na tumakas. Nadadagdag ang bawat oo sa total na hindi bumababa. Kapag na-miss mo ang isang araw o nanalo ang anxiety, walang nare-reset, at sa phone mo lang naka-save ang mga sagot mo.',
  ],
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
      opener:
        'Kapag kumakabog ang puso mo bago ang meeting, o sumisikip ang dibdib mo sa jeep na naipit sa traffic, parang may mali sa iyo. Ngayong araw, aalamin mo kung ano talaga ang ginagawa ng katawan mo, at ita-tap mo kung saan mo ito nararamdaman.',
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
      opener:
        'Sa siksikang MRT na huminto sa pagitan ng mga station, o sa waiting room bago tawagin ang pangalan mo, puwedeng umikli at bumilis ang hinga mo nang hindi mo namamalayan. Matututo ka ngayon ng paraan para pabagalin ito, na hindi mapapansin ng mga katabi mo.',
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
      opener:
        'Linggo ng gabi ba dumarating ang kaba, pagkatapos ng mahabang lunch kina Lola, habang nasa kama ka at palapit na ang Lunes? I-tap ang mga oras na madalas itong dumating sa iyo, at mapupunta ang mga ito sa planong bubuuin mo sa Day 21.',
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
      opener:
        'Isang matalim na comment lang mula sa customer o sa boss, puwede nang tumakbo ang isip mo papunta sa complaint at sa memo na may pangalan mo, kahit nasa desk ka pa rin. Ngayong araw, ipa-practice mo ang pagbabalik ng atensyon mo kung nasaan ka talaga.',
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
      opener:
        'Kapag pinakaba ka ng unknown number sa screen mo, ano ang karaniwan mong ginagawa? Hinahayaan mo bang mag-ring hanggang tumigil, tapos sine-search mo ang number online? Makikita mo sa practice sa ibaba kung ano ang epekto ng mga quick fix na iyan pagkatapos.',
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
      opener:
        'Isang message lang mula sa boss mo na "Usap tayo after work?" at puwede nang mapuno ng what if ang buong hapon mo. Ngayon, pipiliin mo ang pinakamalakas sa mga iyon at iche-check mo ito.',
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
      opener:
        'Kung ang isang oras na walang reply sa barkada chat ay nagiging "Sawa na sila sa akin," nahulog ka na sa isa sa mga thinking trap. Dito, makikilala mo ang mga trap na lagi mong napapasukan, at kung paano sila hulihin.',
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
      opener:
        'Hindi naghihintay ng tamang oras ang worry tungkol sa bill sa kuryente o sa blood pressure ng nanay mo. Sumusulpot sila sa desk mo at sinusundan ka pa hanggang sa shower. Bibigyan mo sila ngayon ng sarili nilang oras.',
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
      opener:
        'Iced coffee ba ang almusal mo papasok sa trabaho, tapos milk tea pagdating ng merienda? Baka bahagi ng kabog ng dibdib mo pagsapit ng alas-diyes ay galing sa caffeine. Pumili ng isang maliit na pagbabago na susubukan mo ngayong linggo.',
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
      opener:
        'Sa mga araw na tumatapik ang paa mo sa ilalim ng desk mula umaga hanggang alas-singko, madalas ayaw pa ring kumalma ng katawan mo kahit nakahiga ka na para mag-scroll. Pumili ng isang paraan para gumalaw ngayon, at gawin ito bago matapos ang araw.',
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
      opener:
        'Mabilis dumarating ang ginhawa kapag nag-text ka ng "Sorry, masama pakiramdam ko" isang oras bago ang party. Pagsapit ng gabi, habang tinitingnan mo ang stories ng lahat, madalas bumibigat ito. Ngayon, titingnan mo nang tapat ang mga iniiwasan mo nitong mga nakaraang araw.',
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
      opener:
        'Nakakapagod basahin pa lang ang mahabang listahan ng mga iniiwasan mo, kahit wala ka pang nagagawa sa kahit isa. Aayusin mo sila ngayon, pinakamadali sa ibaba, at hahanapin mo ang unang hakbang na kaya mo talagang gawin.',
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
      opener:
        'Ano ang nasa pinakababang baitang ng hagdan mo? Puwedeng ito ang pagsagot sa tawag mula sa unknown number, o ang pag-send ng message na isang linggo mo nang hindi sine-send. Ngayon mo ito gagawin, o mas maliit na hakbang kung mabigat pa rin.',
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
      opener:
        'Ilang beses mo binabasa ulit ang isang message bago mo i-send, at gaano kadalas mo chine-check kung na-seen na? Subukan mong bitawan nang kaunti ang isa sa mga habit na iyan ngayon, at pansinin kung ano ang mangyayari.',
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
      opener:
        'Pagkatapos manginig ng boses mo sa meeting, madalas may isa pang boses na naghihintay sa pantry, iyong nagsasabing napansin ng lahat. Ngayon, pipiliin mo kung ano ang isasagot mo rito.',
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
      opener:
        'Puwede kang maghapong magtanong at mag-check para lang makasiguro kung sino ang pupunta sa reunion, o ano ang lalabas sa lab result. Ang practice mo ngayon ay sadyang iwanang walang sagot ang isang maliit na bagay.',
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
      opener:
        'Puwedeng nasa Sabado na ang isip mo buong biyahe papasok, habang lumalamig ang kape sa kamay mo. Ipa-practice mo ngayon ang pagbabalik nito sa cup, gaano man kadalas itong lumipad.',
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
      opener:
        '"Ayos lang ako" ang pinakamadaling isagot kapag tinanong ka ng kapatid o kaibigan mo kung bakit ang tahimik mo. Ngayon, pipili ka ng isang taong puwedeng makarinig ng totoo, kahit isang maikling pangungusap lang.',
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
      opener:
        'Ngayong taon, ilang birthday at barkada night na ang na-skip mo dahil sa anxiety? Bibilangin mo ngayon ang nawala sa iyo, at pipiliin kung ano ang gusto mong unang mabawi.',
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
      opener:
        'Aling tool ang talagang inabot mo nang lumala na, sa desk man o sa biyahe pauwi, sa lahat ng nasubukan mo rito? Mapupunta sa plano mo bukas ang mga pipiliin mo ngayon.',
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
      opener:
        'Lahat ng tina-tap mo nitong mga araw, magsasama-sama na sa iisang page, ang planong puwede mong buksan nang alas-dos ng madaling-araw o papunta sa isang mahirap na usapan. Basahin mo ito ngayon nang buo habang kalmado ka.',
      idea: [
        'Minsan, parang biglang kabog lang ng puso ang anxiety, na walang paliwanag. Ngayon, alam mo nang alarm ito na masyadong madaling tumunog, at may mga paraan ka nang hinaan ito.',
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
