import type { FreedomPathContent } from '../types';

export const OVERTHINKING_DE: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'Grübeln stoppen: kostenloses 21-Tage-Programm | HopeBegins',
  metaDescription:
    'Kostenloses 21-Tage-Programm gegen Grübeln. Ein paar Minuten am Tag: ein kurzer Gedanke, eine KVT-Übung zum Antippen und eine Mission raus aus der Schleife.',
  keywords: [
    'Grübeln stoppen',
    'Gedankenkarussell stoppen',
    'Grübeln in der Nacht',
    'nachts nicht abschalten können',
    'Overthinking',
    'zu viel nachdenken',
    'Sorgen loslassen',
    'Grübeln Übungen',
  ],
  intro: [
    'Dieses Programm ist für dich, wenn dein Kopf nicht loslässt, ob es ein Gespräch ist, das du auf dem Heimweg immer wieder abspielst, oder die Was-wäre-wenns über morgen, die anfangen, sobald das Licht aus ist. Grübeln fühlt sich an wie Problemlösen. Meistens hält es dich nur wach. In 21 Tagen lernst du, eine Schleife früh zu bemerken und auszusteigen, und am Ende hast du einen Plan aus deinen eigenen Antworten.',
    'Jeder Tag dauert etwa fünf Minuten. Er beginnt mit einem Satz über deinen eigenen Alltag, dann kommen ein kurzer Gedanke aus der KVT, eine Übung zum Antippen und eine Mission für später. Der tägliche Check-in zählt die Tage, an denen du aus einer Schleife aussteigst, und diese Zahl wird nie kleiner. Ein verpasster Tag oder eine Nacht, in der die Schleife gewinnt, setzt nichts zurück, und deine Antworten bleiben auf deinem Handy.',
  ],
  marker: {
    ask: 'Heute aus einer Schleife ausgestiegen?',
    yes: 'Ich bin heute aus einer Schleife ausgestiegen',
    hard: 'Heute hat die Schleife gewonnen',
    yesReply:
      'Gut gemacht. Jedes Mal, wenn du aussteigst, erkennst du die nächste Schleife ein bisschen leichter.',
    hardReply:
      'An manchen Tagen gewinnt die Schleife. Merk dir, wann sie dich erwischt hat, denn dann solltest du morgen bereit sein. Setz jetzt „Ich habe gerade den Gedanken:“ davor und tritt einen Schritt zurück. Deine Gesamtzahl bleibt, wie sie war.',
    count: {
      one: '{n} Tag raus aus der Schleife',
      many: '{n} Tage raus aus der Schleife',
    },
  },
  sos: {
    label: 'Hängst du in einer Schleife?',
    note: 'In zwei Minuten Abstand vom Gedanken nehmen',
    tool: 'unhook',
  },
  wins: { one: '{n} Schleife verlassen', many: '{n} Schleifen verlassen' },
  kit: {
    reasons: 'Warum ich das mache',
    loops: 'Worüber mein Kopf grübelt',
    times: 'Wann Schleifen anfangen',
    signs: 'Frühe Zeichen, dass ich grüble',
    swaps: 'Was mich rausholt',
    words: 'Was ich mir selbst sage',
    setup: 'So habe ich Handy und Nächte eingerichtet',
    people: 'Mit wem ich reden kann',
  },
  help: {
    title: 'Wann du dir mehr Hilfe holen solltest',
    text: [
      'Sprich mit einer Ärztin, einem Arzt oder einer Fachperson für psychische Gesundheit, wenn das Grübeln seit zwei Wochen oder länger an den meisten Tagen mit gedrückter Stimmung einhergeht oder du seit Wochen schlecht schläfst. Melde dich auch, wenn dir deine Gedanken Angst machen oder nicht aufhören, oder wenn du ihretwegen Arbeit, Schule oder Alltag kaum noch schaffst.',
      'Therapie hilft gut gegen Grübeln. In einer kognitiven Verhaltenstherapie lernst du mit einer Fachperson die gleichen Fähigkeiten wie in diesem Programm, mit jemandem an deiner Seite, der sie an dein Leben anpasst.',
      'Wenn du daran denkst, dir das Leben zu nehmen, ruf jetzt die TelefonSeelsorge oder eine Krisenhotline an, oder geh in die nächste Notaufnahme. Die Nummer steht auf dieser Seite, und dort hört dir jemand zu.',
    ],
  },
  days: [
    {
      title: 'Die Schleife',
      opener:
        'Woran denkt dein Kopf, wenn das Licht aus ist und das Handy endlich umgedreht daliegt? Bei manchen ist es ein Gespräch vom Nachmittag, bei anderen eine Rechnung, die vor dem Gehalt fällig ist. Heute benennst du die Themen, zu denen dein Kopf immer wieder zurückkehrt.',
      idea: [
        'Grübeln fühlt sich an, als würdest du etwas klären, als wäre die Antwort nur noch eine Runde entfernt. Meistens endet die Stunde, wo sie angefangen hat, und du bist müder.',
        'Es gibt zwei Arten. Die eine spielt die Vergangenheit ab, also was du gesagt oder versäumt hast. Die andere probt die Zukunft und was schiefgehen könnte. Beide drehen sich im Kreis. Zum Aussteigen hilft es zu wissen, zu welchen Themen dein Kopf zurückkehrt.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Worüber grübelt dein Kopf am meisten? Tippe alles an, was passt.',
        kit: 'loops',
        options: [
          'Was ich gesagt oder getan habe',
          'Meine Fehler',
          'Was andere von mir denken',
          'Die Zukunft',
          'Geld',
          'Beziehungen',
          'Entscheidungen',
          'Meine Gesundheit',
          'Arbeit, Schule oder Uni',
        ],
      },
      mission:
        'Schreib auf irgendeinen Zettel die eine Sache, die dein Kopf heute am meisten abgespielt hat. Ein paar Wörter reichen.',
      carry:
        'Erwisch deinen Kopf heute beim Kreisen. Mehr gibt es an Tag 1 nicht zu tun.',
    },
    {
      title: 'Wann es anfängt',
      opener:
        'Das Abspielen fängt vielleicht direkt an, wenn du auf Senden drückst, oder wenn es in der Wohnung endlich still ist und nur noch der Kühlschrank brummt. Heute achtest du auf den Moment, in dem deine Schleifen beginnen, und schreibst ihn auf.',
      idea: [
        'Schleifen halten sich oft an einen Zeitplan. Bei vielen ist es im Bett, wenn das Licht aus ist. Bei anderen direkt nach einem Gespräch oder auf dem Heimweg.',
        'Wenn du deine Zeiten kennst, kannst du etwas bereithalten, bevor die Schleife auftaucht. Die nächsten Tage geben dir solche Dinge an die Hand.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Wann fangen Schleifen bei dir meistens an? Tippe alles an, was passt.',
        kit: 'times',
        options: [
          'Im Bett',
          'Nach einem Gespräch',
          'Nachdem ich eine Nachricht geschickt habe',
          'Wenn ich allein bin',
          'Beim Scrollen',
          'Unter der Dusche',
          'Unterwegs in Bus oder Bahn',
          'Nach einem Fehler',
          'Wenn ich müde bin',
        ],
      },
      mission:
        'Jedes Mal, wenn heute eine Schleife anfängt, notier kurz die Uhrzeit und wo du bist.',
      carry:
        'Wenn heute eine Schleife anfängt, schau auf die Uhr. Deine Schleifen halten sich wahrscheinlich an einen Zeitplan.',
    },
    {
      title: 'Gib ihr einen Namen',
      opener:
        'Wenn dein Daumen schon hochscrollt, um den Chat von gestern noch mal zu lesen, bevor du dich überhaupt dafür entschieden hast, läuft die Schleife bereits. Heute übst du, diesen Moment zu erwischen und ihm einen Namen zu geben.',
      idea: [
        'Eine Schleife zu benennen klingt zu einfach, um zu wirken. Wenn du im Kopf sagst „Da ist die Schleife wieder“, stehst du einen Schritt neben dem Gedanken. Du sprichst über ihn, statt in ihm zu stecken.',
        'Meistens geht der Gedanke nicht sofort weg. Dafür bekommst du ein, zwei Sekunden, um zu entscheiden, was du als Nächstes tust, und an manchen Tagen reicht das, um das Handy wegzulegen.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Such dir eine Art aus, heute eine Schleife zu benennen.',
        options: [
          'Im Kopf sagen: „Da ist die Schleife“',
          'Meiner üblichen Schleife einen Spitznamen geben',
          'Das Thema in drei Wörtern benennen',
          'Nach dem Benennen langsam ausatmen',
        ],
      },
      mission:
        'Mach heute auf Papier für jede Schleife, die du benennst, einen Strich, und zähl sie heute Abend.',
      carry:
        'Da ist die Schleife wieder. Benenn sie und mach weiter mit dem, was du gerade getan hast.',
    },
    {
      title: 'Kann ich jetzt etwas tun?',
      opener:
        'Manche Sorgen fahren die ganze Woche mit, vom Weg zur Arbeit bis an den Abendbrottisch. Kannst du heute wirklich etwas gegen deine tun? Du sortierst sie nach dieser Antwort und kümmerst dich um die mit einem Ja.',
      idea: [
        'Manche Sorgen sind nützlich. Wenn du am Freitag eine Klausur schreibst, bringt dich die Sorge vielleicht dazu, heute Abend zu lernen. Andere Sorgen geben dir nichts zu tun, etwa was jemand mit einer knappen Antwort gemeint hat.',
        'Also sortier sie. Gibt es etwas zu tun, wird die Sorge zur Aufgabe, und du erledigst die Aufgabe. Gibt es nichts zu tun, park sie und mach mit deinem Tag weiter.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Denk an eine Sorge. Was passt am besten zu ihr?',
        options: [
          'Ich kann heute etwas tun',
          'Ich kann später etwas tun',
          'Das liegt nicht in meiner Hand',
          'Das weiß ich noch nicht',
        ],
        replies: [
          'Dann kann sie zur Aufgabe werden. Such den Teil, den du in zehn Minuten schaffst, und erledige ihn heute.',
          'Trag sie mit Tag und Uhrzeit in deinen Kalender ein. Bis dahin kann sie warten.',
          'Diese Sorgen loszulassen ist am schwersten. Park sie und steck die Energie in etwas, das du heute ändern kannst.',
          'Find heraus, wann du mehr weißt, etwa an welchem Tag eine Antwort kommt, und park die Sorge bis dahin.',
        ],
      },
      mission:
        'Nimm die eine Sorge, gegen die du etwas tun kannst, und erledige vor dem Abendessen das erste Stück davon.',
      carry:
        'Frag dich einmal: Kann ich jetzt etwas dagegen tun? Wenn ja, tu es. Wenn nicht, leg es ab.',
    },
    {
      title: 'Abstand vom Gedanken',
      opener:
        'Ein Gedanke wie „Ich hab’s verbockt“ kann dir vom Frühstück bis zum Mittag folgen und in Dauerschleife laufen, während du alles andere erledigst. Heute probierst du einen kurzen Satz, mit dem du ihn hörst, ohne dich mitreißen zu lassen.',
      idea: [
        'Manche Gedanken haken sich fest: „Ich habe mich blamiert.“ „Die sind sauer auf mich.“ Je mehr du mit ihnen streitest, desto fester halten sie.',
        'Statt zu streiten, setz „Ich habe gerade den Gedanken:“ davor. Dieselben Worte, und jetzt schaust du ihnen nach wie einem Bus, in den du nicht einsteigst. Vielleicht kommen sie wieder. Du machst trotzdem mit deinem Tag weiter.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Such dir einen Gedanken aus, der dich festhält, und nimm Abstand von ihm.',
      },
      mission:
        'Schreib den hartnäckigsten Gedanken von heute auf Papier, mit „Ich habe gerade den Gedanken:“ davor, und falte den Zettel weg.',
      carry:
        'Wenn dich heute ein Gedanke packt, setz „Ich habe gerade den Gedanken:“ davor.',
    },
    {
      title: 'Die Sorge hat einen Termin',
      opener:
        'Sorgen fragen nicht, ob es gerade passt. Sie kommen mitten in der Vorlesung oder während du am Kiosk das Kleingeld zählst. Heute bekommen sie eine eigene Zeit, und du übst, sie warten zu lassen.',
      idea: [
        'Dir einfach zu sagen, dass du aufhören sollst, dir Sorgen zu machen, klappt selten. Besser klappt ein Termin für die Sorgen: 15 Minuten, jeden Tag zur gleichen Zeit, nach dem Abendessen und deutlich vor dem Schlafengehen.',
        'Wenn tagsüber eine Sorge auftaucht, schreib ein Wort dafür auf und sag ihr: „Später.“ In der Sorgenzeit gehst du die Liste durch. Wenn der Timer klingelt, hör auf, auch wenn du nicht fertig bist.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Speicher, was dich beschäftigt, für deine Sorgenzeit, oder starte sie gleich jetzt.',
      },
      mission:
        'Stell heute für deine Sorgenzeit einen Timer auf 15 Minuten und hör auf, wenn er klingelt, auch mitten in einer Sorge.',
      carry: 'Wenn heute eine Sorge kommt, sag ihr: später, in der Sorgenzeit.',
    },
    {
      title: 'Raus aus dem Kopf',
      opener:
        'Wie viel von einer langen Wartezeit verbringst du wirklich da, wo du bist? Im Wartezimmer oder im Stau sind die meisten von uns woanders und spielen etwas ab oder proben etwas. Heute holst du dich mit deinen Sinnen an den Ort zurück, an dem du bist.',
      idea: [
        'Grübeln spielt in der Vergangenheit oder in der Zukunft. Augen und Ohren können nur vom Jetzt berichten. Wenn du benennst, was vor dir ist, bleibt weniger Platz für das Abspielen.',
        'Wahrscheinlich driftest du mittendrin zur Schleife zurück. Dann fang einfach bei dem Letzten wieder an, das du benannt hast.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Mach die 5-4-3-2-1-Übung und komm mit deinen fünf Sinnen zurück an den Ort, an dem du bist.',
      },
      mission:
        'Nenn heute bei der nächsten Fahrt oder in der nächsten Schlange drei Dinge, die du siehst, und zwei, die du hörst.',
      carry:
        'Wenn du in deinem Kopf feststeckst, schau dich um und nenn drei Dinge, die du siehst.',
    },
    {
      title: 'Stimmt das?',
      opener:
        '„Ich mache immer alles kaputt.“ „Ich krieg mein Leben nie auf die Reihe.“ Spät in der Nacht klingen solche Gedanken wie Tatsachen. Heute prüfst du den lautesten an dem, was du wirklich weißt.',
      idea: [
        'Schleifen laufen oft mit Gedanken, die sich wahr anfühlen und nie geprüft werden. „Ich hab alles ruiniert.“ „Die finden mich nervig.“ Das sind Denkfallen, wie voreilige Schlüsse oder das Schlimmste erwarten.',
        'Zum Prüfen schreib auf, was dafür spricht und was dagegen, als hätte eine Freundin oder ein Freund das über sich gesagt. Dann formulier eine Version, die zu beidem passt. Nimm eine, die du wenigstens ein bisschen glaubst.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Nimm dir den lautesten Gedanken von heute vor und prüf mit dem Gedanken-Check, wie wahr er ist.',
      },
      mission:
        'Schreib heute in der Mittagspause eine Tatsache auf, die nicht zu deinem lautesten Gedanken passt.',
      carry:
        'Auch ein Gedanke, der sich wahr anfühlt, verdient eine Prüfung. Frag dich: Was würde ich einem Freund sagen?',
    },
    {
      title: 'Handeln statt analysieren',
      opener:
        'Wenn du eine Zeile eine Stunde lang umformulierst, sieht der sechste Entwurf am Ende oft aus wie der zweite. Erwischst du dich heute dabei, klappst du den Laptop zu und gibst deinen Händen stattdessen eine Aufgabe für zehn Minuten.',
      idea: [
        'Mehr Nachdenken bringt dich selten aus einer Schleife. Abwaschen oder die eine E-Mail abschicken vielleicht schon, weil deine Aufmerksamkeit eine Weile zu deinen Händen muss.',
        'Such dir etwas aus, das du in etwa zehn Minuten schaffst. Gefürchtete Aufgaben werden oft kleiner, sobald du anfängst, und selbst wenn nicht, ist der Abwasch erledigt.',
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt:
          'Such dir eine kleine Sache aus und tu sie, statt über sie nachzudenken.',
      },
      mission:
        'Reparier oder erledige vor dem Abendessen eine Kleinigkeit zu Hause, die du schon länger vor dir herschiebst.',
      carry:
        'Wenn du dich beim Analysieren erwischst, tu eine kleine Sache mit deinen Händen.',
    },
    {
      title: 'Gut genug entscheiden',
      opener:
        'Wenn du in der Kantine an der Theke stehst und sich hinter dir die Schlange bildet, kann jedes Gericht wie eine Wahl aussehen, die du bereuen könntest. Heute gibst du kleinen Entscheidungen ein Zeitlimit und bleibst bei dem, was du wählst.',
      idea: [
        'Grübeln kann die Wahl des Mittagessens zu einer halben Stunde Arbeit machen. Alles zu vergleichen fühlt sich gründlich an. Bei kleinen Entscheidungen liegen die Möglichkeiten aber meist eng beieinander, also macht das Vergleichen nur Stress.',
        'Gib kleinen Entscheidungen ein Limit, etwa zwei Minuten oder bis zehn zählen, und hör auf zu prüfen, sobald du gewählt hast. Manchmal erwischst du die schlechtere Wahl. Beim Mittagessen kostet dich das ein mittelmäßiges Mittagessen.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Such dir eine kleine Entscheidung aus, die du heute schnell triffst.',
        options: [
          'Auf eine Nachricht antworten, ohne sie umzuschreiben',
          'In einer Minute ein Outfit aussuchen',
          'Einen Film wählen und dabei bleiben',
          'Das Ding kaufen oder es lassen',
          'Zu einem Plan Ja oder Nein sagen',
        ],
      },
      mission:
        'Entscheide bei deiner nächsten Mahlzeit, was du isst, bevor du bis zehn gezählt hast.',
      carry:
        'Für kleine Entscheidungen reichen zwei Minuten. Wähl und lass es dann gut sein.',
    },
    {
      title: 'Der Scheinwerfer ist kleiner',
      opener:
        'Wenn dich dein Onkel beim Sonntagsessen fragt, ob du endlich einen Job hast, und du ein bisschen zu laut lachst, kann dieser Moment den ganzen Nachmittag in dir nachlaufen. Heute findest du heraus, wie viel Aufmerksamkeit dir die anderen wirklich schenken.',
      idea: [
        'Nach etwas Peinlichem kann es sich anfühlen, als hätten es alle gesehen und würden es nie vergessen. In der Psychologie heißt das Spotlight-Effekt. Die meisten Menschen sind mit ihren eigenen Sorgen beschäftigt und achten viel weniger auf uns, als wir denken.',
        'Der Moment, den du immer wieder abspielst, ist für die andere Person wahrscheinlich längst verblasst, auch wenn er es für dich noch nicht ist.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Was davon läuft bei dir gerade in Schleife? Tippe es an.',
        options: [
          'Etwas Peinliches, das ich gesagt habe',
          'Eine Nachricht ohne Antwort',
          'Ein Fehler bei der Arbeit oder in der Schule',
          'Wie ich ausgesehen habe',
          'Jemand wirkte genervt',
        ],
        replies: [
          'Ein peinlicher Satz ist bei den anderen meist beim nächsten Thema schon vergessen. Du bist die Person, die ihn noch abspielt.',
          'Gelesen und keine Antwort heißt meistens beschäftigt oder kein Netz. Wenn es wichtig ist, ist eine kurze Nachfrage morgen völlig in Ordnung.',
          'Wer den Fehler gesehen hat, hat schon viele andere gesehen. Du wirst dich an diesen länger erinnern als die anderen.',
          'Die meisten sind damit beschäftigt, wie sie selbst aussehen. Was dich an dir gestört hat, ist wahrscheinlich an ihnen vorbeigegangen.',
          'Die Laune kam wahrscheinlich aus dem eigenen Tag der Person. Wenn es dich weiter beschäftigt, frag einfach direkt nach.',
        ],
      },
      mission:
        'Zähl bei deiner nächsten Mahlzeit mit anderen, wie oft sich das Gespräch um dich dreht.',
      carry:
        'Die anderen denken viel weniger an dich, als du fürchtest. Leg das Abspielen weg, wenn du es bemerkst.',
    },
    {
      title: 'Bildschirme, die die Schleife füttern',
      opener:
        'Eine Nachricht, die nur auf „gelesen“ steht, kann dazu führen, dass du bis Mitternacht den Chat ein Dutzend Mal nachliest und ein paar Nachfragen tippst und wieder löschst. Heute richtest du dein Handy so ein, dass das schwerer wird.',
      idea: [
        'Mit dem Handy lassen sich Schleifen leicht füttern. Du liest einen alten Chat noch mal, um deinen Ton zu prüfen, oder googelst um Mitternacht ein Symptom. Es fühlt sich an, als würde es die Sorge beruhigen, und meistens macht es sie größer.',
        'Dein Handy anders einzurichten hilft mehr, als dich um ein Uhr nachts auf Willenskraft zu verlassen. Such dir ein oder zwei Änderungen aus, die du diese Woche wirklich durchhältst.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Wähl die Änderungen aus, die du diese Woche ausprobierst.',
        kit: 'setup',
        options: [
          'Handy lädt außerhalb des Schlafzimmers',
          'Keine alten Chats nachlesen',
          'Nicht checken, ob jemand online ist',
          'Einen lauten Gruppenchat stummschalten',
          'Nachrichten nur einmal am Tag',
          'Keine Symptome googeln',
          'Eine Stunde ohne Bildschirm vor dem Schlafen',
          'Benachrichtigungen nachts aus',
        ],
      },
      mission:
        'Such dir eine Steckdose außerhalb des Schlafzimmers oder am anderen Ende des Zimmers und lass dein Handy heute Nacht dort.',
      carry:
        'Bevor du nachliest oder googelst, halt kurz inne: Beruhigt mich das, oder füttert es die Schleife?',
    },
    {
      title: 'Den Kopf leeren vor dem Schlafen',
      opener:
        'Wenn du im Dunkeln liegst und den morgigen Tag immer wieder durchgehst, damit du nichts vergisst, macht dein Kopf die Arbeit eines Notizbuchs. Heute Nacht gibst du diese Arbeit an eine Notiz ab.',
      idea: [
        'Nachts werden Schleifen laut. Es ist still, und ein müdes Gehirn lässt jede Sorge größer aussehen als morgen beim Frühstück.',
        'Fass eine Minute vor dem Schlafen jede Sorge in ein, zwei Wörter, notfalls mit einem Tippen. Wenn sie aufgeschrieben ist, gibt es weniger Grund, sie im Dunkeln immer wieder durchzugehen, damit du sie nicht vergisst.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          'Benenn heute Abend, was dich beschäftigt, damit es bis morgen warten kann.',
      },
      mission:
        'Leg Stift und Papier neben dein Bett. Wenn nachts eine Sorge kommt, schreib ein Wort auf und leg dich wieder hin.',
      carry:
        'Nachts sehen Sorgen größer aus. Schreib das Wort auf und kümmere dich morgen früh darum.',
    },
    {
      title: 'Was dich ganz reinzieht',
      opener:
        'Gibt es etwas, das du stundenlang machen könntest, ohne einmal aufs Handy zu schauen, etwa Gitarre spielen oder Kicken mit Freunden auf dem Bolzplatz? Mach eine Liste von dem, was dich so weit reinzieht, damit sie bereitliegt, wenn eine Schleife anfängt.',
      idea: [
        'Eine Schleife braucht deine Aufmerksamkeit, um weiterzulaufen. Dinge, die alles davon brauchen, wie Kochen oder etwas reparieren, lassen ihr weniger übrig. Am besten sind die, bei denen deine Hände beschäftigt sind.',
        'Denk an das letzte Mal, als du auf gute Art die Zeit vergessen hast. Was du da gemacht hast, kommt auf deine Liste für die nächste Schleife.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Was zieht dich so sehr rein, dass die Schleife leise wird? Tippe alles an, was passt.',
        kit: 'swaps',
        options: [
          'Kochen',
          'Musik machen oder singen',
          'Zeichnen oder schreiben',
          'Ein Spiel',
          'Sport',
          'Etwas reparieren',
          'Gärtnern',
          'Lesen',
          'Ein Spaziergang mit jemandem',
        ],
      },
      mission:
        'Verbring heute 20 Minuten mit einer Sache, die dich reinzieht, und lass dein Handy in einem anderen Raum.',
      carry:
        'Wenn eine Schleife anfängt, greif zu etwas, das deine Hände oder deinen Kopf beschäftigt.',
    },
    {
      title: 'Eine freundlichere Stimme',
      opener:
        'Wie sprichst du mit dir nach einer Absage per Mail oder einem Fehler bei der Arbeit? Bei vielen wird die Stimme im Kopf schnell hart. Heute suchst du dir die Sätze aus, die du stattdessen hören willst.',
      idea: [
        '„Warum kann ich nicht aufhören, darüber nachzudenken?“ klingt wie eine Frage. In einer Schleife wirkt es wie eine zweite Sorge obendrauf. Ein ruhiger Satz, wie ihn ein Freund sagen würde, um dich runterzuholen, hilft mehr.',
        'Nimm Sätze, die du wirklich sagen würdest. Kurze kannst du dir leichter merken, wenn dein Kopf voll ist.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Wähl die Sätze aus, die du hören willst, wenn eine Schleife anfängt.',
        kit: 'words',
        options: [
          'Noch mal durchgehen ändert nichts',
          'Das kann bis zur Sorgenzeit warten',
          'Gut genug ist gut genug',
          'Das kann ich noch nicht wissen. Das ist okay.',
          'Gedanken sind keine Tatsachen',
          'Zurück zu dem, was vor mir liegt',
          'Ich habe schon Schweres geschafft',
        ],
      },
      mission:
        'Schreib heute deinen Lieblingssatz auf einen kleinen Zettel und steck ihn ins Portemonnaie.',
      carry:
        'Wenn heute eine Schleife anfängt, sag dir einen deiner Sätze, langsam.',
    },
    {
      title: 'Vielleicht, vielleicht auch nicht',
      opener:
        'Nach einem Vorstellungsgespräch oder einer Untersuchung kann das Warten einen ganzen Abend mit Was-wäre-wenns füllen. Heute übst du eine kurze Antwort, die gar nicht erst versucht, etwas zu klären.',
      idea: [
        'Viel Grübeln ist eine Suche nach Gewissheit, etwa dass die Klausur gut lief oder dass niemand sauer auf dich ist. Das meiste im Leben lässt sich nicht sicher wissen, also hört die Suche nie auf.',
        'Wenn du ein Was-wäre-wenn mit „vielleicht, vielleicht auch nicht“ beantwortest, bleibt die Frage absichtlich offen. Das fühlt sich unfertig an. Gerade der Drang, alles zu klären, hält die Schleife am Laufen, also übst du, dieses Gefühl auszuhalten.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Such dir eine Art aus, heute mit dem Nichtwissen zu leben.',
        options: [
          'Ein Was-wäre-wenn mit „vielleicht, vielleicht auch nicht“ beantworten',
          'Eine Frage heute offen lassen',
          'Einmal aufs Googeln einer Antwort verzichten',
          'Einen Plan ohne Plan B machen',
          'Einer Entscheidung vertrauen, die ich schon getroffen habe',
        ],
      },
      mission:
        'Lass heute Abend Mails und Chats eine Stunde lang zu und mach etwas mit deinen Händen.',
      carry:
        'Wenn ein Was-wäre-wenn kommt, antworte: vielleicht, vielleicht auch nicht. Dann zurück in deinen Tag.',
    },
    {
      title: 'Einmal darüber reden',
      opener:
        '„Aber bist du sicher?“ Wenn du das deine Schwester oder deinen besten Freund zu einer Entscheidung schon dreimal gefragt hast, klärst du heute, mit wem du redest, und übst, nur einmal zu fragen.',
      idea: [
        'Wenn du einem Menschen, dem du vertraust, eine Sorge laut erzählst, kann sie schrumpfen. Du hörst sie mit deiner eigenen Stimme und dazu die Sicht der anderen Person, und sie bekommt wieder ihre echte Größe.',
        'Der Haken ist, immer wieder dieselbe Frage zu stellen. Jede Antwort bringt ein paar Minuten Erleichterung, dann kommt der Zweifel zurück, und du fragst wieder. Sag es einmal und lass die Antwort stehen.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Mit wem könntest du reden, wenn eine Sorge schwer wird? Tippe alle an, die passen.',
        kit: 'people',
        options: [
          'Eine Freundin oder ein Freund',
          'Jemand aus der Familie',
          'Mein Partner oder meine Partnerin',
          'Eine Vertrauensperson, etwa Mentor oder Trainerin',
          'Eine Therapeutin oder ein Therapeut',
          'Eine kostenlose Beratungsstelle am Telefon',
        ],
      },
      mission:
        'Erzähl heute einem Menschen, dem du vertraust, von einer Sorge, und stell deine Frage nur einmal.',
      carry: 'Frag einmal und lass die Antwort genügen.',
    },
    {
      title: 'Fehler sind erlaubt',
      opener:
        'Eine Nachricht viermal lesen, bevor du sie abschickst, und danach noch einmal nach Tippfehlern absuchen: Über einen Tag kommt da einiges zusammen. Heute übst du, eine kleine Sache als fertig gelten zu lassen, bevor sie perfekt ist.',
      idea: [
        'Perfektionismus und Grübeln gehören zusammen. Wenn jede Nachricht und jede Entscheidung perfekt sein soll, prüft dein Kopf sie wieder und wieder. Die Latte hängt so hoch, dass sich nichts je fertig anfühlt.',
        'Übe, indem du kleine Dinge absichtlich unperfekt rausgehen lässt, und schau, was passiert. Meistens nichts. Nach ein paar Runden fühlt sich einmal prüfen nach genug an.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Such dir eine kleine unperfekte Sache für heute aus.',
        options: [
          'Ein Foto posten, ohne es neu zu machen',
          'Eine Kleinigkeit absichtlich liegen lassen',
          'Bei der Arbeit oder in der Schule etwas fragen',
          'Eine Idee teilen, bevor sie perfekt ist',
          'Über einen kleinen Fehler lachen',
        ],
      },
      mission:
        'Schick heute eine Nachricht oder Mail ab, nachdem du sie nur einmal gelesen hast, und öffne sie nicht wieder.',
      carry: 'Schick heute etwas ab, nachdem du es nur einmal gelesen hast.',
    },
    {
      title: 'Was würdest du mit der Zeit machen?',
      opener:
        'Grübeln kostet mehr als Schlaf. Es kann dir ein ganzes Sonntagsessen bei Oma nehmen, wenn du dasitzt und mit dem halben Kopf woanders bist. Heute benennst du, wofür du diese Zeit zurückhaben willst.',
      idea: [
        'Zähl mal die Stunden zusammen, die dir Schleifen diese Woche genommen haben, wach im Bett oder beim Nachlesen von Chats. Was würdest du mit auch nur der Hälfte davon machen?',
        'Schreib deine Antwort auf. In einer schlechten Nacht kannst du mit „Ich will schlafen“ mehr anfangen als mit „Ich sollte aufhören zu grübeln“.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Warum willst du aus den Schleifen raus? Tippe alles an, was passt.',
        kit: 'reasons',
        options: [
          'Um besser zu schlafen',
          'Um ganz bei meinen Liebsten zu sein',
          'Um Dinge zu erledigen',
          'Um meine Freizeit zu genießen',
          'Um mich leichter zu fühlen',
          'Um schneller zu entscheiden',
          'Um freundlicher mit mir zu sein',
        ],
      },
      mission:
        'Leg deinen wichtigsten Grund auf einer Karte neben die Stelle, wo dein Handy nachts lädt.',
      carry:
        'Wenn dich heute eine Schleife zieht, denk daran, wofür du die Zeit zurückwillst.',
    },
    {
      title: 'Frühe Zeichen',
      opener:
        'Bevor eine Schleife übernimmt, spannt sich vielleicht dein Kiefer an, oder dein Daumen öffnet zum dritten Mal dieselbe Mail. Heute findest du die Zeichen, die bei dir meistens zuerst auftauchen.',
      idea: [
        'Schleifen bauen sich auf. Vielleicht fängt es mit einer Nachricht an, die du noch mal liest, und eine Stunde später spielst du die ganze Woche ab. In den ersten Minuten fällt das Aussteigen viel leichter.',
        'Manche frühen Zeichen sind Dinge, die du tust, etwa noch mal nachschauen. Andere sitzen im Körper, wie ein angespannter Kiefer. Such dir die aus, die bei dir meistens zuerst auftauchen.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Woran merkst du, dass eine Schleife anfängt? Tippe alles an, was passt.',
        kit: 'signs',
        options: [
          'Nachrichten noch mal lesen',
          'Ein Gespräch im Kopf abspielen',
          'Nicht einschlafen können',
          'Dieselbe Frage noch mal stellen',
          'Dinge immer wieder kontrollieren',
          'Entscheidungen aufschieben',
          'Kiefer oder Schultern angespannt',
          'Scrollen, ohne wirklich hinzusehen',
        ],
      },
      mission:
        'Halte heute beim Mittagessen und beim Abendessen zehn Sekunden inne und prüf, ob deine frühen Zeichen da sind.',
      carry:
        'Wenn du heute ein frühes Zeichen bemerkst, steig gleich aus, solange die Schleife noch klein ist.',
    },
    {
      title: 'Dein Plan',
      opener:
        'In einer Nacht, in der du müde bist oder auf Nachrichten wartest, kann um zwei Uhr trotzdem eine Schleife anfangen. 20 Tage lang hast du ausgewählt, was dir beim Aussteigen hilft. Heute wird daraus ein Plan, den du dann öffnen kannst.',
      idea: [
        'Wahrscheinlich wirst du manchmal noch grübeln, und in manchen Nächten gewinnt die Schleife. Jetzt hast du aber ein paar Dinge, die du probieren kannst, wenn sie anfängt, etwa die Schleife benennen oder sie für die Sorgenzeit aufheben.',
        'Dein Plan unten besteht aus deinen Antworten. Wenn eine Schleife zurückkommt, öffne ihn und probier das Erste, was passt. Wenn du vergessen hast, wie eine Übung geht, kannst du jeden der 21 Tage wieder öffnen.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Hier ist der Plan, den du in 21 Tagen aus deinen Antworten gebaut hast.',
      },
      mission:
        'Schreib die Sätze aus deinem Plan ab, die du um zwei Uhr nachts brauchst, und kleb sie neben dein Bett.',
      carry:
        'Wenn die nächste Schleife anfängt, öffne deinen Plan und probier das Erste darauf.',
    },
  ],
};
