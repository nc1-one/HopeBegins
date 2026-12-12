import type { GuideCopy } from './types';

export const tl: GuideCopy = {
  ui: {
    title: 'Hope',
    subtitle: 'Ang AI Coach mo sa HopeBegins',
    disclosure:
      'Si Hope ay AI coach, hindi tao o counselor. Kung nasa panganib ka, tumawag sa crisis hotline.',
    reviewed:
      'Sinuri ni Hope Alegata, RPm, registered psychometrician at co-founder ng HopeBegins, ang mga sagot nito.',
    close: 'Isara',
    restart: 'Magsimula ulit',
    inputLabel: 'Mag-type ng ilang salita para kay Hope',
    placeholder: 'O sabihin mo sa akin sa ilang salita',
    send: 'Ipadala',
    typing: 'Nagta-type si Hope',
    you: 'Ikaw',
    hope: 'Hope',
    stays: 'Dito lang sa device na ito ang tina-type mo.',
    handoffButton: 'Pag-usapan ito kasama si Hope AI',
    handoffNote:
      'Si Hope AI ang listening chat namin sa Bonfire, isang hiwalay na serbisyo. Pwede ka niyang kausapin kahit anong oras, pero hindi siya counselor at hindi siya makakatulong sa emergency.',
    personButton: 'Mag-chat sa e-coach sa Messenger',
    personNote: 'Totoong tao mula sa Himala Everyday. Bubukas ang Messenger.',
    crisisTitle: 'Libreng hotline na pwede mong tawagan ngayon',
    bible: 'Ang Dating Biblia (1905)',
    prayerTitle: 'Maikling dasal',
    prayer:
      'Panginoon, alam Mo ang dinadala ko ngayon. Bigyan Mo po ako ng kapayapaan Mo at ipakita ang isang maliit na susunod na hakbang. Salamat po dahil hindi Mo ako iniiwan. Sa pangalan ni Jesus, amen.',
    stepsTitle: 'Ang mga susunod mong hakbang sa HopeBegins',
    storyLabel: 'Totoong kuwento',
    before: 'Kanina',
    now: 'Ngayon',
    afterFelt: 'Kumusta ang pakiramdam mo ngayon?',
    done: 'Tapos na',
    notNow: 'Hindi muna',
    stop: 'Itigil',
  },
  ratings: {
    light: 'Medyo lang',
    heavy: 'Mabigat',
    veryHeavy: 'Sobrang bigat',
    tooMuch: 'Hindi ko na kaya',
  },
  felt: { calmer: 'Mas kalmado', same: 'Ganoon pa rin', worse: 'Mas lumala' },
  rated: {
    light:
      'Buti napansin mo agad. Mas madaling alagaan ang maliliit na pakiramdam bago pa lumaki.',
    heavy:
      'Ang bigat niyan. Pagaanin muna natin nang kaunti, tapos gagawa tayo ng plano.',
    veryHeavy:
      'Salamat at sinabi mo sa akin. Dahan-dahanin natin ang lahat nang magkasama. Kung gusto mo ring may totoong tao na kasama mo, isang tap lang iyon.',
  },
  invite: {
    breathe:
      'Huminga tayo nang sabay nang mga 40 segundo: 4 na bilang papasok, 6 na bilang palabas. Kapag mas mahaba ang pagbuga ng hangin, nasasabi nito sa katawan mo na pwede na itong kumalma.',
    ground:
      'I-ground natin ang sarili mo gamit ang limang senses mo. Ibinabalik nito ang isip mo dito at ngayon. Mga isang minuto lang.',
    oneThing:
      'Kapag mabigat ang lahat, isang maliit na bagay ang makakapagpagalaw ulit sa iyo. Pumili ng isang bagay na kaya mong gawin sa susunod na 10 minuto.',
    message:
      'Mag-reach out tayo sa isang tao. Bibigyan kita ng message na pwede mong i-copy at ipadala.',
  },
  start: {
    breathe: 'Sabay tayong huminga',
    ground: 'Mag-ground tayo ngayon',
    oneThing: 'Pipili ako ng isang maliit na bagay',
    message: 'Tulungan mo akong mag-reach out',
  },
  reaction: {
    better: [
      'Totoong progress iyan, at ikaw mismo ang gumawa.',
      'Tandaan mo ito: kapag bumigat ulit, pwede mong balikan ang hakbang na ito.',
    ],
    steady: [
      'Mabuti, nananatiling magaan. Nakakatulong ang maliliit na habit para manatili itong ganito.',
    ],
    same: [
      'May mga bigat na mas matagal gumaan, at normal iyon. Gumawa ka pa rin ng mabuti para sa sarili mo.',
    ],
    worse: [
      'Salamat sa pagiging tapat mo sa akin. Baka magandang pagkakataon ito para makausap ang totoong tao:',
    ],
  },
  breathe: {
    in: 'Hinga papasok',
    out: 'Hinga palabas',
    round: (round, rounds) => `Hinga ${round} ng ${rounds}`,
    finished:
      'Magaling. Pansinin ang balikat at panga mo, at hayaan mong lumuwag ang mga ito.',
  },
  ground: [
    'Tumingin sa paligid. Magbanggit ng 5 bagay na nakikita mo.',
    'Pansinin ang 4 na bagay na nararamdaman mo, gaya ng paa mo sa sahig o ng damit sa balat mo.',
    'Makinig. Magbanggit ng 3 tunog na naririnig mo.',
    'Maghanap ng 2 amoy na naaamoy mo, o mag-isip ng 2 amoy na gusto mo.',
    'Magbanggit ng 1 lasa sa bibig mo, o 1 magandang bagay ngayong araw.',
  ],
  groundFinished: 'Magaling. Naibalik mo ang isip mo sa ngayon.',
  oneThing: {
    options: [
      'Uminom ng isang basong tubig',
      'Maghilamos',
      'Lumabas muna nang 5 minuto',
      'Kumain ng kaunti',
      'Ayusin ang isang maliit na sulok',
      'Maligo',
      'Mag-stretch nang 2 minuto',
      'Magbukas ng bintana para sa sariwang hangin',
    ],
    go: 'Magandang pili. Gawin mo na ngayon, nandito lang ako. I-tap sa ibaba pagbalik mo.',
    didIt: 'Nagawa ko na',
  },
  message: {
    templates: [
      'Hi, medyo nahihirapan ako lately. Pwede ba tayong mag-usap ngayong linggo?',
      'Hindi ako okay ngayon. Pwede mo ba akong kumustahin mamaya?',
      'Miss na kita. Pwede ba kitang tawagan mamayang gabi?',
    ],
    copy: 'I-copy',
    copied: 'Na-copy na',
    sent: 'Naipadala ko na',
  },
  nodes: {
    hello: [
      'Hi, ako si Hope, ang AI Coach mo sa HopeBegins.',
      'Sabay nating papangalanan ang nararamdaman mo, gagawa ng isang maliit na hakbang ngayon din, at hahanapin ang makakatulong dito. Kumusta ang pakiramdam mo ngayon?',
    ],
    helloNight: [
      'Hi, ako si Hope, ang AI Coach mo. Gabi na, at natutuwa ako na nag-reach out ka.',
      'Kung ayaw magpahinga ng isip mo ngayong gabi, pwede natin itong pabagalin nang magkasama. Kumusta ang pakiramdam mo ngayon?',
    ],
    greet: ['Hi. Salamat sa pagdaan.', 'Kumusta ang pakiramdam mo ngayon?'],
    feelings: ['Ano ang nararamdaman mo ngayon?'],
    moreFeelings: [
      'Heto pa ang ilan. Piliin ang pinakamalapit sa nararamdaman mo, o magtanong tungkol sa isang karaniwang alalahanin.',
    ],
    checkBack: ['Welcome back. Kumusta ka na ngayon?'],
    better: [
      'Natutuwa ako. Nagdadagdag-dagdag ang maliliit na hakbang, at gumawa ka ng isa.',
      'Heto kung paano ito ituloy:',
    ],
    anxious: [
      'Madalas lumalabas ang anxiety bilang masikip na dibdib, mabilis na tibok ng puso, at mga “paano kung” na ayaw tumigil. Sinusubukan ka lang protektahan ng katawan mo, kahit walang panganib sa harap mo.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    low: [
      'Kapag malungkot ka, parang gray ang lahat, pati ang mga bagay na dati mong gusto. Pumunta ka pa rin dito, at mahalaga iyon.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    tired: [
      'Higit pa sa kulang sa tulog ang pagod sa lahat. Galing ito sa matagal na pagbubuhat ng marami: trabaho, pamilya, bayarin, expectations.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    alone: [
      'Pwedeng maramdaman ang pagiging mag-isa kahit puno ang bahay o busy ang opisina. Bahagi ng pagkakagawa sa atin ng Diyos ang paghahanap ng taong malapit sa atin.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    sleep: [
      'Nakakapagod ang nakahiga ka pero gising, habang inuulit-ulit ng isip mo ang lahat. Mas lumalakas ang mga iniisip sa gabi kasi tahimik na ang paligid.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    stressed: [
      'Mabilis magpatong-patong ang deadlines, bayarin, pangangailangan ng pamilya at mahabang biyahe sa traffic. Ang stress ay paraan ng katawan mo para sabihing mabigat ang dala mo ngayon.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    lost: [
      'Karaniwan ang hindi alam kung ano ang gagawin sa buhay, lalo na pagkatapos ng malaking pagbabago o kapag parang alam na ng lahat ng iba ang gagawin nila.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    angry: [
      'Madalas lumalabas ang galit kapag may mahalaga sa iyo o may hindi patas. Hindi mali ang maramdaman ito. Ang mahalaga ay kung ano ang gagawin mo pagkatapos.',
      'Gaano kabigat ang pakiramdam mo ngayon?',
    ],
    unsure: [
      'Minsan mahirap pangalanan ang nararamdaman. Sa daily check-in, mahahanap mo ang tamang salita sa loob ng 20 segundo.',
      'O piliin ang pinakamalapit:',
    ],
    okay: [
      'Ang saya marinig niyan.',
      'Magandang panahon ang magagandang araw para bumuo ng habits na magdadala sa iyo sa mas mahihirap na araw. Heto kung paano:',
    ],
    quickStep: [],
    doBreathe: [
      'Sundan ang bilog. Hinga papasok sa ilong, dahan-dahang palabas sa bibig.',
    ],
    doGround: [
      'Huwag kang magmadali sa bawat isa. I-tap ang Tapos na kapag handa ka na sa susunod.',
    ],
    doOneThing: ['Alin ang kaya mong gawin sa susunod na 10 minuto?'],
    doMessage: [
      'Pumili ng message, i-copy, at ipadala sa taong pinagkakatiwalaan mo. Sapat na ang maikling message.',
    ],
    afterRate: ['Magaling at ginawa mo iyon.', 'Gaano na kabigat ngayon?'],
    compare: [],
    plan: ['Heto ang planong pwede mong balik-balikan sa HopeBegins:'],
    hopeless: [
      'Salamat at sinabi mo sa akin. Kapag parang wala nang pag-asa, hindi dapat pasanin iyan nang mag-isa.',
      'Pwede ba kitang tanungin nang diretso? May naiisip ka bang tapusin ang buhay mo?',
    ],
    burden: [
      'Masakit isipin na pabigat ka, at maraming tao ang nakakaramdam nito kapag nahihirapan sila. Pwedeng parang totoo ito, at kahit ganoon, hindi pa rin ito ang buong katotohanan tungkol sa iyo. Gustong malaman ng mga taong may malasakit sa iyo kapag nasasaktan ka.',
      'Pwede ba kitang tanungin nang diretso? May naiisip ka bang tapusin ang buhay mo?',
    ],
    hopelessSafe: [
      'Natutuwa ako na ligtas ka ngayon.',
      'Kapag mabigat ang lahat, sapat na ang isang maliit na hakbang ngayong araw. Heto ang plano para sa mga susunod na araw:',
    ],
    crisis: {
      say: [
        'Salamat at sinabi mo sa akin. Natutuwa talaga ako na ginawa mo.',
        'Please, tumawag o mag-message sa isang tao ngayon na. Libre ang mga linyang ito, at alam ng mga tao doon kung paano tumulong:',
      ],
      then: ['Gumagaan ang ganitong mga isip kapag may tamang tulong.'],
    },
    helpNow: [
      'Heto ang mga libreng linya na pwede mong tawagan ngayon, kahit anong oras:',
    ],
    danger: [
      'Sorry na nangyayari ito sa iyo. Walang may karapatang saktan ka.',
      'Kung nasa panganib ka ngayon, tumawag sa emergency number. Makakatulong din ang mga linyang ito:',
    ],
    why: ['Ano ang pinakamabigat sa iyo ngayon?'],
    school: [
      'Sa exams, board exam, deadlines at grades, pwedeng maramdaman na nakataya ang buong future mo. Higit ka pa sa isang resulta.',
      'Heto ang paraan para paisa-isahin ito:',
    ],
    work: [
      'Nakakaubos ang mahabang oras, mahirap na boss, o trabahong hindi mo maiwan. Hindi nasusukat ang halaga mo sa dami ng kaya mong buhatin.',
      'Makakatulong ang mga hakbang na ito para makabawi ka:',
    ],
    family: [
      'Ang pamilya ang pinagmumulan ng pinakamalaking pagmamahal at minsan ng pinakamalalim na sakit. Magandang pag-usapan kasama ang isang tao ang pressure na ikaw ang bumuhay sa pamilya, gulo sa bahay, o magulang na hindi ka naiintindihan.',
      'Makakatulong ang mga ito:',
    ],
    heart: [
      'Ramdam sa buong katawan ang sakit ng broken heart. Bigyan mo ng panahon ang sarili mo na magluksa sa inasahan mo.',
      'May iba ring dumaan dito. Heto ang makakatulong:',
    ],
    money: [
      'Nakakapuyat ang alalahanin sa pera, lalo na kapag may umaasa sa iyo. Makakatulong na isulat kung magkano ang utang mo at ang isang susunod na hakbang.',
      'Subukan ang mga ito:',
    ],
    health: [
      'Totoo at mabigat ang alalahanin sa kalusugan. Para sa anumang tungkol sa katawan mo, doktor o health center ang tamang pagtanungan.',
      'Para sa mismong pag-aalala, makakatulong ang mga ito:',
    ],
    grief: [
      'Nakikiramay ako sa pagkawala mo. Walang takdang oras ang pagluluksa, at ang pangungulila mo ay patunay kung gaano mo siya kamahal.',
      'Pwede kang humiling na may magdasal para sa iyo, at basahin kung paano ito hinarap ng iba:',
    ],
    faith: [
      'Bahagi rin ng pananampalataya ang mga tanong at pagdududa. Maraming tao sa Bibliya ang dumiretso sa Diyos dala ang mga ito.',
      'Makakatulong ang mga ito para sa susunod mong hakbang:',
    ],
    verse: [
      'Heto ang isang verse para sa iyo. Basahin nang dahan-dahan, baka dalawang beses.',
    ],
    prayNow: {
      say: [
        'Heto ang maikling dasal. Sabihin nang dahan-dahan, malakas man o sa puso mo.',
      ],
      then: ['Pwede ring patuloy kang ipagdasal ng isang Hope Carrier:'],
    },
    handoff: [
      'Nakakatulong ang mapag-usapan ito. Coach ako para sa mabibilis na hakbang, kaya para sa mas mahabang usapan, ipapasa kita kay Hope AI.',
      'Si Hope AI ang listening chat namin. Pwede ka niyang kausapin, kahit anong oras:',
    ],
    sharing: [
      'Salamat sa pagbabahagi nito sa akin. Parang ang bigat ng dinadala mo.',
      'Mas magaling ako sa mabibilis na hakbang, kaya para sa mas mahabang usapan, ipapasa kita kay Hope AI. Makikinig siya at kakausapin ka, kahit anong oras:',
    ],
    person: [
      'Ang mga e-coach ng Himala Everyday ay totoong tao na nakikinig. Pwede kang mag-chat sa isa sa kanila sa Messenger:',
    ],
    concerns: [
      'Ito ang mga alalahaning dala ng maraming tao. Pumili ng isa at gagabayan kita dito.',
    ],
    concernsMore: ['Heto pa:'],
    cNormal: [
      'Oo. Bahagi ng pagiging tao ang makaramdam ng kaba, lungkot o pagod, lalo na sa mahihirap na panahon. Hindi ibig sabihin nito na may mali sa iyo.',
      'Ang mahalaga ay kung gaano ito katagal at gaano ito nakakasagabal. Kung nandiyan ito halos araw-araw nang dalawang linggo o higit pa, o nahihirapan kang matulog, kumain, mag-aral o magtrabaho dahil dito, kausapin ang doktor o counselor. Sa ngayon, makakatulong ang mga ito:',
    ],
    cDepressed: [
      'Karaniwang dumarating at umaalis ang lungkot, at may mga bagay ka pa ring nae-enjoy. Ang depression ay nananatili halos buong araw, halos araw-araw, nang dalawang linggo o higit pa. Pwede nitong alisin ang interes mo sa mga bagay, ang tulog mo, ang gana mo sa pagkain at ang lakas mo.',
      'Doktor o mental health professional lang ang makakapagsabi nang sigurado. Kung parang ikaw ito, matibay na unang hakbang ang mag-reach out:',
    ],
    cHelp: {
      say: [
        'Kausapin ang doktor o mental health professional kung tumatagal nang dalawang linggo o higit pa ang pakiramdam, kung nahihirapan kang matulog, kumain, magtrabaho o mag-aral dahil dito, o kung gumagamit ka ng alak o ibang bagay para makaraos.',
        'Kung may naiisip kang saktan ang sarili mo o tapusin ang buhay mo, mag-reach out ngayong araw:',
      ],
      then: ['Heto kung paano magsimula:'],
    },
    cOverthinking: [
      'Ang overthinking ay ang isip mo na sinusubukang lutasin ang lahat nang sabay-sabay para protektahan ka. Kadalasan, pinapalaki nito ang mga bagay kaysa sa totoo.',
      'Dalawang bagay ang pinakanakakatulong: bigyan ng takdang oras ang mga alalahanin, at tingnan kung fact ba ang isang isip o takot lang. Magsimula sa pagpapakalma ng katawan mo:',
    ],
    cCalm: [
      'Ang pinakamabilis na paraan para kumalma ang katawan mo ay ang paghinga. Kapag mas mahaba ang pagbuga kaysa sa paghinga papasok, sinasabi nito sa puso mo na bumagal.',
      'Subukan natin ngayon, at itabi mo ang mga ito para sa susunod:',
    ],
    cPanic: [
      'Nakakatakot ang panic attack, at lumilipas ito. Tumutunog ang alarm ng katawan mo kahit wala kang panganib.',
      'Ibinabalik ng grounding gamit ang senses mo ang isip mo kung nasaan ka. Kung may pananakit ng dibdib, hirap huminga na hindi gumagaan, o hindi ka sigurado kung panic ito, humingi agad ng tulong medikal.',
    ],
    cFaith: [
      'Hindi. Ang anxiety at depression ay hindi tanda ng mahinang pananampalataya o ng kasalanan. Maraming tapat na tao sa Bibliya ang nakaramdam ng matinding lungkot: ibinuhos ito ni David sa Psalms, naupo si Elijah sa ilalim ng puno na pagod at takot, at nabigatan si Jesus sa matinding lungkot sa Gethsemane.',
      'Sinasamahan ka ng Diyos dito. Bahagi ng pag-aalaga sa buhay na ibinigay Niya ang pagpapatulong sa doktor at counselor. Makakatulong ang mga ito:',
    ],
    cTell: [
      'Magsimula sa isang taong pinagkakatiwalaan mo, sa isang kalmadong sandali. Sapat na ang simpleng salita: “Medyo nahihirapan ako lately. Pwede ba tayong mag-usap?”',
      'Kung mahirap itong sabihin nang malakas, pwede rin ang message. Matutulungan kita sa isa ngayon:',
    ],
    cBadDay: [
      'Sa masamang araw, maliit lang ang target. Ang layunin ay makaraos ngayong araw, nang dahan-dahan.',
      'Heto ang simpleng paraan para malampasan ito, paisa-isang hakbang:',
    ],
    cSleep: [
      'Bumabagal ang isip mo kapag pakiramdam ng katawan mo ay ligtas ito. Nakakatulong ang regular na wind-down: parehong oras ng tulog, itabi ang phone at screens, at isulat ang mga alalahanin bago humiga.',
      'Heto ang bedtime plan:',
    ],
    cMotivation: [
      'Kapag nawala ang motivation, bihirang gumana ang paghihintay dito. Kadalasan, ang paggawa muna ng isang maliit na bagay ang nagbabalik ng kaunting lakas.',
      'Magsimula tayo sa pinakamaliit:',
    ],
    cCompare: [
      'Ipinapakita ng social media ang pinakamagagandang sandali ng ibang tao at wala ang mahihirap nilang araw. Kapag ikinumpara mo ang ordinaryong buhay mo sa highlights nila, laging parang hindi patas.',
      'Heto kung paano umatras mula dito:',
    ],
    cFar: [
      'Malungkot ang malayo sa pamilya, kahit ginagawa mo ito para sa mga mahal mo. Ang pagka-miss mo sa kanila ay patunay kung gaano sila kahalaga sa iyo.',
      'Nakakatulong ang manatiling connected, kahit sa maliliit na paraan:',
    ],
    cFailure: [
      'Masakit ang bumagsak sa exam o mawalan ng trabaho, at wala itong huling sinasabi tungkol sa kung sino ka. Maraming tao ang nagsisimula ulit pagkatapos ng ganitong dagok.',
      'Heto kung paano gawin ang unang hakbang pabangon:',
    ],
    faq: ['Sige. Ano ang gusto mong malaman?'],
    faqMore: ['Heto pa ang ibang tanong ng mga tao:'],
    faqWhat: [
      'Ang HopeBegins ay libreng suporta na nakaugat sa pananampalataya, para sa sinumang kinakabahan, malungkot, pagod o pakiramdam ay mag-isa. Nagsimula ito sa Pilipinas at anim na wika na ngayon.',
      'May mga tool para kumalma, libreng plano, dasal, si Hope AI at ang mga libreng helpline kung nasaan ka.',
    ],
    faqFree: [
      'Oo. Libre ang lahat dito: ang mga tool, ang plano, ang check-in, ang dasal, si Hope AI at ang mga email.',
      'Tumatakbo ang HopeBegins sa bigay ng mga taong gustong tumulong, kung gusto mo ring magbigay balang araw.',
    ],
    faqPrivate: [
      'Ang plano, check-in at notes mo sa mga tool ay nasa browser lang ng device mo. Hindi ito ipinapadala sa amin.',
      'Ang tina-type mo sa akin ay nasa device mo lang din. Binibilang lang namin ang mga pagbisita at pag-tap sa links, hindi kailanman ang isinusulat mo. Tumatakbo si Hope AI sa Bonfire, isang hiwalay na serbisyo na nagpo-process ng mga message mo.',
    ],
    faqAccount: [
      'Hindi. Magagamit mo ang mga tool, ang plano, ang check-in, ang mga laro at si Hope AI nang hindi nagsa-sign up.',
      'Ang prayer request at Daily Hope lang ang humihingi ng email mo, para makasagot kami.',
    ],
    faqAi: [
      'Ako si Hope, ang AI Coach mo. Tinutulungan kitang pangalanan ang nararamdaman mo, gumawa agad ng maliit na hakbang, at hanapin ang makakatulong sa HopeBegins.',
      'Si Hope AI ang listening chat namin para sa mas mahabang usapan, kahit anong oras. Pareho kaming hindi counselor at hindi makakatulong sa emergency. Para sa totoong tao, nandiyan ang mga e-coach.',
    ],
    faqPray: [
      'Oo. Magpadala ng prayer request at ipagdadasal ka ng isang Hope Carrier, isa sa mga volunteer namin.',
      'Pwede ka ring magdasal ngayon na gamit ang isang maikling dasal.',
    ],
    faqFaith: [
      'Nakatayo ang HopeBegins sa pananampalatayang Kristiyano. Nagdadasal kami sa Diyos sa pamamagitan ni Jesus, at magkasama ang mga verse sa Bibliya at mga praktikal na hakbang.',
      'Welcome ang lahat, anuman ang paniniwala mo. Kasama ng pananampalataya ang maayos na pag-aalaga ng doktor at counselor, at hindi nito pinapalitan ang mga iyon.',
    ],
    faqTherapy: [
      'Libreng suporta ang ibinibigay ng HopeBegins: mga tool na batay sa CBT, dasal, at mga taong nakikinig.',
      'Para sa therapy, diagnosis o gamot, doktor o counselor ang tamang tao. Sa emergency, tumawag sa crisis hotline.',
    ],
    friend: {
      say: [
        'Salamat sa pag-aalala mo sa kaibigan mo. Malaking tulong ang makinig nang hindi nagmamadaling ayusin ang lahat.',
        'Kung binabanggit niya ang pagtatapos ng buhay niya, samahan mo siya at tumawag kayo nang magkasama sa crisis hotline:',
      ],
      then: ['Makakatulong ang mga ito para malaman mo ang sasabihin:'],
    },
    faqGive: [
      'Salamat sa kagustuhan mong tumulong. Pwede kang magbigay ng regalo, o ibigay ang oras mo bilang Hope Carrier na nagdadasal para sa iba.',
    ],
    faqDailyHope: [
      'Ang Daily Hope ay maikling email ng encouragement araw-araw sa loob ng 21 araw. Libre ito at pangalan at email mo lang ang kailangan.',
    ],
    faqPlan: [
      'Sumagot sa 9 na mabilis na tanong at makakuha ng libre at personal na plano na may mga tool para kumalma at maliliit na hakbang araw-araw.',
      'Nasa phone mo lang ang mga sagot mo.',
    ],
    faqCheckIn: [
      'Mga 20 segundo lang ang daily check-in. I-tap ang nararamdaman mo, makakuha ng isang maliit na bagay na susubukan, at panoorin ang sampaguita mo na lumalaki tuwing babalik ka.',
      'Nasa phone mo lang ito.',
    ],
    faqTour: ['Heto pa ang makikita mo sa HopeBegins:'],
    faqLanguages: [
      'Nagsasalita ang HopeBegins ng English, Taglish, French, German, Spanish at Korean.',
      'I-tap ang globe sa itaas ng page para magpalit.',
    ],
    thanks: ['Walang anuman. Nandito lang ako kapag kailangan mo.'],
    fallback: [
      'AI coach ako para sa mabibilis na hakbang, at hindi ko masyadong nakuha iyon.',
      'Pwede mong piliin ang nararamdaman mo, pumili ng karaniwang alalahanin, magtanong, o kausapin si Hope AI.',
    ],
  },
  choices: {
    feelings: 'Iba pa',
    'feelings:tell': 'Sasabihin ko ang nararamdaman ko',
    'feelings:same': 'Ganoon pa rin',
    moreFeelings: 'Iba pa',
    better: 'Medyo gumaan',
    anxious: 'Kinakabahan ako',
    low: 'Malungkot ako',
    tired: 'Pagod na ako',
    alone: 'Wala akong kausap',
    sleep: 'Hindi ako makatulog sa kakaisip',
    stressed: 'Stressed o burned out ako',
    lost: 'Hindi ko alam ang gagawin ko sa buhay',
    angry: 'Galit o inis ako',
    unsure: 'Hindi ko alam kung ano ang nararamdaman ko',
    okay: 'Okay naman ako',
    'plan:skip': 'Diretso na sa plano ko',
    hopeless: 'Wala na akong pag-asa',
    burden: 'Pakiramdam ko pabigat ako',
    hopelessSafe: 'Wala, pero mabigat ang lahat',
    'hopelessSafe:safe': 'Ligtas ako ngayon',
    'crisis:yes': 'Oo, meron',
    helpNow: 'Kailangan ko ng tulong ngayon',
    'helpNow:skip': 'Ayokong sabihin',
    danger: 'May nananakit sa akin',
    why: 'Sasabihin ko kung bakit',
    school: 'School o exams',
    work: 'Trabaho',
    family: 'Pamilya',
    heart: 'Relasyon o breakup',
    money: 'Pera',
    health: 'Kalusugan ko',
    grief: 'May nawala sa akin',
    faith: 'Pananampalataya, o parang malayo ang Diyos',
    verse: 'Bible verse para dito',
    prayNow: 'Magdasal tayo',
    handoff: 'Gusto kong pag-usapan',
    'handoff:else': 'Iba pa',
    person: 'Makausap ang totoong tao',
    concerns: 'Karaniwang alalahanin',
    concernsMore: 'Iba pang alalahanin',
    cNormal: 'Normal ba ang nararamdaman ko?',
    cDepressed: 'Depressed ba ako o malungkot lang?',
    cHelp: 'Kailan ako dapat humingi ng professional help?',
    cOverthinking: 'Paano tumigil sa overthinking?',
    cCalm: 'Paano kumalma agad?',
    cPanic: 'Ano ang gagawin sa panic attack?',
    cFaith: 'Kulang ba ako sa pananampalataya kapag may anxiety?',
    cTell: 'Paano ko sasabihin na nahihirapan ako?',
    cBadDay: 'Paano makakaraos sa masamang araw?',
    cSleep: 'Paano makatulog nang mas maayos?',
    cMotivation: 'Wala akong motivation',
    cCompare: 'Lagi kong ikinukumpara ang sarili ko sa iba',
    cFar: 'Malayo ako sa pamilya ko',
    cFailure: 'Bumagsak ako o nawalan ng trabaho',
    faq: 'Tanong tungkol sa HopeBegins',
    faqMore: 'Iba pang tanong',
    faqWhat: 'Ano ang HopeBegins?',
    faqFree: 'Libre ba ito?',
    faqPrivate: 'Private ba ang sinasabi ko?',
    faqAccount: 'Kailangan ko ba ng account?',
    faqAi: 'Ano si Hope AI?',
    faqPray: 'May magdadasal ba para sa akin?',
    faqFaith: 'Kristiyano ba ang HopeBegins?',
    faqTherapy: 'Therapy ba ito?',
    friend: 'May kaibigan akong nahihirapan',
    faqGive: 'Paano ako makakatulong o makakapagbigay?',
    faqDailyHope: 'Ano ang Daily Hope?',
    faqPlan: 'Ano ang libreng plano?',
    faqCheckIn: 'Ano ang daily check-in?',
    faqTour: 'Ano pa ang meron dito?',
    faqLanguages: 'Anong mga wika?',
  },
  cards: {
    anxietyPage: {
      title: 'Paano mawala ang anxiety',
      note: 'Dahan-dahang paghinga, 5-4-3-2-1 at mabilis na laro',
    },
    panicPage: {
      title: 'May panic attack ka ba?',
      note: 'Ano ang gagawin ngayon, hakbang-hakbang',
    },
    anxietyVerses: {
      title: 'Bible verse para sa anxiety',
      note: 'Mga salitang makakapitan kapag nag-aalala ka',
    },
    depressedPage: {
      title: 'Depressed ako',
      note: 'Isang maliit na hakbang, isang mame-message, at kailan hihingi ng tulong',
    },
    downVerses: {
      title: 'Bible verse para sa malungkot',
      note: 'Aliw mula sa Bibliya para sa mabibigat na araw',
    },
    tiredPage: {
      title: 'Pagod na ako',
      note: 'Isang maliit na bagay at dahan-dahang paghinga',
    },
    alonePage: {
      title: 'Wala akong kausap',
      note: 'Isang message na pwede mong ipadala sa isang tao ngayon',
    },
    sleepPage: {
      title: 'Hindi makatulog sa kakaisip',
      note: 'Worry note at dahan-dahang paghinga bago matulog',
    },
    burnoutPage: {
      title: 'Burnout sa trabaho',
      note: 'Mga palatandaan, paghinga at isang maliit na hakbang',
    },
    lostPage: {
      title: 'Hindi ko alam gagawin ko sa buhay',
      note: 'Isang maliit na hakbang at isang mame-message',
    },
    getStarted: {
      title: 'Dito magsimula',
      note: 'Isang salita para sa iyo, guided na dasal at mga susunod na hakbang',
    },
    tools: {
      title: 'Mga tool para kumalma',
      note: 'Paghinga, 5-4-3-2-1, thought check, worry time at iba pa',
    },
    plan: {
      title: 'Libreng plano mo',
      note: '9 na mabilis na tanong, tapos maliliit na hakbang araw-araw',
    },
    checkIn: {
      title: 'Daily check-in',
      note: '20 segundo araw-araw para mapansin ang nararamdaman mo',
    },
    prayers: {
      title: 'Magpadala ng prayer request',
      note: 'Ipagdadasal ka ng isang Hope Carrier',
    },
    dailyHope: {
      title: 'Daily Hope',
      note: 'Maikling email ng encouragement araw-araw sa loob ng 21 araw',
    },
    hopecasts: {
      title: 'HopeCasts',
      note: 'Maiikling mensahe ng pag-asa na pwede mong pakinggan',
    },
    devotions: {
      title: 'Devotions',
      note: 'Kaunting Bibliya bawat araw, sa English',
    },
    stories: {
      title: 'Mga kuwento ng pag-asa',
      note: 'Totoong kuwento mula sa mabibigat na panahon',
    },
    games: {
      title: 'Laro muna',
      note: 'Maiikling laro para makapagpahinga ang isip',
    },
    fliptalk: {
      title: 'FlipTalk',
      note: 'Christian conversation cards para sa mas malalim na usapan',
    },
    friendGuide: {
      title: 'Ano ang sasabihin sa kaibigang depressed',
      note: 'Mga salitang nakakatulong at mga dapat iwasan',
    },
    give: {
      title: 'Magbigay ng regalo',
      note: 'Tumulong na panatilihing libre ang HopeBegins',
    },
    volunteer: {
      title: 'Maging Hope Carrier',
      note: 'Ibigay ang oras mo para ipagdasal ang iba',
    },
    approach: {
      title: 'Ang approach namin',
      note: 'Bakit kami nandito at paano tumutulong ang HopeBegins',
    },
    privacy: {
      title: 'Privacy',
      note: 'Ano ang itinatago namin at ano ang nasa phone mo lang',
    },
    help: {
      title: 'Libreng helpline',
      note: 'Crisis at listening lines sa bansa mo',
    },
    safetyPlan: {
      title: 'Gumawa ng safety plan mo',
      note: 'Anim na hakbang para sa mabibigat na sandali, naka-save sa phone mo',
    },
  },
  steps: {
    calm: {
      when: 'Ngayon din',
      text: 'Pakalmahin ang katawan mo sa dahan-dahang paghinga o 5-4-3-2-1',
    },
    panicGuide: {
      when: 'Kapag inatake ng panic',
      text: 'Sundan ang step-by-step na gabay para sa panic attack',
    },
    thoughtCheck: {
      when: 'Kapag may isip na ayaw mawala',
      text: 'Subukan ang Thought check sa Tools',
    },
    worryTime: {
      when: 'Tuwing gabi',
      text: 'Bigyan ng 15 minuto ang mga alalahanin mo sa Worry time, tapos itabi muna ang mga ito',
    },
    worryNote: {
      when: 'Bago matulog',
      text: 'Magsulat ng worry note para makapagpahinga ang isip mo',
    },
    oneThing: {
      when: 'Ngayong araw',
      text: 'Pumili ng isang maliit na bagay na matatapos mo sa loob ng 10 minuto',
    },
    breatheTired: {
      when: 'Kapag ubos ka na',
      text: 'Dalawang minutong dahan-dahang paghinga, tapos isang maliit na bagay',
    },
    messageOne: {
      when: 'Ngayong araw',
      text: 'Mag-message sa isang taong pinagkakatiwalaan mo',
    },
    plan: {
      when: 'Ngayong linggo',
      text: 'Gawin ang libreng plano mo: 9 na mabilis na tanong, tapos maliliit na hakbang araw-araw',
    },
    checkIn: {
      when: 'Araw-araw',
      text: '20-segundong check-in para mapansin ang nararamdaman mo',
    },
    dailyHope: {
      when: 'Tuwing umaga',
      text: 'Maikling email ng pag-asa, araw-araw sa loob ng 21 araw',
    },
    anxietyVerses: {
      when: 'Kapag kailangan mo ng salita',
      text: 'Mga Bible verse para sa mga sandaling kinakabahan ka',
    },
    downVerses: {
      when: 'Kapag kailangan mo ng aliw',
      text: 'Mga Bible verse para sa mabibigat na araw',
    },
    prayer: {
      when: 'Kahit kailan',
      text: 'Humiling sa isang Hope Carrier na ipagdasal ka',
    },
    person: {
      when: 'Kapag mabigat',
      text: 'Makipag-usap sa totoong tao, isang e-coach sa Messenger',
    },
    hopecasts: {
      when: 'Kapag sobra na ang pagbabasa',
      text: 'Makinig sa maikling mensahe ng pag-asa',
    },
    devotions: {
      when: 'Araw-araw',
      text: 'Magbasa ng maikling devotion mula sa Bibliya, sa English',
    },
    burnout: {
      when: 'Ngayong linggo',
      text: 'Alamin ang mga palatandaan ng burnout at paano makabawi',
    },
    lostPage: {
      when: 'Ngayong araw',
      text: 'Hanapin ang susunod mong hakbang',
    },
    depressedPage: {
      when: 'Ngayong araw',
      text: 'Alamin ang mga palatandaan ng depression at kailan hihingi ng tulong',
    },
    games: {
      when: 'Kapag kailangan ng pahinga ng isip mo',
      text: 'Maglaro ng 2-minutong laro',
    },
    getStarted: {
      when: 'Ngayon din',
      text: 'Isang salita para sa iyo, guided na dasal at mga susunod na hakbang',
    },
    helplines: {
      when: 'Ngayong araw',
      text: 'I-save ang mga libreng helpline sa bansa mo',
    },
    fliptalk: {
      when: 'Ngayong linggo',
      text: 'Magbukas ng loob sa isang tao gamit ang FlipTalk conversation cards',
    },
    friendGuide: {
      when: 'Para sa kanila',
      text: 'Ano ang sasabihin sa kaibigang nahihirapan',
    },
  },
  stories: {
    overthinking: 'Overthinking sa gabi, at ang nakatulong',
    panic: 'Unang panic attack, at ang nakatulong',
    farFromHome: 'Nagtatrabaho sa malayo at miss na ang pamilya',
    newCity: 'Lonely sa bagong lugar',
    failedExam: 'Bumagsak sa board exam at bumangon ulit',
    thesis: 'Stress sa thesis at burnout sa college',
    lostJob: 'Nawalan ng trabaho at hinanap ang susunod na hakbang',
    nightShift: 'Pagod na sa trabaho sa night shift',
    breadwinner: 'Ang panganay na bumubuhat sa pamilya',
    breakup: 'Pag-move on pagkatapos ng breakup',
    grief: 'Pagluluksa kay Lola',
    noMotivation: 'Kapag walang gana sa lahat',
    comparing: 'Pagkukumpara ng sarili sa social media',
    debt: 'Utang, stress at mga gabing walang tulog',
    godFar: 'Kapag parang malayo ang Diyos',
    prayWords: 'Paano magdasal kapag walang masabi',
    givingUp: 'Kapag gusto mo nang sumuko',
    startOver: 'Pagsisimula ulit sa buhay',
    socialAnxiety: 'Social anxiety, paisa-isang maliit na hakbang',
  },
};
