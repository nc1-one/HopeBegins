import type { LangPack } from '../words';

/**
 * FlipTalk in Taglish, the same shape as ./en.ts.
 *
 * Copy rules as everywhere (docs/translation-guide.md): no dashes, no
 * emojis, warm informal "mo/ka", nothing about the reader's gender, faith
 * that is evangelical and offered, never pushed. Bible references keep the
 * English book names; each passage is put in our own words, never quoted.
 */
export const tl: LangPack = {
  ui: {
    title: 'FlipTalk.',
    subtitle:
      'Mga card para sa totoong usapan tungkol sa buhay at pananampalataya. Pumili ng deck, mag-flip ng card, at i-tap kung ano ang naramdaman mo.',
    pickDeck: 'Pumili ng deck',
    decks: {
      all: { name: 'All In', text: 'Para sa barkada, pamilya at small group.' },
      couples: {
        name: 'Just Us',
        text: 'Para sa couples, nagde-date man o kasal na.',
      },
      singles: {
        name: 'Hustle & Heart',
        text: 'Para sa mga single na young professional.',
      },
      youth: { name: 'No Filter', text: 'Para sa youth at mga estudyante.' },
    },
    cardCount: (n) => `${n} cards`,
    who: 'Sino ang maglalaro?',
    group: 'Grupo',
    solo: 'Ako lang',
    soloHint: 'Pag-isipan ang bawat card, o sabihin ito sa Diyos.',
    forTwo: 'Para sa dalawa',
    resume: (deck, n, total) => `Ituloy ang ${deck}, card ${n} sa ${total}`,
    howTitle: 'Paano laruin',
    how: [
      'Pumili ng deck. Basahin nang malakas ang card at sumagot.',
      'I-tap ang isang mukha para sabihin kung ano ang naramdaman mo sa card. Puwedeng mag-pass kahit kailan, walang tanong.',
      'Sa dulo, makikita mo kung ano ang naramdaman mo sa deck, card by card.',
    ],
    rounds: { 1: 'Warm up', 2: 'Usapang totoo', 3: 'Usapang puso' },
    kinds: {
      quick: 'Pili ka',
      do: 'Gawin mo',
      word: 'Mula sa Bible',
      pray: 'Magdasal',
    },
    couplesTip: 'Basahin ang card sa partner mo, tapos palit kayo.',
    feelAsk: 'Ano ang naramdaman mo sa card na ito?',
    feelings: {
      1: 'Mabigat',
      2: 'Medyo ilang',
      3: 'Okay lang',
      4: 'Magaan',
      5: 'Love ko ’to',
    },
    pass: 'Pass',
    back: 'Nakaraang card',
    progress: (i, n) => `${i} sa ${n}`,
    roundDone: (name) => `${name}: tapos na`,
    upNext: (name) => `Susunod: ${name}`,
    keepGoing: 'Tuloy lang',
    endNow: 'Tapusin na at tingnan ang recap mo',
    change: 'Pumili ng ibang deck',
    note: 'Puwedeng mag-pass kahit kailan, walang tanong. Kapag may lumabas na mabigat, makinig muna.',
    soloNote:
      'Puwedeng laktawan ang kahit anong card. Kung may lumabas na mabigat, kausapin ang isang tao ngayong araw.',
    youthNote:
      'Puwedeng mag-pass kahit kailan. Kung may nag-share ng bagay na ikinababahala mo, sabihin ito sa isang youth leader o sa isang adult na pinagkakatiwalaan mo.',
    help: 'Libreng tulong',
    shareTitle: 'Naglalaro sa video call?',
    shareText:
      'I-send ang link na ito. Pare-pareho ang cards ng lahat, pare-pareho rin ang pagkakasunod.',
    share: 'I-share ang deck',
    copied: 'Na-copy ang link',
    sharedNote:
      'Parehong deck ng barkada mo. Sabay-sabay lumipat sa susunod na card.',
    recapTitle: 'Kumusta ang deck para sa’yo',
    recapCount: (felt, passed) =>
      passed
        ? `Pumili ka ng feeling sa ${felt} na card at nag-pass ka sa ${passed}.`
        : `Pumili ka ng feeling sa ${felt} na card.`,
    private:
      'Ikaw lang ang nakakakita nito. Naka-save lang ito sa phone na ito.',
    chartTitle: 'Card by card',
    chartHint: 'Kapag mas mataas, mas maganda ang pakiramdam sa card.',
    chartPoint: (n, feeling) => `Card ${n}: ${feeling}`,
    everyCard: 'Lahat ng card',
    mostLabel: 'Pinakamadalas',
    bestLabel: 'Pinakanagustuhan',
    hardestLabel: 'Pinakamabigat',
    roundsTitle: 'Bawat round',
    noneFelt:
      'Na-pass mo lahat ng card ngayon. Puwede kang maglaro ulit kahit kailan.',
    readings: {
      bright: {
        title: 'Ang gaan sa pakiramdam.',
        text: 'Nakakapaglapit talaga ang totoong usapan. Ituloy lang: planuhin na ang susunod na round bago mo makalimutan.',
      },
      rising: {
        title: 'Gumanda habang tumatagal.',
        text: 'Mas maganda ang naging pakiramdam sa mga mas personal na card kaysa sa mga nauna. Nagbubukas ang mga tao kapag ramdam nilang pinapakinggan sila.',
      },
      mixed: {
        title: 'May madali, may mahirap.',
        text: 'Ganyan talaga ang pakiramdam ng tapat na usapan. Madalas, sa mahihirap na card mas nagkakalapit ang mga tao.',
      },
      heavy: {
        title: 'May mga card na mabigat sa pakiramdam.',
        text: 'Dahan-dahan lang sa sarili mo. Sabi sa Psalm 34, malapit ang Panginoon sa mga durog ang puso. Kung mabigat pa rin ang pakiramdam mo, kausapin ang isang tao ngayong araw.',
      },
    },
    closeTitle: 'Bago ka umalis',
    invite: 'Tinatanggap ni Jesus ang kahit sino, kahit anong araw.',
    inviteText:
      'Kung gusto mong magsimula kasama Niya, o bumalik sa Kanya, puwede mong ipagdasal ito, malakas man o tahimik:',
    prayer:
      'Jesus, salamat sa pagmamahal Mo sa akin. Gusto Kitang makilala at sundin. Patawarin Mo ako, at pangunahan Mo ang buhay ko, ngayon at araw-araw. Amen.',
    askPrayer: 'Magpadasal',
    askPrayerText: 'Ipagdadasal ka ng isang Hope Carrier.',
    again: 'Laruin ulit ang deck na ito',
    otherDeck: 'Pumili ng ibang deck',
    save: 'I-save o i-print',
  },

  cards: {
    // All In, round 1: warm up.
    'a1-home-food':
      'Anong pagkain ang lasang bahay para sa’yo, at sino ang pinakamasarap magluto nito?',
    'a1-weather': 'Kung weather report ang linggo mo, ano ang sasabihin nito?',
    'a1-entrance-song':
      'Anong kanta ang dapat tumugtog tuwing papasok ka sa isang kwarto?',
    'a1-smile': 'Anong maliit na bagay ang nagpangiti sa’yo ngayong linggo?',
    'a1-kid-dream':
      'Ano ang pangarap mong maging noong bata ka? Gaano ka na kalapit dito ngayon?',
    'a1-bible-dinner':
      'Sinong tao sa Bible ang gusto mong makasabay sa dinner? Ano ang itatanong mo sa kanya?',
    'a1-surprise-skill': 'Anong skill mo ang ikagugulat ng mga tao rito?',
    'a1-best-today': 'Ano ang pinakamagandang part ng araw mo ngayon?',
    'a1-tradition': 'Anong family tradition ang hinding-hindi mo bibitawan?',
    'a1-replay-day':
      'Kung puwede mong ulitin ang isang araw sa buhay mo, aling araw ang pipiliin mo?',
    'a1-look-forward': 'Ano ang inaabangan mo ngayong buwan?',
    'a1-sunrise': 'Pili ka: sunrise sa beach o city lights sa gabi?',
    'a1-roadtrip':
      'Pili ka: road trip kasama ang barkada o tahimik na weekend sa bahay?',
    'a1-car-worship':
      'Pili ka: worship songs nang malakas sa kotse o tahimik sa kwarto mo?',
    'a1-future-past':
      'Pili ka: malaman ang future mo o baguhin ang nakaraan mo? Bakit ’yan ang pinili mo?',
    'a1-appreciate':
      'Isa-isa: sabihin ang isang bagay na na-a-appreciate mo sa katabi mo sa kaliwa.',
    // All In, round 2: go deeper.
    'a2-faith-shaper':
      'Sino ang may pinakamalaking impluwensya sa faith mo? Ano ang ginawa niya?',
    'a2-hard-lesson': 'Anong lesson ang natutunan mo the hard way?',
    'a2-yourself': 'Kailan mo nararamdaman na ikaw na ikaw talaga?',
    'a2-wrong-about':
      'Ano ang madalas na maling akala ng mga tao tungkol sa’yo?',
    'a2-answered':
      'Kailan sinagot ng Diyos ang isang dasal mo sa paraang hindi mo inaasahan?',
    'a2-outgrown-fear':
      'Anong takot ang na-outgrow mo na? Paano nangyari ’yon?',
    'a2-more-time': 'Ano ang gusto mong mas mapaglaanan ng oras?',
    'a2-rested':
      'Kailan ka huling nakapagpahinga nang totoo? Ano ang nakatulong para mangyari ’yon?',
    'a2-stuck': 'Saang part ng buhay mo pakiramdam mo stuck ka ngayon?',
    'a2-wonder':
      'Anong tanong tungkol sa Diyos o sa faith ang iniisip-isip mo pa rin hanggang ngayon?',
    'a2-2am': 'Sino ang tatawagan mo nang 2 a.m.? Bakit siya?',
    'a2-quiet-pride': 'Ano ang ipinagmamalaki mo na bihira mong ikuwento?',
    'a2-good-friend': 'Para sa’yo, ano ang itsura ng isang mabuting kaibigan?',
    'a2-word-rest':
      'Sa Matthew 11:28, iniimbitahan ni Jesus ang lahat ng pagod at nabibigatan na lumapit sa Kanya para makapagpahinga. Ano ang mabigat para sa’yo lately?',
    'a2-word-iron':
      'Sabi sa Proverbs 27:17, pinatatalas ng magkaibigan ang isa’t isa, gaya ng bakal na nagpapatalas sa bakal. Sino ang nagpapatalas sa’yo?',
    'a2-difference':
      'Ikuwento sa isang tao rito ang pagkakataong nakatulong siya sa’yo, kahit sa maliit na paraan.',
    'a2-thankful':
      'Lahat: magbanggit ng isang bagay na ipinagpapasalamat mo ngayong araw. Bawal ang ulit.',
    'a2-see-god':
      'Pumili ng isang tao rito at tapusin ang sentence na ito para sa kanya: “Nakikita ko ang Diyos sa’yo kapag…”',
    // All In, round 3: heart to heart.
    'a3-carrying':
      'Ano ang pinapasan mo na hindi alam ng karamihan? I-share lang kung ano ang komportable sa’yo.',
    'a3-close-god':
      'Kailan mo naramdaman na pinakamalapit ka sa Diyos? Ano ang nangyayari noon?',
    'a3-far-god':
      'Kailan mo naramdaman na malayo ka sa Diyos? Ano ang tumulong sa’yo na bumalik?',
    'a3-not-in-room':
      'Ano ang sana’y sinasabi ng mga tao tungkol sa’yo kapag wala ka?',
    'a3-accept':
      'Anong part ng kuwento mo ang natututunan mo pa ring tanggapin?',
    'a3-cannot-fail': 'Ano ang susubukan mo kung alam mong hindi ka mabibigo?',
    'a3-forgive':
      'May tao bang kailangan mong patawarin, o hingan ng tawad? Puwedeng walang pangalan.',
    'a3-grow': 'Paano mo gustong mag-grow ngayong taon?',
    'a3-hope': 'Ano ang itsura ng pag-asa para sa’yo ngayon?',
    'a3-support': 'Paano ka masusuportahan ng mga tao rito ngayong buwan?',
    'a3-word-love':
      'Sabi sa Romans 8:38-39, walang makapaghihiwalay sa atin sa pag-ibig ng Diyos. Saang part ng buhay mo kailangan mong marinig ’yan ngayon?',
    'a3-word-mercy':
      'Sabi sa Lamentations 3:22-23, bago tuwing umaga ang awa ng Diyos. Ano ang itsura ng fresh start para sa’yo?',
    'a3-strengths':
      'Isa-isa: magbanggit ng isang strength na nakikita mo sa bawat tao.',
    'a3-remember':
      'Lahat: mag-share ng isang bagay mula ngayong gabi na gusto mong tandaan.',
    'a3-pray-right':
      'Ipagdasal ang katabi mo sa kanan. Tanungin mo muna siya kung ano ang gusto niyang ipagdasal.',
    'a3-pray-close':
      'Magtapos sa dasal: isang tao ang magpapasalamat sa Diyos para sa lahat ng nandito, isa-isang babanggitin ang pangalan.',

    // Just Us, round 1: warm up.
    'c1-first-impression':
      'Ano ang first impression mo sa akin noong una tayong nagkakilala? Honest ha.',
    'c1-fav-memory': 'Ano ang paborito mong memory natin so far?',
    'c1-little-habit':
      'Anong maliit na habit ko ang patago mong gustong-gusto?',
    'c1-dream-date':
      'Kung walang problema sa pera, saan mo ako dadalhin para sa perfect date?',
    'c1-our-song': 'Anong kanta ang nagpapaalala sa’yo sa atin?',
    'c1-try-together': 'Ano ang matagal mo nang gustong subukan nating dalawa?',
    'c1-laugh': 'Kailan tayo pinakatawang-tawa nang magkasama?',
    'c1-lazy-day': 'Paano mo gustong i-spend ang isang lazy day kasama ako?',
    'c1-knew': 'Kailan mo unang na-realize na gusto mo ako?',
    'c1-cook': 'Ano ang lulutuin nating dalawa, at sino ang boss sa kusina?',
    'c1-book-title':
      'Kung may susulat ng libro tungkol sa atin, ano ang magiging title nito?',
    'c1-dinner-out':
      'Pili ka: tahimik na dinner para sa ating dalawa o malaking night out kasama ang barkada?',
    'c1-plan-trip':
      'Pili ka: plantsado ang bawat detalye ng trip o bahala na pagdating doon?',
    'c1-notes-gifts':
      'Pili ka: love note o surprise gift? Alin ang mas ramdam mo?',
    'c1-talk-cool': 'Pili ka: pag-usapan agad o magpalamig muna?',
    'c1-eyes':
      'Tumingin tayo sa mata ng isa’t isa nang 30 seconds nang walang imik. Tapos i-share natin kung ano ang naramdaman natin.',
    // Just Us, round 2: go deeper.
    'c2-loved': 'Kailan mo pinakanararamdaman na mahal kita?',
    'c2-safe':
      'Ano ang ginagawa ko na nagpaparamdam sa’yo na panatag ka sa akin?',
    'c2-family-keep':
      'Ano mula sa pamilya mo noong lumalaki ka ang gusto mong ituloy natin? Ano ang gusto mong gawin natin nang iba?',
    'c2-hidden-stress':
      'Ano ang nakaka-stress sa’yo na baka hindi ko napapansin?',
    'c2-hard-day': 'Paano kita mas masusuportahan kapag mahirap ang araw mo?',
    'c2-dream':
      'Anong pangarap mo ang hindi mo pa masyadong naikukuwento sa akin?',
    'c2-heard':
      'Kapag hindi tayo magkasundo, ano ang nakakatulong para maramdaman mong pinapakinggan kita?',
    'c2-learned-love':
      'Ano ang natutunan mo tungkol sa pagmamahal mula sa akin?',
    'c2-god-working':
      'Saan mo nakikitang kumikilos ang Diyos sa relationship natin?',
    'c2-good-week':
      'Para sa’yo, ano ang itsura ng isang magandang linggo nating dalawa?',
    'c2-unsaid':
      'May gusto ka bang sabihin sa akin na hindi mo alam kung paano sasabihin?',
    'c2-excited': 'Ano ang pinaka-excited ka para sa future natin?',
    'c2-pray-more': 'Paano tayo mas madalas makakapagdasal nang magkasama?',
    'c2-word-patient':
      'Sabi sa 1 Corinthians 13, matiyaga at mabait ang pag-ibig. Saang part ng ganitong pag-ibig mo gustong mag-grow?',
    'c2-word-cord':
      'Sabi sa Ecclesiastes 4:12, hindi madaling maputol ang lubid na tatlo ang hibla. Paano natin mapapanatiling nasa gitna natin ang Diyos ngayong buwan?',
    'c2-three-things':
      'Sabihin natin sa isa’t isa ang tatlong bagay na na-appreciate natin ngayong linggo. Salitan tayo.',
    'c2-thank-god':
      'Maghawak-kamay tayo. Isa-isa tayong magpasalamat sa Diyos para sa isang bagay tungkol sa isa’t isa.',
    'c2-feel-close':
      'Tapusin natin ang sentence na ito para sa isa’t isa: “Ramdam kong malapit ako sa’yo kapag…”',
    // Just Us, round 3: heart to heart.
    'c3-future-fear':
      'Anong takot ang meron ka tungkol sa future natin? Makikinig lang ako, at hindi ko ito susubukang ayusin.',
    'c3-hurt':
      'May bagay ba sa pagitan natin na masakit pa rin? I-share lang kung ano ang handa kang sabihin.',
    'c3-helped-grow': 'Paano kita natulungang mag-grow?',
    'c3-love-better': 'Paano kita mamahalin nang mas mabuti ngayong buwan?',
    'c3-alone':
      'Kailan mo naramdaman na mag-isa ka sa relationship natin? Ano sana ang nakatulong?',
    'c3-home-feel':
      'Ano ang gusto mong maramdaman ng mga bumibisita sa bahay natin?',
    'c3-see-jesus':
      'Ano ang gusto mong makita ng mga tao tungkol kay Jesus kapag tinitingnan nila tayo?',
    'c3-promise': 'Anong pangako ang gusto mong ibigay sa akin ngayong araw?',
    'c3-grace': 'Saan mo kailangan ng grace mula sa akin ngayon?',
    'c3-understand':
      'Anong part ng kuwento mo ang gusto mong mas maintindihan ko?',
    'c3-word-gentle':
      'Sa Ephesians 4:2, hinihikayat tayong maging mapagpakumbaba, mahinahon at matiyaga, at intindihin ang isa’t isa nang may pagmamahal. Saan natin kailangan ng mas mahabang pasensya sa isa’t isa?',
    'c3-word-forgive':
      'Sa Colossians 3:13, hinihikayat tayong magpatawaran gaya ng pagpapatawad sa atin ng Panginoon. May kailangan ba tayong bitawan nang magkasama?',
    'c3-sorry-thanks':
      'Mag-sorry sa isang maliit na bagay, tapos mag-thank you sa isang malaking bagay. Salitan tayo.',
    'c3-remember':
      'Mag-share ng isang bagay mula sa mga card na ito na gusto mong tandaan natin.',
    'c3-pray-each':
      'Ipagdasal natin ang isa’t isa nang malakas. Maikli lang at galing sa puso.',
    'c3-pray-close':
      'Magtapos tayo: maghawak-kamay at magpasalamat sa Diyos para sa isa’t isa, tig-isang sentence.',

    // Hustle & Heart, round 1: warm up.
    's1-monday': 'Ano ang itsura ng typical na Monday morning mo?',
    's1-first-job': 'Ano ang first job mo, at ano ang itinuro nito sa’yo?',
    's1-comfort-food':
      'Ano ang go-to comfort food mo pagkatapos ng mahabang araw?',
    's1-best-advice':
      'Ano ang pinakamagandang advice na nakuha mo sa isang boss o mentor?',
    's1-friday': 'Paano ka nagre-relax tuwing Friday night?',
    's1-adult-skill':
      'Anong skill ang natutunan mo bilang adult na ipinagmamalaki mo?',
    's1-weird-job':
      'Ano ang pinaka-weird na trabahong napasukan mo o narinig mo?',
    's1-any-job':
      'Kung puwede mong gawin ang kahit anong trabaho nang isang araw, ano ’yon?',
    's1-small-win': 'Ano ang isang small win mo ngayong linggo?',
    's1-live-abroad': 'Saang city mo gustong tumira nang isang taon?',
    's1-bucket': 'Ano ang nasa bucket list mo ngayong taon?',
    's1-home-cafe': 'Pili ka: work from home o work sa café?',
    's1-bird-owl':
      'Pili ka: early bird o night owl? Bagay ba ’yan sa trabaho mo?',
    's1-promotion':
      'Pili ka: malaking promotion sa ibang city o parehong trabaho malapit sa mga mahal mo?',
    's1-travel': 'Pili ka: mag-travel nang mag-isa o kasama ang grupo?',
    's1-compliment':
      'Isa-isa: i-compliment ang katabi mo sa kaliwa sa isang bagay na walang kinalaman sa trabaho niya.',
    // Hustle & Heart, round 2: go deeper.
    's2-worth':
      'Saan mo hinuhugot ang worth mo kapag pangit ang araw sa trabaho?',
    's2-success': 'Para sa’yo, ano ang itsura ng success, bukod sa pera?',
    's2-single':
      'Ano ang pinakamahirap sa pagiging single ngayon? Ano ang pinakamaganda?',
    's2-lonely': 'Ano ang ginagawa mo kapag dinadalaw ka ng loneliness?',
    's2-pressure':
      'Anong pressure ang nararamdaman mo mula sa pamilya o barkada tungkol sa mga desisyon mo sa buhay?',
    's2-burnout':
      'Kailan ka huling na-burnout? Ano ang nakatulong para maka-recover ka?',
    's2-god-work': 'Saan mo nakikita ang Diyos sa araw-araw mong trabaho?',
    's2-rest': 'Honestly, ano ang itsura ng pahinga sa linggo mo?',
    's2-advice':
      'Kanino ka lumalapit para humingi ng advice sa malalaking desisyon sa buhay?',
    's2-no-money':
      'Ano ang gagawin mo sa buhay mo kung hindi problema ang pera?',
    's2-friendships':
      'Paano mo gustong mag-grow sa mga friendship mo ngayong taon?',
    's2-hope-relationship':
      'Ano ang pinapangarap mo sa isang future relationship, kung gusto mo nito?',
    's2-habit': 'Anong habit ang sinusubukan mong buuin o itigil?',
    's2-word-work':
      'Sabi sa Colossians 3:23, gawin ang lahat nang buong puso, na parang para sa Panginoon ka nagtatrabaho. Paano nito mababago ang isang ordinaryong workday?',
    's2-word-plans':
      'Sabi sa Jeremiah 29:11, may plano ang Diyos para bigyan ang Kanyang mga tao ng pag-asa at kinabukasan. Anong part ng future mo ang kailangan mong ipagkatiwala sa Kanya?',
    's2-helps':
      'Lahat: mag-share ng isang paraan kung paano nakakatulong ang trabaho mo sa ibang tao.',
    's2-proud':
      'Mag-share ng isang bagay na proud ka ngayong taon. Mag-cheer ang lahat.',
    's2-great-friend':
      'Pumili ng isang tao rito at sabihin sa kanya ang isang dahilan kung bakit ang galing niyang kaibigan.',
    // Hustle & Heart, round 3: heart to heart.
    's3-on-hold':
      'Anong pangarap ang naka-hold muna? Ano ang kailangan para masimulan mo ulit?',
    's3-title': 'Kailan ka natutuksong ibase ang identity mo sa job title mo?',
    's3-season':
      'Ano ang sana’y naiintindihan ng mga tao tungkol sa season ng buhay mo ngayon?',
    's3-peace': 'Kailan ka pinakapanatag sa piling ng Diyos?',
    's3-give-fear':
      'Anong takot tungkol sa future ang gusto mong ipaubaya sa Diyos?',
    's3-family-far':
      'Sino ang naging pamilya mo noong malayo ka sa pamilya mo?',
    's3-say-no':
      'Ano ang kailangan mong sabihan ng no, para makapag-yes ka sa talagang mahalaga?',
    's3-serve': 'Paano ka makakapag-serve sa ibang tao sa season na ito?',
    's3-full-life':
      'Para sa’yo, ano ang itsura ng buhay na buo at may saysay, kasal man o single?',
    's3-keep-going':
      'Paano natin mapapalakas ang loob ng isa’t isa ngayong buwan?',
    's3-word-name':
      'Sabi sa Isaiah 43:1, tinawag ka ng Diyos sa pangalan mo at sa Kanya ka. Ano ang dating nito sa’yo ngayon?',
    's3-word-first':
      'Sabi sa Matthew 6:33, unahin ang kaharian ng Diyos, at ibibigay Niya ang kailangan mo. Paano mo Siya uunahin ngayong linggo?',
    's3-rest-plan':
      'Mag-share ng isang paraan kung paano ka magpapahinga ngayong linggo. May isang mangangamusta kung natuloy mo.',
    's3-god-doing':
      'Sabihin sa bawat isa ang isang bagay na nakikita mong ginagawa ng Diyos sa buhay nila.',
    's3-pray-work':
      'Ipagdasal ang trabaho at mga relationship ng isa’t isa. Simple lang.',
    's3-pray-close':
      'Magtapos sa dasal: magpasalamat sa Diyos na mahal Niya ang bawat isa rito, anuman ang season nila.',

    // No Filter, round 1: warm up.
    'y1-random-phone': 'Ano ang pinaka-random na laman ng phone mo ngayon?',
    'y1-rewatch': 'Anong show o movie ang kaya mong panoorin nang paulit-ulit?',
    'y1-emoji':
      'Anong emoji ang pinakamadalas mong gamitin, at ano ang sinasabi nito tungkol sa’yo?',
    'y1-superpower': 'Kung may superpower ka nang isang araw, ano ’yon?',
    'y1-best-food': 'Ano ang pinakamasarap na nakain mo ngayong linggo?',
    'y1-repeat-song': 'Anong kanta ang naka-repeat sa’yo ngayon?',
    'y1-weird-good': 'Saang weird na bagay ka magaling?',
    'y1-school-funny': 'Ano ang pinakanakakatawang nangyari sa’yo sa school?',
    'y1-text': 'Sino ang paborito mong ka-text, at bakit?',
    'y1-weekend': 'Ano ang itsura ng dream weekend mo?',
    'y1-app': 'Anong app ang hinding-hindi mo ide-delete?',
    'y1-phone-music':
      'Pili ka: walang phone nang isang linggo o walang music nang isang buwan?',
    'y1-famous':
      'Pili ka: maging sikat o maging sobrang galing sa isang bagay na walang nakakakita?',
    'y1-time-travel': 'Pili ka: bumalik sa past o pumunta sa future?',
    'y1-worship-game': 'Pili ka: worship night o game night? Isa lang.',
    'y1-two-truths':
      'Two truths and a lie: mag-share ng tatlong bagay tungkol sa’yo. Huhulaan ng lahat kung alin ang lie.',
    // No Filter, round 2: go deeper.
    'y2-assume': 'Ano ang akala ng mga tao tungkol sa’yo na hindi naman totoo?',
    'y2-pressure':
      'Saan mo pinakanararamdaman ang pressure ngayon: school, pamilya, barkada o social media?',
    'y2-trust': 'Ano ang kailangan para mapagkatiwalaan mo ang isang kaibigan?',
    'y2-left-out': 'Ano ang ginagawa mo kapag pakiramdam mo na-left out ka?',
    'y2-social':
      'Kung puwede mong baguhin ang isang bagay sa social media, ano ’yon?',
    'y2-never-asked':
      'Anong tanong tungkol sa Diyos ang hindi mo pa naitatanong nang malakas?',
    'y2-look-up': 'Sino ang tinitingala mo, at bakit?',
    'y2-fail': 'Saan ka takot mag-fail?',
    'y2-break': 'Paano mo nalalaman na kailangan mo na ng break?',
    'y2-adults':
      'Ano ang sana’y naiintindihan ng mga adult tungkol sa generation mo?',
    'y2-god-real': 'Kailan mo naramdaman na totoo ang Diyos?',
    'y2-for-god': 'Ano ang gusto mong gawin para sa Diyos balang araw?',
    'y2-mistake':
      'Anong pagkakamali ang nagturo sa’yo ng isang mahalagang bagay?',
    'y2-word-young':
      'Sabi sa 1 Timothy 4:12, huwag mong hayaang maliitin ka ng iba dahil bata ka pa. Saan ka puwedeng maging example ngayon?',
    'y2-word-made':
      'Sabi sa Psalm 139, maingat kang ginawa ng Diyos at kilalang-kilala ka Niya. Anong part mo ang mahirap paniwalaang sinadya ng Diyos?',
    'y2-compliment':
      'Bigyan ng totoong compliment ang katabi mo sa kanan tungkol sa kung sino siya.',
    'y2-prayer-need':
      'Lahat: mag-share ng isang prayer request para ngayong linggo. May isang magsusulat ng mga ito.',
    'y2-seen-god':
      'Mag-share ng isang paraan kung paano mo nakitang kumikilos ang Diyos sa isang tao rito.',
    // No Filter, round 3: heart to heart.
    'y3-heavy':
      'Ano ang mabigat na dinadala mo lately? I-share lang kung ano ang okay sa’yo.',
    'y3-lonely': 'Kailan ka nalo-lonely, kahit may mga tao sa paligid mo?',
    'y3-life-about': 'Ano ang gusto mong maging saysay ng buhay mo?',
    'y3-lie':
      'Ano ang isang kasinungalingan na minsan pinaniniwalaan mo tungkol sa sarili mo? Ano naman ang sinasabi ng Diyos?',
    'y3-make-right':
      'May tao bang kailangan mong kausapin para magkabati kayo?',
    'y3-follow':
      'Ano ang itsura ng pagsunod kay Jesus sa isang normal na Tuesday?',
    'y3-younger': 'Ano ang sasabihin mo sa mas batang ikaw?',
    'y3-trust':
      'Ano ang tumutulong sa’yo na magtiwala sa Diyos kapag walang sense ang nangyayari sa buhay?',
    'y3-step': 'Anong step of faith ang gusto mong gawin ngayong buwan?',
    'y3-back': 'Paano ka namin masusuportahan ngayong linggo?',
    'y3-word-friend':
      'Sa John 15:15, tinawag ni Jesus na kaibigan ang mga sumusunod sa Kanya. Ano ang ibig sabihin sa’yo na kaibigan ang tawag sa’yo ni Jesus?',
    'y3-word-worry':
      'Sabi sa Philippians 4:6-7, dalhin sa Diyos sa dasal ang bawat alalahanin, at babantayan ng kapayapaan Niya ang puso mo. Anong alalahanin ang gusto mong iabot sa Kanya?',
    'y3-differently':
      'Mag-share ng isang bagay na gagawin mo nang iba ngayong linggo dahil sa gabing ito.',
    'y3-blessing':
      'Magsalita ng blessing para sa katabi mo sa kaliwa: “Naniniwala ako na gagamitin ka ng Diyos para…”',
    'y3-pray-pairs':
      'Mag-pair up at ipagdasal ang isa’t isa nang isang minuto.',
    'y3-pray-close':
      'Magtapos sa dasal: isang tao ang magdadasal para sa buong grupo, isa-isang babanggitin ang pangalan.',
  },

  solo: {
    'a1-appreciate':
      'Mag-text sa isang tao ngayong araw at sabihin ang isang bagay na na-a-appreciate mo sa kanya.',
    'a2-difference':
      'Isipin ang isang taong mas nakatulong sa’yo kaysa sa alam niya. Ipagpasalamat mo siya sa Diyos, banggitin ang pangalan niya.',
    'a2-thankful':
      'Magbanggit ng limang bagay na ipinagpapasalamat mo ngayong araw, malakas o isulat sa papel.',
    'a2-see-god':
      'Tapusin ang sentence na ito tungkol sa isang mahal mo: “Nakikita ko ang Diyos sa’yo kapag…” Tapos sabihin mo sa kanya.',
    'a3-strengths':
      'Isulat ang tatlong strength na ibinigay sa’yo ng Diyos. Pasalamatan Siya para sa bawat isa.',
    'a3-remember':
      'Isulat ang isang bagay mula sa mga card na ito na gusto mong tandaan.',
    'a3-pray-right':
      'Sabihin sa Diyos kung ano ang nasa puso mo ngayon, sa sarili mong salita.',
    'a3-pray-close':
      'Magtapos sa dasal: magpasalamat sa Diyos para sa mga tao sa buhay mo, isa-isang banggitin ang pangalan.',
    's1-compliment':
      'Isulat ang isang bagay na gusto mo sa sarili mo na walang kinalaman sa trabaho mo.',
    's2-helps':
      'Isulat ang tatlong taong natutulungan ng trabaho mo, kahit sa maliliit na paraan. Ipagpasalamat mo sila sa Diyos.',
    's2-proud':
      'Isulat ang isang bagay na proud ka ngayong taon, at ipagpasalamat ito sa Diyos.',
    's2-great-friend':
      'I-text ang isang kaibigan ng isang bagay na hinahangaan mo sa kanya.',
    's3-rest-plan':
      'Maglagay ng isang oras ng totoong pahinga sa calendar mo ngayong linggo, at protektahan mo ito.',
    's3-god-doing':
      'Isulat ang isang bagay na nakikita mong ginagawa ng Diyos sa buhay mo lately.',
    's3-pray-work':
      'Ipagdasal ang trabaho at future mo, sa sarili mong salita.',
    's3-pray-close':
      'Magtapos sa dasal: magpasalamat sa Diyos na mahal ka Niya, anuman ang season mo.',
    'y1-two-truths':
      'Humanap ng photo sa phone mo mula sa isang magandang araw. Ipagpasalamat ito sa Diyos.',
    'y2-compliment': 'Isulat ang isang bagay na gusto mo sa kung sino ka.',
    'y2-prayer-need':
      'Isulat ang isang bagay na gusto mong ipagdasal ngayong linggo.',
    'y2-seen-god':
      'Isipin ang isang paraan kung paano mo nakitang kumikilos ang Diyos sa isang kaibigan. Sabihin mo sa kanya ngayong linggo.',
    'y3-differently':
      'Pumili ng isang bagay na gagawin mo nang iba ngayong linggo. Isulat ito kung saan mo ito makikita.',
    'y3-blessing':
      'Tapusin ang sentence na ito at itago: “Naniniwala ako na gagamitin ako ng Diyos para…”',
    'y3-pray-pairs':
      'Maglaan ng isang minuto para ikuwento sa Diyos ang linggo mo, ang maganda at ang mahirap.',
    'y3-pray-close':
      'Magtapos sa dasal: hilingin sa Diyos na tulungan kang isabuhay ang isang bagay mula ngayong gabi.',
  },
};
