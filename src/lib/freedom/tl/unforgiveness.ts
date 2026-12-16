import type { FreedomPathContent } from '../types';

export const UNFORGIVENESS_TL: FreedomPathContent = {
  slug: 'unforgiveness',
  metaTitle: 'Paano magpatawad at mag-move on: 21 araw | HopeBegins',
  metaDescription:
    'Libreng 21-day path para bitawan ang sama ng loob, ilang minuto kada araw. Pakalmahin ang galit, mag-set ng boundaries at maging payapa, anuman ang gawin nila.',
  keywords: [
    'paano magpatawad',
    'paano mawala ang sama ng loob',
    'paano magpatawad at mag-move on',
    'paano magpatawad sa pamilya',
    'paano bitawan ang galit at hinanakit',
    'paano magpatawad sa taong nanakit sa iyo',
    'how to forgive someone',
  ],
  intro: [
    'Para sa iyo ang path na ito kung may dala kang lumang sakit: away sa pamilya, pagtataksil, mga salitang masakit pa rin hanggang ngayon. Dito, ang pagpapatawad ay ang pagbitaw sa sama ng loob para sa sarili mong kapayapaan. Hindi ito kailanman nangangahulugang okay lang ang nangyari, na kakalimutan mo, na magtitiwala ka ulit o na magbabati kayo. Puwede mong panatilihin ang boundaries mo, una ang kaligtasan mo, at ikaw ang magpapasya kung gagawin mo ito at kailan.',
    'Mga limang minuto lang bawat araw: isang eksena mula sa kuwento ni Tess, isang maikling idea, isang practice na gagawin mo sa pag-tap, at isang mission para mamaya. May daily check-in para ma-mark mo ang mga araw na pinili mo ang kapayapaan. Kung ma-miss mo ang isang araw, ituloy lang kung saan ka huminto. Walang nare-reset, at hindi bumababa ang total mo.',
  ],
  hero: {
    name: 'Tess',
    intro:
      'Grade 5 teacher sa public school sa Iloilo si Tess, 34. Sa lamay ni Tatay two years ago, pinagbintangan siya ng ate niyang si Joy sa harap ng kamag-anakan na inangkin niya ang bahay. Hindi na sila nag-uusap mula noon. Pagod na si Tess, at gusto na niyang maging payapa.',
  },
  marker: {
    ask: 'Pinili mo ba ang kapayapaan ngayon?',
    yes: 'Pinili ko ang kapayapaan ngayon',
    hard: 'Naapektuhan ako ngayon',
    yesReply:
      'Bilang iyan. Kahit masakit pa, pinili mong hindi palakihin ang sama ng loob ngayon: walang pag-replay sa isip, walang pag-post tungkol dito, walang pagganti. Bawat araw na ganito, lumiliit ang puwang ng lumang sakit.',
    hardReply:
      'Salamat sa pagiging honest. Impormasyon ang mabigat na araw: ano ang nag-trigger? Subukan ang breathing tool nang dalawang minuto ngayon, tapos maging mabait sa sarili mo sa isang maliit na paraan. Hindi nababawasan ang total mo, at bukas, pipili ka ulit.',
    count: {
      one: '{n} araw na pinili ang kapayapaan',
      many: '{n} araw na pinili ang kapayapaan',
    },
  },
  sos: {
    label: 'Bumabalik ang sama ng loob?',
    note: 'Dalawang minuto para kumalma',
    tool: 'breathe',
  },
  wins: { one: '{n} beses na kumalma', many: '{n} beses na kumalma' },
  kit: {
    reasons: 'Bakit ko ito ginagawa',
    flares: 'Kapag bumabalik ang sakit',
    costs: 'Ang nawawala sa akin dahil dito',
    boundaries: 'Ang boundaries ko',
    words: 'Ang sinasabi ko sa sarili ko',
    people: 'Sino ang tumutulong sa paghilom ko',
    steps: 'Ang mga susunod kong hakbang',
  },
  help: {
    title: 'Kailan hihingi ng dagdag na tulong',
    text: [
      'May mga sakit na kailangan ng mas malaking tulong kaysa sa kayang ibigay ng phone. Kumausap ng counselor, psychologist o doktor kung may kinalaman sa abuse o trauma ang nangyari, kung ilang linggo nang tumatagal ang galit o lungkot, o kung naaapektuhan na nito ang tulog mo, ang trabaho mo o ang pakikitungo mo sa mga tao.',
      'Nakakatulong ang talk therapy sa pagpapatawad at sa galit. Nakikinig nang hindi nanghuhusga ang isang mabuting counselor, at tutulungan ka niyang maghilom sa sarili mong bilis, magkabati man kayo o hindi.',
      'Kung sinasaktan ka pa rin ng isang tao, una ang kaligtasan mo: magsabi sa taong pinagkakatiwalaan mo, sa isang counselor o sa pulis. Kung naiisip mong tapusin ang buhay mo, tumawag ngayon sa isang crisis line. Makakatulong ang pakikipag-usap agad sa isang tao para malampasan mo ang susunod na oras.',
    ],
  },
  days: [
    {
      title: 'Ang dinadala mo',
      story:
        'Lampas hatinggabi na sa lumang bahay ng pamilya sa Jaro, at gising na naman si Tess habang tulog si Ben. Sa isip niya, nasa lamay ulit siya ni Tatay, at malakas ang boses ni Joy sa tabi ng kabaong: "Inagaw mo ang bahay." Dalawang taon na, at nakikipagtalo pa rin siya kay Joy sa dilim. Kanina, nasinghalan niya si Mika dahil binanggit nito si Tita Joy. Inamin na ni Tess: pagod na siyang dalhin ito, at gusto na niyang makatulog ulit.',
      idea: [
        'Puwedeng sumunod sa iyo nang ilang taon ang isang lumang sakit. Nire-replay mo ito sa gabi, iniiwasan mo ang ilang tao at lugar, at umiinit ang ulo mo kapag nababanggit ang isang pangalan. Mabigat iyang dalhin araw-araw.',
        'Tutulungan ka ng path na ito na bitawan ang ilan dito, para sa sarili mong kapayapaan. Magsimula sa bakit. Sa mahihirap na araw, ang dahilang ikaw mismo ang pumili ang tutulong sa iyong magpatuloy.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'Bakit mo gustong lumaya rito? I-tap lahat ng mahalaga sa iyo.',
        options: [
          'Makatulog nang tuloy-tuloy sa gabi',
          'Maging payapa ulit',
          'Maging mas mahinahon sa pamilya ko',
          'Alagaan ang kalusugan ko',
          'Tumigil sa pag-replay nito sa isip',
          'Maging ako ulit',
          'Ma-enjoy ulit ang mga family event',
          'Ibigay ang energy ko sa mahalaga',
        ],
      },
      mission:
        'Ngayong gabi bago matulog, isulat sa maliit na papel ang pinakamahalaga mong dahilan at ilagay ito sa tabi ng unan mo.',
      carry:
        'Puwede mong gustuhin ang kapayapaan kahit masakit pa rin. Parehong totoo iyan ngayon.',
    },
    {
      title: 'Ang hindi ibig sabihin ng pagpapatawad',
      story:
        'Sa faculty room, mahinang sabi ng kaibigan ni Tess na si Rina, "Baka panahon na para patawarin mo si Joy." Nainis agad si Tess. Patawarin? Parang sasabihin niyang okay lang ang nangyari sa lamay, o iimbitahin niya si Joy sa Sunday lunch at magkukunwaring walang nangyari. Kinagabihan, binasa niya kung ano ang hindi ibig sabihin ng pagpapatawad: pag-excuse, paglimot, pagtitiwala ulit, pakikipagbati. Dalawang beses niyang binasa ang listahan. Kung hindi iyon ang pagpapatawad, ano pa ang natitira?',
      idea: [
        'Iba ang pagpapatawad sa pag-excuse, paglimot, pagtitiwala ulit o pakikipagbati. Ibig sabihin nito, hindi mo na hinahayaang ang sakit ang magpatakbo ng mga araw mo, at hindi mo na sinusubukang pagbayarin ang taong nanakit sa iyo. Para ito sa sarili mong kapayapaan.',
        'Puwede kang magpatawad at magkaroon pa rin ng boundaries. Kung sinasaktan ka pa rin ng isang tao, una ang kaligtasan mo, at puwedeng maghintay ang pagpapatawad. Hindi ikaw kailanman ang dapat sisihin sa pananakit sa iyo, at ikaw ang magpapasya kung gagawin mo ito at kailan.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Anong takot ang lumalabas kapag naririnig mo ang "magpatawad"? I-tap ang isa para makita ang sagot.',
        options: [
          'Parang sinasabi kong okay lang ang ginawa nila',
          'Magtitiwala na ulit ako sa kanila',
          'Kakalimutan ko na lang ang nangyari',
          'Papapasukin ko ulit sila sa buhay ko',
          'Sila ang panalo',
          'Bawal na akong magalit',
        ],
        replies: [
          'Malinaw na sinasabi ng pagpapatawad na mali iyon at masakit, tapos pinipili mong huwag na itong hayaang magpatakbo ng buhay mo.',
          'Dahan-dahang naibabalik ang tiwala sa pamamagitan ng mga ginagawa ng tao, at puwede kang magpatawad may tiwala man o wala.',
          'Malamang maaalala mo pa rin ito, at ang binabago ng pagpapatawad ay kung gaano kasakit ang alaala at kung gaano kadalas itong sumasakop sa isip mo.',
          'Ikaw ang pipili kung sino ang lalapit sa iyo, at puwede kang magpatawad kahit nasa malayo ka.',
          'Panalo mo ang pagpapatawad, kasi ikaw ang makakabawi ng kapayapaan at ng tulog mo.',
          'Normal na senyales ang galit na may mali, at puwede mo itong maramdaman habang pinipili mo pa rin kung ano ang gagawin mo rito.',
        ],
      },
      mission:
        'Pauwi ngayong araw, sabihin sa sarili mo minsan: "Para sa kapayapaan ko ang pagpapatawad, at ako ang pipili kung kailan."',
      carry:
        'Para sa kapayapaan mo ang pagpapatawad. Hindi nito ginagawang okay ang nangyari.',
    },
    {
      title: 'Kapag bumabalik ang sakit',
      story:
        'Habang naghihintay ng jeep pagkatapos ng klase, nag-Facebook si Tess. Nandoon si Joy, nag-post ng lumang litrato ni Tatay sa harap ng bahay: "May mga taong nakakalimot kung sino ang nauna." Sumikip ang dibdib ni Tess at nanginig ang mga kamay niya. Hindi siya nag-comment. Ibinalik niya ang phone sa bag at binilang ang mga kanto pauwi. Ngayong gabi, gusto niyang malaman kung ano ang nagti-trigger sa kanya, para makita niya itong paparating.',
      idea: [
        'Bumabalik ang lumang sakit sa ilang partikular na sandali: isang pangalan, isang lugar, isang holiday, isang post. Ito ang mga trigger mo. Kapag tumama ang isa, katawan mo ang unang nagre-react, at bumubuhos ang galit bago ka pa makapag-isip.',
        'Kapag kilala mo ang mga trigger mo, nakikita mo nang paparating ang pagbalik ng sakit. Makakapagplano ka, imbes na mabigla.',
      ],
      practice: {
        kind: 'pick',
        kit: 'flares',
        prompt: 'Kailan kadalasang bumabalik ang sakit? I-tap lahat ng tugma.',
        options: [
          'Kapag nakikita ko ang posts nila online',
          'Mga family event',
          'Holidays at anibersaryo',
          'Mag-isa sa gabi',
          'Kapag may bumanggit sa kanila',
          'Kapag napag-uusapan ang pera',
          'Isang partikular na lugar o kanta',
          'Kapag pagod o stressed ako',
        ],
      },
      mission:
        'Pansinin ang susunod na pagbalik ng sakit ngayong araw, sabihin nang mahina, "Trigger iyan," at huminga nang isang beses nang dahan-dahan.',
      carry:
        'Itinuturo ng trigger ang isang lumang sugat. Doon ka maging mas malumanay sa sarili.',
    },
    {
      title: 'Pakalmahin muna ang katawan',
      story:
        'Undas. Maagang pumunta si Tess sa sementeryo kasama ang mga bata para magsindi ng kandila para kay Tatay bago dumating ang iba. Tapos nakita niya ang pamilya ni Joy na naglalakad papalapit. Uminit ang mukha niya at kumabog ang dibdib niya. Sinabi ni Tess sa mga bata na babalik siya agad, naglakad papunta sa gate, at huminga nang dahan-dahan, mas mahaba ang hinga palabas. Pagkalipas ng dalawang minuto, steady na ang mga kamay niya. Bumalik siya, tumango minsan kay Joy, at tinapos nila ang dalaw.',
      idea: [
        'Kapag bumalik ang lumang sakit, napupunta sa fight mode ang katawan mo. Bumibilis ang tibok ng puso, naninigas ang panga, at kumikitid ang isip. Hindi magandang oras iyan para mag-reply, mag-post o magdesisyon.',
        'Pakalmahin muna ang katawan. Huminga nang dahan-dahan, mas mahaba ang hinga palabas kaysa papasok. Sinasabi nito sa katawan mo na lumipas na ang panganib. Kadalasan, sapat na ang dalawang minuto para makapag-isip ka ulit nang malinaw.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Subukan ngayon ang dalawang minutong dahan-dahang paghinga, para handa ka na sa susunod na bumalik ang sakit.',
      },
      mission:
        'Sa susunod na uminit ang ulo mo ngayong araw, huminga nang dahan-dahan nang dalawang minuto bago ka magsalita o mag-type.',
      carry: 'Pakalmahin muna ang katawan. Saka na magdesisyon.',
    },
    {
      title: 'Ang nawawala sa iyo',
      story:
        'Sabado sa palengke, nakasalubong ni Tess si Tita Nene, na nagtanong kung pupunta siya sa family reunion. Sabi ni Tess, busy siya. Sa tricycle pauwi, binilang niya ang kinuha ng sama ng loob na ito: dalawang Pasko kasama ang mga pinsan, maraming gabing puyat, at ang pasensya niya kina Mika at Enzo. Inilista niya ito sa likod ng lesson planner niya. Nang makita niya ito sa papel, may bagong naramdaman si Tess: gusto na niyang bawiin ang buhay niya.',
      idea: [
        'Parang pinaparusahan ng sama ng loob ang ibang tao. Pero ikaw ang sumasalo ng karamihan sa kapalit: kulang na tulog, naninigas na balikat, maikling pasensya, ilang oras ng pag-replay, mga okasyong nilalaktawan mo.',
        'Kapag pinangalanan mo ang nawawala sa iyo, may malinaw kang dahilan para bitawan ito. Maging honest at mabait sa sarili. Ipinapakita ng mga nawala sa iyo kung gaano kasakit ang nangyari, at puwede pa itong mabawasan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'costs',
        prompt: 'Ano na ang nawala sa iyo dahil dito? I-tap lahat ng totoo.',
        options: [
          'Tulog',
          'Kapayapaan ng isip',
          'Pasensya sa mga mahal ko',
          'Oras na naubos sa pag-replay nito',
          'Mga family event na nilalaktawan ko',
          'Tensyon sa katawan ko',
          'Kalusugan ko',
          'Energy para sa trabaho at bahay',
          'Ang dating saya ko',
        ],
      },
      mission:
        'Ngayong gabi, bawiin ang isang maliit na bagay na kinuha ng sama ng loob, gaya ng maagang tulog o laro kasama ang pamilya.',
      carry:
        'Mahalaga ang nawawala sa iyo. Sulit protektahan ang kapayapaan mo.',
    },
    {
      title: 'Ang replay',
      story:
        'Nagche-check si Tess ng test papers nang magsimula ulit ang replay: ang lamay, ang mga kandila, si Joy na nakaturo sa kanya, ang mga kamag-anak na biglang tumahimik. Huminto ang red pen niya. Pero ngayon, may bago siyang sinubukan. Sinabi niya sa isip, "Napapansin kong iniisip ko na naniwala ang lahat kay Joy." Lumuwag nang kaunti ang kapit ng eksena. Lumipat siya sa susunod na papel. Dalawang beses pang bumalik ang replay bago mag-lunch, at dalawang beses niya itong pinangalanan.',
      idea: [
        'Parang inaayos mo ang problema kapag nire-replay mo ang sakit. Kadalasan, binubuksan lang nito ulit ang sugat, at nagsisimula ulit ang galit. Rumination ang tawag dito.',
        'Subukang umatras nang kaunti mula sa replay. Lagyan ito ng "Napapansin kong iniisip ko na..." sa unahan. Napapansin mo na ang iniisip, imbes na nakatira ka sa loob nito. Tapos ibalik ang atensyon mo sa nasa harap mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Subukan ang unhook tool gamit ang eksenang pinakamadalas mag-replay.',
      },
      mission:
        'Kapag nagsimula ang replay ngayong araw, pangalanan ito: "Napapansin kong iniisip ko na...", tapos bumalik sa ginagawa mo.',
      carry:
        'Ang replay ay alaalang nagpe-play ulit. Kaya mo itong panoorin nang may kaunting distansya.',
    },
    {
      title: 'Pangalanan ang sakit',
      story:
        'Habang nagmemerienda, tinanong ni Rina si Tess kung ano ang pinakamasakit sa nangyari sa lamay. Nagsimula si Tess sa bahay, na kay Nanay naman talaga, tapos huminto. Ang pinakamasakit ay si Joy mismo, ang manang niyang dating nagtitirintas ng buhok niya, na isinigaw iyon sa harap ng lahat habang nakahimlay si Tatay. Ang pangalan niya, sinira sa harap ng buong pamilya. Sinabi ito ni Tess nang malakas, at napaluha siya. Naghintay si Rina, at may lumuwag sa dibdib ni Tess.',
      idea: [
        'Mahirap bitawan ang sakit na hindi mo pa napapangalanan. Maging specific kung ano ang nasira: ang tiwala mo, ang pangalan mo, ang pakiramdam mong may pamilya ka.',
        'Kapag naisalita mo ang sakit, kadalasan medyo tumatahimik ito, at nakikita mo kung ano ang kailangang alagaan. Totoo ang nangyari, at hindi ikaw kailanman ang dapat sisihin sa pananakit sa iyo.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Ano ang nasaktan? I-tap lahat ng totoo.',
        options: [
          'Ang tiwala ko',
          'Ang pangalan ko',
          'Ang kaligtasan ko',
          'Ang pamilya ko',
          'Pera o ari-arian',
          'Ang pagkabata ko',
          'Pagmamahal na inaasahan ko',
          'Ang sense of fairness ko',
        ],
      },
      mission:
        'Bago matulog ngayong gabi, magsulat ng isang tapat na pangungusap tungkol sa pinakamasakit, at itago ito sa pribadong lugar.',
      carry:
        'Totoo ang nangyari. Kapag pinangalanan mo ito nang tapat, hakbang iyon papunta sa kapayapaan.',
    },
    {
      title: 'Ang boundaries mo',
      story:
        'Umilaw ang family group chat. Sabi ni Tita Nene: "Sabi ni Joy, dapat ibenta ang bahay. Tess, ano sa tingin mo?" Nag-type si Tess ng tatlong galit na paragraph, tapos huminto. Binura niya ang lahat at isinulat: "Mahal ko kayong lahat. Hindi ko na pag-uusapan ang bahay dito." Ni-mute niya ang chat nang isang linggo. Kabado pa rin siya, pero kanya na ang gabi niya. Anuman ang pasya niya tungkol kay Joy, kaya niyang maglagay ng malinaw na linya.',
      idea: [
        'Puwedeng magkasabay ang pagpapatawad at ang boundaries. Ang boundary ay desisyon tungkol sa gagawin mo: gaano kadalas kayo mag-uusap, ano ang pag-uusapan ninyo, kailan ka aalis.',
        'Pinoprotektahan ng boundaries ang kapayapaan mo habang naghihilom ka. Gawin itong maikli at kalmado. Sabihin ito minsan, nang mabait, tapos panindigan mo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'boundaries',
        prompt:
          'Aling boundaries ang poprotekta sa kapayapaan mo? I-tap ang mga paninindigan mo.',
        options: [
          'Puwede kong limitahan ang contact',
          'Ako ang pipili ng pag-uusapan namin',
          'Aalis ako kapag umiinit na',
          'Hindi ko ito dadalhin sa group chats',
          'Pakikiusapan ko ang kamag-anak na tama na ang pasabi',
          'Puwede akong humindi sa pagpapautang',
          'Puwede muna akong mag-mute o mag-unfollow',
        ],
      },
      mission:
        'Ngayong araw, i-mute ang isang chat o account na laging nagpapabalik sa sakit, nang kahit isang linggo.',
      carry:
        'Pinoprotektahan ng boundaries ang kapayapaan mo. Puwede kang magpatawad at panatilihin pa rin ang mga ito.',
    },
    {
      title: 'Kung nangyayari pa rin ito',
      story:
        'Sabi ni Nanay, baka bisitahin siya ni Joy sa bahay sa susunod na buwan. Unang naisip ni Tess na umalis sa araw na iyon. Tapos tinanong niya ang sarili nang tapat: sinasaktan pa ba ako ni Joy? Dalawang taon na mula nang magsalita si Joy sa lamay. Mula noon, puro posts at katahimikan. Ligtas si Tess sa sarili niyang bahay. Nagpasya siya: kung dumating si Joy, babatiin niya ito, mananatiling kalmado para kay Nanay, at lalabas saglit kung magtaasan ng boses.',
      idea: [
        'Bago ka magsimulang magpatawad, i-check muna ang isang bagay: tapos na ba ang pananakit? Magkaiba ang pagpapatawad sa sakit na tapos na at ang pagtitiis sa sakit na nangyayari pa.',
        'Kung sinasaktan ka pa rin ng isang tao, o hindi ka ligtas, una ang kaligtasan mo at puwedeng maghintay ang pagpapatawad. Kumausap ngayong araw ng taong pinagkakatiwalaan mo, ng counselor o ng pulis.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Nangyayari pa ba ito?',
        options: [
          'Tapos na',
          'Nangyayari pa rin paminsan-minsan',
          'Madalas ko silang nakikita',
          'Hindi ako ligtas kapag kasama sila',
        ],
        replies: [
          'Kung ganoon, puwede mong paghilumin ang lumang sakit sa sarili mong bilis, ngayong ligtas ka na.',
          'Panatilihing matibay ang boundaries mo habang nangyayari ito, at kumausap ng taong pinagkakatiwalaan mo tungkol sa kung paano ito patitigilin.',
          'Magplano ng maikli at kalmadong pagbisita na may paraan para umalis, at sumandal sa boundaries mo tuwing magkikita kayo.',
          'Una ang kaligtasan mo at puwedeng maghintay ang pagpapatawad, kaya kumausap ngayong araw ng taong pinagkakatiwalaan mo, ng counselor o ng pulis, at tawagan ang crisis line sa page na ito kung kailangan mo ng tulong ngayon.',
        ],
      },
      mission:
        'Pumili ng isang kalmadong linya para makaalis ngayong araw, gaya ng "Kailangan ko nang umalis," at sabihin ito nang malakas minsan.',
      carry:
        'Una ang kaligtasan mo, bago ang pagpapatawad. Nagsisimula ang kapayapaan kung saan ka ligtas.',
    },
    {
      title: 'Ang side nila, nang hindi sila ine-excuse',
      story:
        'Habang nagche-check ng papers sa mesa sa kusina, naalala ni Tess ang sinabi ni Nanay: nawalan ng trabaho ang asawa ni Joy noong taong namatay si Tatay. Nasa Manila si Joy, malayo sa higaan ni Tatay sa ospital, may mga bayarin at tatlong anak. Inisip ni Tess ang ate niya sa lamay: nagluluksa, walang pera, at takot na maiwang walang-wala. Hindi nito ginagawang okay ang mga salita. Pero mas mukha na si Joy na takot na kapatid kaysa kaaway.',
      idea: [
        'Dito, ang empathy ay ang pagsubok na intindihin ang pinagdadaanan ng kabila: pagluluksa, takot, pressure, sarili nilang lumang sugat. Puwede mo silang intindihin at sabihin pa rin nang malinaw na mali ang ginawa nila.',
        'Kapag nakita mo silang buong tao, na may sarili ring takot, kadalasan humuhupa nang kaunti ang init ng galit. Nakakatulong iyan sa iyo, anuman ang gawin nila.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Ano kaya ang pinagdadaanan nila noon? I-tap ang isa para makita ang sagot.',
        options: [
          'Pagluluksa',
          'Takot sa pera',
          'Pressure mula sa pamilya',
          'Sarili nilang lumang sakit',
          'Pride',
          'Hindi nila nakita kung gaano kasakit',
          'Hindi ko alam',
        ],
        replies: [
          'Kapag nagluluksa ang tao, puwede niyang mabuntunan ng galit ang mga pinakamalapit sa kanya, at totoo pa rin ang sakit na idinulot nito sa iyo.',
          'Kapag takot sa pera ang tao, puwede siyang makaramdam na naiipit at maging unfair, at deserve mo pa ring tratuhin nang patas.',
          'Puwedeng itulak ng pressure ng pamilya ang tao na magsalita ng masakit, at sila pa rin ang may responsibilidad sa mga sinabi nila.',
          'Madalas ipinapasa ng tao ang sakit na dala nila, at naipapaliwanag nito ang nangyari nang hindi ito nagiging okay.',
          'Puwedeng pahirapin ng pride ang pag-amin ng pagkakamali, at mas may sinasabi iyon tungkol sa kanila kaysa sa iyo.',
          'May mga taong nakakasakit nang hindi nila napapansin, at mahalaga ang sakit mo kahit hindi nila ito mapansin kailanman.',
          'Okay lang iyan, kasi puwede mong bigyan ng puwang ang dahilang hindi mo alam at pangalanan pa rin ang sakit.',
        ],
      },
      mission:
        'Ngayong gabi, magsulat ng isang pangungusap tungkol sa posibleng pinagdadaanan nila, at isa tungkol sa masakit pa rin sa iyo.',
      carry:
        'Ang pag-unawa sa kanila ay para sa kapayapaan mo. Hindi nito sinasabing tama sila.',
    },
    {
      title: 'Noong ikaw ang pinatawad',
      story:
        'Nakita ni Tess ang lumang litrato nila ni Rina noong first year nila sa pagtuturo. Naalala niya noong nasinghalan niya si Rina sa harap ng buong faculty dahil sa isang mix-up na siya mismo ang may mali. Isang linggong nagtampo si Rina. Tapos nagdala ito ng pancit sa classroom ni Tess at sinabing, "Okay na tayo." Naaalala pa ni Tess kung gaano siya gumaan. Sa unang pagkakataon, naisip niya kung kaya rin niyang ibigay iyon kay Joy balang araw.',
      idea: [
        'Isipin ang isang pagkakataong may nagpalampas ng isang bagay para sa iyo: masakit na salita, napakong pangako, isang beses na nabigo mo sila. Alalahanin kung ano ang pakiramdam noon.',
        'Halos lahat tayo, napatawad na minsan. Kapag inalala mo iyon, puwedeng lumambot ang puso mo sa iba, at puwedeng maramdaman mong regalo ang pagpapatawad na pinipili mong ibigay, ang parehong regalong natanggap mo noon.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Kailan may nagpalampas ng isang bagay para sa iyo? I-tap lahat ng maaalala mo.',
        options: [
          'Masakit na salitang nasabi ko',
          'Pangakong hindi ko tinupad',
          'Isang beses na nabigo ko ang isang tao',
          'Isang beses na uminit ang ulo ko',
          'Isang beses na wala ako para sa kanila',
          'Isang bagay na sinabi ko nang patalikod',
          'Utang na matagal kong nabayaran',
        ],
      },
      mission:
        'Pasalamatan ngayong araw ang isang taong minsang nagpatawad sa iyo, nang personal, sa tawag o sa text.',
      carry: 'Napatawad ka na noon. Alam mo kung gaano kagaan ang pakiramdam.',
    },
    {
      title: 'Magpasya',
      story:
        'Linggo ng gabi, tulog na ang mga bata, at nakaupo si Tess sa hagdan sa harap ng lumang bahay. Tinanong niya ang sarili kung ano ang itsura ng pagganti niya kay Joy: ang malamig na pananahimik, ang mga away na binubuo niya sa isip, ang pag-like sa mga comment na nangungutya kay Joy. Nagpasya siyang tumigil. Hindi pa niya kayang utusan ang sakit na umalis. Pero ito, kaya niyang piliin. Isinulat ni Tess ang petsa sa planner niya at isang linya: "Titigil na ako sa pagganti kay Joy."',
      idea: [
        'Kadalasan, dalawang hakbang ang pagpapatawad. Una, nagpapasya kang tumigil sa pagganti: walang paghihiganti, walang pananahimik para parusahan sila, walang paghiling na magdusa sila. Sa iyo ang desisyong iyan, at kaya mo itong gawin ngayon.',
        'Mas huli at dahan-dahang dumarating ang pakiramdam. Puwede pang bumisita ang galit. Kapag nangyari iyon, balikan mo ang desisyon mo, imbes na magsimula ulit.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang paraan para markahan ang desisyon mo, tapos i-tick kapag tapos na.',
        options: [
          'Isulat sa papel ang desisyon ko',
          'Sabihin ito nang malakas kapag mag-isa',
          'Sabihin sa isang taong pinagkakatiwalaan ko',
          'I-save sa phone ang petsa ngayon',
          'Magdasal tungkol dito',
        ],
      },
      mission:
        'Ngayong gabi, maglagay ng note na "Pinili ko ang kapayapaan" sa lugar na makikita mo bukas ng umaga.',
      carry:
        'Nauuna ang desisyon. Susunod ang pakiramdam sa sarili nitong oras.',
    },
    {
      title: 'Ang sulat na hindi ipapadala',
      story:
        'Sa mesa sa kusina, pagkatapos maghugas ng pinggan, sumulat si Tess kay Joy. Hindi niya ito kailanman ipapadala. Tatlong linya ang lumabas: "Ipinahiya mo ako sa lamay ni Tatay. May nasira sa pagitan natin. Sana nag-sorry ka." Tapos isang pang-apat: "Hindi ko na hihintaying gawin mo iyon." Umiyak siya nang kaunti, tinupi ang papel at isiningit sa lumang lesson book. Mas magaan ang dibdib niya kaysa sa nakaraang mga linggo.',
      idea: [
        'Sa sulat na hindi mo ipapadala, masasabi mo ang lahat nang walang kinatatakutang sagot. Nakakatulong sa maraming tao ang ganitong pagsusulat tungkol sa sakit para kumalma at mag-isip nang mas malinaw.',
        'Gawin itong maikli: ano ang nangyari, paano ka nasaktan, ano ang gusto mo sanang sinabi nila, ano ang binibitawan mo. Tapos itago ito o punitin. Parehong okay.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Piliin ang mga hakbang na gagawin mo ngayon. Puwede mo itong isulat, sabihin o pag-isipan lang.',
        options: [
          'Magsulat ng isang linya tungkol sa nangyari',
          'Magsulat ng isang linya kung paano ako nasaktan',
          'Isulat ang gusto ko sanang sinabi nila',
          'Isulat ang binibitawan ko na',
          'Sabihin na lang nang malakas ang sulat',
          'Itago ito sa pribadong lugar',
          'Punitin ito pagkatapos',
        ],
      },
      mission:
        'Gumawa ng isang bagay na nakakakalma ngayong gabi pagkatapos ng sulat, gaya ng mainit na shower, isang tasang tsaa o maagang tulog.',
      carry: 'May mga salitang kailangang masabi, kahit sa papel lang.',
    },
    {
      title: 'Mga salita para kapag bumalik ang sakit',
      story:
        'Pumunta si Tess sa birthday ng isang pinsan, ang una niyang family party sa loob ng dalawang taon. Habang kumakain ng pancit, bumulong ang pinsan niyang si Liza: "Sabi ni Joy, inalagaan mo lang si Tatay para makuha ang bahay." Uminit ang mukha ni Tess. Kinagabihan, bumalik ang replay, kasinlakas ng dati. Kinaumagahan, nasinghalan niya si Enzo dahil sa sapatos nito, tapos lumuhod siya at nag-sorry. Sa jeep, huminga siya nang dahan-dahan at pinili ang mga salitang gagamitin niya sa susunod.',
      idea: [
        'Bumabalik ang lumang galit, lalo na kapag may nanggatong. Normal ang pagbalik nito pagkatapos ng magagandang araw. Ipinapakita nito kung saan masakit pa, at buo pa rin ang desisyon mo.',
        'Maghanda ng ilang maiikling linya para sa mga sandaling iyon. Mahirap mag-isip kapag bumubuhos ang galit. Madaling abutin ang linyang pinili mo na nang maaga.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Aling mga salita ang nakakatulong kapag bumalik ang sakit? I-tap ang mga gusto mong itabi.',
        options: [
          'Lumang sakit ito, at ligtas na ako ngayon.',
          'Puwede akong magalit at piliin pa rin ang kapayapaan.',
          'Kumalma muna, saka magdesisyon.',
          'Pinili kong tumigil sa pagganti sa kanila.',
          'Hindi sila ang magsasabi kung sino ako.',
          'Impormasyon lang ito, at buo ang desisyon ko.',
          'Puwede ko itong sagutin mamaya, o hindi na kailanman.',
        ],
      },
      mission:
        'Isulat ngayong araw ang paborito mong linya sa maliit na card at itago ito sa wallet o bag mo.',
      carry:
        'Mabigat na araw lang ang pagbalik ng sakit, at buo pa rin ang desisyon mo.',
    },
    {
      title: 'Itabi ang scorecard',
      story:
        'Masakit pa rin ang sinabi ni Liza, kaya nag-draft si Tess ng Facebook post: "May mga taong naaalala ka lang kapag may ari-arian na." Nakaabang na ang daliri niya sa Post. Tapos nakita niya kung ano talaga ito: pagganti kay Joy, at pagpapahaba ng away. Binura niya ito. Sa halip, isinama niya sina Mika at Enzo para mag-halo-halo sa tabi ng ilog. Pagkaubos ng mga mangkok, humupa na ang urge niyang mag-post.',
      idea: [
        'Puwedeng tahimik ang pagganti: patamang post, silent treatment, pagkukuwento sa iba ng mga mali nila, paghiling na pumalpak sila. Parang patas ito sandali. Pero pinapanatili nitong sariwa ang sakit at tuloy ang away, at ikaw ang nagbabayad.',
        'Pansinin ang sarili mong paraan ng pagbibilang ng score. Kapag nahuli mo ang isa, palitan ito ng isang bagay na nakakatulong sa iyo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Aling paraan ng pagganti ang nahuhuli mo sa sarili? I-tap ang isa para makita ang epekto nito at isang swap.',
        options: [
          'Pag-post tungkol sa kanila',
          'Pagkukuwento sa iba ng mga mali nila',
          'Silent treatment',
          'Paghiling na pumalpak sila',
          'Pagbibilang ng score',
          'Parinig sa group chat',
        ],
        replies: [
          'Sa post, nagiging public ang away at dumarami ang sumasali, kaya isulat na lang ito sa papel at itapon.',
          'Kapag inililista mo ang mga mali nila, paulit-ulit mong binabalikan ang sakit, kaya sabihin sa isang taong pinagkakatiwalaan mo ang nararamdaman mo, imbes na ang ginawa nila.',
          'Pati ikaw, tense din kapag nananahimik ka para parusahan sila, kaya kung kailangan mo ng distansya, sabihin minsan nang kalmado, "Kailangan ko muna ng space."',
          'Nananatili sa kanila ang isip mo kapag hinihiling mong pumalpak sila, kaya ibaling ang energy na iyan sa isang magandang bagay para sa sarili mo ngayon.',
          'Hindi natatapos ang sakit kapag nagbibilang ka ng score, kaya kapag nahuli mo ang sarili, huminga nang dahan-dahan palabas at isara na ang libro.',
          'Nahihila ng parinig sa group chat ang buong pamilya, kaya i-type ito sa notes mo, maghintay ng isang araw, tapos i-delete.',
        ],
      },
      mission:
        'Laktawan ngayong araw ang isang paraan ng pagganti na nakasanayan mo, at gumawa ng isang mabait na bagay para sa sarili mo.',
      carry:
        'Bawat beses na hindi ka gumanti, mas marami kang naitatabing kapayapaan para sa sarili mo.',
    },
    {
      title: 'Hayaang bumitaw ang katawan',
      story:
        'Pagkatapos ng klase, naglakad si Tess sa Esplanade sa tabi ng ilog nang 15 minuto. Nakataas ang mga balikat niya hanggang tenga, at masakit ang panga niya sa katitiim ng bagang. Ibinaba niya ang mga balikat, iniikot ang leeg, at niluwagan ang panga. Malapit sa tulay, bigla siyang naiyak. Dalawang taon ng sakit, unti-unting lumalabas. Mas mabagal at mas magaan ang lakad niya pauwi, at nakatulog siya bago mag-alas-diyes ng gabing iyon.',
      idea: [
        'Nasa katawan din ang galit at sakit: masikip na panga, nakataas na balikat, buhol sa sikmura. Kapag matagal kang may kinikimkim na sama ng loob, puwedeng manatiling tense at pagod ang katawan mo.',
        'Nakakatulong ang paggalaw para bumitaw ang katawan. Kaya ng lakad, stretch o isang mahabang iyak na pakawalan ang hindi kayang pakawalan ng pag-iisip lang. Magsimula nang maliit, at pansinin ang pakiramdam pagkatapos.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang paraan para bumitaw ang katawan mo ngayon, tapos i-tick kapag tapos na.',
        options: [
          'Maglakad nang 15 minuto',
          'I-stretch ang balikat at panga ko',
          'Hayaang umiyak kung dumating ito',
          'Isulat ito at punitin',
          'Magwalis o maglinis ng isang kwarto',
          'Ipagpag ang mga braso at binti ko',
          'Sumayaw sa isang malakas na kanta',
        ],
      },
      mission:
        'Ngayong gabi bago matulog, ibaba ang mga balikat mo, iluwag ang panga mo at huminga nang dahan-dahan nang limang beses.',
      carry:
        'Dinala rin ito ng katawan mo. Bigyan mo ito ng paraan para bumitaw.',
    },
    {
      title: 'Kausapin sila, o hindi?',
      story:
        'Sa balkonahe pagkatapos ng hapunan, tinanong ni Ben si Tess kung ano ang gusto niya ngayon kay Joy. Pinag-isipan ito ni Tess. Parang sobra pa ang isang malaking usapan kung saan masasabi ang lahat. Mali rin sa pakiramdam ang hindi na makita si Joy kailanman, lalo na ngayong tumatanda na si Nanay. Ang gusto niya pala ay maliit: magalang na hello sa Pasko, walang away, at puwang para sa higit pa balang araw. Sinabi niya ito nang malakas. Sa susunod na linggo na ang birthday ni Joy.',
      idea: [
        'Magkaibang desisyon ang pagpapatawad at ang pakikipag-ayos. Puwede kang magpatawad at hindi na kailanman makipag-usap ulit. Puwede kang pumili ng maikli at magalang na kapayapaan, o lumayo muna.',
        'Itanong kung ano ang gusto mo, at kung ano ang ligtas. Kung hindi ligtas na kausapin sila, tama ang lumayo. Puwede mong baguhin ang sagot mo mamaya, at ikaw ang pipili.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Ano ang gusto mo sa relasyon ninyo ngayon?',
        options: [
          'Makipag-ayos ulit',
          'Maikli at magalang na kapayapaan',
          'Distansya muna',
          'Hindi pa ako handang magdesisyon',
          'Hindi ligtas na makipag-usap',
        ],
        replies: [
          'Dahan-dahan lang, magsimula sa maliit, at hayaang mabuo ulit ang tiwala sa mga ginagawa nila sa paglipas ng panahon.',
          'Sapat na ang maikling bati o magalang na hello sa mga family event, at puwede itong lumago kung pareho ninyong gugustuhin.',
          'Puwedeng protektahan ng distansya ang kapayapaan mo habang naghihilom ka, at puwede ka pa ring magpatawad kahit nasa malayo ka.',
          'Okay lang iyan: ituloy ang pag-aalaga sa sarili mong kapayapaan, at balikan ang tanong na ito mamaya.',
          'Una ang kaligtasan mo, kaya lumayo sa kanila at kumausap ng taong pinagkakatiwalaan mo, ng counselor o ng pulis, at tawagan ang crisis line sa page na ito kung kailangan mo ng tulong ngayon.',
        ],
      },
      mission:
        'Sabihin ngayong araw sa isang taong pinagkakatiwalaan mo, sa isang pangungusap, kung ano ang gusto mo sa taong nanakit sa iyo, sa ngayon.',
      carry:
        'Puwede kang magpatawad at lumayo pa rin. Hiwalay na desisyon ang pakikipag-ayos.',
    },
    {
      title: 'Kung ikaw ang lalapit',
      story:
        'Magte-38 si Joy sa Sabado. Habang recess, nag-draft si Tess ng message: "Happy birthday, Joy. Sana maging mabuti ang taong ito sa iyo at sa mga bata." Walang banggit sa bahay, walang parinig. Naghintay siya ng isang araw, tapos ipinakita ito kay Rina habang nagkakape. Dalawang beses itong binasa ni Rina at tumango. "Mabait, at wala itong hinihingi." In-save ito ni Tess para sa Sabado ng umaga, kinakabahan pero steady.',
      idea: [
        'Kung pipiliin mong lumapit, magsimula sa maliit. Ang maikling bati na walang parinig, walang paninisi at walang hinihinging sorry ang may pinakamagandang tsansang maging maayos.',
        'I-draft ito, maghintay ng isang araw, at basahin ulit kapag kalmado ka na. Ipadala lang kung payapa ka anuman ang sagot nila, kahit walang sagot.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Pumili ng isang maliit na hakbang para ngayon, tapos i-tick kapag tapos na.',
        options: [
          'Mag-draft ng maikling message at maghintay ng isang araw',
          'Ipabasa ito sa taong pinagkakatiwalaan ko',
          'Magpadala ng maikling bati',
          'Magpasyang huwag munang lumapit, at isulat kung bakit',
          'Isulat ang gagawin ko kung walang sagot',
        ],
      },
      mission:
        'Magpasya bago matulog ngayong gabi kung paano mo aalagaan ang sarili mo kung walang sagot na dumating.',
      carry:
        'Lumapit para sa sarili mong kapayapaan. Sa kanila na ang sagot nila.',
    },
    {
      title: 'Sino ang tumutulong sa paghilom mo',
      story:
        'Sabado ng umaga, ipinadala ni Tess ang birthday message. Pagdating ng tanghali, Seen na. Walang reply. Bumalik ang dating kirot, at nahiya siya na sinubukan pa niya. Imbes na mag-replay nang mag-isa, tinawagan niya si Rina, na nakinig at nagpaalala kung bakit niya ito ipinadala. Tapos isinama ni Ben ang mga bata para bumili ng merienda para makaidlip si Tess. Pagsapit ng gabi, nandoon pa rin ang kirot, at mas maliit na. Nagawa niya ang parte niya.',
      idea: [
        'Mas maayos ang paghilom kapag may kasama. Pumili ng mga taong tumutulong sa iyong kumalma at makakita nang malinaw: kaibigang nakikinig, counselor, isang grupo, nakatatandang nirerespeto mo.',
        'Kapag bumalik ang sakit, lumapit sa isang tao bago mo pa ito i-replay nang mag-isa. Kapag sinabi mo ito nang malakas sa isang mabait na tao, kadalasan gumagaan nang malaki ang bigat.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Sino ang tumutulong sa paghilom mo? I-tap lahat ng tugma.',
        options: [
          'Isang malapit na kaibigan',
          'Isang kapatid',
          'Isang magulang',
          'Ang partner ko',
          'Isang counselor',
          'Mentor o leader na pinagkakatiwalaan ko',
          'Isang support group',
          'Isang HopeBegins e-coach',
        ],
      },
      mission:
        'Tawagan o kitain ngayong araw ang isang tao mula sa listahan mo, at sabihin kung kumusta ka talaga.',
      carry:
        'Mas maayos maghilom ang sakit kapag may kasama ka. Hayaang lumapit ang isang mabait na tao ngayon.',
    },
    {
      title: 'Ang mga susunod mong hakbang',
      story:
        'Makalipas ang dalawang araw, sumagot si Joy: "Salamat." Iyon lang. Noong nagsisimula pa lang si Tess sa path na ito, mapupuyat sana siya buong gabi sa isang salitang iyon. Ngayon, binasa niya ito, ibinaba ang phone at tinulungan si Mika sa math homework. Pagkatapos, isinulat niya sa planner ang mga susunod niyang hakbang: huminga kapag bumalik ang sakit, umiwas sa away sa group chat, batiin si Joy sa Pasko. Anuman ang susunod na gawin ni Joy, alam ni Tess ang gagawin niya.',
      idea: [
        'Tuloy ang pagpapatawad kahit tapos na ang malaking desisyon. Puwedeng bumalik ang galit sa mabibigat na araw, sa holidays o kapag may nanggatong. Bawat pagkakataon, pinipili mo ulit ang kapayapaan, at kadalasan dumadali ito.',
        'Pumili ng ilang susunod na hakbang na kaya mo talagang panindigan. Mas epektibo ang maliit at tuloy-tuloy kaysa sa malaki at bihira.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'Ano ang ipagpapatuloy mo? I-tap ang mga susunod mong hakbang.',
        options: [
          'Kumalma muna kapag bumalik ang sakit',
          'Panindigan ang boundaries ko',
          'Piliin ang kapayapaan tuwing umaga',
          'Kumausap ng counselor',
          'Tigilan ang pag-replay nito',
          'Lumapit kapag handa na ako',
          'Alalahanin ang mga pagkakataong napatawad ako',
          'Umiwas sa away online',
        ],
      },
      mission:
        'Gawin ang isang susunod na hakbang mula sa listahan mo bago matulog ngayong gabi, kahit maliit.',
      carry:
        'Lumalago ang kapayapaan sa maliliit na hakbang na pinapanindigan mo, paisa-isang araw.',
    },
    {
      title: 'Ang plano mo',
      story:
        'Sunday lunch sa lumang bahay. Tinanong ni Nanay kung uuwi si Joy sa Pasko. Kalmadong sagot ni Tess, "Baka. Kung uuwi siya, babatiin ko siya." Tatlong linggo lang ang nakaraan, sisirain sana ng tanong na iyon ang buong hapon niya. May mga gabing masakit pa rin, at baka hindi kailanman mag-sorry si Joy. Mas maayos na ang tulog ni Tess ngayon, mas tumatawa siya kasama ang mga bata, at bahagyang nakabukas ang pinto para kay Joy. Sa ngayon, sapat na iyon.',
      idea: [
        'Balikan ang 21 araw na ito. Pinangalanan mo ang sakit at ang nawawala sa iyo, natutong kumalma, nag-set ng boundaries at piniling tumigil sa pagganti. Totoong pagsisikap iyan.',
        'Puwede pa ring bumalik ang sakit paminsan-minsan. May plano ka na para rito. Itabi ito malapit sa iyo, at balikan kahit kailan mo kailangan. Sa iyo ang kapayapaan, at puwede mo itong piliin nang paulit-ulit.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong binuo mo. Basahin ito nang buo, at balikan tuwing bumabalik ang lumang sakit.',
      },
      mission:
        'Ngayong gabi, basahin minsan ang plano mo bago matulog, at magtabi ng kopya kung saan madali mo itong makikita.',
      carry:
        'Sa iyo ang kapayapaan mo, at puwede mo itong piliin araw-araw, anuman ang gawin nila.',
    },
  ],
};
