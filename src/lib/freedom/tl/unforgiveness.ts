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
    'Para sa iyo ang path na ito kung may lumang sakit na sumusunod pa rin sa iyo, gaya ng away sa pamilya o mga salitang masakit pa rin kahit ilang taon na. Sa loob ng 21 araw, matututo kang palamigin ang galit kapag bumabalik ito, at titigil ka sa pagganti sa kabila. Dito, pagbitaw sa sama ng loob para sa sarili mong kapayapaan ang ibig sabihin ng pagpapatawad. Hindi ito kailanman nangangahulugang ayos lang ang nangyari, na kakalimutan mo, na magtitiwala ka ulit o na magbabati kayo.',
    'Kung sinasaktan ka pa rin ng isang tao, una ang kaligtasan mo, at puwedeng maghintay ang pagpapatawad. Hawak mo pa rin ang boundaries mo sa buong path, at ikaw ang magpapasya kung gagawin mo ito at kailan. Mga limang minuto lang ang bawat araw, na may opening line, isang idea, isang practice na gagawin mo sa pag-tap at isang mission para mamaya. Minamarkahan ng daily check-in ang mga araw na pinili mo ang kapayapaan, at hindi bumababa ang total na iyon. Walang nare-reset kapag na-miss mo ang isang araw o nahirapan ka, at sa phone mo lang naka-save ang mga sagot mo.',
  ],
  marker: {
    ask: 'Pinili mo ba ang kapayapaan ngayon?',
    yes: 'Pinili ko ang kapayapaan ngayon',
    hard: 'Naapektuhan ako ngayon',
    yesReply:
      'Bilang iyan, kahit masakit pa. Hindi mo pinatulan ang sama ng loob ngayon, walang replay at walang pagganti. Nag-a-add up ang mga ganitong araw.',
    hardReply:
      'Salamat sa pagsabi. Ano ang nag-trigger ngayon? Subukan ang breathing tool nang dalawang minuto, tapos gumawa ng isang mabait na bagay para sa sarili mo. Hindi bababa ang total mo, at puwede kang pumili ulit bukas.',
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
      opener:
        'Kahit nasa malayo na ang nanakit sa iyo, o matagal nang wala sa buhay mo, puwede pa ring sumabay ang sakit sa biyahe mo papasok sa trabaho o school tuwing umaga. Ngayong araw, pipiliin mo ang sarili mong mga dahilan kung bakit gusto mong lumaya rito.',
      idea: [
        'Puwedeng sumunod sa iyo nang ilang taon ang isang lumang sakit. Nire-replay mo ito sa gabi, at sapat na ang may bumanggit ng isang pangalan sa hapunan para manigas ang panga mo. Nakakapagod dalhin iyan araw-araw.',
        'Tungkol ang path na ito sa pagbaba ng ilan dito, para sa sarili mo. Magsimula sa bakit. Sa masamang araw, mas madaling kapitan ang dahilang ikaw mismo ang pumili kaysa sa dahilang ibinigay lang ng iba.',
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
        'Isulat ang pinakamahalaga mong dahilan sa maliit na papel at iwan ito sa tabi ng unan mo.',
      carry:
        'Puwede mong gustuhin ang kapayapaan habang galit ka pa rin sa nangyari.',
    },
    {
      title: 'Ang hindi ibig sabihin ng pagpapatawad',
      opener:
        'Kapag may nagsabi sa iyong "Patawarin mo na, pamilya naman kayo," tumututol ba agad ang buong loob mo? Dito mo makikita kung ano ang hinihingi ng pagpapatawad sa path na ito, at kung ano ang hinding-hindi nito hinihingi.',
      idea: [
        'Dito, dalawang bagay ang ibig sabihin ng pagpapatawad. Hindi mo na hinahayaang ang sakit ang magpatakbo ng mga araw mo, at hindi mo na sinusubukang pagbayarin ang nanakit sa iyo. Hindi ito pag-excuse, paglimot, pagtitiwala ulit o pakikipagbati.',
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
          'Baka hindi pa nga nila malaman, at ikaw ang makakatulog ulit nang maayos.',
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
      opener:
        'Isang post lang nila sa feed mo habang nasa jeep ka pauwi, puwede nang sumikip ang dibdib mo hanggang gabi. Pagkatapos ng araw na ito, may listahan ka na ng mga sandaling kadalasang nagpapabalik sa sakit.',
      idea: [
        'Kadalasan, bumabalik ang lumang sakit sa parehong mga oras, gaya ng holidays o isang klase ng post. Iyan ang mga trigger mo. Katawan mo ang unang nagre-react, at galit ka na bago ka pa makapag-isip.',
        'Kapag kilala mo na ang madalas mong mga trigger, hindi ka na basta nabibigla. Puwede mong i-mute ang isang account bago mag-Pasko, o pagpasyahan na agad na uuwi ka nang maaga sa party.',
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
        'Sa susunod na bumalik ang sakit, sabihin nang mahina, "Trigger iyan," at huminga nang isang beses nang dahan-dahan.',
      carry: 'Itinuturo ng trigger kung nasaan pa ang sugat.',
    },
    {
      title: 'Pakalmahin muna ang katawan',
      opener:
        'Makita mo lang sila sa kabilang dulo ng venue sa debut ng pinsan mo, baka gusto mo nang ibuhos doon mismo ang lahat ng kinikimkim mo. Ang dalawang minutong paghinga na susubukan mo ngayon ang magbibigay sa iyo ng oras bago ka magsalita.',
      idea: [
        'Kapag bumalik ang lumang sakit, kumikilos ang katawan mo na parang may away. Bumibilis ang tibok ng puso mo at mahirap mag-isip nang diretso. Hindi magandang oras iyan para mag-reply kahit kanino.',
        'Huminga nang mas mahaba palabas kaysa papasok, nang mga dalawang minuto. Bumabagal ang tibok ng puso mo. Baka nandiyan pa rin ang galit pagkatapos, pero mas malinaw na sa iyo kung ano ang gagawin mo rito.',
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
      opener:
        'Ilang reunion at Noche Buena na ang nilaktawan mo, o maaga mong iniwan, dahil baka nandoon sila? Bibilangin mo ngayon kung ano na ang nawala sa iyo dahil sa sama ng loob na ito.',
      idea: [
        'Parang pinaparusahan ng sama ng loob ang kabila. Kadalasan, halos hindi nila ito ramdam. Ikaw ang gising sa gabi, at ikaw ang hindi pumupunta sa reunion.',
        'Kapag isinulat mo ang nawawala sa iyo, may malinaw kang dahilan para bitawan ito. Pumili ng isang gusto mong bawiin muna. Kadalasan, magandang simula ang tulog.',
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
        'Bawiin ngayong gabi ang isang bagay na kinuha ng sama ng loob, gaya ng maagang tulog o paglalaro ng cards kasama ang pamilya.',
      carry:
        'Mas malaki ang nawawala sa iyo dahil sa sama ng loob kaysa sa kanila.',
    },
    {
      title: 'Ang replay',
      opener:
        'Habang naghuhugas ka ng bigas o sumasagot ng email, puwedeng biglang mag-replay ang buong eksena, at dalawampung minuto na ang lumipas bago mo mapansin. Ang tool ngayong araw ang magbibigay sa iyo ng paraan para makalabas dito nang mas mabilis.',
      idea: [
        'Parang inaayos mo ang problema kapag nire-replay mo ang sakit. Kadalasan, binubuksan lang nito ulit ang sugat, at nagsisimula ulit ang galit. Rumination ang tawag dito.',
        'Subukang lagyan ang replay ng "Napapansin kong iniisip ko na..." sa unahan. Nagiging isip na lang ito na dumadaan, imbes na bagay na nangyayari sa iyo ngayon mismo. Tapos bumalik sa ginagawa ng mga kamay mo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Subukan ang unhook tool gamit ang eksenang pinakamadalas mag-replay.',
      },
      mission:
        'Kapag nagsimula ang replay, lagyan ito ng "Napapansin kong iniisip ko na..." sa unahan, tapos bumalik sa ginagawa mo.',
      carry: 'Alaala lang ang replay. Hindi ito nangyayari sa iyo ngayon.',
    },
    {
      title: 'Pangalanan ang sakit',
      opener:
        'Kung may magtanong kung ano ang pinakamasakit, magsisimula ka ba sa ginawa nila, o sa kinuha nito sa iyo? Ngayong araw, papangalanan mo nang diretso kung ano mismo ang nasira.',
      idea: [
        'Mahirap bitawan ang sakit na hindi mo pa napapangalanan. Masyadong malabo ang "Nasaktan ako." Mas magagamit mo ang "Ipinahiya nila ako sa harap ng buong pamilya."',
        'Kapag sinabi mo ito nang diretso, kadalasan nababawasan ang kirot, at nakikita mo kung ano ang kailangang alagaan. Totoo ang nangyari, at hindi ikaw kailanman ang dapat sisihin sa pananakit sa iyo.',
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
        'Magsulat ng isang tapat na pangungusap tungkol sa pinakamasakit, at itago ito kung saan ikaw lang ang titingin.',
      carry:
        'Sabihin kung ano mismo ang masakit. Mas mahirap bitawan ang sakit na malabo.',
    },
    {
      title: 'Ang boundaries mo',
      opener:
        'Sa maraming pamilya, umaabot din sa group chat ang lumang away, kasama ang isang tita na nagtatanong kung ano ang say mo. Pagpasyahan mo na ngayon kung ano ang gagawin mo at hindi mo gagawin kapag nangyari iyon.',
      idea: [
        'Ang boundary ay desisyon tungkol sa gagawin mo, gaya ng pag-alis sa chat kapag napag-usapan na naman ang lumang away. Nakasalalay ito sa kilos mo, kaya gumagana ito makisama man ang kabila o hindi.',
        'Sabihin ito minsan, sa isang kalmadong pangungusap, tapos panindigan. Nag-iimbita ng away ang mahahabang paliwanag. Puwede kang magpatawad at magkaroon pa rin ng boundaries sa kanila.',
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
        'I-mute ang isang chat o account na laging nagpapabalik sa sakit, at hayaan itong naka-mute nang isang linggo.',
      carry: 'Puwede kang magpatawad at umalis pa rin sa group chat.',
    },
    {
      title: 'Kung nangyayari pa rin ito',
      opener:
        'May mga sakit na matagal nang tapos, at may mga nangyayari pa rin tuwing magkasama kayo sa iisang bahay. Aalamin mo ngayon kung alin ang sa iyo, at kung ano ang ibig sabihin nito para sa kaligtasan mo.',
      idea: [
        'Bago ka magsimulang magpatawad, tanungin muna kung tapos na ba ang pananakit. Magkaiba ang kailangan ng sakit na tapos na at ng sakit na nangyayari pa.',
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
        'Una ang kaligtasan mo. Puwedeng maghintay ang pagpapatawad kahit gaano katagal.',
    },
    {
      title: 'Ang side nila, nang hindi sila ine-excuse',
      opener:
        'Ano kaya ang pinagdadaanan nila noong taong nangyari iyon? Susubukan mong hulaan ito ngayon nang maingat, at kasingmali pa rin ng dati ang ginawa nila.',
      idea: [
        'Tungkol ang step na ito sa paghula kung ano ang pinagdadaanan ng kabila noon. Kapag nagluluksa o gipit ang tao, nakakapagsalita siya ng mga bagay na hindi niya sasabihin sa normal na araw.',
        'Hindi ito excuse. Puwede mong maintindihan kung bakit may ginawa ang isang tao at sabihin pa rin na mali iyon. Kadalasan, lumalamig nang kaunti ang galit kapag nakikita mo na ulit siyang tao.',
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
          'Kapag nagluluksa ang tao, madalas niyang nabubuntunan ang pinakamalapit sa kanya. Naipapaliwanag nito ang timing, at totoo pa rin ang sakit na idinulot nito sa iyo.',
          'Kapag gipit, naiipit ang tao at kumakapit sa kung anong natitira, at deserve mo pa ring tratuhin nang patas.',
          'Baka may ibang kamag-anak na nagtutulak sa kanila. Sa bibig pa rin nila galing ang mga salita.',
          'Madalas ipinapasa ng tao ang sakit na dala nila, at naipapaliwanag nito ang nangyari nang hindi ito nagiging okay.',
          'Napakahirap mag-sorry ng ibang tao dahil sa pride, kaya huwag nang hintayin ang sorry nila bago mo ayusin ang sarili mong kapayapaan.',
          'May mga taong hindi nakikita ang pinsalang ginagawa nila. Mahalaga ang sakit mo, makita man nila o hindi.',
          'Baka hindi mo malaman kailanman, at puwede ka pa ring mag-iwan ng puwang para sa dahilang hindi mo nakikita.',
        ],
      },
      mission:
        'Magsulat ng dalawang pangungusap, isa tungkol sa posibleng pinagdadaanan nila at isa tungkol sa masakit pa rin sa iyo.',
      carry:
        'Puwede mong maintindihan kung bakit at sabihin pa ring mali iyon.',
    },
    {
      title: 'Noong ikaw ang pinatawad',
      opener:
        'Noong nag-aaral ka pa, o sa dati mong trabaho, malamang may taong nagpatawad sa iyo sa isang nasabi o nagawa mo. Hanapin mo ang alaalang iyon ngayon, at kung ano ang pakiramdam na ikaw ang nasa kabilang side.',
      idea: [
        'Alalahanin ang isang pagkakataong may nagpalampas ng isang bagay para sa iyo, gaya ng pangakong hindi mo tinupad o masakit na salitang nasabi mo. Subukang alalahanin ang araw na sinabi nilang okay na kayo.',
        'Hindi ka agad magpapatawad dahil lang naalala mo ito. Pero naaalala mong napunta ka na rin sa kabilang side, at mas mahirap nang makita ang kabila bilang puro masama.',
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
        'Pasalamatan ang isang taong minsang nagpatawad sa iyo, kahit sa text lang.',
      carry: 'May taong minsang nagpalampas ng isang bagay para sa iyo.',
    },
    {
      title: 'Magpasya',
      opener:
        'Kung hihintayin mong maging handa kang magpatawad, puwedeng abutin iyon ng ilang taon. Ang desisyong gagawin mo ngayon, puwede mong gawin kahit galit ka pa, at mamarkahan mo ang petsa.',
      idea: [
        'Kadalasan, dalawang parte ang pagpapatawad. Una ang desisyong tumigil sa pagganti, paghihiganti man iyon o pananahimik para parusahan sila. Kaya mong gawin ang desisyong iyan ngayon, kahit galit ka pa.',
        'Mas matagal dumating ang pakiramdam, minsan ilang buwan pa. Kapag bumalik ang galit, babalikan mo ang desisyong nagawa mo na, imbes na magsimula ulit sa zero.',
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
        'Magdikit ng note na "Pinili ko ang kapayapaan" kung saan ka unang tumitingin pagkagising.',
      carry:
        'Magpasya muna. Puwedeng abutin ng ilang buwan bago humabol ang pakiramdam.',
    },
    {
      title: 'Ang sulat na hindi ipapadala',
      opener:
        'Malamang may speech kang ilang taon nang pinapraktis sa isip, habang naliligo o nasa tricycle pauwi, para sa araw na masasabi mo na ang lahat. Ngayon, isusulat mo na ito sa papel, ilang linya na ikaw lang ang babasa.',
      idea: [
        'Sa sulat na hindi mo ipapadala, masasabi mo ang lahat nang walang sasagot pabalik. Nakakatulong sa maraming tao ang ganitong pagsusulat para mas malinaw silang makapag-isip tungkol sa sakit.',
        'Sapat na ang apat na linya: ano ang nangyari, paano ka nasaktan, ano ang gusto mo sanang sinabi nila, at ano ang binibitawan mo. Pagkatapos, itago o punitin, ikaw ang bahala.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Piliin ang mga gagawin mo ngayon. Puwede mo rin itong sabihin nang malakas.',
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
        'Pagkatapos ng sulat, gumawa ng isang bagay na nakakakalma, gaya ng mainit na shower o maagang tulog.',
      carry: 'Isulat mo lahat. Ibang desisyon pa kung may ipapadala ka.',
    },
    {
      title: 'Mga salita para kapag bumalik ang sakit',
      opener:
        'Kapag bumalik ang sakit sa gitna ng party o sa gabi bago matulog, kadalasan lalo lang itong pinapalala ng mga salitang umiikot sa isip mo. Ngayong araw, pipili ka ng ilang maiikling linya na sarili mo, para iyon ang sabihin mo sa sarili.',
      idea: [
        'Kapag bumubuhos ang galit, walang matinong salitang pumapasok sa isip. Kaya pumili na ngayon ng ilang maiikling linya habang kalmado ka, para may handa ka kapag may pinsang bumulong ng tsismis.',
        'Normal ang pagbalik ng sakit pagkatapos ng ilang magagandang linggo. May tumama lang sa sugat, at buo pa rin ang desisyon mo.',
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
          'Bumalik lang ang sakit, at buo ang desisyon ko.',
          'Puwede ko itong sagutin mamaya, o hindi na kailanman.',
        ],
      },
      mission:
        'Kopyahin ang paborito mong linya sa maliit na card at itago sa wallet o bag mo.',
      carry: 'Hindi binubura ng isang masamang araw ang desisyon mo.',
    },
    {
      title: 'Itabi ang scorecard',
      opener:
        'May patamang post ka na bang nabuo sa isip mo, walang pangalan pero gets agad ng bawat tita? Ngayon, mahuhuli mo ang paraan ng pagganti na pinakamadalas mong gawin.',
      idea: [
        'Kadalasan, tahimik ang pagganti, gaya ng patamang post o silent treatment. Parang patas ito nang mga isang minuto. Pagkatapos, tuloy lang ang away, at ikaw ang kailangang magpatuloy nito.',
        'Piliin ang pinakamadalas mong gawin. Kapag nahuli mo ang sarili, may swap ka nang handa.',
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
          'Sa post, nakakasali ang bawat kamag-anak at nagiging public ang away. Isulat na lang ito sa papel, tapos itapon.',
          'Kapag inililista mo ang mga mali nila, paulit-ulit mong binabalikan ang sakit, kaya sabihin sa isang taong pinagkakatiwalaan mo ang nararamdaman mo, imbes na ang ginawa nila.',
          'Pati ikaw, tense kapag nananahimik ka para parusahan sila. Kung kailangan mo ng distansya, sabihin minsan, nang kalmado: "Kailangan ko muna ng space."',
          'Kapag hinihiling mong malasin sila, nasa isip mo sila buong araw. Ilaan ang oras na iyan sa sarili mong bagay.',
          'Hindi kailanman nagiging patas ang score. Kapag nahuli mo ang sarili mong nagbibilang, huminga nang dahan-dahan palabas at bitawan iyon.',
          'Nahihila ng parinig sa group chat ang buong pamilya, kaya i-type ito sa notes mo, maghintay ng isang araw, tapos i-delete.',
        ],
      },
      mission:
        'Laktawan ngayong araw ang nakasanayan mong paraan ng pagganti, at gamitin ang oras na iyon sa isang bagay na gusto mo.',
      carry: 'Pinapahaba ng pagganti ang away. Kaya mong tigilan ang parte mo.',
    },
    {
      title: 'Hayaang bumitaw ang katawan',
      opener:
        'Tingnan mo ang mga balikat mo ngayon. Kung halos abot-tenga na ang mga ito, diyan pala nakatambay ang sama ng loob mo. Pumili ng isang paraan para lumuwag ito ngayong araw.',
      idea: [
        'Kadalasan, lumalabas sa katawan ang matagal na sama ng loob, gaya ng masikip na panga o sikmurang laging nakabuhol. Hindi iyan maaayos ng mas matinding pag-iisip.',
        'Mas nakakatulong ang paggalaw. Nabibigyan ng labasan ang tensyon ng labinlimang minutong lakad o pag-stretch ng balikat, at kasama rin ang pag-iyak kung dumating ito.',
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
        'Bago matulog, iluwag ang panga mo at huminga nang dahan-dahan nang limang beses.',
      carry: 'Dinadala rin ito ng panga at balikat mo.',
    },
    {
      title: 'Kausapin sila, o hindi?',
      opener:
        'Tuwing malapit na ang isang family birthday o ang Pasko, bumabalik na naman ang lumang tanong. Gusto mo pa ba silang makasama sa buhay mo, at sa paanong paraan? Bubuuin mo ngayon ang sarili mong sagot, anuman ang isipin ng mga tita.',
      idea: [
        'Magkaibang desisyon ang pagpapatawad at ang pakikipag-ayos ulit. Maraming nagpapatawad at hindi na nakikipag-usap kailanman. May iba namang kuntento na sa magalang na hello sa mga family event.',
        'Isipin kung ano ang gusto mo at kung ano ang ligtas. Kung hindi ligtas na kausapin sila, tama ang lumayo. Anuman ang piliin mo ngayon, puwede mo itong baguhin mamaya.',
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
          'Kung ganoon, iwan muna ang tanong at ituloy ang pag-aalaga sa sarili mong kapayapaan. Nandiyan pa rin ito sa susunod na buwan.',
          'Una ang kaligtasan mo, kaya lumayo sa kanila at kumausap ng taong pinagkakatiwalaan mo, ng counselor o ng pulis, at tawagan ang crisis line sa page na ito kung kailangan mo ng tulong ngayon.',
        ],
      },
      mission:
        'Sa isang pangungusap, sabihin sa taong pinagkakatiwalaan mo kung ano ang gusto mo sa taong ito sa ngayon.',
      carry:
        'Magkaibang desisyon ang pagpapatawad sa kanila at ang pakikipagkita ulit.',
    },
    {
      title: 'Kung ikaw ang lalapit',
      opener:
        'Puwedeng ilang araw na nakatengga sa drafts ang unang message pagkatapos ng matagal na hindi pag-uusap, habang paulit-ulit mong pinapalitan ang isang salita. Pag-iisipan mo ngayon kung ano ang ipapadala, kung meron man, at paano mo aalagaan ang sarili mo, sumagot man sila o hindi.',
      idea: [
        'Kung magpapasya kang lumapit, magsimula sa maikling bati. Huwag nang isama ang lumang away at anumang paghingi ng sorry. Ang simpleng hello ang may pinakamagandang tsansang maging maayos.',
        'Isulat ito, maghintay ng isang araw, at basahin ulit kapag kalmado ka na. Bago mo ipadala, isipin kung paano mo ito haharapin kung walang sumagot.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Pumili ng isang gagawin ngayon, tapos i-tick kapag tapos na.',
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
      carry: 'Ipadala ito para sa sarili mo. Nasa kanila na kung sasagot sila.',
    },
    {
      title: 'Sino ang tumutulong sa paghilom mo',
      opener:
        'Sino sa buhay mo ang puwede mong tawagan nang alas-diyes ng gabi nang hindi na ikinukuwento ang buong history? Pangalanan mo sila ngayon, kahit maikli ang listahan.',
      idea: [
        'Kapag mag-isa kang nagre-replay sa gabi, kadalasan lumalaki ang sakit. Pumili ng isa o dalawang taong nagpapakalma sa iyo imbes na nanggagatong, gaya ng kaibigang nakikinig o counselor.',
        'Kapag bumalik ang sakit, tawagan ang isa sa kanila bago pa umandar ang replay. Kapag sinabi mo ito nang malakas sa taong walang kinakampihan, kadalasan lumiliit ito.',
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
        'Tawagan ang isang tao mula sa listahan mo at sabihin nang tapat kung kumusta ang linggo mo.',
      carry:
        'Tumawag sa isang tao bago magsimula ang replay, hindi pagkatapos.',
    },
    {
      title: 'Ang mga susunod mong hakbang',
      opener:
        'Hindi titigil ang mga family gathering pagkatapos ng 21 araw na ito, at hindi rin titigil ang mga sandaling nanggagatong. Ngayong araw, pipiliin mo kung ano ang ipagpapatuloy mo pagkatapos ng path.',
      idea: [
        'Babalik-balik ang galit, kadalasan tuwing holidays o kapag may nanggatong. Tuwing mangyayari iyon, pipiliin mo ulit ang pinili mo dati. Para sa karamihan, dumadali ito, pero hindi pantay ang pag-usad.',
        'Pumili ng mga hakbang na talagang gagawin mo kahit sa ordinaryong Martes. Sapat na ang isa o dalawa.',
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
        'Pumili ng isang hakbang mula sa listahan mo at gawin ito bago matulog.',
      carry:
        'Pumili ng mga hakbang na kaya mong gawin kahit busy ang linggo mo.',
    },
    {
      title: 'Ang plano mo',
      opener:
        'Sa susunod na mabanggit ang pangalan nila sa Sunday lunch kina Lola, makakatulong kung may plano kang mabubuksan sa loob ng isang minuto. Ngayong araw, makukuha mo iyon, gawa sa sarili mong mga pinili.',
      idea: [
        'Nasa ibaba ang lahat ng pinili mo sa tatlong linggong ito, mula sa mga dahilan mo noong unang araw hanggang sa mga taong tatawagan mo.',
        'Babalik pa rin ang lumang sakit sa mga hindi inaasahang oras, sa isang family party o kapag may bumanggit ng pangalan. Kapag nangyari iyon, buksan ito at gamitin ang parteng kailangan mo. Baka hindi kailanman mag-sorry ang kabila. Walang parte ng planong ito na nakasalalay sa kanila.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Ito ang planong binuo mo. Buksan ulit ito sa susunod na bumalik ang lumang sakit.',
      },
      mission:
        'I-screenshot ang plano mo, o kopyahin ang pinakakailangan mong parte sa card sa wallet mo.',
      carry:
        'Baka hindi sila kailanman mag-sorry. Puwede mo pa ring mabawi ang tulog mo.',
    },
  ],
};
