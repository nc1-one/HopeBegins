import type { FreedomPathContent } from '../types';

export const PORN_DE: FreedomPathContent = {
  slug: 'porn',
  metaTitle: 'Mit Pornos aufhören: 21-Tage-Programm | HopeBegins',
  metaDescription:
    'Kostenloses, privates 21-Tage-Programm gegen die Porno-Gewohnheit: Auslöser erkennen, den Drang überstehen, Plan bauen. Ein Ausrutscher setzt nichts zurück.',
  keywords: [
    'mit pornos aufhören',
    'pornosucht',
    'pornosucht hilfe',
    'pornokonsum reduzieren',
    'pornos aufhören tipps',
    'nachts keine pornos mehr schauen',
    'pornosucht selbsthilfe',
  ],
  intro: [
    'Dieses Programm ist für dich, wenn Pornos mehr von deiner Zeit einnehmen, als dir lieb ist, egal, ob du weniger schauen willst oder es sich schon nicht mehr kontrollierbar anfühlt. In 21 Tagen findest du heraus, wann und warum der Drang kommt, und baust aus deinen eigenen Antworten einen Plan für genau diese Momente.',
    'Jeder Tag dauert etwa fünf Minuten. Er beginnt mit ein paar Zeilen über deinen eigenen Tag, dann kommen ein Gedanke, eine Übung zum Antippen und eine Mission für später. Ein kurzer Check-in fragt, ob du heute pornofrei bist, und jedes Ja kommt zu einer Gesamtzahl dazu, die nie kleiner wird. Ein verpasster Tag oder ein Ausrutscher setzt nichts zurück, und deine Antworten bleiben auf deinem Handy.',
  ],
  marker: {
    ask: 'Heute pornofrei?',
    yes: 'Ich bin heute pornofrei',
    hard: 'Heute war es schwer',
    yesReply:
      'Der Tag ist eingetragen und bleibt für immer in deiner Gesamtzahl.',
    hardReply:
      'Danke, dass du eincheckst. Was kam direkt davor: die Uhrzeit, der Ort, das Gefühl? Öffne jetzt deinen Plan oder deine Liste mit Alternativen. Deine Gesamtzahl bleibt, wo sie ist, und morgen gibt es einen neuen Eintrag.',
    count: { one: '{n} pornofreier Tag', many: '{n} pornofreie Tage' },
  },
  sos: {
    label: 'Gerade jetzt der Drang?',
    note: 'Drei Minuten die Welle reiten',
    tool: 'urge',
  },
  wins: {
    one: '{n} überstandener Drang',
    many: '{n} Mal den Drang überstanden',
  },
  kit: {
    reasons: 'Warum ich das mache',
    triggers: 'Meine riskanten Momente',
    feelings: 'Gefühle, die davor kommen',
    signs: 'Frühe Warnzeichen',
    setup: 'Wie mein Handy und mein Zimmer eingerichtet sind',
    plans: 'Meine Wenn-dann-Pläne',
    swaps: 'Was ich stattdessen tue',
    words: 'Was ich mir nach einem schweren Tag sage',
    people: 'Wen ich erreichen kann',
  },
  help: {
    title: 'Wann du mehr Hilfe brauchst',
    text: [
      'Manchmal braucht eine Gewohnheit mehr Hilfe, als ein Handy geben kann. Sprich mit einer Therapeutin oder einem Therapeuten oder mit deiner Hausarztpraxis, wenn es sich nicht mehr kontrollierbar anfühlt, Stunden deines Tages frisst, deinen Beziehungen, deiner Arbeit oder deinem Schlaf schadet oder weitergeht, obwohl du aufhören willst.',
      'Das ist häufiger, als viele denken, und mit Hilfe wird es besser. Psychotherapie wie die kognitive Verhaltenstherapie hilft vielen Menschen, solche Gewohnheiten zu ändern, und eine gute Therapeutin oder ein guter Therapeut hört zu, ohne zu urteilen.',
      'Wenn gedrückte Stimmung oder Gedanken, dir das Leben zu nehmen, dazukommen, ruf jetzt die TelefonSeelsorge oder eine Krisenhotline an. Sofort mit jemandem zu sprechen, kann dir durch die nächste Stunde helfen.',
    ],
  },
  days: [
    {
      title: 'Warum du hier bist',
      opener:
        'Wenn du nach einer weiteren Nacht hier bist, die später wurde als geplant, mit dem Handy noch auf dem Kopfkissen, fang mit dem Warum an. Heute suchst du dir die Gründe aus, die wirklich deine sind.',
      idea: [
        'Diese Gewohnheit ist mit jeder Wiederholung stärker geworden, und sie wird genauso wieder schwächer, mit jedem Mal, wenn der Auslöser kommt und du etwas anderes tust. Das dauert ein paar Wochen.',
        'Heute geht es darum, warum du etwas ändern willst. Ein Grund, den du selbst gewählt hast, hält einem Drang besser stand als eine Regel, die dir jemand vorgegeben hat. Wenn unten nur eine Antwort für dich stimmt, tippe nur die an.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Warum willst du etwas ändern? Tippe alles an, was dir wichtig ist.',
        options: [
          'Ganz da sein für die Menschen, die ich liebe',
          'Besser schlafen',
          'Mich auf Arbeit oder Studium konzentrieren',
          'Mich selbst respektieren',
          'Mehr Zeit haben',
          'Eine echte, gesunde Beziehung haben',
          'Nach meinen Überzeugungen leben',
          'Mich wieder im Griff haben',
        ],
      },
      mission:
        'Schreib deinen wichtigsten Grund auf einen Zettel und schieb ihn in deine Handyhülle.',
      carry:
        'Ruf dir heute einmal deinen Grund ins Gedächtnis, am besten, wenn das Handy schon in deiner Hand ist.',
    },
    {
      title: 'Die Gewohnheitsschleife',
      opener:
        'Mit dem Handy hinlegen, „nur kurz scrollen“: So fängt es bei vielen an, und zwanzig Minuten vergehen, bevor sie es merken. Heute schaust du dir an, wann und wo es bei dir meistens losgeht.',
      idea: [
        'Eine Gewohnheit läuft als Schleife ab: Auslöser, Drang, Routine, dann eine kurze Erleichterung. Die Erleichterung hält die Schleife am Laufen, weil sie die Routine wiederholenswert erscheinen lässt.',
        'Fang mit den Auslösern an, denn sie wiederholen sich und sind am leichtesten zu erwischen. Bei den meisten sind es eine Uhrzeit und ein Ort, etwa mit dem Handy im Bett nach einer langen Schicht.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: 'Wann kommt der Drang meistens? Tippe alles an, was passt.',
        options: [
          'Spät in der Nacht',
          'Allein in meinem Zimmer',
          'Mit dem Handy im Bett',
          'Wenn ich mich langweile',
          'Nach einem stressigen Tag oder einer Schicht',
          'Beim Scrollen durch Social Media',
          'Nachdem ich getrunken habe',
          'Am Wochenende oder an freien Tagen',
          'Wenn ich nicht schlafen kann',
        ],
      },
      mission:
        'Notier dir heute die Uhrzeit und den Ort, wenn ein Drang kommt.',
      carry:
        'Erwisch heute einen Auslöser, auch wenn du ihn erst spät bemerkst.',
    },
    {
      title: 'Was darunter liegt',
      opener:
        'Wenn du eine Mahlzeit auslässt und völlig erledigt nach Hause kommst, ist der Drang dann pünktlich da? Heute lernst du einen schnellen Check für das, was vielleicht darunter liegt.',
      idea: [
        'Ein Drang kommt selten aus dem Nichts. Meist kommt zuerst ein Gefühl oder ein Bedürfnis, und die Gewohnheit ist der schnellste Weg geworden, es zuzudecken. Ein kurzer Check hilft: Bin ich hungrig, wütend, einsam oder müde?',
        'Wenn die Antwort hungrig ist, iss etwas. Wenn sie müde ist, schlaf. Die Gewohnheit deckt das Gefühl eine Weile zu und lässt das Bedürfnis, wo es war.',
      ],
      practice: {
        kind: 'pick',
        kit: 'feelings',
        prompt:
          'Welche Gefühle kommen oft vor einem Drang? Tippe alles an, was passt.',
        options: [
          'Gelangweilt',
          'Gestresst',
          'Einsam',
          'Traurig',
          'Ängstlich',
          'Wütend',
          'Müde',
          'Zurückgewiesen',
          'Unruhig',
        ],
      },
      mission:
        'Mach zu deiner riskantesten Uhrzeit heute diesen Check und kümmere dich zuerst um die Antwort, auch wenn es nur ein Snack ist.',
      carry:
        'Wenn heute ein Drang kommt, frag dich zuerst, ob du gegessen und geschlafen hast.',
    },
    {
      title: 'Mach es umständlicher',
      opener:
        'Wenn dein Handy in Reichweite deines Betts lädt, ist die Gewohnheit jede Nacht nur einen Tipp entfernt. Heute stellst du ein paar Dinge um, damit mehr Schritte nötig sind, um hinzukommen.',
      idea: [
        'Wenn etwas nur einen Tipp entfernt ist, ist der Drang schneller da als jeder Gedanke. Deshalb hilft es, Schritte zwischen dich und die Gewohnheit zu setzen.',
        'Ein Ladekabel auf der anderen Seite des Zimmers oder ein Filter, den du erst ausschalten müsstest, kostet vielleicht eine halbe Minute. Das reicht oft, damit der Drang abflaut. Richte es jetzt ein, bevor du müde bist.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt:
          'Tippe die Änderungen an, die du machen willst. Fang heute mit einer an.',
        options: [
          'Mein Handy lädt außerhalb meines Schlafzimmers',
          'Inhaltsfilter oder Bildschirmzeit-Limits sind an',
          'Apps, die dorthin führen, sind gelöscht',
          'Accounts, die mich triggern, sind entfolgt',
          'Ich nutze meine Geräte, wo auch andere sind',
          'Ich lege mein Handy zu einer festen Uhrzeit weg',
        ],
      },
      mission:
        'Such dir eine Steckdose, die du vom Bett aus nicht erreichst, und lade dein Handy dort, wenn du dich hinlegst.',
      carry: 'Setz heute einen Schritt mehr zwischen dich und das Handy.',
    },
    {
      title: 'Der Drang kommt in Wellen',
      opener:
        'Ein Drang um 1 Uhr nachts kann sich anfühlen, als würde er nur lauter, bis du nachgibst. Heute übst du „Die Welle reiten“, solange es ruhig ist, damit du die Schritte schon kennst, wenn ein echter kommt.',
      idea: [
        'Ein Drang fühlt sich an, als würde er immer weiter steigen, bis du ihm nachgibst. Lässt du ihn in Ruhe, steigt er meist an, erreicht seinen Höhepunkt und fällt innerhalb von Minuten wieder.',
        'Die Welle reiten heißt, du kämpfst nicht gegen ihn und gehorchst ihm auch nicht. Du spürst, wo er im Körper sitzt, oft in der Brust oder in den Händen, und atmest langsam, während er abläuft. Die ersten paar Male fühlt sich das komisch und lang an.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Probier „Die Welle reiten“ jetzt aus, auch ohne Drang, damit es dir später vertraut ist.',
      },
      mission:
        'Wenn das nächste Mal ein Drang kommt, öffne „Die Welle reiten“ und atme weiter, bis er nachlässt.',
      carry:
        'Wenn heute ein Drang kommt, stopp die Zeit. Die meisten sind kürzer, als sie sich anfühlen.',
    },
    {
      title: 'Ein Ausrutscher ist kein Neustart',
      opener:
        'Was sagst du dir meistens am Morgen nach einem Ausrutscher? Die meisten greifen zu etwas Hartem, und das hilft selten beim Aufhören. Heute wählst du die Worte, die du in diesem Moment lieber hören würdest.',
      idea: [
        'Der riskanteste Teil eines Ausrutschers ist die Stunde danach, wenn der Gedanke kommt: „Jetzt ist eh alles kaputt, warum also aufhören?“ Wer das glaubt, macht aus einem Ausrutscher meist mehrere.',
        'Lass also das Urteil weg und schau, was passiert ist. Was war der Auslöser, und was hast du gefühlt? Dann tu eine Sache aus deinem Plan, etwa das Handy zurück ans Ladekabel auf der anderen Seite des Zimmers legen. Deine pornofreien Tage bleiben gezählt.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Tippe die Worte an, die du nach einem schweren Tag hören willst.',
        options: [
          'Ein Ausrutscher löscht meinen Fortschritt nicht.',
          'Was hat dazu geführt? Daraus kann ich lernen.',
          'Heute bin ich wieder bei meinem Plan.',
          'Meine pornofreien Tage zählen trotzdem.',
          'Ich bin mehr als diese Gewohnheit.',
          'Schuld lenkt mich. Scham hat nicht das letzte Wort.',
        ],
      },
      mission:
        'Kleb die Worte, die du ausgewählt hast, neben dein Ladekabel, wo du sie siehst, wenn du nach dem Handy greifst.',
      carry:
        'Such nach einem Ausrutscher den Auslöser und tu dann das Nächste aus deinem Plan.',
    },
    {
      title: 'Deine Liste mit Alternativen',
      opener:
        'Um 2 Uhr nachts, wenn der Drang läuft, fällt kaum jemandem etwas anderes ein. Heute, mit klarem Kopf, wählst du, was deine Hände stattdessen tun, und legst die Liste dorthin, wo du sie findest.',
      idea: [
        'Ein Drang will, dass du etwas tust, also gib ihm etwas anderes zu tun. Am besten wirken Alternativen, die deinen Körper oder deine Umgebung verändern, etwa kaltes Wasser ins Gesicht oder raus aus dem Zimmer.',
        'Such sie jetzt aus, solange du klar denken kannst. Mitten im Drang ist Entscheiden schwer, und von einer fertigen Liste abzulesen, ist viel leichter.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'Tippe die Alternativen an, die du wirklich machen würdest.',
        options: [
          'Spazieren gehen',
          'Kaltes Wasser ins Gesicht',
          'Jemandem schreiben oder jemanden anrufen',
          'Duschen',
          'Liegestütze oder Kniebeugen machen',
          'Den Raum verlassen',
          'Tee oder einen Snack machen',
          'Musik hören',
          'Kurz beten',
        ],
      },
      mission:
        'Mach deine erste Alternative heute einmal, ohne Drang, um zu sehen, wie lange sie wirklich dauert.',
      carry:
        'Wenn der Drang kommt, lies die Liste. Entschieden hast du schon vorher.',
    },
    {
      title: 'Plan deine Abende',
      opener:
        'Freie Tage und lange Wochenenden ohne Plan enden oft gleich, im Bett mit dem Handy. Heute packst du einen ganz normalen Plan in deinen Abend.',
      idea: [
        'In ungeplanter Freizeit passieren viele Ausrutscher. Stunden, in denen nichts ansteht, füllt das, was am nächsten liegt, und zu Hause ist das meistens das Handy.',
        'Der Plan darf ganz gewöhnlich sein. Koch etwas oder verabrede dich um fünf mit jemandem, damit es eine Uhrzeit gibt, zu der du irgendwo sein musst. Wenn du nachts arbeitest, ist dein Abend, wann immer deine Schicht endet.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl eine Sache für heute Abend und hak sie ab, wenn du sie gemacht hast.',
        options: [
          'Eine schöne Sache für heute Abend planen',
          'Mich mit jemandem verabreden',
          '10 Minuten für ein Hobby',
          'Eine Schlafenszeit festlegen und einen Wecker dafür stellen',
          'Jemanden aus meiner Familie anrufen',
          'Ein einfaches Abendessen zum Kochen aussuchen',
        ],
      },
      mission:
        'Geh heute in deiner freien Zeit eine halbe Stunde raus aus deinem Zimmer, irgendwohin, wo andere Menschen sind.',
      carry:
        'Entscheide, wofür deine freien Stunden da sind, bevor sie anfangen.',
    },
    {
      title: 'Gedanken, die die Tür öffnen',
      opener:
        'Manche Gedanken tauchen kurz vor einem Ausrutscher auf und klingen völlig vernünftig, oft auf der Heimfahrt in der S-Bahn nach einem anstrengenden Tag. Welche benutzt dein Kopf? Heute hörst du ein paar davon und siehst, wie du ihnen antworten kannst.',
      idea: [
        '„Nur dieses eine Mal.“ „Das hab ich mir verdient.“ Solche Gedanken kommen oft kurz vor einem Ausrutscher, meist wenn du müde oder down bist, und in dem Moment klingen sie vernünftig.',
        'Wenn du so einen Gedanken als Erlaubnisgedanken benennst, auch nur still, bekommst du ein bisschen Abstand. Dann antworte ihm so, wie du einem Freund antworten würdest, der das zu dir sagt, ehrlich und ohne Vortrag.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Tippe einen Gedanken an, den du aus deinem Kopf kennst, und sieh eine ruhige Antwort.',
        options: [
          'Nur dieses eine Mal',
          'Nach dem Tag hab ich mir das verdient',
          'Keiner wird es merken',
          'Ich bin eh schon ausgerutscht, also egal',
          'Nur gucken ist doch nicht schlimm',
          'Ich kann sowieso nicht schlafen',
        ],
        replies: [
          'Gib diesem Gedanken erst mal zehn Minuten. Leg das Handy in ein anderes Zimmer und schau, wo der Drang danach steht.',
          'Nach diesem Tag hast du dir wirklich etwas verdient. Such dir etwas aus, über das du dich morgen noch freust, etwa ein richtiges Essen oder eine lange Dusche.',
          'Vielleicht merkt es wirklich niemand. Du hast das aus eigenen Gründen angefangen, und die zählen auch, wenn keiner zuschaut.',
          'Wenn du hier aufhörst, bleibt es bei einem Ausrutscher, und von einem kommst du viel leichter zurück als von dreien.',
          'Mit dem Gucken fängt die Schleife meistens an. Die App jetzt zu schließen, kostet einen Tipp.',
          'Mit dem Handy daliegen hält dich meist länger wach. Steh auf, geh in einen anderen Raum und lies, bis dir die Augen zufallen.',
        ],
      },
      mission:
        'Speicher den Erlaubnisgedanken, den du am häufigsten hörst, und deine Antwort darauf in den Notizen auf deinem Handy.',
      carry:
        'Gib einem Erlaubnisgedanken einen Namen, wenn du ihn hörst, und antworte ihm wie ein Freund.',
    },
    {
      title: 'Verbindung statt Rückzug',
      opener:
        'Mit wie vielen Menschen hast du diese Woche wirklich geredet, außerhalb der Arbeit und der Familien-WhatsApp-Gruppe? Wenn die ehrliche Zahl klein ist, schreibst du heute auf, wen du erreichen könntest.',
      idea: [
        'Oft füllen Pornos eine Lücke, in die eigentlich Menschen gehören. Wenn du viel allein bist, vergehen ganze Tage ohne ein echtes Gespräch, und das Handy ist immer da.',
        'Schreib zuerst auf, wen du erreichen könntest, und rede dann mit einer Person über irgendwas, ein Spiel oder was du zu Mittag hattest. Oft zu reden hilft anfangs mehr als tief zu reden.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Bei wem könntest du dich melden? Tippe alles an, was passt.',
        options: [
          'Eine enge Freundin oder ein enger Freund',
          'Ein Bruder oder eine Schwester',
          'Mama, Papa oder jemand aus der Familie',
          'Mein Partner oder meine Partnerin',
          'Ein Mentor oder eine Vertrauensperson',
          'Eine Selbsthilfegruppe',
          'Eine Therapeutin oder ein Therapeut',
          'Eine kostenlose Beratungsstelle am Telefon',
        ],
      },
      mission:
        'Schreib heute einer Person von deiner Liste, über irgendwas außer Arbeit.',
      carry:
        'Pornos haben eine Lücke gefüllt, in die Menschen gehören. Schenk heute einem echten Menschen etwas von dieser Zeit.',
    },
    {
      title: 'Erzähl es einem Menschen',
      opener:
        'Einem Menschen zu erzählen, dass du daran arbeitest, kann sich schwerer anfühlen als die Gewohnheit selbst. Heute entscheidest du, wer das sein könnte und wie dein erster Satz klingen würde, auch wenn du ihn erst später sagst.',
      idea: [
        'Es geheim zu halten, heißt, es allein zu tragen, und das hält die Gewohnheit oft am Laufen. Wenn ein Mensch, dem du vertraust, davon weiß, fällt es leichter, bei der Veränderung zu bleiben.',
        'Du entscheidest, wie viel du sagst. „Ich versuche, eine Gewohnheit loszuwerden. Fragst du ab und zu nach?“ reicht völlig. Eine Nachricht pro Woche von jemandem, der Bescheid weiß, hilft am meisten an den Tagen, an denen du hinschmeißen willst.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl eins, das du jetzt machst, und hak es ab, wenn es erledigt ist.',
        options: [
          'Die eine Person auswählen, der ich es erzähle',
          'Meinen ersten Satz aufschreiben',
          'Jemanden bitten, jede Woche nachzufragen',
          'Meinen Plan mit einer Vertrauensperson teilen',
          'Eine kostenlose Beratungsstelle anrufen',
          'Nach einer Selbsthilfegruppe suchen',
        ],
      },
      mission:
        'Such dir einen Menschen aus, dem du vertraust, und erzähl ihm, dass du an einer Gewohnheit arbeitest. Wie viel du sagst, entscheidest du.',
      carry:
        'Eine Gewohnheit hält sich schwerer, wenn ein Mensch, dem du vertraust, davon weiß.',
    },
    {
      title: 'Die Nächte sind am schwersten',
      opener:
        'Wo verbringt dein Handy die Nacht? Wenn es mit dir im Bett liegt, ist es das Letzte, was du vor dem Einschlafen siehst, und das Erste, wonach du greifst. Heute wählst du Schlafgewohnheiten, die es aus dem Bett halten.',
      idea: [
        'Für viele ist die halbe Stunde vor dem Schlafen die riskanteste Zeit, ob um Mitternacht oder um acht Uhr morgens. Du bist müde, und das Handy liegt direkt da. Wer müde ist, sagt schlechter Nein, zu allem.',
        'Die Routine vor dem Schlafen hat also doppelten Nutzen. Sie hilft dir beim Einschlafen und hält das Handy aus dem Bett. Lade es außer Reichweite und nimm für den Wecker etwas anderes.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'Tippe die Schlafgewohnheiten an, die du ausprobieren willst.',
        options: [
          'Licht aus zu einer festen Uhrzeit',
          'Ein echter Wecker statt meines Handys',
          'Ein Buch aus Papier statt eines Bildschirms',
          'Keine Bildschirme im Bett',
          'Ein dunkles, ruhiges Zimmer, auch tagsüber',
          'Eine ruhige Routine vor dem Schlafen',
          'Ich stehe auf, wenn ich nicht schlafen kann',
        ],
      },
      mission:
        'Leg dein Handy eine halbe Stunde vor dem Schlafen ans Ladekabel und tu irgendwas ohne Bildschirm.',
      carry: 'Dein Handy bekommt einen eigenen Schlafplatz, weit weg vom Bett.',
    },
    {
      title: 'Stress abbauen',
      opener:
        'Wenn bei der Arbeit die Vorgaben steigen oder sich die Klausuren stapeln, spürst du es abends in Nacken und Schultern. Heute suchst du dir eine Bewegung aus, die überall passt, wo du gerade bist.',
      idea: [
        'Stress sitzt als Anspannung im Körper, und die Gewohnheit war eine Art, sie rauszulassen. Bewegung erledigt das auch, und danach fühlst du dich nicht schlechter. Zehn Minuten Gehen können einem Drang die Spitze nehmen, auch wenn er nicht immer ganz verschwindet.',
        'Nutz, was gerade da ist, etwa Kniebeugen neben dem Bett oder die Treppe bei der Arbeit.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Wähl eine Bewegung für die nächste Stunde und hak sie dann ab.',
        options: [
          '10 Minuten gehen',
          '20 Kniebeugen machen',
          '10 Liegestütze machen',
          'Fünf Minuten dehnen',
          'Ein paar Körbe werfen oder kicken',
          'Zu zwei Liedern tanzen',
          'Treppe statt Aufzug nehmen',
        ],
      },
      mission:
        'Beweg dich heute nach der Arbeit oder der Uni 15 Minuten, bevor du dich zu Hause hinsetzt.',
      carry:
        'Wenn heute deine Schultern hochwandern, beweg dich zuerst und entscheide danach.',
    },
    {
      title: 'Noch einmal die Welle reiten',
      opener:
        'Einen Drang auszusitzen, fühlt sich die ersten paar Male meist lang und komisch an. Heute machst du es noch einmal, jetzt oder beim nächsten Drang, und achtest darauf, wie lange der Höhepunkt dauert.',
      idea: [
        'Manchmal trifft der Drang härter, meist wenn etwas wehtut, etwa ein Foto aus einer alten Beziehung oder ein mieser Tag bei der Arbeit. Die Welle funktioniert dann genauso, auch wenn sie länger oben bleiben kann.',
        'Jedes Mal, wenn du eine Welle ausreitest, verliert die Gewohnheit ein Stück von ihrem Griff. Über Wochen merken viele, dass der Drang seltener kommt und schneller vorbeigeht, mit schlechten Tagen dazwischen.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt: 'Reite die Welle noch einmal, jetzt oder beim nächsten Drang.',
      },
      mission:
        'Schau beim nächsten Drang auf die Uhr, wenn er am stärksten ist, und noch einmal, wenn er nachlässt.',
      carry:
        'Ein starker Drang kann eine Weile oben bleiben und trotzdem wieder runterkommen.',
    },
    {
      title: 'Was echte Nähe braucht',
      opener:
        'Was willst du eigentlich, irgendwann eine Beziehung oder Freunde, die dich wirklich kennen? Heute benennst du, wovon du mit den Menschen um dich herum mehr haben möchtest.',
      idea: [
        'Pornos können prägen, was du von Menschen erwartest, ohne dass du es merkst. Auf dem Bildschirm ist Nähe sofort da und geht nur in eine Richtung. Mit einem echten Menschen dauert sie Monate, und der hat eigene Launen und Meinungen.',
        'Es hilft zu wissen, was du mit Menschen willst, damit hinter dem Aufhören etwas auf dich wartet.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: 'Wovon willst du mit den Menschen in deinem Leben mehr?',
        options: [
          'Mehr echte Gespräche',
          'Nähe, die in beide Richtungen geht',
          'Vertrauen mit den Menschen, die ich liebe',
          'Selbstvertrauen unter Menschen',
          'Respekt, gegeben und bekommen',
          'Geduld mit anderen und mir selbst',
          'Mehr Spaß mit Freunden',
        ],
      },
      mission:
        'Stell heute jemandem eine echte Frage und lass die Person ausreden, bevor du etwas sagst.',
      carry: 'Echte Menschen kennenzulernen, braucht Zeit, und das ist normal.',
    },
    {
      title: 'Schuld und Scham',
      opener:
        'Nach einem Ausrutscher sagt oft eine Stimme, dass du dich nie ändern wirst, und sie kann den ganzen Tag laut bleiben. Heute lernst du den Unterschied zwischen Schuld und Scham und welcher von beiden du zuhören solltest.',
      idea: [
        'Schuld sagt: „Ich habe etwas falsch gemacht“, und kann dir zeigen, was du anders machen kannst. Scham sagt: „Ich bin falsch“, und bringt Menschen meist dazu, sich zu verstecken, was die Gewohnheit am Laufen hält.',
        'Wer nach einem Rückschlag nachsichtig mit sich ist, findet meist schneller zurück. Rede mit dir so, wie du mit einem Freund reden würdest, der dir dasselbe erzählt.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Tippe die freundlichen Worte an, die du behalten willst.',
        options: [
          'Ich kann gut zu mir sein und mich ändern.',
          'Ich lerne noch, und Lernen braucht Zeit.',
          'Ich gehe mit mir um wie mit einem Freund.',
          'Ein Fehler macht mich nicht zu einem schlechten Menschen.',
          'Über meinen Wert wird nicht verhandelt.',
          'Heute zählt, egal, wie gestern war.',
        ],
      },
      mission:
        'Lies vor dem Schlafen einen der Sätze, die du ausgewählt hast, laut vor, auch wenn es sich komisch anfühlt.',
      carry:
        'Sprich mit dir so, wie du mit einem Freund nach einem Ausrutscher sprechen würdest.',
    },
    {
      title: 'Riskante Zeiten',
      opener:
        'Inzwischen kennst du wahrscheinlich deine riskantesten Momente, vielleicht das Feierabendbier mit den Kollegen oder eine leere Wohnung an einem langen Wochenende. Heute schreibst du einen Wenn-dann-Plan dafür, solange du ruhig bist.',
      idea: [
        'Ein Wenn-dann-Plan verbindet einen riskanten Moment mit einer Handlung, die du vorher gewählt hast: „Wenn ich heute Abend allein bin, rufe ich jemanden an.“ Das klingt zu einfach und funktioniert trotzdem für viele, weil die Entscheidung früher gefallen ist, als du ruhig warst.',
        'Fang mit den Momenten an, die du an Tag 2 angetippt hast, und schreib für jeden einen Plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'plans',
        prompt: 'Tippe die Wenn-dann-Pläne an, die zu deinem Leben passen.',
        options: [
          'Bin ich heute Abend allein, rufe ich jemanden an.',
          'Kann ich nicht schlafen, stehe ich auf und lese.',
          'Wenn ich gestresst bin, gehe ich erst spazieren.',
          'Wenn mich online etwas triggert, schließe ich die App.',
          'Wenn Schlafenszeit ist, bleibt mein Handy draußen.',
          'Wenn ich getrunken habe, schläft mein Handy draußen.',
          'Ist mir langweilig, nehme ich etwas von meiner Liste.',
        ],
      },
      mission:
        'Stell dich dorthin, wo dein riskantester Moment meistens passiert, und sag dort einmal deinen wichtigsten Wenn-dann-Plan.',
      carry:
        'Wenn der Moment kommt, folge dem Plan, statt mit dem Drang zu diskutieren.',
    },
    {
      title: 'Füll die Lücke',
      opener:
        'Späte Abende und freie Tage sind meist die Zeiten, in denen das Handy die meisten Stunden frisst. Heute wählst du, was stattdessen in einen Teil dieser Zeit passen könnte, etwas, das dir ein bisschen Einsatz abverlangt.',
      idea: [
        'Weniger Pornos machen Zeit frei, oft mehr, als man erwartet. Bleibt diese Zeit leer, zieht die Langeweile die alte Gewohnheit gern wieder hinein.',
        'Füll sie bewusst mit etwas, das ein bisschen Mühe kostet, etwa Sport oder einem Kurs, und trag es in deinen Kalender ein, damit es auch passiert.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'Tippe an, wofür du Platz machen willst.',
        options: [
          'Etwas Neues lernen',
          'In einen Sportverein oder Kurs gehen',
          'Ehrenamtlich helfen',
          'Ein kreatives Projekt anfangen',
          'Zeit mit Freunden verbringen',
          'Mehr lesen',
          'Auf ein Ziel hinarbeiten',
        ],
      },
      mission:
        'Trag heute zwanzig Minuten für eine Sache, die du ausgewählt hast, in deinen Kalender ein und halte den Termin.',
      carry:
        'Schenk einen Teil der Zeit, die du zurückbekommst, etwas, das dir wichtig ist.',
    },
    {
      title: 'Was sich verändert',
      opener:
        'Fast drei Wochen dabei: Was würdest du sagen, wenn dich ein Freund fragt, wie es läuft? Heute schaust du ehrlich hin, was sich verändert hat, auch nur ein bisschen, und was sich noch nicht bewegt hat.',
      idea: [
        'Wenn du mitten in einer Veränderung steckst, ist sie schwer zu sehen. Die schweren Tage bleiben im Gedächtnis, und die normalen guten verschwimmen.',
        'Schau also bewusst hin. Vergleich einen normalen Morgen jetzt mit einem aus der ersten Woche, oder zähl, wie oft du den Drang überstanden hast. Manches wird besser sein, manches hat sich noch nicht bewegt.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Was ist bisher anders? Tippe alles an, auch wenn es klein ist.',
        options: [
          'Ich schlafe besser',
          'Mehr Konzentration',
          'Weniger schlechtes Gewissen',
          'Mehr Zeit',
          'Näher an anderen Menschen',
          'Mehr Energie',
          'Mehr Selbstvertrauen',
          'Der Drang geht schneller vorbei',
          'Zu früh für eine Antwort, und das ist okay',
        ],
      },
      mission:
        'Schreib auf Papier alles auf, was seit Tag 1 anders ist, auch wenn es nur eine Zeile ist.',
      carry: 'Such heute eine Sache, die leichter ist als vor drei Wochen.',
    },
    {
      title: 'Frühe Warnzeichen',
      opener:
        'Ein neuer Schichtplan oder eine volle Woche kann deine Routine leise verbiegen, bevor überhaupt ein Drang kommt. Heute benennst du die frühen Zeichen in deiner eigenen Woche, damit auch ein Mensch, dem du vertraust, darauf achten kann.',
      idea: [
        'Die meisten Ausrutscher beginnen Tage vorher, mit Veränderungen, die harmlos aussehen, etwa länger aufbleiben oder Ausreden, um Dinge auszulassen. Das sind frühe Warnzeichen, und deine sind ganz deine eigenen.',
        'Mit ihnen kommst du viel leichter klar als mit einem Drang in voller Stärke. Wenn du eins bemerkst, öffne deinen Plan und tu das Erste, was dort steht.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'Tippe die Zeichen an, die du früh erkennen willst.',
        options: [
          'Lange mit dem Handy aufbleiben',
          'Verheimlichen, was ich tue',
          '„Nur mal gucken“ surfen',
          'Mich von Menschen zurückziehen',
          'Zu wenig schlafen',
          'Mich unruhig fühlen',
          'Mir sagen, dass alles okay ist',
          'Das weglassen, was mir hilft',
        ],
      },
      mission:
        'Erzähl einem Menschen, dem du vertraust, eins deiner Warnzeichen, damit er weiß, wonach er fragen kann.',
      carry:
        'Ein früh erkanntes Warnzeichen ist dein Signal, den Plan zu öffnen.',
    },
    {
      title: 'Dein Plan',
      opener:
        'Deine Antworten aus den letzten drei Wochen sind jetzt ein Plan. Heute liest du ihn durch, solange alles ruhig ist, damit du in der Nacht, in der du ihn brauchst, weißt, wo alles steht.',
      idea: [
        'Der Plan unten ist alles, was du in drei Wochen angetippt hast, von deinen Gründen bis zu den Menschen, denen du schreiben kannst. Er wirkt am besten, wenn du ihn auch an normalen Tagen liest, bevor du ihn brauchst.',
        'Der Drang wird noch eine Weile kommen, besonders nach schlechten Tagen und langen Nächten. Wenn du ausrutschst, öffne den Plan und such den Moment, den er nicht abgedeckt hat. Deine pornofreien Tage bleiben gezählt, und nichts wird zurückgesetzt.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Hier ist der Plan, den du gebaut hast. Lies ihn jetzt einmal von Anfang bis Ende.',
      },
      mission:
        'Mach einen Screenshot von deinem Plan oder schreib die Alternativen auf ein Kärtchen, das in dein Portemonnaie passt.',
      carry:
        'Öffne in einer schlechten Nacht zuerst den Plan, vor allem anderen.',
    },
  ],
};
