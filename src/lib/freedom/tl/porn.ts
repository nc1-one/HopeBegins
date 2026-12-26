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
    'Para sa iyo ito kung mas malaki na ang oras na napupunta sa porn kaysa gusto mo, gusto mo mang bawasan o parang hindi mo na ito makontrol. Sa loob ng 21 araw, aalamin mo kung kailan at bakit dumarating ang urge mo, at bubuo ka ng plano para sa mismong mga sandaling iyon, mula sa sarili mong mga sagot.',
    'Mga limang minuto lang kada araw. Magsisimula ito sa isang linya tungkol sa sarili mong araw, tapos isang idea, isang practice na gagawin mo sa pag-tap, at isang mission para mamaya. May mabilis na check-in na nagtatanong kung porn-free ka ngayon, at bawat oo ay nadadagdag sa total na hindi kailanman bababa. Walang nare-reset kapag na-miss mo ang isang araw o nag-slip ka, at nasa phone mo lang ang mga sagot mo.',
  ],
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
      opener:
        'Kung nandito ka pagkatapos ng isa na namang gabing mas napuyat ka kaysa balak mo, nasa unan pa ang phone, simulan natin sa kung bakit mo gustong magbago. Ngayong araw, pipiliin mo ang mga dahilang talagang sa iyo.',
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
      opener:
        'Para sa marami, nagsisimula ito sa paghiga hawak ang phone, "mag-scroll lang," tapos twenty minutes na pala ang lumipas. Ngayong araw, titingnan mo kung anong oras at saan ito kadalasang nagsisimula para sa iyo.',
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
      opener:
        'Kapag hindi ka nakakain at pagod na pagod kang umuwi, sakto ba sa oras dumarating ang urge? Ngayong araw, matututunan mo ang isang mabilis na check kung ano ang posibleng nasa ilalim nito.',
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
      opener:
        'Kung abot-kamay mula sa kama ang charger ng phone mo, isang tap lang ang layo ng habit gabi-gabi. Ngayon, mag-aayos ka ng ilang bagay para mas dumami ang hakbang bago ka makarating doon.',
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
      opener:
        "Pag ala-una ng madaling-araw at may urge, parang lalakas lang ito nang lalakas hangga't hindi mo sinusunod. Ngayong araw, susubukan mo ang pagsakay sa alon habang kalmado pa, para alam mo na ang steps kapag may totoong urge na dumating.",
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
      opener:
        'Ano ang karaniwang sinasabi mo sa sarili mo kinaumagahan pagkatapos ng slip? Kadalasan, mabagsik ang unang lumalabas, at bihira itong nakakatulong para tumigil ka. Ngayon, pipiliin mo ang mga salitang mas gusto mong marinig sa sandaling iyon.',
      idea: [
        'Pinaka-delikado ang unang oras pagkatapos ng slip, kapag pumasok ang isip na "Sinira ko na ang lahat, kaya bakit pa ako titigil." Kadalasan, ang paniniwala roon ang dahilan kung bakit nasusundan pa ang isang slip.',
        'Kaya huwag munang husgahan ang sarili. Tingnan lang kung ano ang nangyari: ano ang trigger, at ano ang nararamdaman mo noon? Tapos gawin ang isang bagay sa plano mo, gaya ng pagbalik ng phone sa charger sa kabilang dulo ng kwarto. Bilang pa rin ang mga porn-free na araw mo.',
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
      opener:
        'Alas-dos ng madaling-araw, habang tumatakbo ang urge, halos walang makaisip ng ibang gagawin. Kaya ngayon, habang malinaw pa ang isip mo, pipiliin mo na kung ano ang gagawin ng mga kamay mo, at ilalagay mo ang listahan kung saan madali mo itong makita.',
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
      opener:
        'Ang rest day at long weekend na walang plano, kadalasan pareho ang dulo, sa kama kasama ang phone. Ngayong araw, maglalagay ka ng isang ordinaryong plano para mamayang gabi.',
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
      opener:
        'May mga naiisip na lumalabas bago mag-slip na parang makatwiran, madalas sa jeep pauwi pagkatapos ng nakakapagod na araw. Alin ang ginagamit ng isip mo? Ngayon, makikita mo ang ilan at kung paano sila sasagutin.',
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
          'Baka nga walang makakaalam. Sinimulan mo ito para sa sarili mong mga dahilan, at mahalaga pa rin iyon kahit walang nakakakita.',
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
      opener:
        'Ilang tao ang talagang nakausap mo ngayong linggo, bukod sa trabaho at sa family group chat? Kung kaunti lang pag binilang mo nang tapat, isusulat mo ngayon kung sino ang puwede mong lapitan.',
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
      opener:
        'Ang magsabi sa isang tao na inaayos mo ito, minsan mas mahirap pa kaysa sa habit mismo. Ngayong araw, pipiliin mo kung sino iyon at kung ano ang magiging unang sentence mo, kahit sa susunod mo pa ito sabihin.',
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
      opener:
        'Saan natutulog ang phone mo? Kung nasa kama mo, ito ang huling nakikita mo bago matulog at ang unang inaabot mo paggising. Ngayong araw, pipili ka ng sleep habits na maglalayo rito sa kama.',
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
      opener:
        'Kapag tumaas ang targets sa trabaho o nagpatong-patong ang exams, ramdam mo na ito sa leeg at balikat pagsapit ng gabi. Ngayon, pipili ka ng isang paraan ng paggalaw na kaya mo kahit nasaan ka.',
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
      opener:
        'Sa unang ilang beses, matagal at awkward talaga ang pagsakay sa alon. Uulitin mo ito, ngayon na o pagdating ng susunod na urge, at titingnan mo kung gaano katagal ang tuktok.',
      idea: [
        'Mas malakas ang ibang urge, kadalasan kapag may tumama, gaya ng picture ng ex o pangit na araw sa trabaho. Ganoon din gumagana ang alon sa mga iyon, pero puwedeng mas matagal itong manatili sa tuktok.',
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
      opener:
        'Ano ba talaga ang gusto mo, partner balang araw o mga kaibigang talagang kilala ka? Ngayong araw, papangalanan mo kung ano ang gusto mong mas maranasan kasama ang mga tao sa paligid mo.',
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
      opener:
        'Pagkatapos ng slip, madalas may boses na nagsasabing hindi ka na magbabago, at puwede itong umingay buong araw. Ngayon, aalamin mo ang pagkakaiba ng guilt at hiya, at kung alin ang may silbing pakinggan.',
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
      opener:
        'Malamang alam mo na ang pinaka-risky mong mga sandali, baka inuman sa sweldo kasama ang team o bahay na walang tao sa long weekend. Ngayong araw, gagawa ka ng if-then plan para sa mga iyon habang kalmado ka.',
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
      opener:
        'Kadalasan, gabi at rest day ang kumakain ng pinakamaraming oras mo sa phone. Ngayong araw, pipili ka ng puwedeng ipalit sa ilan sa oras na iyon, isang bagay na humihingi ng kaunting effort sa iyo.',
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
      opener:
        'Halos tatlong linggo na, kaya kung tanungin ka ng kaibigan kung kumusta na, ano ang isasagot mo? Ngayong araw, titingnan mo nang tapat kung ano ang nagbago, kahit kaunti, at kung ano ang hindi pa gumagalaw.',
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
      opener:
        'Puwedeng unti-unting guluhin ng bagong shift o mabigat na linggo ang routine mo bago pa may dumating na urge. Ngayon, papangalanan mo ang mga maagang sign sa sarili mong linggo, para mabantayan din ito ng taong pinagkakatiwalaan mo.',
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
      opener:
        'Isang plano na ngayon ang mga sagot mo sa nakaraang tatlong linggo. Babasahin mo ito ngayong araw habang kalmado pa, para alam mo kung nasaan ang lahat pagdating ng gabing kailangan mo ito.',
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
