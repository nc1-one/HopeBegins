import type { FreedomPathContent } from '../types';

export const PORN_TL: FreedomPathContent = {
  slug: 'porn',
  metaTitle: 'Paano tumigil sa porn: libreng 21-day path | HopeBegins',
  metaDescription:
    'Libre at pribadong 21-day path para tumigil sa porn, ilang minuto kada araw. Alamin ang triggers mo, lampasan ang urge, magplano. Walang reset kahit mag-slip.',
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
    'Para sa iyo ang path na ito kung gusto mong mabawasan ang porn sa buhay mo, habit man ito na gusto mo lang bawasan o habit na parang hindi mo na makontrol. Sa loob ng 21 araw, malalaman mo kung paano gumagana ang habit, ano ang nagti-trigger dito, paano lampasan ang urge, at sino ang puwedeng tumulong.',
    'Mga limang minuto lang kada araw: isang eksena sa kuwento ni Migo, isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang mission para mamaya. Araw-araw, may mabilis na check-in na nagtatanong kung porn-free ka ngayon, at bawat oo ay nadadagdag sa total na hindi kailanman bababa. Kung ma-miss mo ang isang araw o mag-slip ka, ituloy lang kung saan ka huminto. Walang nare-reset, at nasa phone mo lang ang mga sagot mo.',
  ],
  hero: {
    name: 'Migo',
    intro:
      '24 years old si Migo at naka-night shift sa isang call center sa Cebu. Nakatira siya sa boarding house. Pag-uwi galing shift, gising na gising at mag-isa, nanonood siya ng porn sa phone. Gusto na niyang tumigil. Kinakain nito ang tulog niya, at gusto niya ng totoong relationship balang araw.',
  },
  marker: {
    ask: 'Porn-free ka ba ngayon?',
    yes: 'Porn-free ako ngayon',
    hard: 'Mabigat ang araw ko',
    yesReply: 'Naka-mark na ang araw na ito, at mananatili ito sa total mo.',
    hardReply:
      'Salamat sa pag-check in. Ano ang nauna rito: anong oras, nasaan ka, ano ang feeling mo? Buksan na ang plano mo o ang swap list mo. Hindi gagalaw ang total mo, at may sariling mark ang bukas.',
    count: { one: '{n} porn-free na araw', many: '{n} porn-free na araw' },
  },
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
      'Kung kasabay nito ang pagiging down o naiisip mong tapusin ang buhay mo, tumawag ngayon sa isang crisis line. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras.',
    ],
  },
  days: [
    {
      title: 'Bakit ka nandito',
      story:
        'Alas-sais ng umaga natatapos ang shift ni Migo sa call center. Tatlong oras lang ang tulog niya kahapon, at kinain ng phone ang natitira. Pagdating sa kwarto, binubuksan niya ang path na ito at dalawang dahilan ang tina-tap niya: tulog, at totoong relationship balang araw. Isinusulat niya ang "tulog" sa sticky note at idinidikit sa pader sa taas ng unan, tapos, out of habit, chinacharge pa rin niya ang phone sa tabi mismo nito.',
      idea: [
        'Lumakas ang habit na ito sa bawat ulit, at hihina rin ito sa parehong paraan, tuwing dumarating ang trigger at iba ang ginagawa mo. Ilang linggo ang inaabot niyan.',
        'Ngayong araw, ang tanong lang ay kung bakit mo gustong magbago. Mas matibay laban sa urge ang dahilang ikaw mismo ang pumili kaysa sa rule na ibinigay lang ng iba. Kung isa lang sa mga option sa baba ang totoo para sa iyo, iyon lang ang i-tap mo.',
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
          'Magkaroon ng totoo at healthy na relationship',
          'Mamuhay ayon sa pinaniniwalaan ko',
          'Maramdaman ulit na ako ang may kontrol',
        ],
      },
      mission:
        'Kopyahin sa maliit na papel ang pinakamahalagang dahilan mo, at isingit ito sa loob ng phone case mo.',
      carry:
        'Alalahanin ang dahilan mo kahit isang beses ngayong araw, lalo na kapag hawak mo na ang phone.',
    },
    {
      title: 'Ang habit loop',
      story:
        'Ngayong araw, binabantayan ni Migo kung paano ito karaniwang nagsisimula. Tapos na ang shift pero nasa ulo pa niya ang isang galit na caller, at gising na gising siya pauwi. Tulog o wala ang mga boardmate niya. Humihiga siya hawak ang phone, "mag-scroll lang," at twenty minutes na ang lumipas bago niya mahuli ang sarili. Umuupo siya at tina-tap ang mga trigger na nandoon, pagkatapos ng shift at mag-isa sa kama. Tapos itinataob niya ang phone sa sahig, abot-kamay pa rin.',
      idea: [
        'Umiikot ang habit sa isang loop: trigger, urge, routine, tapos saglit na ginhawa. Ang ginhawang iyon ang nagpapatuloy sa loop, kasi pinapalabas nitong sulit ulitin ang routine.',
        'Magsimula sa mga trigger, kasi paulit-ulit sila at sila ang pinakamadaling mahuli. Sa karamihan, oras at lugar ang trigger, gaya ng paghiga sa kama hawak ang phone pagkatapos ng mahabang shift.',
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
          'Pagkatapos ng stressful na araw o shift',
          'Habang nagso-scroll sa social media',
          'Kapag nakainom ako',
          'Tuwing weekend o rest day',
          'Kapag hindi ako makatulog',
        ],
      },
      mission:
        'Isulat ang oras at kung nasaan ka kapag may dumating na urge ngayong araw.',
      carry:
        'Huliin ang isang trigger ngayong araw, kahit late mo na ito ma-realize.',
    },
    {
      title: 'Ano ang nasa likod ng urge',
      story:
        'Alas-siyete y medya, dumarating ang urge, sakto sa oras. Sa isip, dinadaanan ni Migo ang HALT, at dalawa ang malinaw na oo: hindi siya kumain noong meal break, at pagod na pagod siya. Bumababa siya sa sari-sari store, kumakain ng apat na pandesal nang nakatayo sa tindahan, at nagse-send ng meme sa group chat ng barkada. Wala pang nagre-reply. Pagbalik sa taas, nandiyan pa rin ang urge, pero mas mahina na.',
      idea: [
        'Bihirang dumating ang urge nang walang pinanggalingan. Kadalasan may feeling o pangangailangan na nauuna, at ang habit na ang naging pinakamabilis na pantakip dito. Mabilis na check ang HALT, mula sa Hungry, Angry, Lonely, Tired: gutom ba ako, galit, lonely o pagod?',
        'Kung gutom, kumain. Kung pagod, matulog. Saglit lang tinatakpan ng habit ang feeling, at nandoon pa rin ang kailangan mo pagkatapos.',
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
      mission:
        'Sa pinaka-risky mong oras ngayong araw, gamitin ang HALT at asikasuhin muna ang sagot, kahit merienda lang.',
      carry:
        'Kapag may urge ngayong araw, tanungin muna ang sarili: kumain na ba ako, nakatulog na ba ako?',
    },
    {
      title: 'Pabagalin ang daan',
      story:
        'Bago matulog, inililipat ni Migo ang charger sa shelf sa tabi ng pinto, apat na hakbang mula sa kama. Dine-delete niya ang browser na pinakamadalas niyang gamitin at nagse-set ng screen limit para sa oras ng tulog niya. Kakaiba ang humiga nang walang phone. Maya-maya, bumabangon siya, tinitingnan ang oras, at dinadala ulit ang phone sa kama. Kalahating oras siyang nanonood ng basketball highlights, tapos ibinabalik niya ito sa shelf.',
      idea: [
        'Kapag isang tap lang ang layo, nauunahan ka ng urge bago ka pa makapag-isip. Ang friction ay pagdagdag ng mga hakbang sa pagitan mo at ng habit.',
        'Ang charger sa kabilang dulo ng kwarto, o filter na kailangan mo pang i-off, ay nagdadagdag ng mga kalahating minuto. Kadalasan, sapat na iyon para humina ang urge. I-set up na ito ngayon, habang hindi ka pa pagod.',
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
      mission:
        'Maghanap ng saksakang hindi abot mula sa kama, at doon i-charge ang phone pag hihiga ka na.',
      carry:
        'Magdagdag ng isa pang hakbang sa pagitan mo at ng phone ngayong araw.',
    },
    {
      title: 'Parang alon ang urge',
      story:
        'Break ni Migo, alas-tres ng madaling-araw. Nasa pantry siya ng office at sinusubukan ang pagsakay sa alon kahit walang urge, para lang matutunan ang steps. Tinatanong siya ng katrabahong nag-iinit ng pancit kung ano\'ng ginagawa niya. "Humihinga," sagot niya. Makalipas ang ilang oras, sa kama, dumarating ang totoong urge. Humihinga siya at naghihintay. Inaabot ito ng halos sampung minuto imbes na tatlo, at bored na siya sa dulo. Sa ikalimang beses, tina-tap niya ang "Porn-free ako ngayon."',
      idea: [
        "Pakiramdam mo, lalaki nang lalaki ang urge hangga't hindi mo sinusunod. Pero kapag hinayaan mo lang, kadalasan tumataas ito, umaabot sa tuktok, tapos bumababa sa loob ng ilang minuto.",
        'Sa urge surfing, hindi mo ito nilalabanan at hindi mo rin sinusunod. Hanapin kung saan mo ito nararamdaman sa katawan, madalas sa dibdib o sa kamay, at huminga nang dahan-dahan habang tumatakbo ito. Awkward at matagal ang unang ilang beses.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Subukan ngayon ang pagsakay sa alon, kahit walang urge, para pamilyar ka na rito kapag may dumating.',
      },
      mission:
        'Sa susunod na may urge, buksan ang pagsakay sa alon at tuloy lang sa paghinga hanggang bumaba ito.',
      carry:
        'Kung may urge ngayong araw, orasan mo. Kadalasan, mas maikli ito kaysa sa pakiramdam.',
    },
    {
      title: 'Hindi restart ang slip',
      story:
        'Sinisigawan si Migo ng isang customer nang twenty minutes, at fina-flag pa ng team lead niya ang call. Pag-uwi ng madaling-araw, gising na gising siya at mag-isa, at dinadala niya ang phone sa kama, "saglit lang." Nag-slip siya. May boses sa isip niya na nagsasabing sinira na niya ang lahat. Binubuksan pa rin niya ang path at tina-tap ang "Mabigat ang araw ko." Lima pa rin ang total. Isinusulat niya sa isang resibo ang "pangit na call, walang almusal," at ibinabalik ang phone sa charger sa tabi ng pinto.',
      idea: [
        'Pinaka-delikado ang unang oras pagkatapos ng slip, kapag pumasok ang isip na "Sinira ko na ang lahat, kaya bakit pa ako titigil." Kadalasan, ang paniniwala roon ang dahilan kung bakit nasusundan pa ang isang slip.',
        'Kaya huwag munang husgahan ang sarili. Tingnan lang kung ano ang nangyari: ano ang trigger, at ano ang nararamdaman mo noon? Tapos gawin ang isang bagay sa plano mo, gaya ng pagbalik ng phone sa tabi ng pinto. Bilang pa rin ang mga porn-free na araw mo.',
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
          'Bilang pa rin ang mga porn-free na araw ko.',
          'Higit pa ako sa habit na ito.',
          'Gabay ko ang guilt. Hindi hiya ang masusunod.',
        ],
      },
      mission:
        'Idikit sa tabi ng charger ang mga salitang pinili mo, para makita mo pag aabutin mo na ang phone.',
      carry:
        'Pagkatapos ng slip, hanapin ang trigger, tapos gawin ang susunod na nasa plano mo.',
    },
    {
      title: 'Ang swap list mo',
      story:
        'Bago ang shift, habang malinaw pa ang isip niya, isinusulat ni Migo ang swap list sa notes ng phone. Nasa taas ang malamig na tubig at push-ups, kasi pareho niyang magagawa sa boarding house nang walang nagigising. Dumarating ang urge pagkatapos ng shift, gaya ng dati. Nagpu-push-up siya pero hanggang twelve lang imbes na twenty, naghihilamos sa shared na lababo, at humihiga. Medyo matagal, pero nakakatulog din siya.',
      idea: [
        'Tinutulak ka ng urge na may gawin, kaya bigyan mo ito ng ibang gagawin. Pinaka-epektibo ang mga swap na nagbabago sa katawan o paligid mo, gaya ng malamig na tubig sa mukha o paglabas ng kwarto.',
        'Piliin na sila ngayon, habang nakakapag-isip ka pa. Mahirap magdesisyon sa gitna ng urge, at mas madaling basahin na lang ang listahang ginawa mo na.',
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
      mission:
        'Gawin minsan ngayong araw ang una mong swap habang walang urge, para malaman mo kung gaano ito katagal talaga.',
      carry:
        'Pagdating ng urge, basahin ang listahan. Nakapagdesisyon ka na kanina.',
    },
    {
      title: 'Planuhin ang mga gabi mo',
      story:
        'Rest day ni Migo. Dati, iisa lang ang dulo ng mga rest day na walang laman, kaya ngayon, nagpo-post muna siya sa group chat ng barkada: basketball sa barangay court, alas-singko? Tatlo ang nag-oo. Naglalaro siya hanggang bumukas ang ilaw ng court, tapos kumakain sila ng barbecue. Pauwi, tinatanong siya ni Jomar, ang best friend niya, kung bakit ang tahimik niya lately. Sabi ni Migo, dahil sa night shift, na half true naman.',
      idea: [
        'Sa free time na walang plano madalas nangyayari ang slip. Napupuno ang mga bakanteng oras ng kung ano ang pinakamalapit, at sa bahay, kadalasan phone iyon.',
        'Puwedeng ordinaryo lang ang plano. Magluto, o makipagkita sa isang tao nang alas-singko, para may oras kang kailangang nasa ibang lugar. Kung night shift ka, ang gabi mo ay kung kailan natatapos ang shift mo.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isa para mamayang gabi, tapos i-tick kapag tapos na.',
        options: [
          'Magplano ng isang magandang gagawin mamayang gabi',
          'Mag-message sa kaibigan para magkita',
          'Maglaan ng 10 minuto sa isang hobby',
          'Mag-set ng bedtime at alarm para rito',
          'Tumawag sa isang kapamilya',
          'Pumili ng simpleng hapunang lulutuin',
        ],
      },
      mission:
        'Lumabas ng kwarto nang kalahating oras sa free time mo ngayong araw, sa lugar na may ibang tao.',
      carry:
        'Pagdesisyunan na kung para saan ang free time mo bago pa ito magsimula.',
    },
    {
      title: 'Mga naiisip na nagbubukas ng pinto',
      story:
        'Naglalakad si Migo pauwi mula sa babaan ng jeep pagkatapos ng mabigat na shift nang maisip niya, "Deserve ko ito pagkatapos ng araw na ito." Parang tama, at iyon nga ang problema. Ganitong klase ng naiisip ang ginagamit ng habit para makakuha ng permiso. May deserve naman talaga siya pagkatapos ng shift na iyon, kaya dumadaan siya sa carinderia at umoorder ng champorado na may extra tuyo. Nandoon pa rin ang naisip pagdating niya sa bahay. Iniiwan niya ang phone sa tabi ng pinto at naliligo.',
      idea: [
        '"Isang beses lang." "Deserve ko ito." Kadalasang lumalabas ang ganitong mga naiisip bago mag-slip, lalo na kapag pagod ka o down, at parang makatwiran sila sa sandaling iyon.',
        'Kapag tinawag mo itong permission thought, kahit sa isip lang, nagkakaroon ng kaunting distansya sa pagitan mo at nito. Tapos sagutin ito gaya ng pagsagot mo sa kaibigang nagsabi nito sa iyo, tapat at walang sermon.',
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
          'Bigyan mo muna ito ng sampung minuto. Ilipat ang phone sa ibang kwarto, tapos tingnan kung nasaan na ang urge pagkatapos.',
          'May deserve ka naman talaga pagkatapos ng araw na ito. Pumili ng treat na ikatutuwa mo pa rin bukas, gaya ng masarap na pagkain o mahabang ligo.',
          'Baka nga walang makakaalam. Sinimulan mo ito para sa sarili mong tulog at kapayapaan, at mahalaga iyon kahit walang nakakakita.',
          'Kung titigil ka na rito, isang slip lang ito, at mas madaling bumangon mula sa isa kaysa sa tatlo.',
          'Kadalasan, sa pagtingin nagsisimula ang loop. Isang tap lang para isara ang app ngayon.',
          'Mas tumatagal ang puyat kapag nakahiga ka hawak ang phone. Bumangon, lumipat sa ibang kwarto at magbasa hanggang antukin ka.',
        ],
      },
      mission:
        'I-save sa notes ng phone ang permission thought na pinakamadalas mong marinig, kasama ang sagot mo rito.',
      carry:
        'Pangalanan ang permission thought kapag narinig mo ito, at sagutin ito gaya ng isang kaibigan.',
    },
    {
      title: 'Lumapit sa mga tao',
      story:
        'Sa rest day niya, binibilang ni Migo kung ilang tao ang talagang nakausap niya ngayong linggo, bukod sa mga caller. Dalawa. Iba ang shift ng mga boardmate niya, at nasa Bohol ang pamilya niya. Tinatawagan niya ang kuya Jun niya, na nagda-drive kaya sampung minuto lang sila nakapag-usap, karamihan tungkol sa bagong aso ng nanay nila. Pagkatapos, tina-tap niya sina Jomar at Jun sa listahan niya. Hindi pa niya alam kung ano ang sasabihin niya sa kanila.',
      idea: [
        'Kadalasan, porn ang pumapalit sa mga tao. Kapag madalas kang mag-isa, puwedeng lumipas ang ilang araw nang walang totoong kwentuhan, at laging nandiyan ang phone.',
        'Ilista muna kung sino ang puwede mong lapitan, tapos kausapin ang isa sa kanila tungkol sa kahit ano, laro man o kung ano ang kinain mo. Sa umpisa, mas nakakatulong ang madalas na kwentuhan kaysa sa malalim.',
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
      mission:
        'I-text ngayong araw ang isang tao sa listahan mo, tungkol sa kahit anong hindi trabaho.',
      carry:
        'Matagal nang pinapalitan ng porn ang mga tao. Ibigay ngayong araw ang kaunting oras na iyon sa totoong tao.',
    },
    {
      title: 'Magsabi sa isang tao',
      story:
        'Pagkatapos ng basketball, nakaupo sina Migo at Jomar sa labas ng sari-sari store, may tig-isang malamig na softdrinks. Kumakabog ang dibdib ni Migo. "Bai, may sinusubukan akong itigil. Porn. Sinisira nito ang tulog ko." Tumatango si Jomar. "Same, bai, ilang taon na ang nakaraan. Gusto mo, kumustahin kita linggo-linggo?" Umoo agad si Migo bago pa niya maatrasan. Tapos nagtatalo sila tungkol sa laro ng Ginebra hanggang magsara ang tindahan.',
      idea: [
        'Kapag sikreto, mag-isa mo itong dala, at kadalasan iyon ang nagpapatuloy sa habit. Mas madaling manatili sa pagbabago kapag may isang taong pinagkakatiwalaan mo na nakakaalam.',
        'Ikaw ang bahala kung gaano karami ang sasabihin. Sapat na ang "May habit akong sinusubukang itigil, puwede mo ba akong kumustahin?" Pinakamalaki ang tulong ng lingguhang text mula sa taong nakakaalam sa mga araw na gusto mo nang sumuko.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pumili ng isang gagawin ngayon, tapos i-tick kapag tapos na.',
        options: [
          'Piliin ang isang taong sasabihan ko',
          'Isulat ang unang sasabihin ko',
          'Pakiusapan ang isang tao na kumustahin ako linggo-linggo',
          'Ikuwento ang plano ko sa taong pinagkakatiwalaan ko',
          'Mag-message sa isang HopeBegins e-coach',
          'Maghanap ng support group',
        ],
      },
      mission:
        'Pumili ng isang taong pinagkakatiwalaan mo at sabihin sa kanya na may habit kang inaayos. Ikaw ang bahala kung gaano karami.',
      carry:
        'Mas mahirap ituloy ang habit kapag may isang taong pinagkakatiwalaan mo na nakakaalam nito.',
    },
    {
      title: 'Pinakamahirap ang gabi',
      story:
        'Alas-otso ng umaga nagsisimula ang gabi ni Migo, mataas na ang araw. Nagpi-pin siya ng lumang madilim na kumot sa bintana at bumibili ng murang alarm clock sa mall para manatili sa shelf ang phone. Sa kama, binabasa niya ang lumang mystery novel ng isang boardmate at umaabot sa apat na pahina. Dalawang beses siyang nagigising sa ingay ng tricycle, pero mga limang oras pa rin ang tulog niya.',
      idea: [
        'Para sa maraming tao, pinaka-risky ang kalahating oras bago matulog, hatinggabi man iyon o alas-otso ng umaga. Pagod ka, at nandiyan lang ang phone. Mas mahirap tumanggi sa kahit ano kapag pagod.',
        'Kaya doble ang trabaho ng routine bago matulog. Tinutulungan ka nitong makatulog, at inilalayo nito ang phone sa kama. I-charge ito nang malayo sa abot mo, at gumamit ng ibang alarm.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'I-tap ang mga sleep habit na susubukan mo.',
        options: [
          'Patay ang ilaw sa oras na pinili ko',
          'Totoong alarm clock imbes na phone',
          'Librong papel imbes na screen',
          'Walang screen sa kama',
          'Madilim at tahimik na kwarto, kahit araw',
          'Kalmadong routine bago matulog',
          'Bumabangon ako kapag hindi makatulog',
        ],
      },
      mission:
        'Kalahating oras bago ka matulog, ilagay ang phone sa charger at gumawa ng kahit anong walang screen.',
      carry: 'May sariling puwesto ang phone mo para matulog, malayo sa kama.',
    },
    {
      title: 'Ipawis ang stress',
      story:
        'May bagong account sa trabaho, at tumaas ang targets. Pagkatapos ng shift, halos nasa tenga na ang mga balikat ni Migo, at gustong-gusto niyang hawakan ang phone. Bumababa siya ng jeep nang dalawang stop na mas maaga at naglalakad pauwi sa init. Mas kaunti ang naitulong nito kaysa inaasahan niya. Sa kwarto, twenty squats ang ginagawa niya, tapos humihiga siya nang naninigas pa rin ang balikat, nasa shelf ang phone.',
      idea: [
        'Naiipon ang stress sa katawan bilang tensyon, at isa ang habit sa mga paraan mo para mailabas ito. Nagagawa rin iyon ng paggalaw, at hindi bumibigat ang loob mo pagkatapos. Kayang pahinain ng sampung minutong lakad ang urge, kahit hindi nito laging napapawala.',
        'Gamitin kung ano ang nandiyan, gaya ng squats sa tabi ng kama o ng hagdan sa trabaho.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang paraan para gumalaw sa susunod na oras, tapos i-tick ito.',
        options: [
          'Maglakad nang 10 minuto',
          'Mag-20 squats',
          'Mag-10 push-ups',
          'Mag-stretch nang limang minuto',
          'Mag-shooting o magsipa ng bola',
          'Sumayaw sa dalawang kanta',
          'Maghagdan imbes na mag-elevator',
        ],
      },
      mission:
        'Pagkatapos ng trabaho o klase ngayong araw, gumalaw nang 15 minuto bago ka umupo sa bahay.',
      carry:
        'Kapag umaakyat na ang balikat mo ngayong araw, gumalaw muna bago magdesisyon.',
    },
    {
      title: 'Sakyan ulit ang alon',
      story:
        'Rest day, alas-dos ng madaling-araw, at akala pa rin ng body clock ni Migo ay nasa trabaho siya. Habang nag-i-scroll, nakikita niya ang picture ng ex niya na may bago nang kasama, at malakas na dumarating ang urge. Binubuksan niya ang pagsakay sa alon at umuupo sa sahig. Umaabot ito sa tuktok bandang ikatlong minuto, tapos nananatili roon nang mas matagal kaysa gusto niya. Naghihilamos siya, nagte-text kay Jomar ng "rough night," at gising pa rin siya pagsapit ng alas-kuwatro.',
      idea: [
        'Mas malakas ang ibang urge, kadalasan kapag may tumama, gaya ng picture ng ex o pangit na call. Ganoon din gumagana ang alon sa mga iyon, pero puwedeng mas matagal itong manatili sa tuktok.',
        'Bawat urge na nalalampasan mo, humihina nang kaunti ang kapit ng habit. Sa paglipas ng mga linggo, maraming nakakaranas na mas madalang dumating ang urge at mas mabilis lumipas, pero may mabibigat na araw pa rin.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Sakyan ulit ang alon, ngayon na o sa susunod na may dumating na urge.',
      },
      mission:
        'Sa susunod na urge, tingnan ang orasan kapag pinakamalakas ito, at ulit kapag bumaba na.',
      carry:
        'Puwedeng magtagal sa tuktok ang malakas na urge, at bababa pa rin ito.',
    },
    {
      title: 'Ang kailangan para maging totoong close',
      story:
        'Break ni Migo, alas-tres ng madaling-araw, at kasabay niyang kumain si Lea mula sa kabilang team. Kinukuwento ni Lea ang mga nakababata niyang kapatid sa Dumaguete, at tanong nang tanong si Migo hanggang lumampas nang apat na minuto ang break. Tinitingnan siya nang masama ng team lead niya. Wala pang ideya si Migo kung gusto siya ni Lea o mahilig lang talaga itong magkuwento, at hindi siya nagmamadaling alamin.',
      idea: [
        'Puwedeng hubugin ng porn ang inaasahan mo sa mga tao nang hindi mo namamalayan. Sa screen, instant ang pagiging close at one-way lang. Sa totoong tao, buwan ang inaabot, at may sarili silang mood at opinyon.',
        'Makakatulong na alam mo kung ano ang gusto mo sa mga tao, para may naghihintay sa kabilang side ng pagtigil mo.',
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
      mission:
        'Magtanong ng totoong tanong sa isang tao ngayong araw, at hayaan siyang matapos bago ka magsalita.',
      carry: 'Matagal makilala ang totoong tao, at normal iyon.',
    },
    {
      title: 'Guilt at hiya',
      story:
        'Araw ng sweldo. Nag-iinuman ang team pagkatapos ng shift, at alas-diyes na ng umaga nakakauwi si Migo, pagod at medyo lasing. Dinadala niya ang phone sa kama, at nag-slip siya. Alas-tres na siya nagigising, masakit ang ulo, at may boses na nagsasabing "Hindi ka na magbabago." Umiinom muna siya ng isang basong tubig, tapos sinasagot ito: "Hindi ko gusto ang ginawa ko, at kita ko na ang inuman ang nagdala roon." Tina-tap niya ang "Mabigat ang araw ko." Nasa 14 pa rin ang total niya.',
      idea: [
        'Sabi ng guilt, "May nagawa akong mali," at puwede ka nitong ituro sa dapat mong gawin sa susunod. Sabi ng hiya, "May mali sa akin," at kadalasan pinagtatago lang nito ang tao, na lalong nagpapatuloy sa habit.',
        'Mas mabilis bumalik sa track ang mga taong hindi masyadong mabagsik sa sarili pagkatapos madapa. Kausapin ang sarili mo gaya ng pagkausap mo sa kaibigang nagkuwento sa iyo ng parehong bagay.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'I-tap ang mababait na salitang gusto mong panghawakan.',
        options: [
          'Kaya kong maging mabait sa sarili habang nagbabago.',
          'Natututo ako, at kailangan ng oras ang pagkatuto.',
          'Tatratuhin ko ang sarili ko gaya ng isang kaibigan.',
          'Hindi ako masamang tao dahil sa isang maling desisyon.',
          'May halaga ako, walang duda roon.',
          'Bilang ang araw na ito, anuman ang nangyari kahapon.',
        ],
      },
      mission:
        'Bago matulog, basahin nang malakas ang isa sa mga linyang pinili mo, kahit awkward.',
      carry:
        'Gamitin sa sarili ang boses na gagamitin mo sa kaibigang nag-slip.',
    },
    {
      title: 'Mga high-risk na oras',
      story:
        'Binabalikan ni Migo kung ano ang nagdala sa mabigat na araw, at karamihan ay ang inuman at ang phone sa kama. Gumagawa siya ng dalawang if-then plan para mismo sa mga sandaling iyon. "Kung nakainom ako, sa tabi ng pinto matutulog ang phone ko." "Kung may pangit na call, maglalakad muna ako bago umuwi." Sinasabi niya nang malakas ang una sa tahimik niyang kwarto, at ang weird ng pakiramdam. Dalawang linggo pa bago ang susunod na sweldo, at nagse-set siya ng reminder na nandoon ang plano.',
      idea: [
        'Pinagdudugtong ng if-then plan ang isang risky na sandali at isang gagawin na pinili mo na nang maaga: "Kung mag-isa ako ngayong gabi, may tatawagan ako." Parang sobrang simple, pero gumagana ito sa maraming tao, kasi nakapagdesisyon ka na kanina, habang kalmado ka.',
        'Magsimula sa mga sandaling na-tap mo noong day 2, at gumawa ng isang plano para sa bawat isa.',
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
          'Kung oras na ng tulog, nasa labas ang phone.',
          'Kung nakainom ako, sa labas matutulog ang phone.',
          'Kung bored ako, pipili ako sa swap list ko.',
        ],
      },
      mission:
        'Tumayo sa lugar kung saan kadalasang nangyayari ang pinaka-risky mong sandali, at sabihin doon ang pinakamahalagang if-then plan mo.',
      carry:
        'Pagdating ng sandali, sundin ang plano imbes na makipagtalo sa urge.',
    },
    {
      title: 'Punuin ang puwang',
      story:
        'Dahil mas maayos na ang tulog, may mga oras na si Migo na dati ay nasasayang. Sumasali siya sa barangay basketball league kasama si Jomar at nagsisimula ng libreng online course sa spreadsheets bago ang bawat shift, kasi may team lead spot na magbubukas sa March. Mas boring ang course kaysa inaasahan niya. Natatapos niya ang unang module sa ikatlong subok, salamat sa kape.',
      idea: [
        'Kapag nabawasan ang porn, lumuluwag ang oras mo, madalas higit pa sa inaasahan. Kapag nanatiling bakante ang oras na iyon, kadalasang hinihila pabalik ng pagka-bored ang lumang habit.',
        'Punuin ito nang sadya ng bagay na may kaunting effort, gaya ng sport o course, at ilagay ito sa calendar para talagang mangyari.',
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
      mission:
        'Maglagay ng twenty minutes sa calendar mo ngayong araw para sa isang bagay na pinili mo, at sundin ang schedule na iyon.',
      carry:
        'Ibigay ang ilan sa oras na nabawi mo sa isang bagay na mahalaga sa iyo.',
    },
    {
      title: 'Ano ang nagbabago',
      story:
        'Nangungumusta si Jomar gaya ng pangako niya: "Kumusta na, bai?" Kailangan pang pag-isipan ni Migo. Anim na oras na ang tulog niya sa karamihan ng araw, at dumarating pa rin ang urge pero mas mabilis nang lumilipas. Pumayag si Lea na mag-coffee sila ngayong weekend, na sinusubukan niyang huwag masyadong isipin. "Mas okay na," type niya, tapos binubura at pinapalitan ng "Okay naman, mostly." Nagre-reply si Jomar ng thumbs up at basketball meme.',
      idea: [
        'Mahirap makita ang pagbabago kapag nasa gitna ka nito. Tumatatak sa isip ang mabibigat na araw, at naghahalo-halo na lang ang mga ordinaryong magandang araw.',
        'Kaya sadyang tingnan. Ikumpara ang isang normal na umaga ngayon sa isang umaga noong unang linggo, o bilangin ang mga urge na nalampasan mo. May mga gumanda na, at may mga hindi pa gumagalaw.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Ano na ang naiba? I-tap kahit ano, kahit maliit.',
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
      mission:
        'Sa papel, ilista ang kahit anong naiba mula day 1, kahit isang linya lang.',
      carry:
        'Maghanap ng isang bagay ngayong araw na mas madali na kaysa tatlong linggo ang nakaraan.',
    },
    {
      title: 'Mga maagang warning sign',
      story:
        'Inaatras nang dalawang oras ang shift ni Migo, at nagugulo ang tulog niya. Sa loob ng tatlong araw, nasa kama na ulit ang phone, at dalawang beses na siyang hindi sumipot sa basketball, sinasabi kay Jomar na busy siya. Hindi pa siya nagsi-slip. Ibinabalik niya ang phone sa shelf at sinasabi kay Jomar ang totoong dahilan. Magulo pa rin ang tulog niya sa halos buong linggo dahil sa bagong schedule.',
      idea: [
        'Karamihan ng slip, nagsisimula ilang araw bago pa mangyari, sa mga pagbabagong mukhang harmless, gaya ng mas napupuyat o naghahanap ng dahilan para hindi sumipot. Ito ang mga maagang warning sign, at may sarili kang bersyon nito.',
        'Mas madali silang harapin kaysa sa urge na nasa full strength na. Kapag may nakita kang sign, buksan ang plano mo at gawin ang unang nakalista.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'I-tap ang mga sign na gusto mong mahuli nang maaga.',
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
      mission:
        'Sabihin sa isang taong pinagkakatiwalaan mo ang isa sa mga warning sign mo, para alam niya kung ano ang itatanong.',
      carry:
        'Kapag maaga mong nakita ang warning sign, senyales iyon na buksan ang plano mo.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Day 21. Sa break niya, binabasa ni Migo ang planong binuo niya at kinokopya ang mga swap sa likod ng lumang payslip para sa wallet niya. Nakalagay sa total niya: 19 porn-free na araw. Ang dalawang mabigat na araw ay isang pangit na call at isang sweldo, at pareho nang nasa plano. Dumarating pa rin ang urge pagkatapos ng mabibigat na shift. Sa Sabado ang coffee nila ni Lea, at dalawang beses na siyang nagpalit ng desisyon kung anong shirt ang isusuot.',
      idea: [
        'Ang plano sa baba ay lahat ng tina-tap mo sa loob ng tatlong linggo, mula sa mga dahilan mo hanggang sa mga taong puwede mong i-text. Pinakamabisa ito kapag binabasa mo rin sa mga ordinaryong araw, bago mo pa ito kailanganin.',
        'Darating pa rin ang urge nang ilang panahon, lalo na pagkatapos ng mabibigat na araw at puyat. Kung mag-slip ka, buksan ang plano at hanapin ang sandaling hindi nito nasakop. Bilang pa rin ang mga porn-free na araw mo, at walang nare-reset.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong binuo mo. Basahin ito nang isang beses ngayon, mula umpisa hanggang dulo.',
      },
      mission:
        'I-screenshot ang plano mo, o kopyahin ang mga swap sa isang card na kasya sa wallet mo.',
      carry:
        'Sa isang mabigat na gabi, buksan muna ang plano bago ang kahit ano.',
    },
  ],
};
