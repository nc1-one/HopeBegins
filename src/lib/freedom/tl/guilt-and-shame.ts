import type { FreedomPathContent } from '../types';

export const GUILT_AND_SHAME_TL: FreedomPathContent = {
  slug: 'guilt-and-shame',
  metaTitle: 'Paano bitawan ang guilt at hiya: 21-day path | HopeBegins',
  metaDescription:
    'Libreng 21-day path para bitawan ang guilt at hiya, ilang minuto kada araw. Panindigan ang sa iyo, bumawi kung kaya, at maging mabait ulit sa sarili.',
  keywords: [
    'paano bitawan ang guilt',
    'paano mawala ang hiya sa sarili',
    'paano mawala ang guilt',
    'guilt vs shame',
    'paano patawarin ang sarili',
    'pakiramdam ko failure ako',
    'paano maging mabait sa sarili',
    'self-compassion tagalog',
  ],
  intro: [
    'Para ito sa sinumang nabibigatan sa guilt o hiya: dahil sa isang pagkakamali, perang nawala, pangakong napako, o boses sa loob na nagsasabing hindi ka sapat. Sa loob ng 21 araw, matututunan mong paghiwalayin ang guilt at hiya, panindigan ang sa iyo, bumawi kung saan kaya, at tratuhin ang sarili mo bilang tao, at tigilan ang paghatol.',
    'Bawat araw, may isang bahagi ng kuwento ni Ken, isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang maliit na mission para sa araw mo. May daily check-in din na nagtatanong kung naging mabait ka sa sarili mo. Nasa phone mo lang lahat. Na-miss ang isang araw? Ituloy lang kung saan ka huminto. Walang nare-reset.',
  ],
  hero: {
    name: 'Ken',
    intro:
      'Si Ken, 31, nagtrabaho nang ilang taon sa Dubai, tapos nagbukas doon ng milk tea shop gamit ang ipon ng pamilya. Nagsara ito. Ngayon, nasa Batangas siya: umiiwas sa Sunday lunch, puyat sa kaka-scroll, hindi matingnan sa mata ang nanay niya. Gusto niyang makaupo ulit sa mesa ng pamilya.',
  },
  marker: {
    ask: 'Naging mabait ka ba sa sarili mo ngayon?',
    yes: 'Naging mabait ako sa sarili ko ngayon',
    hard: 'Naging mahigpit ako sa sarili ko',
    yesReply:
      'Bilang iyan. Kapag mabait ka sa sarili mo, mas madaling panindigan ang mga pagkakamali mo at magpatuloy. Pansinin kung ano ang nakatulong ngayon, para magawa mo ulit bukas.',
    hardReply:
      'Salamat sa pagiging tapat. Impormasyon ang mabigat na araw: ipinapakita nito kung saan umingay ang hiya. Ilagay ang kamay sa dibdib mo at magsabi ng isang mabait na linya ngayon. Nandiyan pa rin ang total mo.',
    count: { one: '{n} mabait na araw', many: '{n} mabait na araw' },
  },
  sos: {
    label: 'Nilalamon ng hiya?',
    note: 'Dalawang minuto para lumayo nang kaunti sa iniisip',
    tool: 'unhook',
  },
  wins: {
    one: '{n} beses kang nakaahon sa hiya',
    many: '{n} beses kang nakaahon sa hiya',
  },
  kit: {
    reasons: 'Bakit ko ito ginagawa',
    triggers: 'Kapag tinatamaan ako ng hiya',
    owned: 'Ang dapat kong panindigan',
    repairs: 'Paano ako babawi',
    words: 'Ang sinasabi ko sa sarili ko',
    people: 'Sino ang puwede kong kausapin nang tapat',
    values: 'Kung sino ang gusto kong maging',
    signs: 'Mga senyales na nagtatago na naman ako',
    steps: 'Mga susunod kong hakbang',
  },
  help: {
    title: 'Kailan hihingi ng dagdag na tulong',
    text: [
      'Madalas, may kasamang lungkot ang guilt at hiya. Magpatingin sa doktor, counselor o therapist kung malungkot ka halos araw-araw nang dalawang linggo o higit pa, hindi ka makatulog o makakain nang maayos, lumalayo ka sa lahat, o hindi mo matigilan ang pagbalik-balik sa nangyari.',
      'Nakakatulong ang talk therapy sa guilt at hiya. Maraming natutulungan ng mga approach gaya ng CBT at compassion-focused therapy, at nakikinig ang mabuting counselor nang hindi nanghuhusga. Kung galing sa abuse o sa nakakatakot na pangyayari ang dala mo, maghanap ng therapist na trained sa trauma.',
      'Puwedeng magdala ang hiya ng pag-iisip na tapusin ang buhay mo. Kung may ganito kang iniisip, tumawag sa isang crisis line ngayon. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras, at karapat-dapat ka sa tulong na iyon.',
    ],
  },
  days: [
    {
      title: 'Ang gusto mong mabawi',
      story:
        'Linggo, tanghali. Nakahiga si Ken sa dati niyang kwarto sa Batangas, naririnig ang tawanan ng mga tita niya sa baba habang kumakain ng sinigang. Isang beses siyang tinawag ng nanay niya, tapos tumigil na. Nag-text siya sa nanay niya na masakit ang ulo niya. Hindi naman totoo. Hatinggabi na, nagso-scroll pa rin siya, nang mag-type siya ng isang linya sa notes: "Gusto kong makaupo ulit sa mesang iyon." Iyon ang unang tapat na naisulat niya sa loob ng ilang buwan.',
      idea: [
        'Kayang paliitin ng guilt at hiya ang mundo mo. Iniiwasan mo ang mga tao at lakad, at nagtatago ka. Bago mo harapin ang mga feeling, pangalanan muna kung ano ang gusto mong mabawi.',
        'Kapag ikaw mismo ang pumili ng dahilan mo, may lalakaran ka kapag sinasabi ng hiya na magtago ka. Babalik ang mga pinili mo sa day 21 bilang simula ng plano mo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'Ano ang gusto mong mabawi? I-tap lahat ng mahalaga sa iyo.',
        options: [
          'Makasalo ulit ang pamilya sa mesa',
          'Matingnan ulit sa mata ang mga tao',
          'Makatulog nang hindi nire-replay ang lahat',
          'Tumigil sa pagtatago sa mga mahal ko',
          'Makabawi sa isang tao',
          'Maging ako ulit',
          'Maging mas mabait sa sarili ko',
          'Ma-enjoy ang magagandang bagay nang walang guilt',
          'Makausad sa buhay ko',
        ],
      },
      mission:
        'Bago matulog mamayang gabi, isulat sa papel ang pinakamahalagang dahilan mo at itago ito sa wallet mo.',
      carry:
        'Dalhin ang dahilan mo ngayong araw. Ito ang magtuturo ng daan kapag sinabi ng hiya na magtago ka.',
    },
    {
      title: 'Guilt o hiya?',
      story:
        'Sa almusal, narinig ni Ken ang nanay niya sa phone, kausap ang isang tita: "Nagpapahinga muna siya." Dalawang bagay ang pumasok sa isip niya. "Binigo ko ang pamilya ko." Tapos, mas malakas: "Failure ako." Isinulat niya ang dalawa sa likod ng isang resibo. Ang una ay tungkol sa ginawa niya. Ang pangalawa ay tungkol sa kung sino siya. Ang pangalawa ang nagkukulong sa kanya sa kwarto.',
      idea: [
        'Sabi ng guilt, "May nagawa akong masama." Nakaturo ito sa isang ginawa, at puwede itong mauwi sa pagbawi: isang sorry, isang pagbabago, isang planong magbayad. Sabi naman ng hiya, "Masama akong tao." Nakaturo ito sa buong pagkatao mo, at pinagtatago nito ang tao.',
        'Ang guilt na tugma sa nangyari ay makakatulong sa iyong lumago. Bihirang makatulong ang hiya sa pagbabago. Ngayong araw, i-practice na pakinggan kung alin ang nagsasalita.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Mag-tap ng isang naiisip para makita kung guilt o hiya ito.',
        options: [
          'Binigo ko ang pamilya ko',
          'Failure ako',
          'Nasaktan ko ang isang mahal ko',
          'Kita ng lahat na wala akong kwenta',
          'Hindi ko tinupad ang pangako ko',
          'Pabigat ako sa ibang tao',
        ],
        replies: [
          'Mukhang guilt ito, tungkol sa isang ginawa mo, kaya subukan: "Binigo ko sila, at puwede na akong magsimulang bumawi."',
          'Mukhang hiya ito, isang hatol sa buong pagkatao mo, kaya subukan: "Pumalpak ang isang bagay na sinubukan ko, at puwede akong matuto at sumubok ulit."',
          'Mukhang guilt ito, at ipinapakita nitong may malasakit ka, kaya subukan: "Nasaktan ko sila, at kaya kong panindigan ito at itanong kung ano ang kailangan nila."',
          'Mukhang hiya ito, isang hula kung paano tinitingnan ng iba ang buong ikaw, kaya subukan: "Pakiramdam ko, lantad ako ngayon, at hindi nakasalalay sa boto ng iba ang halaga ko."',
          'Mukhang guilt ito tungkol sa isang ginawa, kaya subukan: "Hindi ko ito tinupad, at kaya kong magsabi ng totoo at tuparin ang susunod."',
          'Mukhang hiya ito tungkol sa kung sino ka, kaya subukan: "May mga pangangailangan ako gaya ng lahat, at kaya itong pakinggan ng mga taong may malasakit sa akin."',
        ],
      },
      mission:
        'Ngayong araw, kapag may dumating na malupit na naiisip, tahimik na itanong sa sarili: "Guilt ba ito o hiya?"',
      carry:
        'Sabi ng guilt, may nagawa akong masama. Sabi ng hiya, masama akong tao. Pansinin kung alin ang nagsasalita.',
    },
    {
      title: 'Kapag tinamaan ka',
      story:
        'May napansing pattern si Ken. Tinatamaan siya ng hiya kapag nag-post ng bagong kotse ang isang batchmate nang 1 a.m. Tinatamaan siya kapag nabanggit ng tatay niya ang bill sa kuryente. Tinatamaan siya sa sari-sari store kapag nagtanong ang kapitbahay, "O, ano na ngayon?" Gumawa siya ng listahan sa phone: "Kapag tinamaan." Ngayong nakasulat na, para itong mapa na kaya niyang planuhan.',
      idea: [
        'Bihirang dumating ang hiya nang basta-basta. May mga trigger ito: mga tao, lugar, oras at tanong na nagpapasimula rito. Kapag kilala mo ang mga trigger mo, mas naiintindihan mo ang biglang alon ng hiya.',
        'Puwede mong sabihing, "Trigger ko ito tuwing sahod," imbes na "Patunay ito na wala akong kwenta." Kapag alam mo ang mga trigger mo, makakapagplano ka rin para sa mga ito.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'Kailan ka tinatamaan ng hiya? I-tap lahat ng tugma.',
        options: [
          'Mga family gathering',
          'Nakikita ang success ng iba online',
          'Usapang pera',
          'Kapag may nagtanong, "O, ano na ngayon?"',
          'Gabing-gabi na',
          'Tuwing sahod',
          'Pagkakamali sa trabaho',
          'Kapag kasama ko ang mga magulang ko',
          'Kapag may nagiging mabait sa akin',
        ],
      },
      mission:
        'Ngayong araw, kapag lumitaw ang isa sa mga trigger mo, tahimik itong pangalanan: "Trigger iyan."',
      carry:
        'Pinapasimula ng trigger ang hiya. Wala itong sinasabing totoo tungkol sa halaga mo.',
    },
    {
      title: 'Ang ipinapagawa ng hiya',
      story:
        'Kumatok ang nakababatang kapatid ni Ken na si Bea, may dalang merienda, at nagtanong kung okay lang siya. "Okay lang ako," singhal niya, sabay sara ng pinto. Tapos nag-scroll siya hanggang 3 a.m. Habang gising, binilang niya ang ipinagawa ng hiya ngayong linggo: magtago, manigaw, hindi kumain ng lunch, magpamanhid. Walang nakatulong. Nag-text siya kay Bea ng isang salita: "Sorry." Sumagot si Bea ng heart at picture ng turon na hindi niya kinain.',
      idea: [
        'Tinutulak ka ng hiya na takasan agad ang feeling. Nagtatago ang tao, umiiwas sa iba, nag-o-overwork, pinipilit pasayahin ang lahat, naninigaw, o nagpapamanhid gamit ang phone o alak.',
        'Bawat galaw ay may dalang konting ginhawa, at bawat isa ay nagpapatagal sa hiya, dahil hindi mo nalalaman na puwede ka pa ring tanggapin ng mga tao. Ang mapansin ang sarili mong mga galaw ang unang hakbang para sumubok ng iba.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano ang ipinapagawa sa iyo ng hiya? Mag-tap ng isa para makita ang ibang paraan.',
        options: [
          'Magtago',
          'Umiwas sa mga tao',
          'Mag-overwork',
          'Pasayahin ang lahat',
          'Manigaw ng iba',
          'Magpamanhid sa pag-scroll o pag-inom',
          'Sobrang dalas mag-sorry',
        ],
        replies: [
          'Parang ligtas ang pagtatago sa sandaling iyon, kaya subukang manatili kasama ang mga tao nang ilang minuto pa at tingnan kung ano talaga ang mangyayari.',
          'Mabilis na ginhawa ang dala ng pag-iwas, kaya subukang kumustahin ang isang tao ngayong araw, kahit dalawang linyang text lang.',
          'Nakakaubos ang pagtatrabaho para patunayan ang halaga mo, kaya subukang tumigil sa takdang oras at magpahinga nang walang kailangang patunayan.',
          'Kapag pinapasaya mo ang lahat, hiya iyon na naghahanap ng puwesto, kaya subukan ang isang maliit at tapat na "hindi" ngayong linggo at pansinin ang mangyayari.',
          'Kadalasan, hiyang ibinubuhos sa iba ang paninigaw, kaya kapag nahuli mo ito, huminga at bumawi agad sa isang maikling sorry.',
          'Hinihinaan ng pagpapamanhid ang feeling ngayong gabi at nilalakasan ulit bukas, kaya subukang magtakda ng oras para itabi ang phone o ang baso.',
          'Pinapaliit ka ng pagso-sorry sa lahat, kaya itabi ito para sa totoong pagkakamali at subukang sabihin ang "Salamat sa paghihintay" imbes.',
        ],
      },
      mission:
        'Mamayang gabi, kapag hinila ka ng hiya na magtago, manatili kasama ang mga tao nang sampung minuto pa.',
      carry:
        'Mabilis na ginhawa ang pagtatago, at pinapatagal nito ang hiya. Isang maliit na hakbang palapit sa tao ang nagpapaliit dito.',
    },
    {
      title: 'Ang inner critic',
      story:
        'Nagprisinta si Ken na magsaing para sa hapunan, at nasunog ito. Hindi pa nawawala ang usok, nagsimula na ang boses: "Wala kang silbi. Pagsasaing lang, hindi mo pa magawa. Kaya pala nagsara ang shop." Naisip niyang hinding-hindi niya kakausapin si Bea nang ganoon. Sa likod-bahay, isinulat niya ang naiisip at chineck ito. Isang sunog na kaldero. Dalawang beses siyang nakapagluto nang maayos ngayong linggo. Sa hapunan, kinayod ng tatay niya ang tutong at sinabing iyon ang pinakamasarap.',
      idea: [
        'Maraming may dalang inner critic: isang malupit na boses na ginagawang patunay na wala kang kwenta ang bawat pagkakamali. Madalas, kaboses ito ng isang tao mula sa nakaraan mo, at parang totoo ito dahil malakas at pamilyar.',
        'Sinusubok ng thought check ang sinasabi ng critic. Isulat ang naiisip, tingnan ang facts na pabor at kontra rito, at maghanap ng mas patas at mas mabait na paraan para sabihin ito.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Isulat ang isang sinabi ng inner critic mo ngayong araw, tapos i-check ito laban sa facts.',
      },
      mission:
        'Ngayong araw, hulihin ang critic mo nang isang beses at itanong: "Sasabihin ko ba ito sa isang kaibigan?"',
      carry: 'Malakas ang boses ng critic mo. Hindi iyon patunay na tama siya.',
    },
    {
      title: 'Lumayo sa label',
      story:
        'Papunta sa palengke, nadaanan ni Ken ang isang bagong milk tea shop na may pila ng mga estudyante sa labas. Agad dumating ang mga salita: "Failure ako." Sumikip ang dibdib niya. Sinubukan niya ang bago: "Naiisip ko na failure ako." Nandoon pa rin ang naiisip, at parang mas malayo na ito ngayon, gaya ng jeepney na pinapanood niyang dumaan mula sa bangketa.',
      idea: [
        'May mga naiisip na dumidikit na parang label: "Failure ako." "Disappointment ako." Kapag kinontra mo, puwedeng lalo silang lumakas. Ang unhooking ay paglayo nang kaunti at pagtingin sa naiisip bilang mga salitang dumadaan sa isip mo.',
        'Subukang lagyan ito ng "Naiisip ko na" sa unahan. Nandoon pa rin ang mga salita, at lumuluwag nang kaunti ang kapit nila. Nagkakaroon ka ng espasyo para piliin ang susunod mong gagawin.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Piliin ang label na pinakamadalas mong marinig, at i-practice ang paglayo rito.',
      },
      mission:
        'Ngayong araw, sabihin ang "Naiisip ko na" bago ang susunod na malupit na label, malakas man o tahimik.',
      carry:
        'Ang label ay naiisip na dumadaan lang. Ikaw ang nakakapansin nito.',
    },
    {
      title: 'Totoong guilt o false guilt?',
      story:
        'Nag-high blood na naman ang nanay ni Ken, at sigurado siyang siya ang dahilan. Sa waiting area ng barangay health center, sinisisi niya ang sarili sa lahat: ang BP ng nanay niya, ang shop, ang pag-alis ng business partner niya. Nabanggit ng nurse na ilang taon nang mataas ang BP ng nanay niya. Sa jeepney pauwi, nagsimulang mag-sort si Ken. May mga bagay na hindi naman talaga kanya para pasanin. May mga kanya talaga. Hindi pa niya alam kung alin ang alin.',
      idea: [
        'Tugma ang totoong guilt sa isang bagay na ginawa mo o hindi mo ginawa, at itinuturo ka nito sa pagbawi. Ang false guilt ay guilt sa mga bagay na hindi naman sa iyo: desisyon ng iba, pananakit sa iyo ng ibang tao, sakit ng isang mahal mo, pagsabi ng "hindi," o pagpapahinga.',
        'Kasimbigat ng totoong guilt ang false guilt, pero walang aayusin dito, dahil hindi ikaw ang gumawa. Kapag pinaghiwalay mo ang dalawa, mabibitawan mo ang hindi naman sa iyo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Mag-tap ng isang bagay na nagdadala ng guilt sa marami, para makita kung sa iyo ba ito.',
        options: [
          'Desisyon ng ibang tao',
          'Nasaktan ako ng isang tao',
          'Nagkasakit ang isang mahal ko',
          'Pagsabi ng "hindi"',
          'Pagpapahinga',
          'Nakaligtas ako habang ang iba ay hindi',
          'Sinadya kong saktan ang isang tao',
        ],
        replies: [
          'Sa kanila ang mga desisyon ng ibang tao, kaya hindi kailanman sa iyo ang pasaning ito, kahit mahal mo sila.',
          'Kapag sinaktan o inabuso ka, hinding-hindi ikaw ang dapat sisihin. Nasa taong gumawa nito ang responsibilidad.',
          'Kadalasan, maraming sanhi ang sakit, at karamihan ay labas sa kontrol mo, kaya puwede mo silang alagaan at bitawan ang paninisi sa sarili.',
          'Normal at healthy na limitasyon ang pagsabi ng "hindi," kaya feeling lang ang guilt na ito na puwede mong pansinin, at wala kang aayusin dito.',
          'Basic na pangangailangan ng tao ang pahinga, kaya puwede kang magpahinga kahit hindi mo pa ito napaghihirapan.',
          'Nangyari sa iyo ang pagkakaligtas, kaya hayaan ang sarili mong magluksa, at kumausap ng counselor kung nananatiling mabigat ang guilt na ito.',
          'Totoong guilt ito at sa iyo itong panindigan, kaya hayaan itong ituro ka sa isang tapat na sorry at sa paraan para makabawi.',
        ],
      },
      mission:
        'Mamayang gabi, isulat ang isang guilt na hindi naman talaga sa iyo, tapos ekisan ito.',
      carry: 'Pasanin ang sa iyo. Ibaba ang hindi kailanman naging sa iyo.',
    },
    {
      title: 'Ang parte mo',
      story:
        'Kumuha si Ken ng lumang menu ng shop at gumuhit ng bilog sa likod. Pinuno niya ito ng lahat ng dahilang naiisip niya: ang pagsara ng isang wing ng mall para sa renovation, ang pag-atras ng business partner niya, ang pagtaas ng renta. Tapos ang sarili niyang mga slice: hindi siya humingi ng payo kahit kanino, at walong buwan niyang itinago ang lugi. Totoo ang slice niya. At di hamak na mas maliit ito kaysa sa buong bilog na pinapasan niya.',
      idea: [
        'Kapag may pumalpak, sinasabi ng hiya na ikaw ang may buong sisi. Sinusuri iyan ng responsibility pie. Gumuhit ng bilog at bigyan ng slice ang bawat dahilan: desisyon ng iba, ekonomiya, timing, malas. Iguhit ang sarili mong slice sa huli.',
        'Madalas, totoo ang slice mo, at mas maliit ito kaysa sa sinabi ng hiya. Panindigan ito at bumawi. Hindi kailanman sa iyo ang ibang slice.',
      ],
      practice: {
        kind: 'pick',
        kit: 'owned',
        prompt:
          'Aling mga slice ang dapat mong panindigan? I-tap ang tugma, at maging patas.',
        options: [
          'Kulang ang pagpaplano ko',
          'Hindi ako humingi ng payo',
          'Itinago ko ang problema',
          'Sobra akong nangako',
          'Hindi ako nakinig sa mga babala',
          'Sinira ko ang tiwala ng isang tao',
          'May nasabi akong nakasakit sa iba',
          'Hinayaan kong lumaki ang problema',
        ],
      },
      mission:
        'Ngayong araw, gumuhit ng sarili mong responsibility pie sa papel at kulayan lang ang slice mo.',
      carry:
        'Panindigan nang buo ang slice mo. Iwan ang ibang slice sa may-ari nito.',
    },
    {
      title: 'Pagbawi',
      story:
        'Binuksan ni Ken ang isang notebook at ginawa ang kuwentang matagal niyang iniwasan: magkano sa ipon ng mga magulang niya ang napunta sa shop. Nahilo siya sa halaga. Huminga siya, tapos sumulat ng payback plan, maliit at buwanan, simula sa buwang makahanap siya ng trabaho. Sa itaas, isinulat niya: "Sabihin muna sa kanila ang buong totoo." Ngayon lang ulit, matapos ang ilang buwan, parang may pinupuntahan na ang guilt niya. Sasabihin niya bukas, pagkatapos ng hapunan.',
      idea: [
        'May trabaho ang totoong guilt: ilapit ka sa pagbawi. Ibig sabihin, may gagawin kang makakatulong sa taong nasaktan mo, sa paraang nakikita nila. Puwedeng pagsabi ng totoo, malinaw na sorry, pagbabayad nang paunti-unti, o pagtupad sa isang pangako.',
        'Magsimula sa maliit. Mas naibabalik ng tuloy-tuloy na gawa ang tiwala kaysa sa isang malaking gesture. Kapag nakakabawi ka na, tapos na ang trabaho ng guilt, at puwede na itong gumaan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'repairs',
        prompt: 'Paano ka puwedeng magsimulang bumawi? I-tap ang tugma.',
        options: [
          'Mag-sorry nang malinaw',
          'Sabihin ang buong totoo',
          'Magbayad nang paunti-unti',
          'Itanong kung ano ang kailangan nila sa akin',
          'Tuparin ang isang pangako ngayong linggo',
          'Ayusin ang kaya kong ayusin',
          'Dumating kapag sinabi kong darating ako',
        ],
      },
      mission:
        'Bago matulog, isulat ang isang hakbang para bumawi at ang araw na gagawin mo ito.',
      carry: 'May silbi ang guilt kapag itinuturo ka nito sa pagbawi.',
    },
    {
      title: 'Isang totoong sorry',
      story:
        'Pagkatapos ng hapunan, pinakiusapan ni Ken ang mga magulang niya na huwag munang tumayo sa mesa. Ikinuwento niya ang lahat, pati ang walong buwang pagtatago. Tapos hinarap niya ang nanay niya: "Ma, sorry kasi itinago ko ito, at naubos ko ang ipong ipinagkatiwala ninyo sa akin. Paano po kayo nasaktan dito?" Umiyak si Mama at sinabing mas masakit ang pagtatago kaysa sa pera. Nakinig si Ken nang hindi dinedepensahan ang sarili. Tapos ipinakita niya ang payback plan niya.',
      idea: [
        'Pinapangalanan ng totoong sorry ang ginawa mo, walang kasunod na "pero," tinatanong kung paano sila naapektuhan, at nag-aalok ng paraan para makabawi. Nagiging depensa ang "Sorry, pero stressed ako noon."',
        'Mag-sorry lang sa kung ano ang sa iyo. Tapos makinig, kahit mahirap pakinggan. Puwedeng matagalan ang pagpapatawad, o baka hindi ito dumating. Ang parte mo ay ang sorry at ang pagbawi.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang hakbang papunta sa totoong sorry, tapos i-tick kapag tapos na.',
        options: [
          'Isulat sa isang pangungusap ang ginawa ko',
          'Mag-sorry nang walang "pero"',
          'Itanong kung paano sila naapektuhan',
          'Mag-alok ng isang paraan para makabawi',
          'I-practice nang malakas ang sorry ko minsan',
        ],
      },
      mission:
        'Bago matapos ang araw, magbigay ng isang malinaw na sorry, walang "pero," sa taong may utang ka nito, kung ligtas silang lapitan.',
      carry: 'Pangalanan, panindigan, tapos makinig. Iyan ang totoong sorry.',
    },
    {
      title: 'Lumalaki ang hiya sa pagtatago',
      story:
        'Pagdating ni Ken sa birthday ni Tito Boy, pakiramdam niya, kaya niya ito. Itinaas ni Tito Boy ang baso: "Ala eh, andito na ang businessman natin. Milk tea para sa lahat?" Nagtawanan ang mga tao. Nag-init ang mukha ni Ken. Tahimik siyang umalis at nag-scroll hanggang 3 a.m., paulit-ulit ang lumang salita: "Failure." Sa wakas, sinubukan niya ang mga salita mula sa palengke: "Naiisip ko na failure ako." Lumuwag ang kapit. Pinalalaki ito ng pagtatago. Naalala niya si Raffy, ang best friend niya, na tatlong beses nang nag-message mula nang umuwi siya.',
      idea: [
        'Lumalaki ang hiya sa pagtatago. Kapag tahimik ka, pinupunan ng isip mo ang pinakamasamang hula tungkol sa iniisip ng iba. Kapag ikinuwento mo ito sa taong mapagkakatiwalaan, na nakikinig nang hindi nanghuhusga, kadalasang lumiliit ang hiya.',
        'Puwedeng bumalik ang mga lumang habit, kahit pagkatapos ng magandang araw. Impormasyon iyan, at normal ito. Kapag nahuli mo ang sarili mong nagtatago ulit, lumapit sa isang taong naging mabait sa iyo dati.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt:
          'Sino ang puwede mong kausapin nang tapat? I-tap lahat ng tugma.',
        options: [
          'Isang malapit na kaibigan',
          'Isang kapatid',
          'Isang magulang',
          'Ang partner ko',
          'Isang counselor',
          'Mentor o leader na pinagkakatiwalaan ko',
          'Isang HopeBegins e-coach',
        ],
      },
      mission:
        'Bago mag-lunch, isulat ang pangalan ng isang taong pagtatapatan mo ngayong linggo.',
      carry:
        'Lumalaki ang hiya sa pagtatago, at lumiliit kapag may isang mapagkakatiwalaang taong nakakaalam.',
    },
    {
      title: 'Magsabi sa isang tao',
      story:
        'Dalawang beses nag-type si Ken ng message kay Raffy at dalawang beses ding binura. Sa wakas, ipinadala niya: "Pare, nagsara na ang shop. Naubos ko ang pera ng pamilya ko at nagtatago ako. Puwede ba tayong mag-usap?" Wala pang isang minuto, tumawag na si Raffy. Nang gabing iyon, umupo sila sa seawall, may tig-isang bote ng softdrinks. Pinakinggan ni Raffy ang lahat. Tapos sabi niya, "Salamat sa pagsabi, pare. Same time next week?" Mas magaan ang lakad pauwi ni Ken kaysa nitong mga nakaraang buwan.',
      idea: [
        'Kadalasan, ang pagsabi sa isang tao ang pinakamahirap na hakbang, at ang pinakamalaking tulong. Gawin itong maikli: ano ang nangyari, ano ang nararamdaman mo, at ano ang gusto mo mula sa kanila, gaya ng "Puwede mo ba akong pakinggan lang?"',
        'Ikaw ang pipili kung gaano karami ang ikukuwento mo at kailan. Magandang simula ang isang message kung parang masyado pang mahirap sabihin ito nang harapan.',
      ],
      practice: {
        kind: 'tool',
        tool: 'message',
        prompt:
          'Sumulat ng maikli at tapat na message sa taong pinagkakatiwalaan mo. Ipadala ngayon o i-save muna.',
      },
      mission:
        'Ngayong araw, ipadala ang message mo o sabihin ito nang harapan sa isang taong pinagkakatiwalaan mo.',
      carry:
        'Gumagaan ang pasanin kapag sinabi mo ito sa isang taong may malasakit.',
    },
    {
      title: 'Mababait na salita',
      story:
        'Nagbukas si Ken ng job site, at nagsimula na naman ang critic: "Sino ang kukuha sa isang palpak na negosyante?" Ngayon, tinanong niya ang sarili kung ano ang sasabihin ni Raffy, at isinulat niya: "Dalawang taon kang nagpatakbo ng shop. Natuto ka sa stock, staff at customers. Nagkamali ka, at sulit ka pa ring i-hire." Dalawang beses niya itong binasa. Nakakapanibago na kakampi niya ang sarili. In-save niya ito sa notes, sa ilalim ng linya tungkol sa mesa ng pamilya.',
      idea: [
        'Malupit ang boses ng hiya kapag kinakausap ka. Ang self-compassion ay pagkausap sa sarili mo gaya ng pagkausap mo sa isang mabuting kaibigan na nahihirapan: tapat tungkol sa pagkakamali, at mabait sa tao.',
        'Kapag mabait ka sa sarili mo, mas madaling panindigan ang pagkakamali at sumubok ulit. Pumili ng mga salitang gusto mong marinig sa mabigat na araw.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'I-tap ang mga salitang gusto mong marinig sa mabigat na araw.',
        options: [
          'Nagkamali ako, at mahalaga pa rin ako.',
          'Kaya kong panindigan ito nang hindi kinamumuhian ang sarili.',
          'Bahagi ng pagiging tao ang pagkakamali.',
          'Tao ako, hindi isang hatol.',
          'Natututo ako, at kailangan ng oras ang pagkatuto.',
          'Kaya kong bumawi, paisa-isang hakbang.',
          'Ano ang sasabihin ko sa isang kaibigan ngayon?',
          'Mabigat ang feeling na ito, at lilipas din ito.',
        ],
      },
      mission:
        'Mamayang gabi, isulat sa papel ang paborito mong mabait na linya at idikit ito sa salamin mo.',
      carry:
        'Maging tapat tungkol sa pagkakamali, at mabait sa taong nagkamali.',
    },
    {
      title: 'Maging kaibigan sa sarili',
      story:
        'Nagising si Ken nang alas-singko, masikip ang dibdib, nire-replay ang araw na tuluyang pinatay ang ilaw ng shop. Imbes na damputin ang phone, inilagay niya ang kamay sa dibdib at bumulong, "Mahirap ito, at tao ako." Parang ang corny. Ginawa pa rin niya, nang isang buong minuto. Bumagal ang hinga niya. Tapos, sa wakas, hinayaan niya ang sariling matulog pa nang isang oras nang hindi muna ito pinaghihirapan.',
      idea: [
        'May tatlong bahagi ang self-compassion. Pansinin ang sakit nang hindi ito pinalalaki o itinutulak palayo. Alalahanin na bahagi ng pagiging tao ang mahirapan. Tapos ibigay sa sarili mo ang kabaitang ibibigay mo sa isang kaibigan.',
        'Makakatulong ang katawan mo. Kayang pakalmahin ng kamay sa dibdib at mabagal na hinga ang alarm na pinapatunog ng hiya. Baka awkward sa simula, at dumadali ito habang nagpa-practice ka.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang mabait na gagawin para sa sarili ngayong araw, tapos i-tick kapag tapos na.',
        options: [
          'Ilagay ang kamay sa dibdib nang isang minuto',
          'Sabihing "Mahirap ito, at tao ako"',
          'Sulatan ang sarili ng isang mabait na linya',
          'Magpahinga nang hindi muna pinaghihirapan',
          'Kumain nang maayos at dahan-dahan',
          'Maglakad-lakad nang dahan-dahan sa labas',
          'Magdasal tungkol dito',
        ],
      },
      mission:
        'Ngayong hapon, magpahinga nang labinlimang minuto malayo sa phone, nang hindi muna ito pinaghihirapan.',
      carry:
        'Tratuhin ang sarili mo ngayon gaya ng pagtrato mo sa isang kaibigang nasa kalagayan mo.',
    },
    {
      title: 'Tao ka',
      story:
        'Tinutulungan ni Ken ang tatay niyang ayusin ang gate. Biglang ikinuwento ni Papa ang babuyang sinimulan niya bago pa ipinanganak si Ken. Namatay sa sakit ang lahat ng baboy, at isang taon niyang itinago ang utang sa lola ni Ken. Napatitig si Ken. Akala niya, hindi kailanman pumalpak ang tatay niya. "Ala eh, lahat naman tayo may shop na nagsara," sabi ni Papa, sabay abot ng pliers. "Karamihan lang, hindi nagkukuwento."',
      idea: [
        'Sinasabi ng hiya na ikaw lang: ikaw lang ang pumalpak, ang nagtatago, ang hindi maayos ang buhay. Inilalayo ka sa mga tao ng paniniwalang iyan.',
        'Ang totoo, bahagi ng pagiging tao ang pumalpak, magtago at maramdamang fake ka. Karamihan ng tao ay may dalang bihira nilang ikuwento. Kapag naaalala mo ito, nagiging "Pinagdadaanan din ito ng ibang tao" ang "Ano ba ang mali sa akin?"',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Mag-tap ng isang naiisip para makita ang mas mabait at mas totoong sagot.',
        options: [
          'Walang ibang pumapalpak nang ganito',
          'Hindi ito gagawin ng ibang tao',
          'Ako lang ang nagtatago',
          'Maayos ang buhay ng lahat maliban sa akin',
          'Walang makakaintindi',
        ],
        replies: [
          'Araw-araw may nagsasarang negosyo, may planong gumuguho at may taong nalulugi, at karamihan sa kanila ay hindi nagpo-post tungkol dito.',
          'Karamihan ng tao ay may nagawang pinagsisisihan nila at tahimik na itinago, kaya baka mas maintindihan ka ng mga nasa paligid mo kaysa sa inaakala mo.',
          'Isa ang pagtatago sa pinakakaraniwang ginagawa ng tao kapag may hiya, kaya ibig sabihin nito, tao ka, at puwede kang bumalik sa mga tao nang paisa-isang hakbang.',
          'Kinukumpara mo ang loob mo sa labas nila, at karamihan ng tao ay may pinagdadaanang hindi nila ipinapakita online.',
          'Marami nang nagpasan ng ganito ring bigat, at mas maiintindihan ka ng tamang tao kaysa sa inaasahan mo, kapag binigyan mo sila ng pagkakataon.',
        ],
      },
      mission:
        'Ngayong araw, tanungin ang isang nakatatandang pinagkakatiwalaan mo tungkol sa panahong pumalpak sila at kung ano ang nakatulong.',
      carry:
        'Bahagi ng pagiging tao ang pumalpak. Hindi ka nito ginagawang mas mababang tao.',
    },
    {
      title: 'Harapin ang isang bagay',
      story:
        'Linggo na naman, at bumuhol ang sikmura ni Ken habang nagdadatingan ang mga kamag-anak. Nakipag-deal siya sa sarili: isang oras sa mesa, tapos puwede na siyang umalis. Nagtanong si Tita Linda, "O, ano na ngayon?" Huminga siya. "Naghahanap po ako ng trabaho, Tita. Hindi po nagtagal ang shop." Tumango si Tita Linda at iniabot ang kare-kare. Naging dalawa ang isang oras. Walang bumanggit ng milk tea.',
      idea: [
        'Inilalayo ka ng hiya sa mga tao at lugar na nagti-trigger dito. Parang mas ligtas ang umiwas, at napipigilan ka rin nitong matuklasan na kaya mo pala silang harapin.',
        'Kapag hinarap mo ang isang bagay nang maliit at planado, natututo ang isip mo na kaya mo. Pumili ng sapat na kaliit para ngayong araw. Magpasya kung gaano ka katagal mananatili, at payagan ang sarili mong umalis kapag tapos na ang oras.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang bagay na iniiwasan mo dahil sa hiya, tapos i-tick kapag tapos na.',
        options: [
          'Sumabay sa pamilya sa isang kainan',
          'Sagutin ang isang message na dinedma ko',
          'Tingnan ang mga bayarin nang sampung minuto',
          'Mag-reply sa group chat',
          'Dumaan sa lugar na iniiwasan ko',
          'Batiin ang kapitbahay na iniiwasan ko',
        ],
      },
      mission:
        'Ngayong araw, puntahan ang isang lugar o tao na iniiwasan mo dahil sa hiya, at manatili nang takdang oras.',
      carry: 'Lumiliit nang kaunti ang hiya tuwing humaharap ka pa rin.',
    },
    {
      title: 'Kung sino ang gusto mong maging',
      story:
        'Nagpatulong kay Ken ang pamangkin niyang si Ella sa isang essay sa school, "Ang taong hinahangaan ko." Ang lola niya ang pinili ni Ella. Kinagabihan, itinanong ni Ken ang parehong tanong sa sarili: ano ang gusto niyang maalala ng mga tao tungkol sa kanya? Sumulat siya ng tatlong salita sa tissue: tapat, maaasahan, nandiyan para sa kanila. Walang kailangang shop o pera ang alinman dito. Kayang simulan ngayon ang lahat ng iyon.',
      idea: [
        'Kapag hiya ang nagdidikta, nakatutok ang mata mo sa mga mali mo. Itinututok naman ito ng values sa kung sino ang gusto mong maging sa pinakamaganda mong araw. Hindi tulad ng goals, hindi natatapos ang values, at kaya mo silang isabuhay ngayon, anuman ang nakaraan mo.',
        'Pumili ng ilang value na mahalaga sa iyo. Bukas, gagawa ka ng isang maliit na hakbang mula sa isa sa mga ito.',
      ],
      practice: {
        kind: 'pick',
        kit: 'values',
        prompt:
          'Sino ang gusto mong maging? I-tap ang mga salitang pinakamahalaga.',
        options: [
          'Tapat',
          'Maaasahan',
          'Mabait',
          'Matapang',
          'Masipag',
          'Mapagbigay',
          'Taong masasandalan ng pamilya ko',
          'Mabuting kaibigan',
          'Mapagpasensya sa sarili at sa iba',
        ],
      },
      mission:
        'Mamayang gabi, isulat sa papel ang top value mo at isang bagay na gagawin bukas ng taong may ganoong value.',
      carry:
        'Hindi mo na mababago ang nakaraan. Kaya mong piliin kung sino ka ngayon.',
    },
    {
      title: 'Isang hakbang mula sa values mo',
      story:
        'Pinili ni Ken ang "maaasahan" at tinanong ang sarili kung ano ang gagawin ngayon ng isang maaasahang lalaki. Inayos niya ang resume niya at inilagay ang milk tea shop sa pinakaitaas, imbes na itago ito. Nagpadala siya ng tatlong application: isang resort sa Laiya, isang café sa Lipa, isang call center sa Batangas City. Tapos tinupad niya ang isang maliit na pangako: sinundo niya si Bea sa trabaho nang alas-sais.',
      idea: [
        'Nagiging totoo ang values sa maliliit na gawa. Itanong, "Ano ang gagawin ng isang tapat na tao sa susunod na isang oras?" o "Ano ang gagawin ngayon ng isang maaasahang tao?" Tapos gumawa ng isang maliit na bagay.',
        'Sabi ng hiya, ayusin mo muna ang buong buhay mo. Isang hakbang lang ang hinihingi ng values. Bawat hakbang ay nagpapakita sa iyo, at sa mga nasa paligid mo, kung anong klaseng tao ka na.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang hakbang mula sa values mo para ngayong araw, tapos i-tick kapag tapos na.',
        options: [
          'Tuparin ang isang maliit na pangako',
          'Magpadala ng isang job application o message',
          'Tumulong sa bahay nang hindi inuutusan',
          'Gawin ang isang matagal ko nang ipinagpapaliban',
          'Bigyan ng sampung minuto ang taong nangangailangan',
          'Pasalamatan ang taong hindi ako iniwan',
        ],
      },
      mission:
        'Bago matulog mamayang gabi, isulat ang isang ginawa mo ngayong araw na tugma sa values mo.',
      carry:
        'Mas malakas magsalita ang isang maliit na hakbang mula sa values mo kaysa sa kahit anong label.',
    },
    {
      title: 'Mga senyales na nagtatago ka ulit',
      story:
        'Sumagot ang resort: may iba na silang napili. "Okay lang," sabi ni Ken, at pumasok sa kwarto. Makalipas ang dalawang araw, napansin niya. Dalawang beses na niyang hindi nasagot ang tawag ni Raffy, gising na naman siya sa phone nang 2 a.m., at sinabi niya sa nanay niya na kumain na siya, kahit hindi pa. Ito ang mga senyales niya. Pumunta siya sa kusina, sumabay kumain sa nanay niya, at nag-text kay Raffy: "Na-reject ako. Kape bukas?"',
      idea: [
        'Kadalasan, dahan-dahang bumabalik ang pagtatago. Una, hindi mo sinasagot ang isang tawag, tapos napupuyat ka, tapos nagdadahilan ka para hindi sumabay sa lunch. Maagang senyales ang maliliit na pagbabagong ito, at pinakamadali silang baguhin habang maliit pa.',
        'Ilista ang mga senyales mo ngayon, habang steady ka. Kapag may napansin ka, gawin itong signal para lumapit sa isang tao o buksan ang plano mo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'I-tap ang mga maagang senyales na gusto mong mapansin.',
        options: [
          'Hindi sumasagot sa tawag at message',
          'Napupuyat sa kaka-phone',
          'Nagdadahilan para hindi sumama sa pamilya',
          'Sinasabing "Okay lang ako" kahit hindi',
          'Nag-o-overwork para hindi makapag-isip',
          'Mas madalas uminom kaysa dati',
          'Naninigaw sa mga malapit sa akin',
          'Nagso-sorry na naman sa lahat',
          'Lumalaktaw sa pagkain',
        ],
      },
      mission:
        'Ngayong araw, sabihin sa isang tao ang mga maagang senyales mo at pakiusapan siyang kumustahin ka.',
      carry:
        'Panalo ang maagang mapansin ang senyales. Pinipigilan nitong maging masamang buwan ang isang masamang araw.',
    },
    {
      title: 'Ang mga susunod mong hakbang',
      story:
        'Habang nagkakape, binasa ni Raffy ang rejection email ni Ken at sinabing, "Sila ang nawalan. Next." Nang hapong iyon, tumawag ang café sa Lipa. Interview sa Lunes. Lumang boses ang una niyang naisip: "Malalaman nilang pumalpak ako." Bagong boses ang pangalawa: "Malalaman nilang nagpatakbo ako ng shop at marami akong natutunan." Nang gabing iyon, isinulat niya ang mga susunod niyang hakbang: magbayad tuwing sahod, kape kasama si Raffy linggo-linggo, Sunday lunch, at counselor kung bumigat ulit ang mga gabi.',
      idea: [
        'Pinakamabisa ang plano kapag maliit, specific at nakasulat. Mahirap gawin ang "Magiging mas mabuti ako." Madaling i-check ang "Kape kasama ang kaibigan tuwing Huwebes."',
        'Piliin ang mga susunod na hakbang na bagay sa buhay mo. Subukang magsama ng isa para sa pagbawi, isa para sa mga tao, at isa para sa mabibigat na araw. Nasa plano mo na ang mga ito bukas.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'I-tap ang mga susunod na hakbang na gagawin mo.',
        options: [
          'Ituloy ang plano kong bumawi',
          'Kumausap ng pinagkakatiwalaan ko linggo-linggo',
          'Sumama sa family time',
          'Patuloy na maghanap ng trabaho o pag-aaral',
          'Gamitin ang mababait kong salita sa mabibigat na araw',
          'Kumausap ng counselor kapag bumigat',
          'Magpahinga nang walang guilt',
          'Balikan ang planong ito linggo-linggo',
        ],
      },
      mission:
        'Mamayang gabi, ilagay ang isang susunod na hakbang sa calendar ng phone mo, may araw at oras.',
      carry:
        'Mas malayo ang mararating mo sa maliliit at malinaw na hakbang kaysa sa malalaking pangako.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Sunday lunch, at nasa mesa si Ken. Nakangising nagtanong si Tito Boy: "Kumusta ang businessman natin?" Dumating ang lumang kirot. Huminga si Ken at ngumiti. "Job hunting po, Tito. Interview bukas. May alam pa po ba kayong naghahanap?" Nagtawanan ang lahat, at kasama na siyang tumatawa ngayon. Sa kabilang dulo ng mesa, nagtama ang mata nila ng nanay niya, at hindi siya umiwas. Dumadalaw pa rin ang hiya sa ilang gabi. Kapag dumating ito, may plano si Ken, may kaibigang matetext, at may puwesto sa mesang ito.',
      idea: [
        'Balikan ang 21 araw na ito. Pinangalanan mo ang gusto mong mabawi, pinaghiwalay ang guilt at hiya, nakita ang parte mo, at nagsimulang bumawi. Totoong trabaho iyan, anuman ang naging itsura ng mga araw.',
        'Puwede pang dumalaw ang hiya. Kapag dumating ito, buksan ang planong ito, gamitin ang mababait mong salita, at lumapit sa isang tao. Bahagi ng plano ang pagbalik sa plano.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong binuo mo. Basahin ito nang buo, at balikan ito tuwing sasabihin ng hiya na magtago ka.',
      },
      mission:
        'Ngayong araw, basahin ang plano mo sa isang taong pinagkakatiwalaan mo, o mag-save ng screenshot nito.',
      carry:
        'Kaya mong panindigan ang nakaraan mo at magkaroon pa rin ng puwesto sa mesa.',
    },
  ],
};
