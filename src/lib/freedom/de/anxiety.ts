import type { FreedomPathContent } from '../types';

export const ANXIETY_DE: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Frei von Angst: kostenloses 21-Tage-Programm | HopeBegins',
  metaDescription:
    'Ein kostenloses 21-Tage-Programm gegen Angst. Ein paar Minuten am Tag: langsam atmen, Sorgengedanken prüfen und Schritt für Schritt angehen, was du meidest.',
  keywords: [
    'Angst loswerden',
    'Angst überwinden',
    'was hilft gegen Angst',
    'Übungen gegen Angst',
    'Angst Selbsthilfe',
    'KVT bei Angst',
    'was tun bei Panikattacke',
    'Angst beruhigen',
  ],
  intro: [
    'Dieses Programm ist für dich, wenn dir die Angst ständig in den Tag funkt, von der engen Brust vor der Arbeit bis zu den Einladungen, die du immer wieder absagst. In 21 Tagen lernst du, wie Angst in Körper und Kopf funktioniert, und übst, was sie leiser dreht. Es beginnt mit langsamem Atmen und endet damit, dass du dich dem stellst, was du meidest, das Leichteste zuerst.',
    'Jeder Tag dauert ein paar Minuten. Er beginnt mit einem Satz über deinen eigenen Alltag, dann kommen ein Gedanke, eine Übung zum Antippen und eine Mission für später, weg vom Handy. Beim täglichen Check-in sagst du, ob du heute etwas Mutiges getan hast, zum Beispiel einen Schritt auf etwas zu, das die Angst dich meiden lässt, oder eine Übung statt Flucht. Jedes Ja kommt zu einer Gesamtzahl dazu, die nie kleiner wird. Verpasst du einen Tag oder gewinnt die Angst mal, wird nichts zurückgesetzt, und deine Antworten bleiben auf deinem Handy.',
  ],
  marker: {
    ask: 'Heute etwas Mutiges getan?',
    yes: 'Ich habe heute etwas Mutiges getan',
    hard: 'Heute hat die Angst gewonnen',
    yesReply:
      'Das zählt. Jeder mutige Schritt, auch ein kleiner, zeigt deinem inneren Alarm, dass du damit klarkommst. Gut gemacht heute.',
    hardReply:
      'Danke, dass du ehrlich bist. Überleg kurz, wo die Angst heute gewonnen hat, und probier morgen ein kleineres Stück davon. Gerade jetzt helfen zwei Minuten langsames Atmen. Deine mutigen Tage bleiben, wo sie sind.',
    count: { one: '{n} mutiger Tag', many: '{n} mutige Tage' },
  },
  sos: {
    label: 'Gerade jetzt Angst?',
    note: 'Zwei Minuten langsames Atmen',
    tool: 'breathe',
  },
  wins: { one: '{n} Welle beruhigt', many: '{n} Wellen beruhigt' },
  kit: {
    reasons: 'Warum ich das mache',
    signs: 'Wie sich die Angst in meinem Körper zeigt',
    triggers: 'Wann sie meistens auftaucht',
    tools: 'Was mich am schnellsten beruhigt',
    words: 'Was ich mir selbst sage',
    habits: 'Gewohnheiten, die mir guttun',
    steps: 'Schritte hin zu dem, was ich meide',
    people: 'Bei wem ich mich melden kann',
  },
  help: {
    title: 'Wann du dir mehr Hilfe holen solltest',
    text: [
      'Sprich mit einer Ärztin, einem Arzt oder einer Fachperson für psychische Gesundheit, wenn die Angst dich seit ein paar Wochen von Arbeit, Schule, Schlaf oder Treffen mit anderen abhält, oder wenn du Panikattacken hast. Bei neuen körperlichen Beschwerden wie Brustschmerzen oder Atemnot geh zuerst zum Arzt, um eine körperliche Ursache auszuschließen.',
      'Therapie hilft gut bei Angst. Die kognitive Verhaltenstherapie (KVT), auf der dieses Programm aufbaut, gehört zu den am besten untersuchten Behandlungen, und eine Therapeutin oder ein Therapeut kann sie an dein Leben anpassen. Wenn du einen Termin schon länger vor dir herschiebst, kann er einer deiner Schritte in diesem Programm werden.',
      'Wenn du daran denkst, dir das Leben zu nehmen, ruf jetzt die TelefonSeelsorge oder eine Krisenhotline an. Sofort mit jemandem zu reden, kann dir durch die nächste Stunde helfen.',
    ],
  },
  days: [
    {
      title: 'Dein innerer Alarm',
      opener:
        'Wenn dein Herz vor einem Meeting hämmert oder deine Brust in der vollen U-Bahn eng wird, kann es sich anfühlen, als stimme etwas nicht mit dir. Heute erfährst du, was dein Körper da eigentlich tut, und tippst an, wo du es spürst.',
      idea: [
        'Angst ist die Alarmanlage deines Körpers. Wenn dein Gehirn Gefahr wittert, beschleunigt es Herzschlag und Atmung, damit du fliehen oder kämpfen kannst. Bei echter Gefahr hilft das.',
        'Nur geht deine Anlage auch um zwei Uhr nachts los, oder wenn deine Chefin deinen Namen sagt. In dir ist nichts kaputt. Der Alarm ist zu empfindlich eingestellt, und in den nächsten 20 Tagen drehst du ihn leiser.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt:
          'Wie zeigt sich die Angst in deinem Körper? Tippe alles an, was passt.',
        options: [
          'Herzrasen',
          'Enge Brust',
          'Kurzer, schneller Atem',
          'Flauer Magen',
          'Zittrige Hände',
          'Verspannte Schultern',
          'Schwitzen',
          'Kann nicht still sitzen',
          'Rasende Gedanken',
        ],
      },
      mission:
        'Jedes Mal, wenn deine Brust heute eng wird, sag leise zu dir: Das ist mein Alarm.',
      carry: 'Ein lauter Alarm heißt noch lange nicht, dass es brennt.',
    },
    {
      title: 'Länger ausatmen',
      opener:
        'In der vollen S-Bahn, die zwischen zwei Stationen steht, oder im Wartezimmer, bevor du aufgerufen wirst, wird dein Atem oft kurz und schnell, ehe du es merkst. Heute lernst du, ihn zu bremsen, ohne dass es jemand um dich herum sieht.',
      idea: [
        'Wenn der Alarm losgeht, wird dein Atem schnell und flach. Ein langsames, langes Ausatmen schickt die Nachricht zurück, dass du sicher bist, und dein Herz wird ruhiger.',
        'Der Atem ist der eine Teil des Alarms, den du bewusst steuern kannst. Atme ein und zähl dabei bis vier, atme aus und zähl bis sechs. Zwei Minuten davon drehen den Alarm meist eine Stufe herunter, in der S-Bahn oder am Schreibtisch.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Probier jetzt zwei Minuten langsames Atmen, und atme dabei jedes Mal länger aus als ein.',
      },
      mission:
        'Atme heute auf dem Weg zur Arbeit fünfmal so: beim Einatmen bis vier zählen, beim Ausatmen bis sechs.',
      carry:
        'Vor einem schweren Moment heute: drei langsame Atemzüge mit langem Ausatmen.',
    },
    {
      title: 'Wann sie auftaucht',
      opener:
        'Kommt die Unruhe am Sonntagabend, wenn du nach dem langen Essen bei Oma im Bett liegst und der Montag näher rückt? Tippe die Zeiten an, zu denen sie dich meistens erwischt. Sie kommen in den Plan, den du an Tag 21 baust.',
      idea: [
        'Angst hält sich oft an einen Zeitplan. Bei vielen Menschen steigt sie am Sonntagabend oder an dem Tag, an dem eine Rechnung kommt, und mit Müdigkeit oder Hunger wird sie schlimmer.',
        'Wenn du deine Zeiten kennst, kannst du vorplanen, also vor dem Meeting atmen oder das Handy außerhalb des Schlafzimmers laden. Scheint deine Angst aus dem Nichts zu kommen, tippe auch das an und schau in einer Woche noch mal hin.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt:
          'Wann taucht die Angst bei dir meistens auf? Tippe alles an, was passt.',
        options: [
          'Arbeit, Schule oder Uni',
          'Geld',
          'Meine Gesundheit',
          'Was andere von mir denken',
          'Familie',
          'Wenn ich an die Zukunft denke',
          'Nachts',
          'Nachrichten und Social Media',
          'Aus dem Nichts',
        ],
      },
      mission:
        'Schreib vor dem Schlafen eine Zeile dazu, wann die Angst heute kam und was kurz davor passiert war.',
      carry:
        'Wenn die Angst heute steigt, schau auf die Uhr und merk dir, was du gerade gemacht hast.',
    },
    {
      title: 'Zurück ins Jetzt',
      opener:
        'Ein spitzer Kommentar von einer Kundin oder vom Chef, und dein Kopf ist schon bei der Beschwerde und der Abmahnung mit deinem Namen, während dein Körper noch am Schreibtisch sitzt. Heute übst du, deine Aufmerksamkeit zurück in den Raum zu holen.',
      idea: [
        'Angst dreht sich fast immer um die Zukunft. Sie fragt ständig: Was, wenn ich es vermassle? Was, wenn sie sauer sind? Dein Körper reagiert, als wäre dieser Moment schon da.',
        'Deine Sinne können nur vom Jetzt berichten. Wenn du benennst, was du siehst und was unter deinen Händen liegt, holst du deine Aufmerksamkeit zurück in den Raum, und der Alarm hat weniger Futter.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Mach die 5-4-3-2-1-Übung und komm mit deinen fünf Sinnen zurück ins Jetzt. Lass dir Zeit.',
      },
      mission:
        'Nenn heute in der Mittagspause fünf Dinge, die du siehst, bevor du dein Handy in die Hand nimmst.',
      carry:
        'Wenn dein Kopf heute vorausrennt, nenn eine Sache, die du siehst, und eine, die du hörst.',
    },
    {
      title: 'Angst kommt in Wellen',
      opener:
        'Wenn eine unbekannte Nummer auf dem Display deinen Magen absacken lässt, was tust du dann meistens? Lässt du es klingeln und googelst danach die Nummer? Die Übung unten zeigt, was solche schnellen Lösungen hinterher mit dem Gefühl machen.',
      idea: [
        'Angst steigt, erreicht einen Höhepunkt und fällt wieder, meist innerhalb von Minuten, wenn du sie vorbeiziehen lässt. Wer gegen sie ankämpft oder vor ihr flieht, hält die Welle oft länger am Laufen.',
        'Schnelle Erleichterung wie Nachschauen oder Weggehen hilft für einen Moment. Gleichzeitig lernt dein Alarm daraus, dass das Gefühl gefährlich war, und schlägt beim nächsten Mal früher an. Tippe an, was du meistens tust.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Was tust du meistens, wenn die Welle steigt? Tippe eins an und sieh, was es bewirkt.',
        options: [
          'Die Situation verlassen oder meiden',
          'Aufs Handy schauen',
          'Jemanden fragen, ob alles okay ist',
          'Es immer wieder durchgehen',
          'Das Gefühl runterschlucken',
          'Scrollen, um zu vergessen',
          'Mich beschäftigt halten',
        ],
        replies: [
          'Weggehen wirkt schnell und macht das nächste Mal schwerer. Bleib eine Minute länger, als du willst, und schau, was die Welle macht.',
          'Das Handy lenkt dich kurz ab, und wenn du aufschaust, wartet die Sorge schon. Nimm drei langsame Atemzüge, bevor du danach greifst.',
          'Fragen beruhigt dich bis zum nächsten Zweifel, und dann fragst du wieder. Warte erst zehn Minuten und schau, ob das Gefühl von allein sinkt.',
          'Durchgehen fühlt sich an wie Problemlösen, hält den Alarm aber meist nur am Klingeln. Schreib die Sorge auf und schau sie später an, zu einer festen Zeit.',
          'Ein runtergeschlucktes Gefühl kommt meist zurück. Benenn es stattdessen, laut, wenn es geht: Das ist Angst, und sie geht vorbei.',
          'Scrollen betäubt eine Weile und liefert oft gleich neue Sorgen mit. Probier stattdessen zwei Minuten Gehen oder ein Glas Wasser.',
          'Beschäftigt sein klappt, bis du anhältst, und dann wartet die Sorge in der Stille. Halte bewusst eine Minute inne und lass das Gefühl steigen und fallen.',
        ],
      },
      mission:
        'Wenn heute eine Welle kommt, stell einen Timer auf drei Minuten und tu nichts, bis er klingelt.',
      carry:
        'Wenn heute eine Welle kommt, lass sie steigen und schau zu, wie sie von allein fällt.',
    },
    {
      title: 'Die Was-wäre-wenns prüfen',
      opener:
        'Eine Nachricht vom Chef, in der nur steht „Können wir nach Feierabend kurz reden?“, kann einen ganzen Nachmittag mit Was-wäre-wenns füllen. Heute nimmst du dir das lauteste vor und prüfst es.',
      idea: [
        'Deine Gedanken und dein Alarm füttern sich gegenseitig. Ein Gedanke wie „Was, wenn ich das vermassle?“ treibt deinen Puls hoch, und ein schneller Puls lässt den Gedanken noch wahrer wirken.',
        'Ein Sorgengedanke ist eine Vermutung, und eine Vermutung kannst du prüfen. Wie wahrscheinlich ist das wirklich? Was würdest du einem Freund oder einer Freundin mit demselben Gedanken sagen? Frag dich beides, bevor du ihm glaubst.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Nimm dir den lautesten Sorgengedanken von heute vor und prüf ihn mit dem Gedanken-Check, Schritt für Schritt.',
      },
      mission:
        'Schreib heute ein Was-wäre-wenn auf und daneben, was wahrscheinlicher passieren wird.',
      carry:
        'Wenn heute ein Was-wäre-wenn auftaucht, frag dich: Was passiert wahrscheinlicher?',
    },
    {
      title: 'Denkfallen',
      opener:
        'Wenn nach deiner Nachricht im Gruppenchat mit Freunden eine Stunde lang Stille herrscht und daraus „Die haben genug von mir“ wird, bist du gerade in eine Denkfalle getappt. Heute lernst du, in welche du am häufigsten tappst und wie du sie erwischst.',
      idea: [
        'Ein ängstlicher Kopf tappt immer wieder in dieselben paar Fallen, etwa das Schlimmste erwarten oder raten, was andere denken. Wenn du müde bist, passiert das öfter.',
        'Sobald du sagen kannst „Das ist Gedankenlesen“, klingt der Gedanke eher wie eine alte Gewohnheit von dir. Zu jeder Falle gibt es eine Frage, die sie entlarvt. Tippe unten eine an.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Welche Fallen kommen dir bekannt vor? Tippe eine an und sieh, wie du sie erwischst.',
        options: [
          'Das Schlimmste erwarten',
          'Die Zukunft vorhersagen',
          'Gedankenlesen',
          'Schwarz-Weiß-Denken',
          'Muss-Sätze',
          'Alles auf mich beziehen',
        ],
        replies: [
          'Ein Fehler bei der Arbeit wird in deinem Kopf zur Kündigung. Frag dich: Was ist am wahrscheinlichsten, und käme ich zurecht, wenn das Schlimmste wirklich passiert?',
          'Du bist dir sicher, dass etwas schiefgeht, bevor es überhaupt passiert ist. Zähl mal, wie oft deine sorgenvollen Vorhersagen wirklich eingetreten sind.',
          'Du meinst zu wissen, was andere über dich denken, und meistens ist es das Schlimmste. Was weißt du wirklich, und was rätst du nur?',
          'Entweder voller Erfolg oder totales Versagen, dazwischen gibt es nichts. Wie sähe hier eine Sechs von zehn aus?',
          'Regeln wie „Ich darf nie Fehler machen“ bestimmen deinen Tag. Würdest du einen Freund oder eine Freundin an dieser Regel messen?',
          'Die schlechte Laune von jemandem wird zu deiner Schuld, obwohl sie viele Ursachen haben kann. Überleg dir zwei andere Erklärungen.',
        ],
      },
      mission:
        'Schreib heute Abend auf Papier einen Sorgengedanken von heute auf und den Namen seiner Falle.',
      carry: 'Erwisch heute eine Denkfalle und nenn sie beim Namen.',
    },
    {
      title: 'Gib der Sorge eine Zeit',
      opener:
        'Sorgen um die Nebenkostenabrechnung oder den Blutdruck deiner Mutter warten nicht auf einen guten Moment. Sie tauchen am Schreibtisch auf und folgen dir bis unter die Dusche. Heute bekommen sie eine eigene Zeit.',
      idea: [
        'Einfach aufhören, sich Sorgen zu machen, klappt selten. Die Sorgenzeit geht anders vor: Du hebst deine Sorgen für etwa 15 Minuten auf, jeden Tag zur gleichen Uhrzeit.',
        'Wenn eine Sorge kommt, schreib sie auf und sag ihr: „Später.“ In der Sorgenzeit fragst du bei jeder, ob du etwas tun kannst. Wenn ja, such dir den ersten Schritt aus. Wenn nein, streich sie für heute.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Heb die Sorgen von heute für später auf und setz dich dann in deiner Sorgenzeit mit ihnen hin.',
      },
      mission:
        'Setz dich heute zu deiner Sorgenzeit an einen Tisch, weg vom Bett, und geh deine Liste durch.',
      carry:
        'Sag heute jeder Sorge, die auftaucht: Später, in meiner Sorgenzeit.',
    },
    {
      title: 'Was dein Körper braucht',
      opener:
        'Ist dein Frühstück ein großer Coffee to go auf dem Weg zur Arbeit, und nachmittags kommt noch ein Energydrink dazu? Ein Teil des Herzrasens um zehn Uhr könnte vom Koffein kommen. Such dir eine kleine Änderung für diese Woche aus.',
      idea: [
        'Kaffee und Energydrinks beschleunigen dein Herz, und ein schnelles Herz fühlt sich sehr nach Angst an. Genauso das Zittern nach einer ausgelassenen Mahlzeit. Mit wenig Schlaf geht der Alarm leichter los.',
        'Alkohol beruhigt manche für einen Abend und macht den nächsten Tag schlimmer. Meist sind diese Dinge nicht die Ursache der Angst. Sie drehen aber die Lautstärke hoch, und sie sind leichter zu ändern als das meiste.',
      ],
      practice: {
        kind: 'pick',
        kit: 'habits',
        prompt:
          'Welche kleinen Änderungen könntest du diese Woche ausprobieren? Tippe an, was passt.',
        options: [
          'Weniger Kaffee nach dem Mittagessen',
          'Eine feste Schlafenszeit',
          'Richtige Mahlzeiten, auch Frühstück',
          'Jeden Tag ein kurzer Spaziergang',
          'Weniger Alkohol',
          'Handy weg eine Stunde vor dem Schlafen',
          'Mehr Wasser über den Tag',
        ],
      },
      mission:
        'Mach heute Abend dein Frühstück für morgen fertig, damit du isst, bevor du aus dem Haus gehst.',
      carry:
        'Tu heute eine Kleinigkeit für deinen Körper, etwa ein richtiges Mittagessen oder früher ins Bett.',
    },
    {
      title: 'Beweg dich',
      opener:
        'An Tagen, an denen dein Fuß von morgens bis fünf unter dem Schreibtisch wippt, kommt dein Körper oft nicht zur Ruhe, selbst wenn du dich endlich zum Scrollen hinlegst. Such dir heute eine Art aus, dich zu bewegen, und mach es, bevor der Tag vorbei ist.',
      idea: [
        'Angst füllt deinen Körper mit Energie zum Fliehen oder Kämpfen. Wenn du still sitzt, kann diese Energie nirgendwohin, also schwirrt sie als Anspannung und unruhige Gedanken herum.',
        'Bewegung verbraucht einen Teil davon, und danach kommst du leichter zur Ruhe. Ein flotter Spaziergang zählt schon, genauso wie Tanzen zu einem Lied in deinem Zimmer.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Such dir eine Art aus, dich heute zu bewegen, und hak sie ab, wenn du sie gemacht hast.',
        options: [
          '10 Minuten spazieren gehen',
          '5 Minuten dehnen',
          'Zu einem Lied tanzen',
          'Die Treppe nehmen',
          'Eine Minute Hampelmänner',
          'Ein Zimmer schnell aufräumen',
        ],
      },
      mission:
        'Geh heute nach der Arbeit zehn Minuten spazieren, bevor du dich hinsetzt oder aufs Handy schaust.',
      carry:
        'Wenn die Angst heute in deinem Körper summt, beweg dich. Schon ein kurzer Gang hilft.',
    },
    {
      title: 'Was du gemieden hast',
      opener:
        'Wenn du eine Stunde vor einer Party „Sorry, mir geht’s nicht so gut“ schreibst, kommt die Erleichterung schnell. Später, wenn du durch die Storys der anderen scrollst, wird sie oft schwer. Heute schaust du ehrlich hin, was du in letzter Zeit auslässt.',
      idea: [
        'Meiden wirkt sofort. Du lässt den Anruf sein oder schiebst den Arzttermin auf, und die Erleichterung fühlt sich an wie der Beweis, dass es richtig war.',
        'Weil du nie hingehst, erfährst du aber nie, dass es machbar gewesen wäre. Die Angst bleibt gleich groß, und die Liste der Dinge, die du meidest, wird länger. Heute geht es nur darum, die Liste anzuschauen.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Was hast du in letzter Zeit gemieden? Tippe alles an, was passt, und lass es für heute dabei.',
        options: [
          'Einen Anruf oder eine Nachricht',
          'Einen Ort',
          'Ein Gespräch',
          'Eine Aufgabe oder eine Frist',
          'Einen Arztbesuch',
          'Mit Leuten weggehen',
          'Familientreffen',
          'Meine Meinung sagen',
        ],
      },
      mission:
        'Schreib heute alles kurz auf, was du meiden willst, sobald es passiert.',
      carry:
        'Was du heute meidest, kommt auf die Liste. Morgen fängst du ganz unten an.',
    },
    {
      title: 'Bau deine Leiter',
      opener:
        'Eine lange Liste mit allem, was du meidest, kann dich erschöpfen, bevor du überhaupt etwas davon angehst. Heute bringst du sie in eine Reihenfolge, das Leichteste nach unten, und findest einen ersten Schritt, der klein genug ist, um ihn wirklich zu gehen.',
      idea: [
        'Aus dem Meiden kommst du heraus, indem du dich den Dingen der Reihe nach stellst, das Leichteste zuerst. Eine gute erste Sprosse macht dich etwas nervös und ist trotzdem klar machbar. Macht sie dir große Angst, teil sie in etwas Kleineres.',
        'Bleib bei jedem Schritt, bis die Angst nachlässt, und wiederhole ihn ein paar Mal, bevor du weiter hochsteigst. Beim zweiten Mal ist es meist leichter. Daran merkst du, dass die nächste Sprosse dran ist.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Welche Schritte könntest du gehen? Tippe die an, die schwer, aber machbar wirken.',
        options: [
          'Einen Anruf von unbekannter Nummer annehmen',
          'Die aufgeschobene Nachricht abschicken',
          'Ein Telefonat von zwei Minuten führen',
          'Zu dem Ort hin und zurück gehen',
          'Fünf Minuten mit der Aufgabe anfangen',
          'Im Meeting oder in der Gruppe etwas sagen',
          'Den aufgeschobenen Termin ausmachen',
          'Zu einem kleinen Treffen zusagen',
          'Zwei Minuten beim Gefühl bleiben',
        ],
      },
      mission:
        'Schreib deine Leiter auf Papier, das Leichteste unten, und kreis die erste Sprosse ein.',
      carry:
        'Fang mit der untersten Sprosse an, auch wenn sie zu leicht aussieht.',
    },
    {
      title: 'Geh einen Schritt',
      opener:
        'Was steht auf der untersten Sprosse deiner Leiter? Vielleicht einen Anruf von einer unbekannten Nummer annehmen oder die Nachricht abschicken, auf der du seit einer Woche sitzt. Heute gehst du diesen Schritt, oder einen kleineren, wenn er sich noch zu groß anfühlt.',
      idea: [
        'Heute gehst du die unterste Stufe deiner Leiter. Rechne damit, dass die Angst am Anfang steigt. Das heißt, die Übung wirkt.',
        'Bleib, bis sie langsam sinkt, oft früher als gedacht. Bewerte sie am Anfang und am Ende auf einer Skala von null bis zehn. Wird es zu viel, hör auf, atme langsam und nimm beim nächsten Mal einen kleineren Schritt.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Such dir aus, wie du deinen Schritt heute gehst, und hak ihn ab, wenn er geschafft ist.',
        options: [
          'Den kleinsten Schritt auf meiner Liste gehen',
          'Es nur zwei Minuten lang machen',
          'Es mit jemandem an meiner Seite machen',
          'Es tun, dann meine Angst bewerten (0 bis 10)',
        ],
      },
      mission:
        'Geh deinen ersten Leiterschritt heute vor dem Mittagessen, dann hat die Sorge weniger Zeit zu wachsen.',
      carry:
        'Wenn die Angst bei deinem Schritt steigt, übst du gerade. Bleib und lass sie fallen.',
    },
    {
      title: 'Lass eine Absicherung weg',
      opener:
        'Wie oft liest du eine Nachricht noch mal, bevor du sie abschickst, und wie oft schaust du nach, ob sie schon gelesen wurde? Probier heute, eine dieser Gewohnheiten ein bisschen wegzulassen, und achte darauf, was passiert.',
      idea: [
        'Absicherungen sind Dinge, die du tust, um weniger Angst zu haben, etwa dir Bestätigung holen oder eine Nachricht vor dem Senden noch mal lesen. Für einen Moment helfen sie.',
        'Mit der Zeit hält dein Alarm die Gewohnheit für das, was dich beschützt hat, und bleibt auf höchster Stufe. Lass eine weg, auch nur ein bisschen, und du merkst, dass es ohne ging. Wenn Kontrollieren oder Nachfragen Stunden deines Tages frisst, kann dich eine Therapeutin oder ein Therapeut dabei begleiten.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Such dir eine Absicherung aus, die du heute ein bisschen weglässt.',
        options: [
          'Einmal weniger um Bestätigung bitten',
          'Einmal nachschauen, dann aufhören',
          'Eine Nachricht senden, ohne sie nochmal zu lesen',
          'Fünf Minuten länger bleiben, bevor ich gehe',
          'Die zusätzliche Vorbereitung weglassen',
        ],
      },
      mission:
        'Warte zehn Minuten, wenn du das nächste Mal nachschauen oder noch mal fragen willst.',
      carry: 'Lass heute eine Kontrolle aus und schau, wie es dir ohne geht.',
    },
    {
      title: 'Sprich freundlich mit dir',
      opener:
        'Wenn deine Stimme im Meeting zittert, wartet danach in der Kaffeeküche oft eine zweite Stimme, die sagt, dass es alle gemerkt haben. Heute legst du dir zurecht, was du ihr antwortest.',
      idea: [
        'Ängstliche Momente kommen oft mit einer harten inneren Stimme: „Was ist los mit dir? Reiß dich zusammen.“ Diese Stimme legt Angst auf die Angst und macht den Alarm lauter.',
        'Antworte ihr so, wie es ein guter Freund oder eine gute Freundin tun würde. Leg dir die Worte vorher zurecht, denn im Moment selbst fallen sie einem schwer ein. Nimm Sätze, die du glaubst, auch wenn sie sich die ersten Male seltsam anfühlen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Welche Worte würden dir in einem ängstlichen Moment helfen? Tippe die an, die sich wahr anfühlen.',
        options: [
          'Das ist Angst. Sie geht vorbei.',
          'Ich habe das schon mal durchgestanden.',
          'Ich kann das fühlen und trotzdem tun, was zählt.',
          'Eins nach dem anderen.',
          'Mein Körper versucht, mich zu schützen.',
          'Ich halte es aus, es noch nicht zu wissen.',
          'Ich schaffe noch einen langsamen Atemzug.',
        ],
      },
      mission:
        'Schreib einen deiner freundlichen Sätze auf einen kleinen Zettel und steck ihn ins Portemonnaie.',
      carry:
        'Wenn die harte Stimme heute loslegt, antworte mit einem deiner freundlichen Sätze.',
    },
    {
      title: 'Mit dem Nichtwissen leben',
      opener:
        'Wenn du sicher wissen willst, wer zum Klassentreffen kommt oder was im Befund steht, fragst und schaust du oft den ganzen Tag nach. Heute übst du, eine kleine Sache absichtlich offen zu lassen, und schaust, wie es dir damit geht.',
      idea: [
        'Viel Angst ist Hunger nach Gewissheit. Du suchst und fragst, bis du dich sicher fühlst, und das Gefühl hält nie lange, weil niemand bei Menschen oder der Zukunft sicher sein kann.',
        'Nichtwissen auszuhalten wird mit Übung leichter. Fang da an, wo es wenig kostet, etwa eine Stunde warten, bevor du nach einer Antwort schaust. Danach werden auch die größeren Ungewissheiten ein Stück leichter.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Such dir eine kleine Art aus, heute das Nichtwissen zu üben.',
        options: [
          'Etwas Kleines entscheiden, ohne zu recherchieren',
          'Eine Nachricht senden, dann das Handy weglegen',
          'Einen Plan offen lassen',
          'Eine Stunde warten, bevor ich nachschaue',
          'Ein Was-wäre-wenn mit „vielleicht“ beantworten',
        ],
      },
      mission:
        'Such dir heute dein Mittagessen oder deinen Heimweg aus, ohne vorher jemanden zu fragen oder zu googeln.',
      carry:
        'Beantworte heute ein Was-wäre-wenn mit „vielleicht“ und mach weiter mit dem, was du gerade tust.',
    },
    {
      title: 'Eine Minute Jetzt',
      opener:
        'Dein Kopf kann die ganze Fahrt zur Arbeit mit etwas verbringen, das erst am Samstag passiert, während der Kaffee in deiner Hand kalt wird. Heute übst du, ihn zur Tasse zurückzuholen, so oft er abschweift.',
      idea: [
        'Achtsamkeit heißt, deine Aufmerksamkeit zu dem zurückzuholen, was du gerade tust, jedes Mal, wenn die Angst sie in die Zukunft zieht. Du verlierst sie schnell wieder. Genau das Zurückholen ist die Übung.',
        'Am besten klappt es in ganz normalen Momenten, beim ersten Schluck Kaffee oder auf dem Weg zur Bushaltestelle. Eine Minute volle Aufmerksamkeit gönnt deinem Kopf eine kurze Pause von den Was-wäre-wenns.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Such dir einen Alltagsmoment aus, den du heute langsam und mit voller Aufmerksamkeit erlebst.',
        options: [
          'Langsam etwas trinken',
          'Auf fünf Geräusche hören',
          'Einen Bissen langsam essen',
          'Beim Gehen meine Füße spüren',
          'Langsam die Hände waschen',
        ],
      },
      mission:
        'Iss die ersten drei Bissen deiner nächsten Mahlzeit langsam und achte auf den Geschmack.',
      carry:
        'Schenk heute einer ganz normalen Minute deine volle Aufmerksamkeit. Wenn du abschweifst, hol dich zurück.',
    },
    {
      title: 'Lass jemanden rein',
      opener:
        '„Alles gut“ ist die einfache Antwort, wenn deine Schwester oder ein Freund fragt, warum du so still bist. Heute suchst du dir jemanden aus, der stattdessen die Wahrheit hören könnte, auch in einem einzigen kurzen Satz.',
      idea: [
        'Angst macht still. Du hast Sorge, anderen zur Last zu fallen oder dass sie es nicht verstehen, und was du in dir verschließt, wirkt oft größer, als es ist.',
        'Wenn du einem Menschen, dem du vertraust, davon erzählst, bringt das meistens etwas Erleichterung, und an schweren Tagen kann dann jemand nach dir schauen. Der erste Satz darf kurz sein: „Ich hab in letzter Zeit viel Angst.“',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt:
          'Bei wem könntest du dich melden? Tippe alle an, die dir einfallen.',
        options: [
          'Eine Freundin oder ein Freund',
          'Jemand aus der Familie',
          'Mein Partner oder meine Partnerin',
          'Jemand von der Arbeit oder aus der Klasse',
          'Eine Vertrauensperson, etwa Mentor oder Trainerin',
          'Eine Therapeutin oder ein Therapeut',
          'Eine kostenlose Beratungsstelle am Telefon',
        ],
      },
      mission:
        'Sag oder schreib heute Abend einem Menschen, dem du vertraust: „Ich hab in letzter Zeit viel Angst.“',
      carry:
        'Erzähl es einem Menschen. Wie viel mehr du sagst, kannst du später entscheiden.',
    },
    {
      title: 'Was die Angst dich gekostet hat',
      opener:
        'Wie viele Geburtstage und Abende mit Freunden hat dir die Angst dieses Jahr schon ausgeredet? Heute zählst du zusammen, was sie dich gekostet hat, und entscheidest, was du dir als Erstes zurückholen willst.',
      idea: [
        'Angst nimmt dir Dinge so langsam weg, dass du irgendwann aufhörst zu zählen. Hier fällt eine Party aus, da geht eine Nacht für Was-wäre-wenns drauf.',
        'Wenn du weißt, was du zurückwillst, hast du einen Grund für die schweren Schritte in diesem Programm. Macht dir ein Schritt Angst, hilft es, dich daran zu erinnern, wofür du es tust.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Was willst du dir von der Angst zurückholen? Tippe alles an, was dir wichtig ist.',
        options: [
          'Zeit mit Menschen, die ich liebe',
          'Besserer Schlaf',
          'Gut klarkommen in Job oder Schule',
          'Neues ausprobieren',
          'Den Moment genießen',
          'Meine Gesundheit',
          'Mich wieder wie ich selbst fühlen',
        ],
      },
      mission:
        'Kleb deinen wichtigsten Grund auf einem Zettel neben die Wohnungstür, wo du ihn morgen siehst.',
      carry: 'Denk in einem schweren Moment heute zuerst an deinen Grund.',
    },
    {
      title: 'Was bei dir wirkt',
      opener:
        'Von allem, was du hier ausprobiert hast: Zu welcher Übung hast du wirklich gegriffen, als es schlimm wurde, am Schreibtisch oder auf dem Heimweg? Die, die du jetzt auswählst, kommen morgen in deinen Plan.',
      idea: [
        'Du hast in drei Wochen viele Übungen ausprobiert, und ein paar davon haben vermutlich die meiste Arbeit gemacht. Bei jedem Menschen sind es andere.',
        'Such dir deine jetzt aus, solange du ruhig bist, statt mit Herzrasen nach ihnen zu suchen. Eine Übung, die auch nur ein bisschen geholfen hat, gehört auf die Liste. Morgen kommen sie in deinen Plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'tools',
        prompt:
          'Welche Übungen haben dir am meisten geholfen? Tippe die an, die in deinen Plan sollen.',
        options: [
          'Langsames Atmen',
          'Die 5-4-3-2-1-Übung',
          'Sorgenzeit',
          'Meine Gedanken prüfen',
          'Die Denkfalle benennen',
          'Ein Spaziergang',
          'Mit jemandem reden',
          'Meine freundlichen Sätze',
          'Eine Minute volle Aufmerksamkeit',
        ],
      },
      mission:
        'Nutz heute unterwegs oder in der Pause zwei Minuten lang deine beste Übung, während du ruhig bist.',
      carry: 'Üben an ruhigen Tagen macht die schweren Tage leichter.',
    },
    {
      title: 'Dein Plan',
      opener:
        'Alles, was du in diesen Tagen angetippt hast, kommt jetzt auf einer Seite zusammen, in dem Plan, den du um zwei Uhr nachts oder auf dem Weg zu einem schweren Gespräch öffnen kannst. Heute liest du ihn einmal in Ruhe durch.',
      idea: [
        'Angst kann sich anfühlen wie Herzrasen ohne Erklärung. Inzwischen weißt du, dass es ein Alarm ist, der zu leicht losgeht, und du hast Wege, ihn leiser zu drehen.',
        'Er wird wieder losgehen, vielleicht an einem Sonntagabend oder vor etwas Neuem. Dann öffne den Plan unten. Er besteht aus deinen eigenen Antworten, und die nächste Sprosse deiner Leiter steht auch drin.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Hier ist dein Plan, gebaut aus deinen Antworten. Öffne ihn, wenn der Alarm losgeht.',
      },
      mission:
        'Such dir deine nächste Sprosse aus, gib ihr ein Datum und erzähl einem Menschen davon.',
      carry:
        'Wenn der Alarm wieder losgeht, öffne deinen Plan und nutze eine Übung daraus.',
    },
  ],
};
