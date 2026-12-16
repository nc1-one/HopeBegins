import type { FreedomPathContent } from '../types';

export const PORN_TL: FreedomPathContent = {
  slug: 'porn',
  metaTitle: 'Paano tumigil sa porn: libreng 21-day path | HopeBegins',
  metaDescription:
    'Libre at pribadong 21 araw para itigil ang porn habit, ilang minuto kada araw. Alamin ang triggers mo, lampasan ang urge, magplano. Walang reset kahit mag-slip.',
  keywords: [
    'paano tumigil sa porn',
    'paano itigil ang porn',
    'porn habit',
    'paano labanan ang urge sa porn',
    'tulong sa porn addiction',
    'paano tumigil sa porn sa gabi',
    'paano itigil ang panonood ng porn',
  ],
  intro: [
    'Para sa iyo ang path na ito kung gusto mong mabawasan ang porn sa buhay mo. Puwedeng habit ito na gusto mo lang bawasan, o habit na parang hindi mo na makontrol. Sa loob ng 21 araw, malalaman mo kung paano gumagana ang habit, ano ang nagti-trigger dito, at paano lampasan ang isang urge. Mga limang minuto lang kada araw: isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang linya na dadalhin mo sa araw mo.',
    'Nasa phone mo lang ang mga tini-tick mo rito, at walang account. Ang binibilang ng path ay ang mga hakbang na nagawa mo. Hindi nito binibilang kung ilang araw ka nang hindi nanonood. Kung ma-miss mo ang isang araw, ituloy lang kung saan ka huminto. Hindi ka ibabalik ng isang slip sa day 1.',
  ],
  sos: {
    label: 'May urge ngayon?',
    note: 'Tatlong minuto para palipasin ito',
    tool: 'urge',
  },
  wins: { one: '{n} urge na nalampasan', many: '{n} urge na nalampasan' },
  kit: {
    reasons: 'Bakit ko ito ginagawa',
    triggers: 'Mga high-risk na sandali ko',
    feelings: 'Mga nararamdaman bago ang urge',
    signs: 'Mga maagang warning sign',
    setup: 'Paano ko inayos ang phone at kwarto ko',
    plans: 'Mga if-then plan ko',
    swaps: 'Mga ginagawa ko sa halip',
    words: 'Sinasabi ko sa sarili pagkatapos ng mabigat na araw',
    people: 'Mga puwede kong lapitan',
  },
  help: {
    title: 'Kailan hihingi ng dagdag na tulong',
    text: [
      'Minsan, mas malaking tulong ang kailangan ng isang habit kaysa sa kayang ibigay ng phone. Kausapin ang isang counselor, therapist o doktor kung parang hindi mo na ito makontrol, umuubos ito ng ilang oras sa araw mo, nakakasama ito sa relationships, trabaho o tulog mo, o tuloy pa rin ito kahit gusto mo nang tumigil.',
      'Mas karaniwan ito kaysa sa inaakala ng marami, at bumubuti ito kapag may tulong. Maraming natutulungan ang talk therapy gaya ng CBT na baguhin ang ganitong habit, at nakikinig ang isang mabuting counselor nang hindi nanghuhusga.',
      'Kung kasabay nito ang pagiging down o ang pag-iisip na tapusin ang buhay mo, tumawag sa isang crisis line ngayon. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras.',
    ],
  },
  days: [
    {
      title: 'Bakit ka nandito',
      idea: [
        'Natutunan ng utak mo ang habit na ito sa paulit-ulit na paggawa. Ang natutunan ng utak, kaya rin nitong bitawan. Kailangan dito ng practice at pasensya, at nagsisimula ito sa pag-alam kung bakit mo gustong magbago.',
        'Ang path na ito ay tungkol sa gusto mong madagdagan: mas maayos na tulog, mas malinaw na focus, mas malapit sa mga tao, mas maraming oras. Kapag dumating ang urge, mas matibay ang dahilang ikaw mismo ang pumili kaysa sa rule na ibinigay lang ng iba.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'Bakit mo gustong magbago? I-tap lahat ng mahalaga sa iyo.',
        options: [
          'Maging present sa mga mahal ko',
          'Makatulog nang mas maayos',
          'Makapag-focus sa trabaho o pag-aaral',
          'Respetuhin ang sarili ko',
          'Magkaroon ng mas maraming oras',
          'Magkaroon ng mas healthy na relationship',
          'Mamuhay ayon sa pinaniniwalaan ko',
          'Maramdaman ulit na ako ang may kontrol',
        ],
      },
      carry:
        'Isaisip ang isang dahilan ngayong araw. Sa iyo ito, at sulit itong balikan.',
    },
    {
      title: 'Ang habit loop',
      idea: [
        'Umiikot ang habit sa isang loop. Una ang trigger, gaya ng oras, lugar o isang feeling. Sunod ang urge, tapos ang routine, tapos isang saglit na ginhawa. Ang ginhawang iyon ang nagtuturo sa utak na ulitin ang loop sa susunod.',
        'Halimbawa, madalas kang napapa-scroll sa kama pagkatapos ng mahabang araw. Ang kama, ang pagod at ang phone sa kamay mo ang nagiging trigger. Ang trigger ang pinakamadaling makita sa loop, kaya kapag alam mo na ang mga trigger mo, makakagawa ka ng plano para sa mga ito.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'Kailan kadalasang dumarating ang urge? I-tap lahat ng tugma.',
        options: [
          'Kapag gabing-gabi na',
          'Mag-isa sa kwarto ko',
          'Nasa kama, hawak ang phone',
          'Kapag bored ako',
          'Pagkatapos ng stressful na araw',
          'Habang nagso-scroll sa social media',
          'Kapag nakainom ako',
          'Tuwing weekend',
          'Kapag hindi ako makatulog',
        ],
      },
      carry:
        'Pansinin ang isang trigger ngayong araw. Ang makita ang loop ang unang hakbang para mabago ito.',
    },
    {
      title: 'Ano ang nasa likod ng urge',
      idea: [
        'Bihirang dumating ang urge nang walang dahilan. Kadalasan, may feeling na nauuna, at naging mabilis na paraan na ang habit para takasan ito sandali. Isang madaling check ang HALT, mula sa Hungry, Angry, Lonely, Tired: gutom ba ako, galit, lonely o pagod?',
        'Kapag napangalanan mo ang feeling, may pagpipilian ka na. Kung lonely ka, ang pag-message sa isang kaibigan ang tunay na sagot sa kailangan mo. Kung pagod ka, tulog ang sagot. Tinatakpan lang ng habit ang feeling, at kadalasan nandoon pa rin ito pagkatapos.',
      ],
      practice: {
        kind: 'pick',
        kit: 'feelings',
        prompt:
          'Anong mga feeling ang madalas mauna sa urge? I-tap lahat ng tugma.',
        options: [
          'Bored',
          'Stressed',
          'Lonely',
          'Malungkot',
          'Kinakabahan',
          'Galit',
          'Pagod',
          'Na-reject',
          'Hindi mapakali',
        ],
      },
      carry:
        'Kapag may urge ngayong araw, huminto saglit at itanong: ano ang nararamdaman ko ngayon?',
    },
    {
      title: 'Pabagalin ang daan',
      idea: [
        'Gusto ng habit ang madaling daan. Kapag isang tap lang ang layo, nananalo ang urge bago ka pa makapag-isip. Ang friction ay ang pagdagdag ng mga hakbang sa pagitan mo at ng habit.',
        'Bawat dagdag na hakbang, gaya ng phone na naka-charge sa ibang kwarto o filter na kailangan mo pang i-off, ay nagbibigay ng oras sa nag-iisip na bahagi ng utak mo para makahabol. Ngayon mo ito inaayos para tulungan ang sarili mo mamaya, kapag pagod at stressed ka na.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'I-tap ang mga babaguhin mo. Magsimula sa isa ngayong araw.',
        options: [
          'Nagcha-charge ang phone ko sa labas ng kwarto',
          'Naka-on ang content filter o screen limit',
          'Na-delete ko na ang apps na nagdadala roon',
          'Na-unfollow ko na ang accounts na nagti-trigger sa akin',
          'Ginagamit ko ang gadgets ko sa common area',
          'Itinatabi ko ang phone sa oras na itinakda ko',
        ],
      },
      carry:
        'Pabagalin nang kaunti ang isang bagay ngayong araw. Naiipon din ang maliliit na friction.',
    },
    {
      title: 'Parang alon ang urge',
      idea: [
        'Parang lalaki nang lalaki ang urge hanggang sundin mo ito. Pero mas kahawig ito ng alon. Tumataas ito, umaabot sa pinakamataas, tapos bumababa, kadalasan sa loob ng ilang minuto, basta hayaan mo lang ito.',
        'Sa urge surfing, pinapanood mo lang ang alon, imbes na labanan o sundin ito. Pansinin kung saan mo ito nararamdaman sa katawan mo, huminga nang dahan-dahan, at hayaan itong lumipas. Habang nagpa-practice ka, mas dumadali ang paglampas dito.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Subukan ngayon ang pagsakay sa alon, kahit walang urge, para pamilyar ka na rito kapag may dumating.',
      },
      carry:
        'Kung may urge ngayong araw, alon lang iyan. Huminga, panoorin ito, at hayaang lumipas.',
    },
    {
      title: 'Hindi restart ang slip',
      idea: [
        'Nangyayari ang slip sa maraming taong nagbabago ng habit. Ang pinakamahalaga ay ang gagawin mo pagkatapos. Karaniwang bitag ang isiping "Sinira ko na ang lahat" at sumuko, na kadalasang nauuwi sa mas maraming slip.',
        'Kaya hakbang ang binibilang ng path na ito, at hindi kung ilang araw ka nang hindi nanonood. Impormasyon ang slip: ano ang trigger, ang feeling, ang oras? Pinapalakas ng hiya ang cycle. Ang pagbalik sa plano mo ang pumuputol dito.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'I-tap ang mga salitang gusto mong marinig pagkatapos ng mabigat na araw.',
        options: [
          'Hindi nabubura ng isang slip ang progress ko.',
          'Saan ito nanggaling? May matututunan ako roon.',
          'Balik ako sa plano ko ngayong araw.',
          'Higit pa ako sa habit na ito.',
          'Gabay ko ang guilt. Hindi hiya ang masusunod.',
        ],
      },
      carry:
        'Isang sandali lang ang slip. Nandito pa rin ang plano mo, at nandito ka pa rin.',
    },
    {
      title: 'Ang swap list mo',
      idea: [
        'Tinutulak ka ng urge na may gawin, kaya nakakatulong na may handa kang ibang gagawin. Ang swap ay ang gagawin mo imbes na sundin ang urge. Pinakamaganda ang mga swap na nagbabago sa katawan o lugar mo: gumalaw, malamig na tubig, lumabas saglit, kumausap ng tao.',
        'Piliin ang mga swap mo bago mo pa ito kailanganin. Mahirap mag-isip habang nasa gitna ka ng urge. Mas madaling sundin ang listahang ginawa mo na.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'I-tap ang mga swap na talagang gagawin mo.',
        options: [
          'Maglakad-lakad',
          'Maghilamos ng malamig na tubig',
          'Mag-message o tumawag sa isang tao',
          'Maligo',
          'Mag-push-up o squats',
          'Lumabas ng kwarto',
          'Magtimpla ng tsaa o maghanda ng merienda',
          'Makinig ng music',
          'Magdasal',
        ],
      },
      carry:
        'Tandaan ang una mong swap, para handa ito sa oras na kailanganin mo.',
    },
    {
      title: 'Planuhin ang mga gabi mo',
      idea: [
        'Para sa maraming tao, high-risk ang mga gabing walang ginagawa. Madaling trigger ang pagka-bored, tahimik na kwarto at phone. Kapag may plano ka sa gabi, may laman na ang mga oras na iyon bago pa ito punuin ng urge.',
        'Puwedeng maliit lang ito: magluto ng hapunan, mag-video call sa pamilya, maglaro ng basketball, isang oras sa hobby mo. Ang mahalaga, may magandang naghihintay, para hindi na ang habit lang ang pagpipilian.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isa para mamayang gabi, tapos i-tick kapag tapos na.',
        options: [
          'Magplano ng isang gagawin mamayang gabi',
          'Mag-message sa kaibigan para magkita after work o class',
          'Maglaan ng 15 minuto sa isang hobby',
          'Mag-set ng bedtime at alarm para rito',
          'Magluto ng hapunan',
          'Tumawag sa isang kapamilya',
        ],
      },
      carry: 'Bigyan ng plano ang gabi mo bago pa ito punuin ng urge.',
    },
    {
      title: 'Mga naiisip na nagbubukas ng pinto',
      idea: [
        'Bago ang slip, madalas may naiisip kang nagbibigay sa iyo ng permiso. Parang makatwiran ito sa sandaling iyon, gaya ng "Isang beses lang" o "Deserve ko ito". Bahagi ng habit loop ang mga naiisip na ito, at kadalasan lumalabas sila kapag pagod ka o down.',
        'Kadalasan, sapat na ang mapansin ito para makapag-preno ka. Nakakatulong na may handa kang kalmado at tapat na sagot, gaya ng isasagot mo sa kaibigang nagsabi nito.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'I-tap ang isang naiisip na pamilyar sa iyo para makita ang kalmadong sagot.',
        options: [
          'Isang beses lang naman',
          'Deserve ko ito pagkatapos ng araw na ito',
          'Wala namang makakaalam',
          'Nag-slip na rin ako, kaya bakit hindi',
          'Tingin lang naman, hindi big deal',
          'Hindi rin naman ako makatulog',
        ],
        replies: [
          'Sa "isang beses lang" nabubuhay ang habit, at hihina ang urge na ito sa loob ng ilang minuto kung palilipasin mo.',
          'Deserve mo talaga ang isang magandang bagay pagkatapos ng araw na ito, kaya pumili ng treat na magpapagaan ng pakiramdam mo bukas.',
          'Para sa sarili mo ito, kaya ang mahalaga ay kung ano ang mararamdaman mo pagkatapos.',
          'Mananatiling isang slip lang ito kung titigil ka na rito, at nandiyan pa rin ang plano mo kung saan mo ito iniwan.',
          'Kadalasan, ang pagtingin ang unang hakbang ng loop, at ngayon ang pinakamadaling sandali para lumayo.',
          'Bumangon ka, lumipat sa ibang kwarto at magbasa muna, kasi kadalasan mas mabilis bumabalik ang antok kapag ganoon.',
        ],
      },
      carry:
        'Kapag may naiisip na nagbibigay ng permiso, pangalanan ito: habit iyan na nagsasalita.',
    },
    {
      title: 'Lumapit sa mga tao',
      idea: [
        'Madalas, pinupunan ng porn ang isang puwang: pagiging lonely, pagka-bored, o stress na walang malabasan. Mas napupunan ito ng mga tao. Kapag naramdaman mong kilala ka, pinakikinggan at may nagmamalasakit sa iyo, natutugunan ang kailangan mo na sandali lang tinatakpan ng habit.',
        'Lumalakas ang habit sa paglilihim at pag-iisa, at humihina ito kapag may koneksyon ka sa iba. Magsimula sa pag-isip kung sino ang mga puwede mong lapitan. Kahit kwentuhan lang tungkol sa kahit ano, bilang na iyon.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Sino ang puwede mong lapitan? I-tap lahat ng tugma.',
        options: [
          'Isang malapit na kaibigan',
          'Isang kapatid',
          'Magulang o kamag-anak',
          'Ang partner ko',
          'Mentor o leader na pinagkakatiwalaan ko',
          'Isang support group',
          'Isang counselor',
          'Isang HopeBegins e-coach',
        ],
      },
      carry: 'Lumapit sa isang tao ngayong araw, kahit para mag-hello lang.',
    },
    {
      title: 'Magsabi sa isang tao',
      idea: [
        'Lumalaki ang hiya kapag itinatago. Kapag nagsabi ka sa isang taong pinagkakatiwalaan mo, kahit kaunti lang, kadalasan gumagaan ang dala mo, at parang lumiliit na ang habit.',
        'Ikaw ang pipili kung gaano karami ang ikukuwento mo. Sapat na ang "May habit akong sinusubukang itigil." Kapag may taong nangungumusta sa iyo linggo-linggo, kahit isang text lang, mas madaling magpatuloy sa mga araw na gusto mo nang huminto.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang gagawin ngayong araw, tapos i-tick kapag tapos na.',
        options: [
          'Sabihan ang isang tao na may habit akong inaayos',
          'Pakiusapan ang isang tao na kumustahin ako linggo-linggo',
          'Ikuwento ang plano ko sa taong pinagkakatiwalaan ko',
          'Mag-message sa isang HopeBegins e-coach',
          'Maghanap ng support group',
        ],
      },
      carry: 'Lumiliit ang hiya kapag may pinagkakatiwalaan kang nakakaalam.',
    },
    {
      title: 'Pinakamahirap ang gabi',
      idea: [
        'Para sa maraming tao, ang gabing-gabi ang pinaka-high-risk na oras. Pagod ka, tahimik ang bahay, at nasa kama mismo ang phone. Mas nahihirapang tumanggi sa kahit ano ang pagod na utak.',
        'Doble ang tulong ng kalmadong routine bago matulog: mas maayos ang tulog mo, at mas kaunti ang pagkakataon ng urge. Nagiging lugar ulit ng tulog ang kama mo, at malayo sa abot mo ang phone.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'I-tap ang mga susubukan mo tuwing gabi.',
        options: [
          'Patay ang ilaw sa oras na pinili ko',
          'Totoong alarm clock imbes na phone',
          'Librong papel imbes na screen',
          'Walang screen sa kama',
          'Kalmadong routine bago matulog',
          'Bumabangon ako kapag hindi makatulog',
        ],
      },
      carry:
        'Ngayong gabi, para sa tulog lang ang kama mo, at bigyan ng sariling puwesto ang phone mo.',
    },
    {
      title: 'Ipawis ang stress',
      idea: [
        'Naiipon ang stress sa katawan, at parang paraan ang habit para mailabas ito. Mas epektibo rito ang paggalaw ng katawan. Kahit maikling lakad, kaya nitong pababain ang stress at pahinain ang urge.',
        'Puwede kahit walang gym. Squats sa kwarto, lakad-lakad sa labas, o pag-akyat sa hagdan sa trabaho, bilang lahat iyan.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang paraan para gumalaw ngayong araw, tapos i-tick kapag tapos na.',
        options: [
          'Maglakad nang 15 minuto',
          'Mag-20 squats',
          'Mag-jogging saglit',
          'Mag-stretch bago matulog',
          'Mag-shooting o magsipa ng bola',
          'Sumayaw sa dalawang kanta',
          'Maghagdan imbes na mag-elevator',
        ],
      },
      carry:
        'Kapag naiipon ang stress ngayong araw, gumalaw muna bago magdesisyon.',
    },
    {
      title: 'Sakyan ulit ang alon',
      idea: [
        'Bawat urge na nalalampasan mo, may bagong natututunan ang utak mo: tumataas ang feeling na ito, umaabot sa pinakamataas, tapos lumilipas, at walang masamang nangyayari kapag hinayaan mo lang ito.',
        'Tumitibay ang aral na iyan habang nagpa-practice ka. Napapansin ng maraming tao na habang tumatagal, mas madalang dumating ang urge at mas mabilis itong lumipas. Ngayong araw, sakyan ulit ang alon, ngayon na o sa susunod na may urge.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Sakyan ulit ang alon, ngayon na o sa susunod na may dumating na urge.',
      },
      carry:
        'Bawat urge na nalalampasan mo ay isang hakbang, at bilang ang bawat hakbang.',
    },
    {
      title: 'Ang kailangan para maging totoong close',
      idea: [
        'Puwedeng tahimik na hubugin ng porn ang inaasahan natin sa mga tao: na instant ang pagiging close, one-sided, at laging nandiyan kapag gusto mo. Iba ang takbo ng totoong relationships.',
        'Dahan-dahang lumalago ang totoong pagiging close, mula sa tiwala, respeto, pag-uusap at pakikinig, at pagmamalasakit sa nararamdaman ng iba. Kapag inisip mo kung ano ang gusto mo sa mga relationship mo, may gusto kang abutin, bukod sa may gusto kang iwan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Ano ang gusto mong mas maranasan kasama ang mga tao sa buhay mo?',
        options: [
          'Mas maraming totoong kwentuhan',
          'Pagiging close na pareho kayong nagbibigay',
          'Tiwala sa pagitan namin ng mga mahal ko',
          'Kumpiyansa sa harap ng ibang tao',
          'Respeto, ibinibigay at natatanggap',
          'Pasensya sa iba at sa sarili ko',
          'Mas maraming saya kasama ang barkada',
        ],
      },
      carry:
        'Magkaroon ng isang totoong kwentuhan ngayong araw, kahit maikli lang.',
    },
    {
      title: 'Guilt at hiya',
      idea: [
        'Sabi ng guilt, "May nagawa akong mali." Sabi ng hiya, "May mali sa akin." Puwedeng gabayan ka ng guilt papunta sa mas mabuting desisyon. Ang hiya naman, kadalasang nagtutulak sa tao na magtago, at ang pagtatago ang nagpapalakas sa habit.',
        'Ayon sa mga research tungkol sa self-compassion, mas malaki ang tsansang magbago ka kapag mabait ka sa sarili mo pagkatapos mong madapa. Kausapin ang sarili mo gaya ng pagkausap mo sa isang kaibigang talagang nagsisikap.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'I-tap ang mababait na salitang gusto mong panghawakan.',
        options: [
          'Kaya kong maging mabait sa sarili habang nagbabago.',
          'Natututo ako, at kailangan ng oras ang pagkatuto.',
          'Tatratuhin ko ang sarili ko gaya ng isang kaibigan.',
          'May halaga ako, walang duda roon.',
          'Bilang ang araw na ito, anuman ang nangyari kahapon.',
        ],
      },
      carry:
        'Kausapin ang sarili mo ngayong araw gaya ng pagkausap mo sa kaibigang nagsisikap.',
    },
    {
      title: 'Mga high-risk na oras',
      idea: [
        'Pinagdudugtong ng if-then plan ang isang high-risk na sandali at ang isang gagawin na pinili mo na nang maaga: "Kung mag-isa ako ngayong gabi, may tatawagan ako." Dahil nakapagdesisyon ka na, mas nagiging automatic ang tamang gawin.',
        'Pumili ng mga plano para sa mga sandaling na-tap mo noong day 2. Pagdating ng sandaling iyon, susundin mo na lang ang plano imbes na makipagtalo sa urge.',
      ],
      practice: {
        kind: 'pick',
        kit: 'plans',
        prompt: 'I-tap ang mga if-then plan na tugma sa buhay mo.',
        options: [
          'Kung mag-isa ako ngayong gabi, may tatawagan ako.',
          'Kung hindi ako makatulog, babangon ako at magbabasa.',
          'Kung stressed ako, maglalakad muna ako.',
          'Kung na-trigger ako online, isasara ko ang app.',
          'Kung nasa biyahe ako, wala sa kama ang phone.',
          'Kung bored ako, pipili ako sa swap list ko.',
        ],
      },
      carry:
        'Pumili ng isang if-then plan at sabihin ito nang malakas minsan ngayong araw.',
    },
    {
      title: 'Punuin ang puwang',
      idea: [
        'Habang lumiliit ang oras na kinukuha ng habit, may naiiwang puwang. Kapag walang pumuno rito, kadalasang hinihila pabalik ng pagka-bored ang lumang habit. Kailangan ng puwang ng mga bagong habit, at kailangan nila ng bagay na sulit gawin.',
        'Isipin ang mga gusto mong subukan pero hindi mo nagawa dahil walang oras: isang skill, sport, project, mas maraming oras kasama ang mga kaibigan. Isa sa pinakamagandang paraan para manatiling maliit ang habit ay ang buhay na nae-enjoy mo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'I-tap ang gusto mong bigyan ng puwang.',
        options: [
          'Matuto ng bagong skill',
          'Sumali sa sport o class',
          'Mag-volunteer',
          'Magsimula ng creative project',
          'Makipag-bonding sa mga kaibigan',
          'Magbasa nang mas madalas',
          'Pagsikapan ang isang goal',
        ],
      },
      carry:
        'Ibigay ang ilan sa oras na nabawi mo sa isang bagay na mahalaga sa iyo.',
    },
    {
      title: 'Ano ang nagbabago',
      idea: [
        'Madaling hindi mapansin ang pagbabago kapag nasa gitna ka nito. Kadalasan, mas naaalala ng isip ang mahihirap na araw at nalalaktawan ang magagandang araw.',
        'Kaya maglaan ng isang minuto para hanapin kung ano ang naiba, kahit kaunti: isang gabing naging maayos, isang umagang mas may energy ka, isang urge na nalampasan mo. Kapag napapansin mo ang progress, may dahilan kang magpatuloy.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Ano ang napansin mo? I-tap kahit ano, kahit maliit.',
        options: [
          'Mas maayos ang tulog',
          'Mas naka-focus',
          'Mas kaunti ang guilt',
          'Mas maraming oras',
          'Mas malapit sa mga tao',
          'Mas may energy',
          'Mas confident',
          'Mas mabilis lumipas ang urge',
          'Masyado pang maaga, at okay lang iyon',
        ],
      },
      carry:
        'Pansinin ang isang magandang bagay ngayong araw, gaano man kaliit, at bilangin ito.',
    },
    {
      title: 'Mga maagang warning sign',
      idea: [
        'Bihirang magsimula ang slip sa mismong sandaling nangyari ito. Kadalasan, nagsisimula ito ilang oras o araw bago pa, sa maliliit na pagbabago: mas napupuyat, naglilihim, lumalayo sa mga tao. Ito ang mga maagang warning sign.',
        'Kapag kilala mo ang sa iyo, makakakilos ka nang maaga, habang madali pa. Kapag may napansin kang sign, bumalik sa plano mo: isang swap, isang tawag, mas maagang tulog.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'I-tap ang mga sign na gusto mong mapansin nang maaga.',
        options: [
          'Napupuyat sa kaka-phone',
          'Itinatago ang ginagawa ko',
          'Nagba-browse nang "titingin lang"',
          'Lumalayo sa mga tao',
          'Kinukulang sa tulog',
          'Hindi mapakali',
          'Sinasabi sa sarili na okay lang',
          'Iniiwan ang mga nakakatulong sa akin',
        ],
      },
      carry:
        'Kapag maaga mong napansin ang warning sign, senyales iyon na buksan ang plano mo.',
    },
    {
      title: 'Ang plano mo',
      idea: [
        'Balikan ang 21 araw na ito. Nakita mo ang mga dahilan mo, ang mga trigger mo, ang mga swap mo, at ang mga taong puwede mong lapitan. Totoong pagsisikap iyan, kahit ano pa ang nangyari sa mga araw na iyon.',
        'Puwede pa ring dumating ang urge, at may plano ka na para rito. Itabi ito malapit sa iyo, sa phone mo o nakasulat. Kung mag-slip ka, bumalik sa plano. Hindi ka kailanman babalik sa day 1.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong binuo mo. Basahin ito nang buo, at balikan kahit kailan mo ito kailanganin.',
      },
      carry:
        'Handa na ang plano mo. Bawat pagbalik mo rito ay isang hakbang pasulong.',
    },
  ],
};
