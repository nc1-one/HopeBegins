import type { GuideCopy } from './types';

export const tl: GuideCopy = {
  ui: {
    launcher: 'Hope',
    launcherLabel: 'Kausapin si Hope, ang guide ng HopeBegins',
    title: 'Hope',
    subtitle: 'Ang guide mo sa HopeBegins',
    close: 'Isara',
    restart: 'Magsimula ulit',
    inputLabel: 'Mag-type ng ilang salita para kay Hope',
    placeholder: 'O mag-type ng ilang salita',
    send: 'Ipadala',
    typing: 'Nagta-type si Hope',
    you: 'Ikaw',
    hope: 'Hope',
    stays: 'Dito lang sa device na ito ang tina-type mo.',
    handoffButton: 'Kausapin si Hope AI',
    handoffNote:
      'Si Hope AI ay AI chat sa Bonfire, isang hiwalay na serbisyo. Nakikinig siya kahit anong oras, pero hindi siya counselor at hindi siya makakatulong sa emergency.',
    personButton: 'Mag-chat sa e-coach sa Messenger',
    personNote: 'Totoong tao mula sa Himala Everyday. Bubukas ang Messenger.',
    crisisTitle: 'Libreng hotline na pwede mong tawagan ngayon',
    bible: 'Ang Dating Biblia (1905)',
    prayerTitle: 'Maikling dasal',
    prayer:
      'Panginoon, alam Mo ang dinadala ko ngayon. Bigyan Mo po ako ng kapayapaan Mo at ipakita ang isang maliit na susunod na hakbang. Salamat po dahil hindi Mo ako iniiwan. Sa pangalan ni Jesus, amen.',
  },
  nodes: {
    hello: [
      'Hey, si Hope ito, ang guide ng HopeBegins. Simpleng helper bot ako.',
      'Kumusta ang pakiramdam mo ngayon?',
    ],
    greet: ['Hi. Salamat sa pagdaan.', 'Kumusta ang pakiramdam mo ngayon?'],
    feelings: ['Ano ang nararamdaman mo ngayon?'],
    moreFeelings: [
      'Heto pa ang ilan. Piliin ang pinakamalapit sa nararamdaman mo.',
    ],
    checkBack: ['Welcome back. Kumusta ka na ngayon?'],
    better: [
      'Natutuwa ako. Nagdadagdag-dagdag ang maliliit na hakbang.',
      'Ang araw-araw na check-in ay tumutulong para makita mo kung ano ang nakakatulong:',
    ],
    anxious: [
      'Kapag may anxiety, sumisikip ang dibdib at bumibilis ang isip. Ang dahan-dahang paghinga ay nagsasabi sa katawan mo na pwede na itong kumalma.',
      'Makakatulong ang mga ito sa susunod na dalawang minuto:',
    ],
    low: [
      'Sorry na mabigat ang pakiramdam mo. Totoo ang mabibigat na araw, at kaya mo itong harapin nang paisa-isang maliit na hakbang.',
      'Dito ka pwedeng magsimula:',
    ],
    tired: [
      'Nakakapagod sa katawan at sa puso ang mapagod sa lahat. Hakbang din ang magpahinga.',
      'Ilang magaan na pwedeng simulan:',
    ],
    alone: [
      'Masakit ang pakiramdam na mag-isa ka. Salamat at sinabi mo.',
      'May totoong tao na makikinig sa iyo, at may Hope Carrier na magdadasal para sa iyo.',
    ],
    sleep: [
      'Kapag ayaw tumigil ng isip mo sa gabi, makakatulong na isulat ang alalahanin para maitabi mo muna ito hanggang umaga.',
      'Subukan ang isa sa mga ito:',
    ],
    stressed: [
      'Kapag sabay-sabay ang lahat, makakatulong na pumili ng isang bagay at hayaang maghintay muna ang iba.',
      'Makakatulong ang mga ito para maayos mo:',
    ],
    lost: [
      'Mahirap ang pakiramdam na naliligaw, at maraming tao ang dumadaan dito. Pwede mong mahanap ang susunod na hakbang kahit hindi mo pa kita ang buong daan.',
      'Dito ka magsimula:',
    ],
    angry: [
      'Madalas lumalabas ang galit kapag may mahalaga sa iyo o may hindi patas.',
      'Hayaan munang kumalma ang katawan mo nang isang minuto. Saka mo pagpasyahan kung ano ang gagawin mo:',
    ],
    unsure: [
      'Minsan mahirap pangalanan ang nararamdaman. Sa daily check-in, mahahanap mo ang tamang salita sa loob ng 20 segundo.',
      'O piliin ang pinakamalapit:',
    ],
    okay: [
      'Ang saya marinig niyan.',
      'Heto ang magagandang paraan para manatiling steady ang mga araw mo:',
    ],
    hopeless: [
      'Salamat at sinabi mo sa akin. Kapag parang wala nang pag-asa, hindi dapat pasanin iyan nang mag-isa.',
      'Pwede ba kitang tanungin nang diretso? May naiisip ka bang tapusin ang buhay mo?',
    ],
    hopelessSafe: [
      'Natutuwa ako na ligtas ka ngayon.',
      'Kapag mabigat ang lahat, sapat na ang isang maliit na hakbang ngayong araw. Makakatulong ang mga ito:',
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
    work: [
      'Mabilis magpatong-patong ang pressure sa school at trabaho. Gumagaan ito kapag paisa-isang maliit na hakbang.',
      'Makakatulong ang mga ito:',
    ],
    family: [
      'Ang pamilya ang pinagmumulan ng pinakamalaking pagmamahal at minsan ng pinakamalalim na sakit.',
      'Magandang pag-usapan ito kasama ang isang tao. Pwede ka ring humiling sa Hope Carrier na ipagdasal ang pamilya mo:',
    ],
    heart: [
      'Ramdam sa buong katawan ang sakit ng broken heart. Bigyan mo ng panahon ang sarili mo na magluksa sa inasahan mo.',
      'May iba ring dumaan dito:',
    ],
    money: [
      'Nakakapuyat ang alalahanin sa pera. Makakatulong na isulat kung magkano ang utang mo at ang isang susunod na hakbang.',
      'Makakatulong ang mga ito:',
    ],
    health: [
      'Totoo at mabigat ang alalahanin sa kalusugan. Para sa anumang tungkol sa katawan mo, doktor o health center ang tamang pagtanungan.',
      'Para sa mismong pag-aalala, subukan ito:',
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
      'Nakakatulong ang mapag-usapan ito. Simpleng guide lang ako, kaya ipapasa kita kay Hope AI.',
      'Si Hope AI ay AI chat na makikinig at makikipag-usap sa iyo, kahit anong oras:',
    ],
    sharing: [
      'Salamat sa pagbabahagi nito sa akin. Parang ang bigat ng dinadala mo.',
      'Simpleng guide lang ako, kaya hindi ko kaya ang mahabang usapan. Si Hope AI ang makikinig at makikipag-usap sa iyo, kahit anong oras:',
    ],
    person: [
      'Ang mga e-coach ng Himala Everyday ay totoong tao na nakikinig. Pwede kang mag-chat sa isa sa kanila sa Messenger:',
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
      'Ako si Hope, isang simpleng guide. Tinutulungan kitang mahanap ang daan dito at ituro ang makakatulong.',
      'Iba si Hope AI: AI chat siya para sa mas mahabang usapan, kahit anong oras. Hindi siya counselor at hindi siya makakatulong sa emergency. Para sa totoong tao, nandiyan ang mga e-coach.',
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
      'Simpleng guide lang ako, kaya hindi ko masyadong nakuha iyon.',
      'Pwede mong piliin ang nararamdaman mo, magtanong, o kausapin si Hope AI.',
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
    hopeless: 'Wala na akong pag-asa',
    hopelessSafe: 'Wala, pero mabigat ang lahat',
    'hopelessSafe:safe': 'Ligtas ako ngayon',
    'crisis:yes': 'Oo, meron',
    helpNow: 'Kailangan ko ng tulong ngayon',
    'helpNow:skip': 'Ayokong sabihin',
    danger: 'May nananakit sa akin',
    why: 'Sasabihin ko kung bakit',
    work: 'School o trabaho',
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
    faq: 'May tanong ako',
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
  },
};
