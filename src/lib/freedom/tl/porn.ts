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
      '24 years old si Migo at naka-night shift sa isang call center sa Cebu. Nakatira siya sa boarding house. Pag-uwi galing shift, gising na gising pa at mag-isa, nanonood siya ng porn sa phone. Gusto na niyang tumigil: nauubos nito ang tulog niya, at gusto niya ng totoong relationship.',
  },
  marker: {
    ask: 'Porn-free ka ba ngayon?',
    yes: 'Porn-free ako ngayon',
    hard: 'Mabigat ang araw ko',
    yesReply:
      'Naka-mark na ang araw na ito, at bilang na ito habambuhay. Walang makakakuha nito sa iyo.',
    hardReply:
      'Salamat sa pag-check in. Impormasyon ang mabigat na araw: ano ang trigger, ang feeling, ang oras? Buksan ngayon ang plano mo o ang swap list mo. Nandiyan pa rin ang total mo, at bagong mark ang bukas.',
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
        'Alas-sais ng umaga natatapos ang shift ni Migo sa call center. Sa jeep pauwi, nakikita niya ang mukha niya sa bintana: pagod na naman. Tatlong oras lang ang tulog niya kahapon, at kinain ng phone ang natitira. Sa kwarto, binubuksan niya ang path na ito at tina-tap ang mga dahilan niya: mas maayos na tulog, totoong relationship balang araw, maramdaman ulit na siya ang may kontrol. Isinusulat niya ang una sa isang sticky note. Ang susunod niyang tanong: bakit laging panalo ang phone?',
      idea: [
        'Natutunan ng utak mo ang habit na ito dahil paulit-ulit mo itong ginawa. Ang natutunan ng utak, kaya rin nitong bitawan, sa practice at pasensya. Nagsisimula ito sa pag-alam kung bakit mo gustong magbago.',
        'Isipin kung ano ang gusto mong madagdagan: mas maayos na tulog, mas malinaw na focus, mas malapit na mga tao, mas maraming oras. Kapag dumating ang urge, mas matibay ang dahilang ikaw mismo ang pumili kaysa sa rule na ibinigay lang ng iba.',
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
        'Isulat sa papel ang pinakamahalagang dahilan mo ngayong araw, at itago ito sa wallet mo o sa tabi ng kama.',
      carry:
        'Isaisip ang isang dahilan ngayong araw. Sa iyo ito, at sulit itong balikan.',
    },
    {
      title: 'Ang habit loop',
      story:
        'Ngayon, binabantayan ni Migo ang pattern. Tapos na ang shift pero naririnig pa niya sa ulo ang mga galit na caller, at gising na gising siya pauwi. Sa boarding house, tulog o nasa trabaho ang mga boardmate niya. Humihiga siya hawak ang phone, "mag-scroll lang." Ayan na: pagkatapos ng shift, mag-isa, nasa kama, phone sa kamay. Isa-isa niyang tina-tap ang mga trigger na iyon. Kapag nakasulat, mas maliit tingnan ang loop. Napapaisip siya: ano kaya ang nasa ilalim nito?',
      idea: [
        'Umiikot ang habit sa isang loop: trigger, tapos urge, tapos routine, tapos saglit na ginhawa. Ang ginhawang iyon ang nagtuturo sa utak na ulitin ang loop.',
        'Puwedeng oras, lugar o feeling ang trigger, gaya ng paghiga sa kama hawak ang phone pagkatapos ng mahabang araw. Ang trigger ang pinakamadaling makita sa loop, kaya doon ka magsimula.',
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
        'Sa susunod na may urge ngayong araw, tandaan ang oras, ang lugar at ang feeling mo.',
      carry:
        'Pansinin ang isang trigger ngayong araw. Ang makita ang loop ang unang hakbang para mabago ito.',
    },
    {
      title: 'Ano ang nasa likod ng urge',
      story:
        'Alas-siyete y medya, dumarating ang urge, sakto sa oras. Ngayon, humihinto si Migo at ginagamit ang HALT. Hungry: oo, hindi siya kumain noong meal break. Angry: medyo, sa isang caller. Lonely: tahimik ang kwarto. Tired: sobra. Bumibili siya ng pandesal sa sari-sari store sa baba, dahan-dahan itong kinakain, at nagse-send ng meme sa group chat ng barkada. Nandiyan pa rin ang urge, at mas tahimik na ngayon.',
      idea: [
        'Bihirang dumating ang urge nang walang pinanggalingan. Kadalasan, may feeling na nauuna, at naging mabilis na paraan na ang habit para takasan ito. Isang madaling check ang HALT, mula sa Hungry, Angry, Lonely, Tired: gutom ba ako, galit, lonely o pagod?',
        'Kapag napangalanan mo ang feeling, may pagpipilian ka na. Kung lonely ka, ang pag-message sa isang kaibigan ang sagot sa totoong kailangan mo. Kung pagod ka, tulog ang sagot. Saglit lang tinatakpan ng habit ang feeling.',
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
        'Sa pinaka-risky mong oras ngayong araw, gamitin ang HALT at unahin ang kailangan mo: kumain, tumawag sa isang tao, magpalamig ng ulo o matulog.',
      carry:
        'Kapag may urge ngayong araw, huminto saglit at itanong: ano ang nararamdaman ko ngayon?',
    },
    {
      title: 'Pabagalin ang daan',
      story:
        'Bago matulog, inililipat ni Migo ang charger sa shelf sa tabi ng pinto, apat na hakbang mula sa kama. Dine-delete niya ang browser na pinakamadalas niyang gamitin at nagse-set ng screen limit para sa oras ng tulog niya. Kakaiba ang pakiramdam na humiga nang walang phone. Nakatitig siya sa kisame, hindi mapakali, at naiisip niyang bumangon para kunin ito. Sapat na ang apat na hakbang para mapaisip siya ulit. Nakakatulog siya bago pa makapagdesisyon.',
      idea: [
        'Gusto ng habit ang madaling daan. Kapag isang tap lang ang layo, nananalo ang urge bago ka pa makapag-isip. Ang friction ay pagdagdag ng mga hakbang sa pagitan mo at ng habit.',
        'Ang phone na naka-charge sa ibang kwarto, o filter na kailangan mo pang i-off, ay nagbibigay ng oras sa nag-iisip na bahagi ng utak mo para makahabol. Ayusin mo ito ngayon, para matulungan ang sarili mo mamaya, kapag pagod ka na.',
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
        'Mamayang gabi, o pagkatapos ng shift mo, i-charge ang phone sa tabi ng pinto bago ka humiga.',
      carry:
        'Pabagalin nang kaunti ang isang bagay ngayong araw. Naiipon din ang maliliit na friction.',
    },
    {
      title: 'Parang alon ang urge',
      story:
        'Break ni Migo, alas-tres ng madaling-araw. Nakaupo siya sa pantry ng office at sinusubukan ang pagsakay sa alon kahit walang urge, para lang matutunan ito. Medyo corny sa pakiramdam. Makalipas ang ilang oras, sa kama, dumarating ang totoong urge. Nararamdaman niya ito sa dibdib at sa mga kamay, humihinga nang dahan-dahan, at nanonood lang. Tumataas ito, umaabot sa pinakamataas, tapos humuhupa sa loob ng ilang minuto. Sa ikalimang beses, tina-tap niya ang "Porn-free ako ngayon."',
      idea: [
        "Parang lalaki nang lalaki ang urge hangga't hindi mo sinusunod. Pero mas kahawig ito ng alon: tumataas, umaabot sa pinakamataas, tapos bumababa, kadalasan sa loob ng ilang minuto, basta hayaan mo lang.",
        'Sa urge surfing, pinapanood mo lang ang alon, imbes na labanan o sundin ito. Pansinin kung saan mo ito nararamdaman sa katawan, huminga nang dahan-dahan, at hayaan itong lumipas. Dumadali ito habang nagpa-practice ka.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Subukan ngayon ang pagsakay sa alon, kahit walang urge, para pamilyar ka na rito kapag may dumating.',
      },
      mission:
        'Sakyan ang alon sa susunod na may urge ngayong araw, at panoorin itong bumaba.',
      carry:
        'Kung may urge ngayong araw, alon lang iyan. Huminga, panoorin ito, at hayaang lumipas.',
    },
    {
      title: 'Hindi restart ang slip',
      story:
        'Sinisigawan si Migo ng isang customer nang twenty minutes, at fina-flag pa ng team lead niya ang call. Pag-uwi ng madaling-araw, gising na gising siya at mag-isa, at dinadala niya ang phone sa kama, "saglit lang." Nag-slip siya. Sabi ng lumang boses sa isip niya, "Sinira mo na ang lahat." Binubuksan ni Migo ang path at tinitingnan ang slip bilang impormasyon: pangit na call, walang almusal, phone sa kama. Tina-tap niya ang "Mabigat ang araw ko." Nasa 5 pa rin ang total niya. Balik ang charger sa tabi ng pinto.',
      idea: [
        'Nangyayari ang slip sa maraming taong nagbabago ng habit. Pinakamahalaga ang gagawin mo pagkatapos. Ang bitag ay ang isiping "Sinira ko na ang lahat" at sumuko, na kadalasang nauuwi sa mas maraming slip.',
        'Tingnan ang slip bilang impormasyon: ano ang trigger, ang feeling, ang oras? Pinapalakas ng hiya ang cycle. Ang pagbalik sa plano mo ang pumuputol dito. Bilang pa rin ang mga porn-free na araw mo.',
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
        'Isulat sa papel ang mga salitang pinili mo, at ilagay ito sa tabi ng phone charger mo mamayang gabi.',
      carry:
        'Isang sandali lang ang slip. Nandito pa rin ang plano mo, at nandito ka pa rin.',
    },
    {
      title: 'Ang swap list mo',
      story:
        'Bago ang shift, habang malinaw pa ang isip niya, isinusulat ni Migo ang swap list niya. Malamig na tubig sa mukha. Twenty push-ups. Lakad papunta sa sari-sari store. Message sa barkada. Sine-save niya ito sa notes ng phone. Alas-otso ng umaga, pagkatapos ng mahabang shift, dumarating ulit ang urge. Hindi na siya nakikipagtalo sa sarili. Sinusunod niya ang listahan: push-ups, malamig na tubig, tulog. Mas mabilis itong gumana kaysa inaasahan niya.',
      idea: [
        'Tinutulak ka ng urge na may gawin, kaya maghanda ng ibang gagawin. Ang swap ay ang gagawin mo imbes na sundin ang urge. Pinakamaganda ang mga swap na nagbabago sa katawan o lugar mo: gumalaw, malamig na tubig, lumabas saglit, kumausap ng tao.',
        'Piliin na ngayon ang mga swap mo. Mahirap mag-isip sa gitna ng urge, at mas madaling sundin ang listahang ginawa mo na.',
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
        'Subukan minsan ngayong araw ang una mong swap, bago pa dumating ang urge, para kilala na ito ng katawan mo.',
      carry:
        'Tandaan ang una mong swap, para handa ito sa oras na kailanganin mo.',
    },
    {
      title: 'Planuhin ang mga gabi mo',
      story:
        'Rest day ni Migo, at dati, pare-pareho ang dulo ng mga rest day na walang ginagawa. Ngayon, may plano muna siya para sa gabi. Nagpo-post siya sa group chat ng barkada: basketball sa barangay court, alas-singko? Tatlo ang nag-oo. Naglalaro siya hanggang bumukas ang ilaw ng court, tapos kumakain sila ng barbecue. Pauwi na sila nang itanong ni Jomar, ang best friend niya, kung bakit ang tahimik niya lately.',
      idea: [
        'High-risk ang mga gabing walang ginagawa. Madaling trigger ang pagka-bored, tahimik na kwarto at phone. Kapag may plano ka, may laman na ang mga oras na iyon bago pa ito punuin ng urge.',
        'Puwedeng maliit lang: magluto ng hapunan, tumawag sa pamilya, maglaro ng basketball, isang oras sa hobby mo. Ang mahalaga, may magandang naghihintay. Kung night shift ka, ganito rin ang gawin sa mga oras mong off.',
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
        'Ngayong gabi, lumabas ng kwarto mo nang 30 minuto: maglakad, maglaro o bumisita sa isang tao.',
      carry: 'Bigyan ng plano ang gabi mo bago pa ito punuin ng urge.',
    },
    {
      title: 'Mga naiisip na nagbubukas ng pinto',
      story:
        'Naglalakad si Migo pauwi mula sa babaan ng jeep pagkatapos ng mabigat na shift nang may maisip siya: "Deserve ko ito pagkatapos ng araw na ito." Parang tama naman. Tapos nakikilala niya ito: naiisip na nagbibigay ng permiso, ang habit na nagsasalita. Sinasagot niya ito gaya ng pagsagot niya sa isang kaibigan: deserve mo nga ng maganda, kaya pumili ng makakatulong din bukas. Dumadaan siya sa carinderia para sa mainit na champorado, dahan-dahan itong kinakain, at umuuwi para matulog.',
      idea: [
        'Bago ang slip, madalas may naiisip kang nagbibigay sa iyo ng permiso. Parang makatwiran ito sa sandaling iyon, gaya ng "Isang beses lang" o "Deserve ko ito." Bahagi ng loop ang mga naiisip na ito, at kadalasan lumalabas sila kapag pagod ka o down.',
        'Kadalasan, sapat na ang mapansin ito para makapag-preno ka. Maghanda ng kalmado at tapat na sagot, gaya ng isasagot mo sa kaibigang nagsabi nito.',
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
      mission:
        'Kapag may naisip kang nagbibigay ng permiso ngayong araw, isulat ito at ang kalmadong isasagot mo.',
      carry:
        'Kapag may naiisip na nagbibigay ng permiso, pangalanan ito: habit iyan na nagsasalita.',
    },
    {
      title: 'Lumapit sa mga tao',
      story:
        'Sa rest day niya, napapansin ni Migo kung gaano na katahimik ang buhay niya. Iba ang shift ng mga boardmate niya, at nasa Bohol ang pamilya niya. Inililista niya ang mga puwede niyang lapitan: si Jomar, ang kuya Jun niya, isang e-coach. Tapos tinatawagan niya ang kuya niya para magkuwentuhan lang, tungkol sa basketball at sa bagong aso ng nanay nila. Kalahating oras silang nagtatawanan. Nasa isip pa rin niya ang tanong ni Jomar sa court.',
      idea: [
        'Madalas, pinupunan ng porn ang isang puwang: pagiging lonely, pagka-bored, o stress na walang malabasan. Mas napupunan ito ng mga tao. Kapag ramdam mong kilala ka at may nagmamalasakit sa iyo, natutugunan ang kailangang saglit lang tinatakpan ng habit.',
        'Lumalakas ang habit sa paglilihim, at humihina ito kapag may koneksyon ka sa iba. Magsimula sa pagpangalan sa mga puwede mong lapitan. Kahit kwentuhan lang tungkol sa kahit ano, bilang na iyon.',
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
        'Mag-message ngayong araw sa isang tao sa listahan mo, kahit tungkol sa kahit ano.',
      carry:
        'Mas napupunan ng mga tao ang kailangang saglit lang tinatakpan ng habit.',
    },
    {
      title: 'Magsabi sa isang tao',
      story:
        'Pagkatapos ng basketball, nakaupo sina Migo at Jomar sa labas ng sari-sari store, may tig-isang malamig na softdrinks. Kumakabog ang dibdib ni Migo. "Bai, may sinusubukan akong itigil. Porn. Sinisira nito ang tulog ko." Dahan-dahang tumatango si Jomar. "Respect, bai. Pinagdaanan ko rin \'yan. Gusto mo, kumustahin kita linggo-linggo?" Natatawa si Migo, halatang nakahinga nang maluwag. Pauwi sa ilalim ng mga streetlight, parang lumiit nang kaunti ang habit.',
      idea: [
        'Lumalaki ang hiya kapag itinatago. Kapag nagsabi ka sa isang taong pinagkakatiwalaan mo, kahit kaunti lang, kadalasan gumagaan ang dala mo, at parang lumiliit ang habit.',
        'Ikaw ang pipili kung gaano karami ang ikukuwento mo. Sapat na ang "May habit akong sinusubukang itigil." Nakakatulong ang lingguhang check-in, kahit isang text lang, sa mga araw na gusto mo nang huminto.',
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
        'Sabihan ngayong araw ang isang taong pinagkakatiwalaan mo, sa sarili mong salita, na may habit kang inaayos.',
      carry: 'Lumiliit ang hiya kapag may pinagkakatiwalaan kang nakakaalam.',
    },
    {
      title: 'Pinakamahirap ang gabi',
      story:
        'Alas-otso ng umaga nagsisimula ang gabi ni Migo, mataas na ang araw. Ngayon, gumagawa siya ng totoong sleep routine para rito: maitim na telang naka-pin sa bintana, murang alarm clock galing mall, ang phone sa shelf sa tabi ng pinto, at sampung minuto sa librong papel. Unang beses ito sa loob ng ilang linggo na anim na oras siyang tuloy-tuloy na nakatulog, at gumising siyang gutom at malinaw ang isip.',
      idea: [
        'Para sa maraming tao, ang pinaka-risky na oras ay bago matulog, hatinggabi man o alas-otso ng umaga pagkatapos ng night shift. Pagod ka, tahimik ang kwarto, at nandiyan lang ang phone. Mas hirap tumanggi ang pagod na utak.',
        'Doble ang tulong ng kalmadong routine bago matulog: mas maayos ang tulog mo, at mas kaunti ang pagkakataon ng urge. Hayaang para sa tulog lang ang kama mo, at malayo sa abot ang phone.',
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
        'Mamayang gabi, bitawan ang phone 30 minuto bago patayin ang ilaw, at gumawa muna ng isang kalmadong bagay.',
      carry:
        'Para sa tulog lang ang kama mo. Bigyan ng sariling puwesto ang phone mo.',
    },
    {
      title: 'Ipawis ang stress',
      story:
        'May bagong account sa trabaho, at mas mahirap na ang targets. Pagkatapos ng shift, halos nasa tenga na ang mga balikat ni Migo sa tensyon. Kilala na niya ang feeling na ito: stress na naghahanap ng labasan. Imbes na dumiretso sa kama, bumababa siya ng jeep nang dalawang stop na mas maaga at naglalakad pauwi. Sa kwarto, twenty squats ang ginagawa niya. Pagkahiga niya, nailabas na niya ang stress sa ibang paraan.',
      idea: [
        'Naiipon ang stress sa katawan, at parang paraan ang habit para mailabas ito. Mas epektibo rito ang paggalaw ng katawan. Kahit maikling lakad, kaya nitong pababain ang stress at pahinain ang urge.',
        'Puwede kahit walang gym. Squats sa kwarto, lakad-lakad sa labas, o pag-akyat sa hagdan sa trabaho, bilang lahat iyan.',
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
        'Kapag naiipon ang stress ngayong araw, gumalaw muna bago magdesisyon.',
    },
    {
      title: 'Sakyan ulit ang alon',
      story:
        'Rest day, alas-dos ng madaling-araw. Akala pa rin ng body clock ni Migo ay may pasok, kaya hindi siya makatulog. Habang nag-i-scroll, nakikita niya ang picture ng ex niya na may bago nang kasama. Malakas at mabilis dumating ang urge. Sinisimulan niya ang pagsakay sa alon, umuupo sa sahig, at humihinga. Umaabot ito sa pinakamataas bandang ikatlong minuto, at tuloy lang siya sa paghinga. Naghihilamos siya ng malamig na tubig at nagte-text kay Jomar: "Rough night. Nakaraos." Pagsapit ng alas-tres, lumipas na ito.',
      idea: [
        'Bawat urge na nalalampasan mo, may natututunan ang utak mo: tumataas ang feeling na ito, umaabot sa pinakamataas, tapos lumilipas, at walang masamang nangyayari kapag hinayaan mo lang.',
        'Tumitibay ang aral na iyan habang nagpa-practice ka. Napapansin ng maraming tao na habang tumatagal, mas madalang dumating ang urge at mas mabilis itong lumipas. Sakyan ulit ang alon ngayong araw, ngayon na o sa susunod na may urge.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Sakyan ulit ang alon, ngayon na o sa susunod na may dumating na urge.',
      },
      mission:
        'Sakyan ang alon sa susunod na may urge, at pansinin ang sandaling umabot ito sa pinakamataas.',
      carry:
        'Bawat urge na nalalampasan mo ay isang hakbang, at bilang ang bawat hakbang.',
    },
    {
      title: 'Ang kailangan para maging totoong close',
      story:
        'Break ni Migo, alas-tres ng madaling-araw, at kasabay niyang kumain si Lea mula sa kabilang team. Nagkukuwentuhan sila tungkol sa probinsya, sa mga nakababatang kapatid ni Lea, sa plano ni Migo na mag-ipon para sa maliit na negosyo. Nakikinig siya at nagtatanong pa, at tumatawa si Lea sa mga corny niyang joke. Walang nagmamadali. Pabalik sa desk, alam na niya ang gusto niyang madagdagan: totoong kwentuhan, at pagiging close na pareho silang nagbibigay.',
      idea: [
        'Puwedeng tahimik na hubugin ng porn ang inaasahan natin sa mga tao: na instant ang pagiging close, one-sided, at laging nandiyan kapag gusto mo. Mas mabagal ang takbo ng totoong relationships.',
        'Lumalago ang totoong pagiging close mula sa tiwala, respeto, pag-uusap, pakikinig, at pagmamalasakit sa nararamdaman ng iba. Kapag alam mo ang gusto mo sa mga tao, may gusto kang abutin, bukod sa may gusto kang iwan.',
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
        'Magkaroon ng isang totoong kwentuhan ngayong araw: magtanong sa isang tao at pakinggan ang buong sagot niya.',
      carry:
        'Dahan-dahang lumalago ang totoong pagiging close, at sulit itong hintayin.',
    },
    {
      title: 'Guilt at hiya',
      story:
        'Araw ng sweldo. Pagkatapos ng shift, nag-iinuman ang team, at alas-diyes na ng umaga nakakauwi si Migo, pagod at medyo lasing. Dinadala niya ang phone sa kama. Nag-slip siya. Paggising niya, sumisigaw ang hiya: "Hindi ka na magbabago, kaya bakit pa?" Napapansin niya ito. Iba ang tunog ng guilt: "Hindi ko gusto ang pinili ko, at kita ko kung saan ito nanggaling." Tina-tap niya ang "Mabigat ang araw ko." Nasa 14 pa rin ang total niya.',
      idea: [
        'Sabi ng guilt, "May nagawa akong mali." Sabi ng hiya, "May mali sa akin." Puwede kang gabayan ng guilt papunta sa mas mabuting desisyon. Ang hiya naman, nagtutulak sa tao na magtago, at ang pagtatago ang nagpapalakas sa habit.',
        'Kapag mabait ka sa sarili mo pagkatapos madapa, mas malaki ang tsansang magbago ka. Kausapin ang sarili mo gaya ng pagkausap mo sa isang mabuting kaibigang talagang nagsisikap.',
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
        'Bago matulog mamayang gabi, sabihin nang malakas sa sarili mo ang isang mabait na linya, gaya ng sasabihin mo sa kaibigan.',
      carry:
        'Kausapin ang sarili mo ngayong araw gaya ng pagkausap mo sa kaibigang nagsisikap.',
    },
    {
      title: 'Mga high-risk na oras',
      story:
        'Binabalikan ni Migo kung ano ang nagdala sa mabigat niyang araw: inuman, walang plano, phone sa kama. Gumagawa siya ng if-then plans para mismo sa mga sandaling iyon: "Kung nakainom ako, sa tabi ng pinto matutulog ang phone ko." "Kung may pangit na call, maglalakad muna ako bago umuwi." Sinasabi niya nang malakas ang una sa tahimik niyang kwarto. Parang ang weird, kaya inuulit niya ito.',
      idea: [
        'Pinagdudugtong ng if-then plan ang isang risky na sandali at ang gagawin na pinili mo na nang maaga: "Kung mag-isa ako ngayong gabi, may tatawagan ako." Desidido ka na, kaya mas madaling gawin ang tama.',
        'Gumawa ng plano para sa mga sandaling na-tap mo noong day 2. Pagdating ng sandaling iyon, susundin mo na lang ang plano imbes na makipagtalo sa urge.',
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
        'Sabihin nang malakas ang pinakamahalagang if-then plan mo minsan ngayong araw, sa lugar kung saan mo ito kakailanganin.',
      carry:
        'Pagdating ng sandali, sundin ang plano imbes na makipagtalo sa urge.',
    },
    {
      title: 'Punuin ang puwang',
      story:
        'Dahil mas maayos na ang tulog, may mga oras na si Migo na dati ay nasasayang. Sumasali siya sa barangay basketball league kasama si Jomar, at nagsisimula ng libreng online course sa spreadsheets, isang oras bago ang bawat shift, umaasang maging team lead balang araw. Sa rest day, nagluluto siya ng adobo para sa mga boardmate niya. Napupuno ang mga bakanteng oras ng mga bagay na pinili niya, at lumiliit ang puwang para bumalik ang lumang habit.',
      idea: [
        'Habang lumiliit ang oras na kinukuha ng habit, may naiiwang puwang. Kapag walang pumuno rito, kadalasang hinihila pabalik ng pagka-bored ang lumang habit.',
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
      mission:
        'Maglaan ng 20 minuto ngayong araw para sa isang bagay na gusto mong madagdagan sa buhay mo, at gawin ito.',
      carry:
        'Ibigay ang ilan sa oras na nabawi mo sa isang bagay na mahalaga sa iyo.',
    },
    {
      title: 'Ano ang nagbabago',
      story:
        'Nangungumusta si Jomar gaya ng pangako niya: "Kumusta na, bai?" Nag-iisip muna si Migo bago sumagot. Anim na oras na ang tulog niya sa karamihan ng araw. Dumarating pa rin ang urge, at mas mabilis na itong lumilipas. Sabi ng boardmate niya, hindi na siya masyadong mukhang zombie. Pumayag si Lea na mag-coffee sila ngayong weekend. "Mas okay na," reply niya. "Natututo pa." Nagse-send si Jomar ng basketball at thumbs up, at nakangiting pumapasok si Migo sa trabaho.',
      idea: [
        'Madaling hindi mapansin ang pagbabago kapag nasa gitna ka nito. Mas naaalala ng isip ang mahihirap na araw at nalalaktawan ang magagandang araw.',
        'Kaya hanapin kung ano ang naiba, kahit kaunti: isang gabing naging maayos, isang umagang mas may energy ka, isang urge na nalampasan mo. Kapag napapansin mo ang progress, may dahilan kang magpatuloy.',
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
      mission:
        'Bago matulog mamayang gabi, isulat ang tatlong maliit na pagbabagong napansin mo mula day 1.',
      carry:
        'Pansinin ang isang magandang bagay ngayong araw, gaano man kaliit, at bilangin ito.',
    },
    {
      title: 'Mga maagang warning sign',
      story:
        'Inaatras nang dalawang oras ang shift ni Migo, at nagugulo ang tulog niya. Sa loob ng tatlong araw, napapansin niya ang mga lumang sign: puyat sa kaka-phone, dalawang beses nang hindi sumipot sa basketball, sinasabi sa sarili na okay lang. Walang slip, mga sign lang. Maaga siyang kumikilos: balik ang phone sa tabi ng pinto, message kay Jomar, laro sa court nang alas-singko. Pagsapit ng weekend, ayos na ulit. Sampung minuto lang ang kinailangan para mahuli ito nang maaga.',
      idea: [
        'Bihirang magsimula ang slip sa mismong sandaling nangyari ito. Kadalasan, nagsisimula ito ilang oras o araw bago pa, sa maliliit na pagbabago: mas napupuyat, naglilihim, lumalayo sa mga tao. Ito ang mga maagang warning sign.',
        'Kapag kilala mo ang sa iyo, makakakilos ka nang maaga, habang madali pa. Kapag may napansin kang sign, buksan ang plano mo: isang swap, isang tawag, mas maagang tulog.',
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
      mission:
        'Ikuwento ngayong araw sa isang taong pinagkakatiwalaan mo ang isa sa mga warning sign mo, para matanong ka niya tungkol dito.',
      carry:
        'Kapag maaga mong napansin ang warning sign, senyales iyon na buksan ang plano mo.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Day 21. Sa break niya, binabasa ni Migo ang planong binuo niya: mga dahilan niya, mga trigger, mga swap, at pangalan ni Jomar. Sini-screenshot niya ito at kinokopya ang mga swap sa isang card para sa wallet niya. Nakalagay sa total niya: 19 porn-free na araw. Dalawang araw ang naging mabigat, at may natutunan siya sa pareho. Dumarating pa rin ang urge. Mas maayos na ang tulog niya, mas madalas siyang tumawa, at may coffee sila ni Lea ngayong weekend. Natututo pa rin siya, at alam niya ang susunod na gagawin.',
      idea: [
        'Balikan ang 21 araw na ito. Nakita mo ang mga dahilan mo, ang mga trigger mo, ang mga swap mo, at ang mga taong puwede mong lapitan. Totoong pagsisikap iyan, anuman ang naging itsura ng mga araw.',
        'Puwede pa ring dumating ang urge, at may plano ka na para rito. Itabi ito malapit sa iyo. Kung mag-slip ka, bumalik sa plano. Bilang pa rin ang mga porn-free na araw mo, at walang nare-reset.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong binuo mo. Basahin ito nang buo, at balikan kahit kailan mo ito kailanganin.',
      },
      mission:
        'I-save ang plano mo ngayong araw: i-screenshot ito o kopyahin sa isang card na ilalagay mo sa wallet.',
      carry:
        'Handa na ang plano mo. Bawat pagbalik mo rito ay isang hakbang pasulong.',
    },
  ],
};
