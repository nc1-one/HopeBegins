import type { FreedomPathContent } from '../types';

export const GUILT_AND_SHAME_DE: FreedomPathContent = {
  slug: 'guilt-and-shame',
  metaTitle: 'Schuld und Scham loslassen: 21-Tage-Programm | HopeBegins',
  metaDescription:
    'Ein kostenloses 21-Tage-Programm gegen Schuldgefühle und Scham, ein paar Minuten am Tag. Steh zu deinem Teil, mach es wieder gut und sei wieder gut zu dir.',
  keywords: [
    'schuldgefühle loswerden',
    'scham überwinden',
    'ständig schlechtes gewissen',
    'unterschied schuld und scham',
    'sich selbst verzeihen',
    'ich fühle mich wie ein versager',
    'nicht so streng mit sich selbst sein',
    'selbstmitgefühl übungen',
  ],
  intro: [
    'Dieses Programm ist für dich, wenn Schuld oder Scham auf dir lasten, ob wegen etwas, das du getan hast, oder wegen einer inneren Stimme, die sagt, du seist nicht gut genug. In 21 Tagen lernst du, Schuld und Scham auseinanderzuhalten, zu dem Teil zu stehen, der wirklich deiner ist, und ihn wiedergutzumachen, wo du kannst.',
    'Jeder Tag beginnt mit ein paar Zeilen über dein eigenes Leben. Dann bekommst du einen Gedanken, eine Übung zum Antippen und eine Mission für später. Ein täglicher Check-in fragt, ob du gut zu dir warst, und jedes Ja kommt zu einer Gesamtzahl dazu, die nie kleiner wird. Lässt du einen Tag aus oder hast einen schweren, wird nichts zurückgesetzt. Deine Antworten bleiben auf deinem Handy.',
  ],
  marker: {
    ask: 'Heute gut zu dir gewesen?',
    yes: 'Ich war heute gut zu mir',
    hard: 'Ich war hart zu mir',
    yesReply:
      'Das zählt. Wenn du nachsichtig mit dir bist, macht es weniger Angst, einen Fehler zuzugeben. Was heute geholfen hat, probier es morgen wieder.',
    hardReply:
      'Danke, dass du ehrlich bist. Wann war dein innerer Kritiker heute am lautesten? Für genau diesen Moment planst du beim nächsten Mal. Leg jetzt eine Hand auf die Brust und sag dir einen freundlichen Satz. Deine Gesamtzahl bleibt, wo sie ist.',
    count: {
      one: '{n} Tag, an dem du gut zu dir warst',
      many: '{n} Tage, an denen du gut zu dir warst',
    },
  },
  sos: {
    label: 'In der Scham-Spirale?',
    note: 'Zwei Minuten, um Abstand vom Gedanken zu nehmen',
    tool: 'unhook',
  },
  wins: {
    one: '{n} Mal aus der Spirale ausgestiegen',
    many: '{n} Mal aus der Spirale ausgestiegen',
  },
  kit: {
    reasons: 'Warum ich das mache',
    triggers: 'Wann die Scham kommt',
    owned: 'Was mein Teil ist',
    repairs: 'Wie ich es wiedergutmache',
    words: 'Was ich mir sage',
    people: 'Mit wem ich ehrlich sein kann',
    values: 'Wer ich sein will',
    signs: 'Erste Zeichen, dass ich mich wieder verstecke',
    steps: 'Meine nächsten Schritte',
  },
  help: {
    title: 'Wann du mehr Hilfe brauchst',
    text: [
      'Schuld und Scham kommen oft mit gedrückter Stimmung. Geh zu deiner Hausarztpraxis oder such dir eine Therapeutin oder einen Therapeuten, wenn du dich zwei Wochen oder länger an den meisten Tagen niedergeschlagen fühlst, schlecht schläfst oder isst, dich von allen zurückziehst oder nicht aufhören kannst, das Geschehene immer wieder durchzugehen.',
      'Psychotherapie hilft bei Schuld und Scham. Ansätze wie die kognitive Verhaltenstherapie oder die mitgefühlsfokussierte Therapie helfen vielen Menschen, und eine gute Therapeutin oder ein guter Therapeut hört zu, ohne zu urteilen. Wenn das, was du trägst, aus Missbrauch oder einem erschreckenden Erlebnis kommt, such dir jemanden mit Erfahrung in Traumatherapie.',
      'Scham kann Gedanken mitbringen, dir das Leben zu nehmen. Wenn du solche Gedanken hast, ruf jetzt die TelefonSeelsorge oder eine Krisenhotline an. Sofort mit jemandem zu sprechen, kann dir durch die nächste Stunde helfen, und diese Hilfe hast du verdient.',
    ],
  },
  days: [
    {
      title: 'Was du zurückwillst',
      opener:
        'Was würdest du zurückbekommen, wenn die Schuld oder Scham, die du trägst, ein wenig leichter würde? Für manche ist es ein Platz beim Sonntagsessen bei Oma, für andere eine Nacht, in der nicht alles wieder im Kopf abläuft. Heute bringst du deins in Worte.',
      idea: [
        'Scham macht deine Welt klein. Du lässt ein Sonntagsessen aus, dann alle, und bald ist dein Zimmer der einzige Ort, an dem es dir gut geht.',
        'Bevor du am Gefühl arbeitest, schreib in deinen eigenen Worten auf, was du zurückwillst. An Tagen, an denen Verstecken leichter aussieht, gibt dir dieser Grund ein Ziel. Was du heute antippst, kommt an Tag 21 als erste Seite deines Plans zurück.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'Was willst du zurück? Tippe alles an, was dir wichtig ist.',
        options: [
          'Wieder mit am Familientisch sitzen',
          'Menschen in die Augen sehen',
          'Schlafen, ohne alles wieder durchzuspielen',
          'Mich nicht mehr vor meinen Liebsten verstecken',
          'Etwas mit jemandem wieder in Ordnung bringen',
          'Mich wieder wie ich selbst fühlen',
          'Freundlicher mit mir sein',
          'Schönes ohne schlechtes Gewissen genießen',
          'In meinem Leben weiterkommen',
        ],
      },
      mission:
        'Schreib deinen wichtigsten Grund auf einen Zettel und steck ihn in dein Portemonnaie.',
      carry:
        'Die Scham sagt: Bleib in deinem Zimmer. Dein Grund sagt: Komm runter zum Essen.',
    },
    {
      title: 'Schuld oder Scham?',
      opener:
        'In der S-Bahn nach Hause können zwei Gedanken fast gleichzeitig kommen, „Ich hab sie enttäuscht“ und, lauter, „Ich bin eine Niete“. Beide klingen ähnlich, aber nur einer gibt dir etwas zu tun. Heute lernst du, den Unterschied zu hören.',
      idea: [
        'Schuld sagt: „Ich habe etwas Schlechtes getan.“ Es geht um eine Handlung, also kann etwas daraus folgen, etwa eine Entschuldigung oder ein Plan, etwas zurückzuzahlen. Scham sagt: „Ich bin schlecht.“ Da geht es um dich als ganzen Menschen. Daran gibt es nichts zu reparieren, deshalb bringt sie Menschen oft dazu, sich zu verstecken.',
        'Schuld, die zum Geschehenen passt, ist es wert, dass du hinhörst. Scham hilft fast nie jemandem, sich zu ändern. Meistens hält sie dich nur in deinem Zimmer.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Tippe einen Gedanken an und sieh, ob er nach Schuld oder Scham klingt.',
        options: [
          'Ich habe meine Familie enttäuscht',
          'Ich bin eine Niete',
          'Ich habe jemanden verletzt, den ich liebe',
          'Alle sehen, dass ich nichts wert bin',
          'Ich habe ein Versprechen gebrochen',
          'Ich bin den Leuten zu viel',
        ],
        replies: [
          'Das ist Schuld. Sie benennt etwas, das du getan hast, also gibt es etwas zu tun: „Ich habe sie enttäuscht, und ich kann anfangen, es wiedergutzumachen.“',
          'Scham. Sie macht aus einem gescheiterten Plan ein Urteil über dich als Ganzes. Ehrlicher wäre: „Etwas, das ich versucht habe, ist schiefgegangen. Ich kann daraus lernen und es noch mal versuchen.“',
          'Schuld, und sie zeigt, dass dir der Mensch wichtig ist. Du könntest sagen: „Ich habe diesen Menschen verletzt. Ich kann dazu stehen und fragen, was er jetzt braucht.“',
          'Das ist Scham, die rät, was alle denken. Näher an der Wahrheit: „Ich fühle mich gerade bloßgestellt, und über meinen Wert wird nicht abgestimmt.“',
          'Schuld wegen einer Handlung, also kannst du darauf antworten: „Ich habe es gebrochen. Ich kann die Wahrheit sagen und das nächste halten.“',
          'Scham, über das, was du bist. Jeder Mensch hat Bedürfnisse, und die Menschen, denen du wichtig bist, können deine hören.',
        ],
      },
      mission:
        'Prüf heute bei jedem harten Gedanken, ob er mit „Ich habe“ oder mit „Ich bin“ anfängt.',
      carry:
        'Schuld sagt: „Ich habe etwas Schlechtes getan.“ Scham sagt: „Ich bin schlecht.“ Hör hin, welche gerade spricht.',
    },
    {
      title: 'Wenn es dich trifft',
      opener:
        'Zieht sich dir der Magen zusammen, wenn jemand aus deinem Abi-Jahrgang um 1 Uhr nachts ein neues Auto postet oder eine Tante fragt: „Und, was machst du jetzt so?“ Solche Momente wiederholen sich, also kannst du sie kennenlernen. Heute schreibst du deine auf.',
      idea: [
        'Scham hat meist Auslöser, etwa eine bestimmte Frage oder eine bestimmte Uhrzeit in der Nacht. Wenn du deine kennst, kannst du dir sagen: „Ah, Zahltag, das kenne ich“, statt: „Das beweist, dass ich nichts wert bin.“',
        'So kannst du auch planen. Wenn dich die Familien-WhatsApp-Gruppe jeden Sonntag erwischt, weißt du schon vorher, dass Sonntag kommt.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'Wann trifft dich die Scham? Tippe alles an, was passt.',
        options: [
          'Familienfeiern',
          'Wenn ich online den Erfolg anderer sehe',
          'Gespräche über Geld',
          'Wenn jemand fragt: „Und, was machst du jetzt?“',
          'Spät in der Nacht',
          'Der Zahltag',
          'Ein Fehler bei der Arbeit',
          'Wenn ich bei meinen Eltern bin',
          'Wenn jemand nett zu mir ist',
        ],
      },
      mission:
        'Wenn heute einer deiner Auslöser kommt, sag dir: „Das ist ein Auslöser“, und mach weiter.',
      carry:
        'Ein Auslöser setzt die Scham in Gang. Über deinen Wert sagt er nichts Wahres.',
    },
    {
      title: 'Wozu die Scham dich bringt',
      opener:
        'Wenn jemand an deine Tür klopft und fragt, ob alles okay ist, was kommt dann meistens raus? Bei vielen, die Scham mit sich tragen, ist es ein schnelles „Passt schon“ und danach das Handy bis 3 Uhr nachts. Heute schaust du dir an, wozu die Scham dich bringt.',
      idea: [
        'Scham will schnell raus aus dem Gefühl. Also versteckst du dich in deinem Zimmer oder bleibst am Handy, bis du nichts mehr spürst.',
        'Das funktioniert, etwa eine Stunde lang. Nur findest du so nie heraus, ob die anderen dich trotzdem annehmen würden, und die Scham bleibt, wo sie war.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Wozu bringt dich die Scham? Tippe eins an und sieh, was du stattdessen tun kannst.',
        options: [
          'Mich verstecken',
          'Menschen aus dem Weg gehen',
          'Mich in Arbeit stürzen',
          'Es allen recht machen wollen',
          'Andere anfahren',
          'Mich mit Scrollen oder Alkohol betäuben',
          'Mich zu oft entschuldigen',
        ],
        replies: [
          'Verstecken fühlt sich kurz sicher an. Bleib beim nächsten Mal ein paar Minuten länger im Raum und schau, was wirklich passiert.',
          'Je länger du Menschen meidest, desto schwerer findest du zurück. Schick heute eine kurze Nachricht, auch nur zwei Zeilen.',
          'Wenn du arbeitest, um deinen Wert zu beweisen, gibt es keine Ziellinie. Leg heute eine Uhrzeit fest, zu der du aufhörst, und ruh dich trotzdem aus.',
          'Es allen recht machen ist Scham, die sich einen Platz verdienen will. Probier diese Woche ein ehrliches „Nein“ bei etwas Kleinem und schau, was passiert.',
          'Anfahren ist oft Scham, die nach außen zielt. Wenn du es merkst, atme einmal durch und geh mit einer kurzen Entschuldigung zurück.',
          'Scrollen oder Trinken dreht das Gefühl heute Abend leiser und morgen wieder lauter. Leg eine Uhrzeit fest, ab der Handy oder Glas in einem anderen Zimmer bleiben.',
          'Dich für alles zu entschuldigen, hält dich klein. Heb es dir für echte Fehler auf und sag „Danke fürs Warten“ statt „Sorry, dass ich zu spät bin“.',
        ],
      },
      mission:
        'Wenn du das nächste Mal den Raum verlassen willst, bleib noch zehn Minuten.',
      carry:
        'Verstecken hilft eine Stunde lang. Zehn Minuten länger bei den anderen helfen länger.',
    },
    {
      title: 'Der innere Kritiker',
      opener:
        'Ein Topf angebrannter Nudeln oder eine falsche Zahl im Bericht, und die Stimme in deinem Kopf nennt dich schon unfähig. Heute schreibst du genau auf, was sie sagt, und prüfst es an den Fakten.',
      idea: [
        'Der innere Kritiker nimmt einen Fehler und macht daraus einen Beweis über dein ganzes Leben. Oft klingt er wie jemand aus deiner Vergangenheit, und er wirkt vor allem deshalb wahr, weil du ihn so oft gehört hast.',
        'Ein Gedanken-Check stellt ihn auf die Probe. Schreib die genauen Worte auf, sammle Fakten dafür und dagegen und schreib dann eine Version, der ein fairer Mensch zustimmen würde.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Schreib einen Satz auf, den dein innerer Kritiker heute gesagt hat, und prüf ihn an den Fakten.',
      },
      mission:
        'Erwisch deinen Kritiker einmal vor heute Abend und frag dich: „Würde ich das zu einem Freund sagen?“',
      carry: 'Dein Kritiker ist laut. Laut heißt noch lange nicht richtig.',
    },
    {
      title: 'Abstand vom Etikett',
      opener:
        'Ein Wort wie „unfähig“ kann beim Abwaschen auftauchen oder wenn du an den guten Nachrichten anderer vorbeiscrollst, und dann liegt es dir den ganzen Tag auf der Brust. Heute übst du, so ein Wort auf Abstand zu halten.',
      idea: [
        'Manche Gedanken kleben wie Etiketten: „Ich bin eine Niete.“ „Ich bin eine Enttäuschung.“ Wenn du mit ihnen streitest, werden sie oft lauter. Abstand nehmen heißt, einen Schritt zurückzutreten und den Gedanken als Worte zu sehen, die durch deinen Kopf ziehen.',
        'Setz einmal „Ich habe gerade den Gedanken:“ davor. Die Worte bleiben, und du bekommst ein wenig Abstand zu ihnen, genug, um zu entscheiden, was du als Nächstes tust.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Wähl das Etikett, das du am häufigsten hörst, und übe, Abstand davon zu nehmen.',
      },
      mission:
        'Setz vor das nächste harte Etikett „Ich habe gerade den Gedanken:“, laut oder im Kopf.',
      carry: 'Ein Etikett ist nur ein Gedanke, auch wenn es jeden Tag kommt.',
    },
    {
      title: 'Echte oder falsche Schuld?',
      opener:
        'Wenn der Blutdruck deiner Mutter wieder hoch ist oder eins deiner Geschwister Mist baut, kann die Schuld auf dir landen, als hättest du es verursacht. Heute prüfst du, wie viel von diesem Gewicht wirklich dir gehört.',
      idea: [
        'Echte Schuld passt zu etwas, das du getan oder versäumt hast, und sie zeigt auf eine Wiedergutmachung. Falsche Schuld gilt Dingen, die nie deine waren, etwa den Entscheidungen anderer oder der Krankheit eines geliebten Menschen.',
        'Falsche Schuld wiegt genauso schwer. Nur gibt es nichts wiedergutzumachen, weil du es nicht getan hast. Das Einzige, was du mit ihr tun kannst, ist, sie abzulegen.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Tippe etwas an, wofür sich Menschen schuldig fühlen, und sieh, ob es deins ist.',
        options: [
          'Die Entscheidungen anderer',
          'Von jemandem verletzt worden sein',
          'Wenn ein geliebter Mensch krank wird',
          'Nein sagen',
          'Mich ausruhen',
          'Überleben, wenn andere es nicht geschafft haben',
          'Jemanden absichtlich verletzt haben',
        ],
        replies: [
          'Die Entscheidungen anderer gehören ihnen. Du kannst diese Menschen lieben und ihre Entscheidungen trotzdem bei ihnen lassen.',
          'Verletzt oder missbraucht zu werden, ist nie die Schuld der Person, der es passiert ist. Die Verantwortung liegt bei der Person, die es getan hat.',
          'Krankheiten haben meist viele Ursachen, und die meisten liegen nicht in deiner Hand. Du kannst dich um den Menschen kümmern und die Schuld trotzdem ablegen.',
          'Nein sagen ist eine normale, gesunde Grenze. Das Schuldgefühl dabei ist echt, und trotzdem gibt es nichts wiedergutzumachen.',
          'Ruhe ist ein Grundbedürfnis. Du darfst dich ausruhen, ohne es dir vorher zu verdienen.',
          'Überleben ist etwas, das dir passiert ist. Lass deine Trauer zu, und sprich mit einer Therapeutin oder einem Therapeuten, wenn diese Schuld schwer bleibt.',
          'Das ist echte Schuld, und sie gehört dir. Lass dich von ihr zu einer ehrlichen Entschuldigung führen und zu einer Wiedergutmachung.',
        ],
      },
      mission:
        'Schreib auf einen Zettel eine Schuld, die nie deine war, und streich sie durch.',
      carry: 'Trag, was deins ist. Leg ab, was es nie war.',
    },
    {
      title: 'Dein Anteil',
      opener:
        'Wie viel von dem, was schiefging, war wirklich deins? Wenn die Stimme in deinem Kopf „alles“ sagt, lohnt es sich, diese Antwort zu prüfen. Heute findest du deinen echten Anteil heraus, ein Stück nach dem anderen.',
      idea: [
        'Wenn etwas schiefgeht, sagt die Scham, alles sei deine Schuld. Eine Verantwortungstorte prüft das. Zeichne einen Kreis und gib jeder Ursache, die dir einfällt, ein Stück, etwa den Entscheidungen anderer oder schlechtem Timing.',
        'Zeichne dein eigenes Stück zuletzt. Wenn du mit dir anfängst, gibst du dir meist die ganze Torte. Was übrig bleibt, ist meist echt und kleiner, als die Scham behauptet hat.',
      ],
      practice: {
        kind: 'pick',
        kit: 'owned',
        prompt:
          'Welche Stücke gehören dir? Tippe an, was passt, und sei fair zu dir.',
        options: [
          'Ich habe nicht genug geplant',
          'Ich habe nicht um Rat gefragt',
          'Ich habe das Problem versteckt',
          'Ich habe zu viel versprochen',
          'Ich habe Warnungen ignoriert',
          'Ich habe jemandes Vertrauen gebrochen',
          'Ich habe etwas Verletzendes gesagt',
          'Ich habe ein Problem zu lange wachsen lassen',
        ],
      },
      mission:
        'Zeichne deine eigene Torte auf Papier, zuerst die anderen Ursachen, und färb nur dein Stück ein.',
      carry:
        'Steh ganz zu deinem Stück. Die anderen Stücke bleiben, wo sie hingehören.',
    },
    {
      title: 'Es wiedergutmachen',
      opener:
        'Vielleicht gibt es eine Summe, die du dich nicht zusammenzurechnen traust, oder ein Gespräch mit deinen Eltern, das du immer wieder auf nächste Woche schiebst. Heute wählst du einen ersten Schritt, um es wiedergutzumachen, und gibst ihm ein Datum.',
      idea: [
        'Schuld, die passt, zeigt dir eine Wiedergutmachung, also etwas, das dem verletzten Menschen auf sichtbare Weise hilft. Meist fängt das mit der Wahrheit an, dann kommt etwas Beständiges, etwa jeden Monat ein bisschen zurückzuzahlen.',
        'Eine große Geste beeindruckt Leute ungefähr eine Woche lang. Vertrauen kommt durch die langweiligen Dinge zurück, die du pünktlich erledigst, und sobald du dabei bist, hat die Schuld weniger zu sagen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'repairs',
        prompt:
          'Wie könntest du anfangen, es wiedergutzumachen? Tippe an, was passt.',
        options: [
          'Mich klar entschuldigen',
          'Die ganze Wahrheit sagen',
          'Nach und nach zurückzahlen',
          'Fragen, was die andere Person braucht',
          'Diese Woche ein Versprechen halten',
          'Reparieren, was ich reparieren kann',
          'Da sein, wenn ich es zusage',
        ],
      },
      mission:
        'Wähl eine Wiedergutmachung und schreib den Tag auf, an dem du sie angehst.',
      carry:
        'Schuld ist nützlich, wenn sie dir zeigt, wie du etwas wiedergutmachen kannst.',
    },
    {
      title: 'Eine echte Entschuldigung',
      opener:
        'Die meisten haben schon mal ein „Tut mir leid“ gesagt, das mit „aber ich hatte so viel Stress“ endete, und gemerkt, dass es wie eine Ausrede ankam. Wenn du jemandem eine Entschuldigung schuldest, übst du heute, sie richtig zu sagen.',
      idea: [
        'Eine echte Entschuldigung benennt, was du getan hast, sagt „Es tut mir leid“ ohne „aber“, fragt, was es bei der anderen Person angerichtet hat, und bietet eine Wiedergutmachung an. „Es tut mir leid, aber ich war gestresst“ macht daraus eine Verteidigung.',
        'Entschuldige dich nur für das, was deins ist. Dann hör zu, auch wenn es schwer ist. Vergebung kann Zeit brauchen oder nie kommen, und das liegt bei der anderen Person.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl einen Schritt zu einer echten Entschuldigung und hak ihn ab, wenn du ihn gemacht hast.',
        options: [
          'Einen Satz schreiben, der benennt, was ich getan habe',
          'Mich ohne „aber“ entschuldigen',
          'Fragen, was es bei der Person angerichtet hat',
          'Eine Wiedergutmachung anbieten',
          'Meine Entschuldigung einmal laut üben',
        ],
      },
      mission:
        'Wenn du die Person gefahrlos erreichen kannst, entschuldige dich bei ihr, klar und ohne „aber“.',
      carry: 'Eine echte Entschuldigung hat kein „aber“. Danach hörst du zu.',
    },
    {
      title: 'Scham wächst im Verborgenen',
      opener:
        'Nachrichten von Freunden können wochenlang unbeantwortet bleiben, wenn eine Antwort hieße, zu erklären, was passiert ist. Heute überlegst du, mit wem du ehrlich sein könntest, auch wenn du noch niemandem etwas erzählen willst.',
      idea: [
        'Im Schweigen schreibt dein Kopf die schlimmste Version davon, was andere über dich denken, und niemand ist da, der sie korrigiert. Erzählst du es einem Menschen, der zuhört, ohne zu urteilen, bekommst du eine echte Reaktion zum Vergleich, und die ist meist freundlicher als die, die du dir ausgemalt hast.',
        'Nach einer guten Woche wieder ins Verstecken zu rutschen, passiert oft. Wenn es passiert, denk an einen Menschen, der schon mal gut zu dir war.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Mit wem könntest du ehrlich sein? Tippe alles an, was passt.',
        options: [
          'Eine enge Freundin oder ein enger Freund',
          'Ein Bruder oder eine Schwester',
          'Mama oder Papa',
          'Mein Partner oder meine Partnerin',
          'Eine Therapeutin oder ein Therapeut',
          'Ein Mentor oder eine Vertrauensperson',
          'Eine kostenlose Beratungsstelle am Telefon',
        ],
      },
      mission:
        'Entscheide, wem du es diese Woche erzählst, und schreib den Namen dorthin, wo du ihn siehst.',
      carry:
        'Scham wächst im Verborgenen und schrumpft, sobald ein Mensch davon weiß, dem du vertraust.',
    },
    {
      title: 'Erzähl es einem Menschen',
      opener:
        'Eine Nachricht an einen Freund, in der steht, was wirklich passiert ist, wird oft mehrmals getippt und wieder gelöscht. Heute schreibst du eine an jemanden, dem du vertraust, und entscheidest, ob sie heute Abend rausgeht oder erst mal in den Entwürfen bleibt.',
      idea: [
        'Halte die erste Nachricht kurz. Schreib, was passiert ist und was du dir von der Person wünschst, auch wenn es nur „Kannst du einfach zuhören?“ ist.',
        'Du entscheidest, wie viel du erzählst. Eine Nachricht reicht für den Anfang, den Rest kannst du später persönlich sagen.',
      ],
      practice: {
        kind: 'tool',
        tool: 'message',
        prompt:
          'Schreib eine kurze, ehrliche Nachricht an jemanden, dem du vertraust. Schick sie jetzt oder heb sie dir für später auf.',
      },
      mission:
        'Schick die Nachricht an einen Menschen, dem du vertraust, oder sag es ihm persönlich.',
      carry:
        'Weiß ein Mensch davon, wird aus dem Geheimnis etwas, worüber du reden kannst.',
    },
    {
      title: 'Freundliche Worte',
      opener:
        'Der Kritiker hat meist einen Satz parat, sobald du ein Jobportal öffnest oder deinen Kontostand checkst. Heute suchst du dir stattdessen die Worte aus, die ein guter Freund sagen würde und die du an schweren Tagen hören willst.',
      idea: [
        'Selbstmitgefühl heißt, mit dir so zu reden, wie du mit einem Freund reden würdest, der Mist gebaut hat und sich deswegen schrecklich fühlt.',
        'Es kann sich anfühlen, als ließest du dich zu leicht davonkommen. In der Praxis fällt es Menschen, die nicht ständig auf sich selbst einprügeln, leichter, zuzugeben, was sie getan haben, und es in Ordnung zu bringen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Tippe die Worte an, die du an einem schweren Tag hören willst.',
        options: [
          'Ich habe Mist gebaut, und ich bin trotzdem wichtig.',
          'Ich kann dazu stehen, ohne mich zu hassen.',
          'Jeder macht Fehler, ich auch.',
          'Ich bin ein Mensch, kein Urteil.',
          'Ich lerne noch, und Lernen braucht Zeit.',
          'Ich kann es Schritt für Schritt wiedergutmachen.',
          'Was würde ich jetzt einem Freund sagen?',
          'Das Gefühl ist schwer, und es geht vorbei.',
        ],
      },
      mission:
        'Kleb deinen liebsten freundlichen Satz an den Spiegel, vor dem du dir die Zähne putzt.',
      carry:
        'Sei ehrlich zu deinem Fehler und freundlich zu dem Menschen, der ihn gemacht hat.',
    },
    {
      title: 'Sei gut zu dir',
      opener:
        'Wenn du um fünf mit enger Brust aufwachst und der schlimmste Tag schon wieder im Kopf läuft, greifst du wahrscheinlich zuerst zum Handy. Heute übst du, dir stattdessen etwas Gutes zu tun.',
      idea: [
        'Wenn es wehtut, sag das klar, ohne es größer zu machen und ohne so zu tun, als wäre alles gut. Dann rede mit dir wie mit einem Freund, der um fünf so aufgewacht ist.',
        'Dein Körper kann dabei helfen. Eine Hand auf der Brust und ein langsamer Atemzug können den Alarm beruhigen, den die Scham auslöst. Die ersten paar Male fühlt sich das komisch an.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl heute eine freundliche Sache für dich und hak sie ab, wenn du sie gemacht hast.',
        options: [
          'Eine Minute lang eine Hand auf die Brust legen',
          'Sagen: „Das ist schwer, und ich bin ein Mensch“',
          'Mir einen freundlichen Satz aufschreiben',
          'Ausruhen, ohne es mir zu verdienen',
          'In Ruhe eine richtige Mahlzeit essen',
          'Langsam draußen spazieren gehen',
          'Darüber beten',
        ],
      },
      mission:
        'Ruh dich heute Nachmittag fünfzehn Minuten ohne Handy aus, ohne es dir vorher zu verdienen.',
      carry:
        'Geh heute mit dir so um, wie du mit einem Freund an deiner Stelle umgehen würdest.',
    },
    {
      title: 'Du bist ein Mensch',
      opener:
        'Irgendwo in deiner Familie gibt es wahrscheinlich jemanden, dessen Laden pleitegegangen ist oder der jahrelang Schulden hatte, ohne es jemandem zu sagen. Heute prüfst du den Gedanken, dass nur du so versagt hast.',
      idea: [
        'Die Scham sagt, nur du hättest so schlimm versagt. Wer das glaubt, hält sich von genau den Menschen fern, die am ehesten sagen würden: „Kenn ich.“',
        'Die meisten Menschen haben ein Scheitern, über das sie kaum reden, oft geht es um Geld. Wenn du daran denkst, kann aus „Was stimmt nicht mit mir?“ ein „Das passiert Menschen“ werden.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Tippe einen Gedanken an und sieh eine freundlichere, ehrlichere Antwort.',
        options: [
          'Niemand sonst versagt so',
          'Andere würden so etwas nie tun',
          'Nur ich verstecke mich',
          'Alle anderen haben ihr Leben im Griff',
          'Niemand würde das verstehen',
        ],
        replies: [
          'Jeden Tag gehen Läden pleite und Menschen verlieren Geld. Die meisten posten nie darüber.',
          'Die meisten haben etwas getan, das sie bereuen, und darüber geschwiegen. Die Menschen um dich herum verstehen vielleicht mehr, als du denkst.',
          'Sich verstecken ist eine der häufigsten Reaktionen auf Scham. Du kannst wieder rauskommen, ein Sonntagsessen nach dem anderen.',
          'Du vergleichst dein Inneres mit ihrem Äußeren. Niemand postet den Monat, in dem der eigene Laden zugemacht hat.',
          'Jemand in deiner Nähe hat wahrscheinlich etwas Ähnliches getragen. Wer, findest du nur heraus, wenn du es ein paar Leuten erzählst.',
        ],
      },
      mission:
        'Frag einen älteren Menschen aus Familie oder Freundeskreis, wann er mal gescheitert ist und was geholfen hat.',
      carry:
        'Die meisten Menschen, die du respektierst, sind an etwas gescheitert und haben darüber geschwiegen.',
    },
    {
      title: 'Stell dich einer Sache',
      opener:
        'Gibt es jemanden in der Nachbarschaft, dem du ausweichst, oder ein Familienessen, für das du immer neue Ausreden findest? Heute suchst du dir eins davon aus, klein genug, um es vor Ende des Tages zu schaffen.',
      idea: [
        'Scham hält dich von den Menschen und Orten fern, die sie auslösen. Ausweichen fühlt sich sicherer an und hindert dich zugleich daran, herauszufinden, dass du damit umgehen kannst.',
        'Such dir eine Sache aus, die du meidest und die klein genug für heute ist. Leg vorher fest, wie lange du bleibst, und erlaub dir zu gehen, wenn die Zeit um ist. Nach ein paar Versuchen fühlt es sich nicht mehr unmöglich an.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl eine Sache, von der dich die Scham abgehalten hat, und hak sie ab, wenn du sie gemacht hast.',
        options: [
          'Bei einer Mahlzeit mit meiner Familie sitzen',
          'Auf eine ignorierte Nachricht antworten',
          'Zehn Minuten lang die Rechnungen anschauen',
          'In der WhatsApp-Gruppe antworten',
          'An einem Ort vorbeigehen, den ich gemieden habe',
          'Jemanden aus der Nachbarschaft grüßen, dem ich ausweiche',
        ],
      },
      mission:
        'Wähl einen Ort oder einen Menschen, von dem dich die Scham ferngehalten hat, setz dir ein Zeitlimit und geh hin.',
      carry:
        'Die Scham schrumpft jedes Mal ein bisschen, wenn du trotzdem hingehst.',
    },
    {
      title: 'Wer du sein willst',
      opener:
        'Was soll deine Familie in zehn Jahren über dich sagen, wenn beim Sonntagsessen dein Name fällt? Heute suchst du dir die Worte für den Menschen aus, der du sein willst, egal, was vorher war.',
      idea: [
        'Die Scham hält deinen Blick auf dem, was du falsch gemacht hast. Werte lenken ihn darauf, wer du an deinen besten Tagen sein willst. Anders als Ziele sind Werte nie abgehakt, und du kannst heute nach ihnen handeln, egal, was hinter dir liegt.',
        'Such dir ein paar aus, die dir wichtig sind. Morgen tust du eine Sache, die zu einem davon passt.',
      ],
      practice: {
        kind: 'pick',
        kit: 'values',
        prompt:
          'Wer willst du sein? Tippe die Worte an, die dir am wichtigsten sind.',
        options: [
          'Ehrlich',
          'Zuverlässig',
          'Freundlich',
          'Mutig',
          'Fleißig',
          'Großzügig',
          'Jemand, auf den meine Familie zählen kann',
          'Eine gute Freundin oder ein guter Freund',
          'Geduldig mit mir und anderen',
        ],
      },
      mission:
        'Schreib deinen wichtigsten Wert auf Papier und dazu eine Sache, die so ein Mensch morgen tun würde.',
      carry:
        'Deine Vergangenheit steht fest. Wer du heute Nachmittag bist, liegt noch bei dir.',
    },
    {
      title: 'Ein Schritt nach deinen Werten',
      opener:
        'Ehrlich oder zuverlässig zu sein, kann so unspektakulär aussehen wie zurückzurufen, wenn du es versprochen hast, oder vor der Mittagspause eine Bewerbung abzuschicken. Such dir heute so einen Schritt aus und erledige ihn vor dem Schlafengehen.',
      idea: [
        'Ein Wert bedeutet etwas, wenn du nach ihm handelst. Frag dich: „Was würde ein zuverlässiger Mensch in der nächsten Stunde tun?“ Dann tu genau das, auch wenn es nur heißt, jemanden pünktlich abzuholen.',
        'Die Scham sagt, nichts zählt, bis dein ganzes Leben in Ordnung ist. Eine Bewerbung, die du heute abschickst, zählt heute, egal, was die Scham sagt.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl für heute einen Schritt nach deinen Werten und hak ihn ab, wenn du ihn gemacht hast.',
        options: [
          'Ein kleines Versprechen halten',
          'Eine Bewerbung oder Nachricht abschicken',
          'Zu Hause helfen, ohne gefragt zu werden',
          'Etwas erledigen, das ich vor mir herschiebe',
          'Jemandem, der es braucht, zehn Minuten schenken',
          'Jemandem danken, der zu mir gehalten hat',
        ],
      },
      mission:
        'Schreib vor dem Schlafen eine Sache auf, die du heute nach deinen Werten getan hast, auch eine kleine.',
      carry:
        'Ein gehaltenes Versprechen sagt mehr über dich als jedes Etikett.',
    },
    {
      title: 'Erste Zeichen, dass du dich versteckst',
      opener:
        'Nach einer Absage oder einer harten Woche geht oft zuerst etwas Kleines verloren, etwa ans Telefon zu gehen oder mit der Familie zu essen. Heute schreibst du deine ersten Anzeichen auf, damit du sie leichter bemerkst.',
      idea: [
        'Das Verstecken kommt meist langsam zurück. Du lässt einen Anruf aus, dann findest du eine Ausrede fürs Essen, und eine Woche später sitzt du wieder in deinem Zimmer. Die frühen Veränderungen lassen sich am leichtesten umkehren.',
        'Schreib deine Zeichen jetzt auf, solange du dich stabil fühlst, denn wenn sie einmal angefangen haben, erkennst du sie schlechter. Bemerkst du eins, schreib jemandem oder öffne deinen Plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'Tippe die ersten Anzeichen an, die du bemerken willst.',
        options: [
          'Anrufe und Nachrichten ignorieren',
          'Lange am Handy wach bleiben',
          'Ausreden finden, um Familienzeit zu verpassen',
          '„Mir geht’s gut“ sagen, wenn es nicht stimmt',
          'Viel arbeiten, um nicht nachzudenken',
          'Mehr trinken als sonst',
          'Menschen anfahren, die mir nahestehen',
          'Mich wieder für alles entschuldigen',
          'Mahlzeiten auslassen',
        ],
      },
      mission:
        'Erzähl einem Menschen von deinen ersten Anzeichen und bitte ihn, etwas zu sagen, wenn er eins bemerkt.',
      carry:
        'Ein Zeichen früh zu bemerken, ist ein Erfolg. So wird aus einem schlechten Tag kein schlechter Monat.',
    },
    {
      title: 'Deine nächsten Schritte',
      opener:
        'Die nächste schlimme Nacht kommt wahrscheinlich nach einer Familienfeier oder einer weiteren Absage, gegen elf Uhr abends, wenn die alten Gedanken anfangen. Heute wählst du die Schritte, die dafür in deinen Plan kommen.',
      idea: [
        'Ein Plan, den du überprüfen kannst, wirkt besser als ein guter Vorsatz. „Besser werden“ lässt sich nicht überprüfen. „Jeden Donnerstag Kaffee mit einer Freundin“ schon.',
        'Such dir die Schritte aus, die zu deinem Leben passen, und achte darauf, dass mindestens einer für die schlimmen Nächte ist. Morgen stehen sie in deinem Plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'Tippe die nächsten Schritte an, die du gehen willst.',
        options: [
          'Meine Wiedergutmachung weiterführen',
          'Jede Woche mit jemandem reden, dem ich vertraue',
          'Bei Familienzeit dabei sein',
          'Weiter nach Arbeit oder Ausbildung suchen',
          'An schweren Tagen meine freundlichen Worte nutzen',
          'Zur Therapie gehen, wenn es zu schwer wird',
          'Ohne schlechtes Gewissen ausruhen',
          'Jede Woche zu diesem Plan zurückkommen',
        ],
      },
      mission:
        'Trag einen nächsten Schritt mit Tag und Uhrzeit in den Kalender auf deinem Handy ein.',
      carry: 'Ein Plan mit Tag und Uhrzeit schlägt jedes große Versprechen.',
    },
    {
      title: 'Dein Plan',
      opener:
        'Alles, was du in diesen Wochen angetippt hast, von dem, was du zurückwillst, bis zu dem Menschen, dem du um Mitternacht schreiben könntest, steht jetzt in einem Plan auf dieser Seite. Lies ihn jetzt einmal und entscheide, wann du ihn wieder öffnest.',
      idea: [
        'An Tag 1 hast du ausgewählt, was du zurückwillst. Seitdem hast du dein eigenes Stück der Torte gezeichnet und vielleicht eine Entschuldigung ohne „aber“ ausgesprochen. Manches lief gut, manches nicht.',
        'Die Scham wird in manchen Nächten noch kommen, oft nach einer Absage oder einem Familientreffen. In diesen Nächten öffnest du diesen Plan und schreibst dem Menschen auf deiner Liste.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Hier ist der Plan, den du gebaut hast. Lies ihn jetzt einmal durch und öffne ihn wieder, wenn die Scham dir das nächste Mal sagt, du sollst in deinem Zimmer bleiben.',
      },
      mission:
        'Lies deinen Plan einem Menschen vor, dem du vertraust, oder mach einen Screenshot, damit du ihn in einer schlimmen Nacht parat hast.',
      carry:
        'Du kannst zu deiner Vergangenheit stehen und trotzdem einen Platz am Tisch haben.',
    },
  ],
};
