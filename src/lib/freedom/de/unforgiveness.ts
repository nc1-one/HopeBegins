import type { FreedomPathContent } from '../types';

export const UNFORGIVENESS_DE: FreedomPathContent = {
  slug: 'unforgiveness',
  metaTitle: 'Vergeben und loslassen: 21-Tage-Programm | HopeBegins',
  metaDescription:
    'Ein kostenloses 21-Tage-Programm, um eine alte Verletzung loszulassen. Wut abkühlen, Grenzen setzen und Frieden finden, egal, was der andere tut.',
  keywords: [
    'jemandem vergeben',
    'groll loslassen',
    'vergeben lernen',
    'wie kann ich vergeben',
    'den eltern vergeben',
    'wut und groll loswerden',
    'vergeben ohne versöhnung',
    'nicht mehr nachtragend sein',
  ],
  intro: [
    'Dieses Programm ist für dich, wenn dir eine alte Verletzung nachgeht, etwa ein Familienstreit oder Worte, die Jahre später noch wehtun. In 21 Tagen übst du, die Wut abzukühlen, wenn sie hochkocht, und du lernst, es dem anderen Menschen nicht mehr heimzuzahlen. Vergeben heißt hier, den Groll für deinen eigenen Frieden abzulegen. Es heißt nie, dass es okay war, dass du vergisst, wieder vertraust oder dich versöhnst.',
    'Wenn dich jemand immer noch verletzt, geht deine Sicherheit vor, und das Vergeben kann warten. Deine Grenzen behältst du die ganze Zeit, und du entscheidest, ob und wann. Jeder Tag dauert etwa fünf Minuten, mit ein paar Zeilen zum Einstieg, einem Gedanken, einer Übung zum Antippen und einer Mission für später. Ein täglicher Check-in markiert die Tage, an denen du dich für Frieden entschieden hast, und die Gesamtzahl wird nie kleiner. Ein verpasster oder schwerer Tag setzt nichts zurück, und deine Antworten bleiben auf diesem Handy.',
  ],
  marker: {
    ask: 'Heute für deinen Frieden entschieden?',
    yes: 'Ich habe mich heute für Frieden entschieden',
    hard: 'Heute hat es mich erwischt',
    yesReply:
      'Das zählt, auch wenn es noch wehgetan hat. Du hast den Groll heute ruhen lassen, ohne Kopfkino und ohne es jemandem heimzuzahlen. Solche Tage summieren sich.',
    hardReply:
      'Danke, dass du es sagst. Was hat es heute ausgelöst? Probier zwei Minuten mit der Atemübung und tu dann etwas Gutes für dich. Deine Gesamtzahl bleibt, wo sie ist, und morgen kannst du neu wählen.',
    count: {
      one: '{n} Tag für deinen Frieden',
      many: '{n} Tage für deinen Frieden',
    },
  },
  sos: {
    label: 'Alte Wunde reißt auf?',
    note: 'Zwei Minuten, um runterzukommen',
    tool: 'breathe',
  },
  wins: {
    one: '{n} Mal wieder runtergekommen',
    many: '{n} Mal wieder runtergekommen',
  },
  kit: {
    reasons: 'Warum ich das mache',
    flares: 'Wann es hochkocht',
    costs: 'Was es mich kostet, das zu tragen',
    boundaries: 'Meine Grenzen',
    words: 'Was ich mir sage',
    people: 'Wer mir beim Heilen hilft',
    steps: 'Meine nächsten Schritte',
  },
  help: {
    title: 'Wann du mehr Hilfe brauchst',
    text: [
      'Manche Verletzungen brauchen mehr Hilfe, als ein Handy geben kann. Sprich mit einer Therapeutin oder einem Therapeuten oder mit deiner Hausarztpraxis, wenn Missbrauch oder ein Trauma im Spiel war, wenn Wut oder gedrückte Stimmung schon Wochen anhalten oder wenn es deinen Schlaf, deine Arbeit oder deinen Umgang mit anderen beeinträchtigt.',
      'Psychotherapie hilft bei Vergebung und Wut. Eine gute Therapeutin oder ein guter Therapeut hört zu, ohne zu urteilen, und hilft dir, in deinem Tempo zu heilen, ob ihr euch je versöhnt oder nicht.',
      'Wenn dich jemand immer noch verletzt, geht deine Sicherheit vor: Erzähl es jemandem, dem du vertraust, einer Therapeutin oder einem Therapeuten oder der Polizei. Wenn du Gedanken hast, dir das Leben zu nehmen, ruf jetzt die TelefonSeelsorge oder eine Krisenhotline an. Sofort mit jemandem zu sprechen, kann dir durch die nächste Stunde helfen.',
    ],
  },
  days: [
    {
      title: 'Was du mit dir trägst',
      opener:
        'Der Mensch, der dich verletzt hat, ist vielleicht weit weg oder längst raus aus deinem Leben, und trotzdem fährt die Verletzung jeden Morgen mit dir in der U-Bahn zur Arbeit oder zur Uni. Heute suchst du dir deine eigenen Gründe aus, warum du davon frei sein willst.',
      idea: [
        'Eine alte Verletzung kann dir jahrelang nachgehen. Nachts spielst du sie wieder ab, und es reicht, dass beim Abendessen ein Name fällt, damit sich dein Kiefer verspannt. Das jeden Tag mit dir herumzutragen, macht müde.',
        'In diesem Programm geht es darum, einiges davon abzulegen, für dich selbst. Fang mit dem Warum an. An einem schlechten Tag hältst du dich leichter an einem Grund fest, den du selbst gewählt hast, als an einem, den dir jemand vorgegeben hat.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Warum willst du davon frei sein? Tippe alles an, was dir wichtig ist.',
        options: [
          'Durchschlafen',
          'Wieder Frieden spüren',
          'Geduldiger mit meiner Familie sein',
          'Auf meine Gesundheit achten',
          'Es nicht mehr im Kopf abspielen',
          'Wieder ich selbst sein',
          'Familienfeste wieder genießen',
          'Meine Kraft in das stecken, was zählt',
        ],
      },
      mission:
        'Schreib deinen wichtigsten Grund auf einen Zettel und leg ihn neben dein Kopfkissen.',
      carry:
        'Du kannst dir Frieden wünschen und trotzdem wütend sein über das, was passiert ist.',
    },
    {
      title: 'Was Vergeben nicht heißt',
      opener:
        'Wenn dir jemand sagt: „Vergib einfach und hak es ab, ist doch Familie“, sträubt sich dann alles in dir? Hier steht, was Vergeben in diesem Programm von dir verlangt und was es nie verlangt.',
      idea: [
        'Vergeben heißt in diesem Programm zwei Dinge. Du lässt die Verletzung nicht mehr über deine Tage bestimmen, und du hörst auf, es dem anderen Menschen heimzahlen zu wollen. Es heißt nicht, ihn zu entschuldigen, zu vergessen, ihm wieder zu vertrauen oder dich zu versöhnen.',
        'Du kannst vergeben und deine Grenzen behalten. Wenn dich jemand immer noch verletzt, geht deine Sicherheit vor, und das Vergeben kann warten. Dass du verletzt wurdest, war nie deine Schuld, und du entscheidest, ob und wann.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Welche Angst kommt hoch, wenn du „vergeben“ hörst? Tippe eine an und lies eine Antwort.',
        options: [
          'Es heißt, es war okay',
          'Es heißt, ich vertraue wieder',
          'Es heißt, zu vergessen',
          'Es heißt, ich lasse die Person wieder rein',
          'Es heißt, die Person gewinnt',
          'Es heißt, ich darf nicht wütend sein',
        ],
        replies: [
          'Vergeben sagt klar, dass es falsch war und wehgetan hat. Danach entscheidest du, dass es dein Leben nicht mehr bestimmen soll.',
          'Vertrauen wächst langsam wieder, durch das, was jemand tut. Vergeben kannst du mit oder ohne Vertrauen.',
          'Du wirst dich wahrscheinlich immer erinnern. Vergeben ändert, wie sehr die Erinnerung sticht und wie oft sie dich überrollt.',
          'Du entscheidest, wer dir nahekommt, und du kannst jemandem auch aus der Ferne vergeben.',
          'Vielleicht erfährt die Person nie davon. Deine Nächte bekommst trotzdem du zurück.',
          'Wut ist ein normales Signal, dass etwas falsch war. Du kannst sie spüren und trotzdem wählen, was du mit ihr machst.',
        ],
      },
      mission:
        'Sag dir heute auf dem Heimweg einmal: „Ich vergebe für meinen Frieden, und ich bestimme, wann.“',
      carry:
        'Vergeben ist für deinen Frieden. Es macht nie okay, was passiert ist.',
    },
    {
      title: 'Wenn es hochkocht',
      opener:
        'Ein einziger Post dieser Person in deinem Feed, auf der Heimfahrt in der S-Bahn, kann dir für den ganzen Abend die Brust eng machen. Am Ende von heute hast du eine Liste der Momente, in denen es meistens losgeht.',
      idea: [
        'Alte Verletzungen kochen oft zu denselben Zeiten hoch, etwa an Feiertagen oder bei einer bestimmten Art von Post. Das sind deine Auslöser. Dein Körper reagiert zuerst, und die Wut ist da, bevor du einen einzigen Gedanken hattest.',
        'Wenn du deine üblichen Auslöser kennst, erwischen sie dich nicht mehr kalt. Du kannst einen Account vor Weihnachten stummschalten oder vorher beschließen, eine Feier früher zu verlassen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'flares',
        prompt:
          'Wann kocht die Verletzung meistens hoch? Tippe alles an, was passt.',
        options: [
          'Wenn ich Posts von der Person sehe',
          'Familienfeste',
          'Feiertage und Jahrestage',
          'Allein in der Nacht',
          'Wenn jemand die Person erwähnt',
          'Wenn es um Geld geht',
          'Ein bestimmter Ort oder ein Lied',
          'Wenn ich müde oder gestresst bin',
        ],
      },
      mission:
        'Wenn es das nächste Mal hochkocht, sag leise: „Das ist ein Auslöser“, und atme einmal langsam.',
      carry: 'Wenn es hochkocht, zeigt dir das, wo die Wunde noch ist.',
    },
    {
      title: 'Erst den Körper beruhigen',
      opener:
        'Wenn du die Person auf der Hochzeit eines Cousins quer durch den Raum siehst, willst du vielleicht sofort alles sagen, was du so lange runtergeschluckt hast. Die zwei Minuten Atmen, die du heute übst, verschaffen dir Zeit, bevor du redest.',
      idea: [
        'Wenn eine alte Verletzung hochkocht, verhält sich dein Körper, als stünde ein Kampf bevor. Dein Herz rast, und klar denken fällt schwer. Das ist ein schlechter Moment, um auf irgendetwas zu antworten.',
        'Atme länger aus als ein, etwa zwei Minuten lang. Das bremst deinen Herzschlag. Die Wut ist danach vielleicht noch da, und du siehst klarer, was du mit ihr machen willst.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Probier jetzt zwei Minuten langsames Atmen, damit es sitzt, wenn es das nächste Mal hochkocht.',
      },
      mission:
        'Wenn heute Wut hochkommt, atme zwei Minuten langsam, bevor du etwas sagst oder tippst.',
      carry: 'Erst den Körper beruhigen. Danach entscheiden.',
    },
    {
      title: 'Was es dich kostet',
      opener:
        'Wie viele Familienfeste und Weihnachtsessen hast du ausgelassen oder früh verlassen, weil die Person da sein könnte? Heute rechnest du zusammen, was dich dieser Groll bisher gekostet hat.',
      idea: [
        'Groll fühlt sich an, als würde er den anderen bestrafen. Meistens merkt der davon kaum etwas. Wach liegen und Familienfeste verpassen tust am Ende du.',
        'Wenn du aufschreibst, was es dich kostet, hast du einen klaren Grund, den Groll abzulegen. Such dir eine Sache aus, die du dir zuerst zurückholst. Schlaf ist oft ein guter Anfang.',
      ],
      practice: {
        kind: 'pick',
        kit: 'costs',
        prompt:
          'Was hat es dich gekostet, das zu tragen? Tippe alles an, was stimmt.',
        options: [
          'Schlaf',
          'Meinen inneren Frieden',
          'Geduld mit den Menschen, die ich liebe',
          'Stunden, in denen ich es wieder abspiele',
          'Familienfeste, die ich auslasse',
          'Anspannung in meinem Körper',
          'Meine Gesundheit',
          'Kraft für Arbeit und Zuhause',
          'Spaß, den ich früher hatte',
        ],
      },
      mission:
        'Hol dir heute Abend eine Sache zurück, die dir der Groll genommen hat, etwa früh ins Bett gehen oder eine Runde Karten mit der Familie.',
      carry: 'Der Groll kostet dich mehr als die andere Person.',
    },
    {
      title: 'Das Kopfkino',
      opener:
        'Mitten beim Kartoffelschälen oder beim Beantworten einer Mail kann die ganze Szene wieder anlaufen, und zwanzig Minuten vergehen, bevor du es merkst. Die Übung heute hilft dir, früher auszusteigen.',
      idea: [
        'Eine Verletzung im Kopf wieder abzuspielen, kann sich anfühlen, als würdest du sie verarbeiten. Meist reißt es die Wunde nur wieder auf, und die Wut fängt von vorne an. Das nennt man Grübeln.',
        'Es hilft, „Ich habe gerade den Gedanken:“ vor die Szene zu setzen. Dann ist sie ein Gedanke, den du hast, und nichts, was dir gerade passiert. Danach kehr zu dem zurück, was deine Hände gemacht haben.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Nimm Abstand von der Szene, die sich am häufigsten in deinem Kopf abspielt.',
      },
      mission:
        'Wenn das Kopfkino anfängt, setz „Ich habe gerade den Gedanken:“ davor und mach mit deiner Aufgabe weiter.',
      carry:
        'Was da abläuft, ist eine Erinnerung. Es passiert dir nicht gerade jetzt.',
    },
    {
      title: 'Benenn die Verletzung',
      opener:
        'Wenn dich jemand fragen würde, was am meisten wehgetan hat, würdest du mit dem anfangen, was die Person getan hat, oder mit dem, was es dir genommen hat? Heute benennst du in klaren Worten, was beschädigt wurde.',
      idea: [
        'Eine Verletzung, die du nicht benannt hast, lässt sich schwer loslassen. „Es hat wehgetan“ ist zu vage. „Ich wurde vor der ganzen Familie bloßgestellt“ gibt dir etwas, womit du arbeiten kannst.',
        'Es klar auszusprechen, nimmt oft etwas vom Stich, und es zeigt dir, was Pflege braucht. Was passiert ist, war echt, und dass du verletzt wurdest, war nie deine Schuld.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Was wurde verletzt? Tippe alles an, was stimmt.',
        options: [
          'Mein Vertrauen',
          'Mein guter Ruf',
          'Meine Sicherheit',
          'Meine Familie',
          'Geld oder Besitz',
          'Meine Kindheit',
          'Liebe, die ich erwartet habe',
          'Mein Gerechtigkeitssinn',
        ],
      },
      mission:
        'Schreib einen ehrlichen Satz darüber, was am meisten wehgetan hat, und leg ihn dorthin, wo nur du nachschaust.',
      carry:
        'Sag genau, was wehgetan hat. Eine vage Verletzung lässt sich schwerer ablegen.',
    },
    {
      title: 'Deine Grenzen',
      opener:
        'In vielen Familien landet der alte Streit früher oder später in der WhatsApp-Gruppe, und eine Tante fragt, was du dazu meinst. Entscheide jetzt, was du tust und was nicht, wenn das passiert.',
      idea: [
        'Eine Grenze ist eine Entscheidung darüber, was du tust, etwa den Chat zu verlassen, wenn der alte Streit hochkommt. Sie hängt von deinem Handeln ab, also funktioniert sie, ob die andere Person mitspielt oder nicht.',
        'Sag sie einmal in einem ruhigen Satz und handle dann danach. Lange Erklärungen laden zum Streiten ein. Du kannst jemandem vergeben und gleichzeitig Grenzen halten.',
      ],
      practice: {
        kind: 'pick',
        kit: 'boundaries',
        prompt:
          'Welche Grenzen würden deinen Frieden schützen? Tippe die an, die du halten willst.',
        options: [
          'Ich kann den Kontakt begrenzen',
          'Ich wähle, worüber wir reden',
          'Ich gehe, wenn es hitzig wird',
          'Ich halte es aus Gruppenchats raus',
          'Ich bitte Verwandte, keine Botschaften mehr zu überbringen',
          'Ich kann es ablehnen, Geld zu leihen',
          'Ich kann vorerst stummschalten oder entfolgen',
        ],
      },
      mission:
        'Schalte einen Chat oder Account stumm, der die Verletzung immer wieder aufreißt, und lass ihn eine Woche so.',
      carry:
        'Du kannst jemandem vergeben und trotzdem die WhatsApp-Gruppe verlassen.',
    },
    {
      title: 'Wenn es noch passiert',
      opener:
        'Manche Verletzungen sind seit Jahren vorbei, andere passieren jedes Mal, wenn du mit der Person unter einem Dach bist. Heute prüfst du, welche Art deine ist und was das für deine Sicherheit heißt.',
      idea: [
        'Bevor du am Vergeben arbeitest, frag dich, ob das Verletzende vorbei ist. Eine Verletzung aus der Vergangenheit und eine, die weitergeht, brauchen Unterschiedliches von dir.',
        'Wenn dich jemand immer noch verletzt oder du dich nicht sicher fühlst, geht deine Sicherheit vor, und das Vergeben kann warten. Sprich heute mit jemandem, dem du vertraust, mit einer Therapeutin oder einem Therapeuten oder mit der Polizei.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Passiert es noch?',
        options: [
          'Es ist vorbei',
          'Es passiert manchmal noch',
          'Ich sehe die Person oft',
          'In ihrer Nähe fühle ich mich nicht sicher',
        ],
        replies: [
          'Dann kannst du die alte Verletzung in deinem Tempo heilen lassen, von da aus, wo du jetzt sicher bist.',
          'Halte feste Grenzen, solange es weitergeht, und sprich mit jemandem, dem du vertraust, darüber, wie es aufhören kann.',
          'Plane kurze, ruhige Besuche, bei denen du jederzeit gehen kannst, und stütz dich jedes Mal auf deine Grenzen.',
          'Deine Sicherheit geht vor, und das Vergeben kann warten. Sprich heute mit jemandem, dem du vertraust, mit einer Therapeutin oder einem Therapeuten oder mit der Polizei, und ruf die Krisennummer auf dieser Seite an, wenn du jetzt Hilfe brauchst.',
        ],
      },
      mission:
        'Such dir einen ruhigen Satz zum Gehen aus, etwa „Ich muss jetzt los“, und sag ihn einmal laut.',
      carry:
        'Deine Sicherheit geht vor. Das Vergeben kann warten, so lange es nötig ist.',
    },
    {
      title: 'Die andere Seite, ohne Ausrede',
      opener:
        'Was war im Leben der anderen Person los, in dem Jahr, als es passiert ist? Heute stellst du eine vorsichtige Vermutung an, und was sie getan hat, bleibt genauso falsch, wie es war.',
      idea: [
        'In diesem Schritt geht es darum, zu vermuten, was damals bei der anderen Person los war. Trauer und Geldsorgen bringen Menschen dazu, Dinge zu sagen, die sie an einem normalen Tag nie sagen würden.',
        'Zu verstehen, warum, entschuldigt es nicht. Du kannst sehen, warum jemand etwas getan hat, und trotzdem sagen, dass es falsch war. Oft kühlt die Wut ein wenig ab, wenn die andere Person wieder wie ein Mensch aussieht.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Was könnte bei der Person los gewesen sein? Tippe eins an und lies eine Antwort.',
        options: [
          'Trauer',
          'Angst ums Geld',
          'Druck aus der Familie',
          'Eine eigene alte Verletzung',
          'Stolz',
          'Die Person hat nicht gesehen, wie sehr es wehtat',
          'Ich weiß es nicht',
        ],
        replies: [
          'Menschen in Trauer schlagen oft nach dem, der gerade am nächsten ist. Das kann den Zeitpunkt erklären, und deine Verletzung ist trotzdem echt.',
          'Wenn das Geld knapp ist, fühlen sich Menschen in die Ecke gedrängt und greifen nach dem, was übrig ist. Fair behandelt zu werden, hattest du trotzdem verdient.',
          'Vielleicht hat jemand anderes in der Familie Druck gemacht. Die Worte kamen trotzdem aus dem Mund dieser Person.',
          'Menschen geben oft die Verletzung weiter, die sie selbst tragen. Das erklärt es, ohne es okay zu machen.',
          'Stolz macht es manchen Menschen sehr schwer, sich zu entschuldigen. Warte also nicht auf eine Entschuldigung, bevor es dir besser gehen darf.',
          'Manche Menschen sehen den Schaden nie, den sie anrichten. Dein Schmerz zählt, ob sie ihn sehen oder nicht.',
          'Vielleicht erfährst du es nie, und du kannst trotzdem Raum lassen für einen Grund, den du nicht sehen kannst.',
        ],
      },
      mission:
        'Schreib zwei Sätze, einen darüber, was die Person vielleicht durchgemacht hat, und einen darüber, was dir noch wehtut.',
      carry:
        'Du kannst verstehen, warum, und trotzdem sagen, dass es falsch war.',
    },
    {
      title: 'Als dir vergeben wurde',
      opener:
        'Irgendwann in der Schule oder in einem alten Job hat dir wahrscheinlich jemand etwas vergeben, das du gesagt oder getan hast. Such heute nach dieser Erinnerung und danach, wie es sich auf dieser Seite angefühlt hat.',
      idea: [
        'Denk an ein Mal, als dir jemand etwas nachgesehen hat, etwa ein gebrochenes Versprechen oder etwas Hartes, das du gesagt hast. Versuch, dich an den Tag zu erinnern, an dem die Person dir sagte, es sei okay.',
        'Diese Erinnerung bringt dich nicht dazu, auf der Stelle zu vergeben. Sie erinnert dich daran, dass du schon auf der anderen Seite standest, und es fällt schwerer, die andere Person nur schlecht zu sehen.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Wann hat dir jemand etwas nachgesehen? Tippe alles an, was dir einfällt.',
        options: [
          'Ein hartes Wort von mir',
          'Ein gebrochenes Versprechen',
          'Ein Mal, als ich jemanden enttäuscht habe',
          'Ein Mal, als ich ausgerastet bin',
          'Ein Mal, als ich nicht da war',
          'Etwas, das ich hinter jemandes Rücken gesagt habe',
          'Schulden, die ich spät zurückgezahlt habe',
        ],
      },
      mission:
        'Bedank dich bei jemandem, der dir mal vergeben hat, auch wenn es nur eine Nachricht ist.',
      carry: 'Auch dir hat schon jemand etwas nachgesehen.',
    },
    {
      title: 'Entscheide dich',
      opener:
        'Wenn du wartest, bis du dich bereit fühlst zu vergeben, kann das Jahre dauern. Die Entscheidung, die heute vor dir liegt, kannst du treffen, während du noch wütend bist, und du hältst das Datum fest.',
      idea: [
        'Vergeben kommt meist in zwei Teilen. Der erste ist die Entscheidung, es der anderen Person nicht mehr heimzuzahlen, ob mit Rache oder mit Schweigen als Strafe. Diese Entscheidung kannst du heute treffen, auch wenn du noch wütend bist.',
        'Die Gefühle brauchen länger, manchmal Monate. Wenn die Wut zurückkommt, kehrst du zu der Entscheidung zurück, die du schon getroffen hast, und fängst nicht bei null an.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl eine Art, deine Entscheidung festzuhalten, und hak sie ab, wenn du sie gemacht hast.',
        options: [
          'Meine Entscheidung auf Papier schreiben',
          'Allein laut aussprechen, was ich entschieden habe',
          'Einem Menschen davon erzählen, dem ich vertraue',
          'Das heutige Datum im Handy speichern',
          'Darüber beten',
        ],
      },
      mission:
        'Kleb einen Zettel mit „Ich habe mich für Frieden entschieden“ dorthin, wo du morgens zuerst hinschaust.',
      carry:
        'Erst entscheiden. Die Gefühle brauchen manchmal Monate, um nachzukommen.',
    },
    {
      title: 'Der Brief, den du nicht abschickst',
      opener:
        'Wahrscheinlich gibt es eine Rede, die du seit Jahren probst, unter der Dusche oder auf dem Rad nach Hause, für den Tag, an dem du endlich alles sagen kannst. Heute kommt sie aufs Papier, ein paar Zeilen, die nur du liest.',
      idea: [
        'In einem Brief, den du nicht abschickst, kannst du alles sagen, und niemand widerspricht. Vielen Menschen hilft es, so über eine Verletzung zu schreiben, um klarer darüber nachzudenken.',
        'Vier Zeilen reichen: was passiert ist, wie es wehgetan hat, was die Person hätte sagen sollen und was du loslässt. Behalte ihn danach oder zerreiß ihn, wie es dir lieber ist.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl die Teile, die du heute machst. Laut aussprechen geht auch.',
        options: [
          'Eine Zeile darüber, was passiert ist',
          'Eine Zeile darüber, wie es wehgetan hat',
          'Aufschreiben, was die Person hätte sagen sollen',
          'Aufschreiben, was ich loslasse',
          'Den Brief stattdessen laut aussprechen',
          'An einem privaten Ort aufbewahren',
          'Zerreißen, wenn ich fertig bin',
        ],
      },
      mission:
        'Tu nach dem Brief etwas Beruhigendes, etwa eine warme Dusche nehmen oder früh ins Bett gehen.',
      carry:
        'Schreib alles auf. Ob du etwas abschickst, ist eine eigene Entscheidung.',
    },
    {
      title: 'Worte, wenn es hochkocht',
      opener:
        'Wenn es auf einer Feier oder spät in der Nacht hochkocht, machen die Sätze in deinem Kopf es meist schlimmer. Heute suchst du dir ein paar eigene kurze Sätze aus, die du dir stattdessen sagst.',
      idea: [
        'Wenn die Wut dich überflutet, fällt dir nichts Kluges ein. Such dir also jetzt ein paar kurze Sätze aus, solange du ruhig bist. Dann ist einer parat, wenn sich ein Cousin mit Klatsch zu dir rüberbeugt.',
        'Dass es nach ein paar guten Wochen wieder hochkocht, passiert oft. Jemand hat einen wunden Punkt getroffen, und deine Entscheidung steht trotzdem.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Welche Worte helfen, wenn es hochkocht? Tippe die an, die du behalten willst.',
        options: [
          'Das ist eine alte Wunde. Heute bin ich sicher.',
          'Ich kann wütend sein und trotzdem Frieden wählen.',
          'Erst runterkommen, später entscheiden.',
          'Ich zahle es nicht mehr heim.',
          'Was die Person sagt, bestimmt nicht, wer ich bin.',
          'Es kocht hoch, und meine Entscheidung steht.',
          'Ich kann später antworten oder gar nicht.',
        ],
      },
      mission:
        'Schreib deinen liebsten Satz auf ein Kärtchen und steck es ins Portemonnaie oder in die Tasche.',
      carry: 'Ein schlechter Tag macht deine Entscheidung nicht rückgängig.',
    },
    {
      title: 'Leg die Strichliste weg',
      opener:
        'Gibt es einen Post, den du im Kopf schon halb geschrieben hast, ohne Namen, den die ganze Verwandtschaft trotzdem verstehen würde? Heute erkennst du, wie du am ehesten versuchst, es heimzuzahlen.',
      idea: [
        'Heimzahlen läuft oft leise ab, etwa mit einem spitzen Post oder mit Schweigen. Ungefähr eine Minute lang fühlt es sich gerecht an. Danach hält es den Streit am Laufen, und die Arbeit damit hast du.',
        'Such dir die Art aus, die du am häufigsten machst. Wenn du dich dabei erwischst, hab etwas anderes parat.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Wobei erwischst du dich? Tippe eins an und sieh, was es kostet und was du stattdessen tun kannst.',
        options: [
          'Über die Person posten',
          'Anderen ihre Fehler erzählen',
          'Schweigen als Strafe',
          'Hoffen, dass die Person scheitert',
          'Eine Strichliste führen',
          'Sarkasmus im Gruppenchat',
        ],
        replies: [
          'Ein Post lässt alle Verwandten mitreden und trägt den Streit in die Öffentlichkeit. Schreib ihn stattdessen auf Papier und wirf ihn weg.',
          'Wenn du ihre Fehler aufzählst, durchlebst du die Verletzung immer wieder. Erzähl lieber einem Menschen, dem du vertraust, wie es dir geht, statt was die Person getan hat.',
          'Schweigen als Strafe hält auch dich angespannt. Wenn du Abstand brauchst, sag es einmal ruhig: „Ich brauche gerade etwas Abstand.“',
          'Wer jemandem Pech wünscht, hat ihn den ganzen Tag im Kopf. Steck diese Zeit lieber in etwas Eigenes.',
          'Die Rechnung geht nie auf. Wenn du dich beim Zählen erwischst, atme langsam aus und lass es fallen.',
          'Sarkasmus im Gruppenchat zieht die ganze Familie mit rein. Tipp ihn in deine Notizen, warte einen Tag und lösch ihn dann.',
        ],
      },
      mission:
        'Lass deine übliche Art des Heimzahlens heute weg und nutz die Zeit für etwas, das dir Freude macht.',
      carry:
        'Heimzahlen hält den Streit am Laufen. Deine Seite davon kannst du beenden.',
    },
    {
      title: 'Lass den Körper loslassen',
      opener:
        'Achte mal gerade auf deine Schultern. Wenn sie halb bis zu den Ohren hochgezogen sind, sitzt dort der Groll. Such dir heute eine Art aus, etwas davon abzuschütteln.',
      idea: [
        'Langer Groll zeigt sich meist im Körper, oft als verspannter Kiefer oder als Magen, der ständig verknotet ist. Mehr darüber nachzudenken, löst das nicht.',
        'Bewegung hilft mehr. Eine Viertelstunde Spazierengehen oder Schulterdehnen gibt der Anspannung einen Weg nach draußen, und Weinen zählt auch, wenn es kommt.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl heute eine Art, wie dein Körper loslassen kann, und hak sie ab, wenn du sie gemacht hast.',
        options: [
          '15 Minuten spazieren gehen',
          'Schultern und Kiefer dehnen',
          'Weinen, wenn es kommt',
          'Es aufschreiben und zerreißen',
          'Ein Zimmer fegen oder putzen',
          'Arme und Beine ausschütteln',
          'Zu einem lauten Lied tanzen',
        ],
      },
      mission:
        'Lass vor dem Schlafen den Kiefer locker und atme fünfmal langsam.',
      carry: 'Dein Kiefer und deine Schultern haben das auch mitgetragen.',
    },
    {
      title: 'Reden oder nicht?',
      opener:
        'Wenn ein Familiengeburtstag oder Weihnachten ansteht, kommt die alte Frage zurück. Willst du die Person wieder in deinem Leben haben, und wenn ja, wie? Heute findest du deine eigene Antwort, egal, was die Verwandtschaft denkt.',
      idea: [
        'Jemandem zu vergeben und wieder Kontakt aufzunehmen, sind zwei getrennte Entscheidungen. Viele vergeben und sprechen nie wieder miteinander. Andere belassen es bei einem höflichen Hallo auf Familienfesten.',
        'Überleg, was du willst und was sicher ist. Wenn Reden nicht sicher ist, ist Abstand die richtige Wahl. Was du jetzt wählst, kannst du später ändern.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Was willst du jetzt mit der Person?',
        options: [
          'Wieder Kontakt haben',
          'Einen kurzen, höflichen Frieden',
          'Vorerst Abstand',
          'Ich bin noch nicht bereit zu entscheiden',
          'Reden ist nicht sicher',
        ],
        replies: [
          'Geh langsam vor, fang mit etwas Kleinem an und lass Vertrauen durch das wachsen, was die Person mit der Zeit tut.',
          'Ein kurzer Gruß oder ein höfliches Hallo auf Familienfesten reicht, und es kann später mehr werden, wenn ihr beide das wollt.',
          'Abstand kann deinen Frieden schützen, während du heilst, und vergeben kannst du auch aus der Ferne.',
          'Dann lass die Frage erst mal liegen und arbeite an deinem eigenen Frieden. Sie ist nächsten Monat auch noch da.',
          'Deine Sicherheit geht vor. Halte dich von der Person fern, sprich mit jemandem, dem du vertraust, mit einer Therapeutin oder einem Therapeuten oder mit der Polizei, und ruf die Krisennummer auf dieser Seite an, wenn du jetzt Hilfe brauchst.',
        ],
      },
      mission:
        'Sag einem Menschen, dem du vertraust, in einem Satz, was du vorerst mit dieser Person willst.',
      carry: 'Vergeben und Wiedersehen sind zwei verschiedene Entscheidungen.',
    },
    {
      title: 'Wenn du dich meldest',
      opener:
        'Eine erste Nachricht nach langem Schweigen kann tagelang in den Entwürfen liegen, während du ein Wort hin und her änderst. Heute überlegst du, was du schickst, wenn überhaupt, und wie du gut für dich sorgst, egal, was zurückkommt.',
      idea: [
        'Wenn du dich entscheidest, dich zu melden, fang mit einem kurzen Gruß an. Lass den alten Streit weg und auch jede Bitte um eine Entschuldigung. Ein einfaches Hallo hat die besten Chancen, gut anzukommen.',
        'Schreib es, warte einen Tag und lies es noch mal, wenn du ruhig bist. Bevor du es abschickst, überleg, wie du damit umgehst, wenn gar keine Antwort kommt.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl eine Sache für heute und hak sie ab, wenn du sie gemacht hast.',
        options: [
          'Eine kurze Nachricht entwerfen und einen Tag warten',
          'Jemanden, dem ich vertraue, drüberlesen lassen',
          'Einen kurzen Gruß schicken',
          'Mich noch nicht melden und aufschreiben, warum',
          'Aufschreiben, was ich tue, wenn keine Antwort kommt',
        ],
      },
      mission:
        'Entscheide vor dem Schlafen, wie du gut für dich sorgst, falls keine Antwort kommt.',
      carry:
        'Schick es für dich. Ob eine Antwort kommt, liegt bei der anderen Person.',
    },
    {
      title: 'Wer dir beim Heilen hilft',
      opener:
        'Wen in deinem Leben kannst du um zehn Uhr abends anrufen, ohne erst die ganze Vorgeschichte zu erklären? Schreib diese Menschen heute auf, auch wenn die Liste kurz ist.',
      idea: [
        'Wer eine Verletzung nachts allein wieder abspielt, macht sie meist größer. Such dir ein oder zwei Menschen aus, die dich beruhigen, statt Öl ins Feuer zu gießen, etwa jemanden, der gut zuhört, oder eine Therapeutin oder einen Therapeuten.',
        'Wenn es hochkocht, ruf einen davon an, bevor das Kopfkino losgeht. Es jemandem laut zu erzählen, der keine Seite ergreift, lässt es meist schrumpfen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Wer hilft dir beim Heilen? Tippe alles an, was passt.',
        options: [
          'Eine enge Freundin oder ein enger Freund',
          'Ein Bruder oder eine Schwester',
          'Mama oder Papa',
          'Mein Partner oder meine Partnerin',
          'Eine Therapeutin oder ein Therapeut',
          'Ein Mentor oder eine Vertrauensperson',
          'Eine Selbsthilfegruppe',
          'Eine kostenlose Beratungsstelle am Telefon',
        ],
      },
      mission:
        'Ruf einen Menschen von deiner Liste an und erzähl ehrlich, wie diese Woche war.',
      carry: 'Ruf jemanden an, bevor das Kopfkino losgeht, nicht erst danach.',
    },
    {
      title: 'Deine nächsten Schritte',
      opener:
        'Familienfeste hören nach diesen 21 Tagen nicht auf, und die Momente, die alles wieder aufwühlen, auch nicht. Heute wählst du, was du weitermachst, wenn das Programm zu Ende ist.',
      idea: [
        'Die Wut kommt ab und zu zurück, meist um die Feiertage oder wenn jemand alles wieder aufwühlt. Jedes Mal triffst du dieselbe Wahl wie vorher. Für die meisten wird es leichter, wenn auch nicht in gerader Linie.',
        'Wähl nächste Schritte, die du an einem ganz normalen Dienstag wirklich machen würdest. Ein oder zwei reichen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'Was willst du weitermachen? Tippe deine nächsten Schritte an.',
        options: [
          'Runterkommen, wenn es hochkocht',
          'Meine Grenzen halten',
          'Mich jeden Morgen für Frieden entscheiden',
          'Mit einer Therapeutin oder einem Therapeuten reden',
          'Aufhören, es im Kopf zu proben',
          'Mich melden, wenn ich bereit bin',
          'Mich erinnern, wann mir vergeben wurde',
          'Mich aus Streit im Netz raushalten',
        ],
      },
      mission:
        'Such dir einen Schritt von deiner Liste aus und mach ihn vor dem Schlafengehen.',
      carry: 'Wähl Schritte, die du auch in einer vollen Woche durchhältst.',
    },
    {
      title: 'Dein Plan',
      opener:
        'Wenn beim Sonntagsessen bei Oma das nächste Mal der Name fällt, hilft ein Plan, den du in einer Minute öffnen kannst. Heute bekommst du einen, gebaut aus deinen eigenen Antworten.',
      idea: [
        'Unten steht alles, was du in diesen drei Wochen angetippt hast, von deinen Gründen am ersten Tag bis zu den Menschen, die du anrufen würdest.',
        'Die alte Verletzung kommt trotzdem zu seltsamen Zeiten zurück, auf einer Familienfeier oder wenn ein Name fällt. Dann öffne das hier und nimm den Teil, der passt. Vielleicht entschuldigt sich die andere Person nie. Nichts in diesem Plan hängt von ihr ab.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Hier ist der Plan, den du gebaut hast. Öffne ihn wieder, wenn die alte Verletzung das nächste Mal hochkocht.',
      },
      mission:
        'Mach einen Screenshot von deinem Plan oder schreib den wichtigsten Teil auf das Kärtchen in deinem Portemonnaie.',
      carry:
        'Vielleicht kommt nie eine Entschuldigung. Deine Nächte kannst du dir trotzdem zurückholen.',
    },
  ],
};
