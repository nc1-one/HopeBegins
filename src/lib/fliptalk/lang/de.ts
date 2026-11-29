import type { LangPack } from '../words';

/**
 * FlipTalk auf Deutsch, same shape as ./en.ts.
 *
 * Copy rules as everywhere (docs/translation-guide.md): du, warm and
 * informal, no dashes, no emojis, nothing about the reader's gender, faith
 * that is evangelical and offered, never pushed. Bible cards put a passage
 * in our own words with its German reference; no verse is quoted.
 */
export const de: LangPack = {
  ui: {
    title: 'FlipTalk.',
    subtitle:
      'Karten für echte Gespräche über das Leben und den Glauben. Wähl ein Deck, dreh eine Karte um und tipp an, wie sie sich angefühlt hat.',
    pickDeck: 'Wähl ein Deck',
    decks: {
      all: {
        name: 'Die ganze Bande',
        text: 'Freunde, Familie und Hauskreise.',
      },
      couples: {
        name: 'Nur wir zwei',
        text: 'Für Paare, ob in einer Beziehung oder verheiratet.',
      },
      singles: {
        name: 'Hustle & Herz',
        text: 'Für junge Singles im Berufsleben.',
      },
      youth: { name: 'Ungefiltert', text: 'Für Jugendliche und Studis.' },
    },
    cardCount: (n) => (n === 1 ? '1 Karte' : `${n} Karten`),
    who: 'Wer spielt?',
    group: 'Eine Gruppe',
    solo: 'Nur ich',
    soloHint: 'Denk über jede Karte nach oder sprich mit Gott darüber.',
    forTwo: 'Für zwei gedacht',
    resume: (deck, n, total) =>
      `${deck} weiterspielen, Karte ${n} von ${total}`,
    howTitle: 'So geht’s',
    how: [
      'Wähl ein Deck. Lies die Karte laut vor und antworte.',
      'Tipp auf ein Gesicht und zeig, wie sich die Karte angefühlt hat. Passen geht immer, ohne Begründung.',
      'Am Ende siehst du, wie sich das Deck für dich angefühlt hat, Karte für Karte.',
    ],
    rounds: { 1: 'Zum Aufwärmen', 2: 'Tiefer gehen', 3: 'Von Herz zu Herz' },
    kinds: {
      quick: 'Entweder oder',
      do: 'Mitmachen',
      word: 'Aus der Bibel',
      pray: 'Beten',
    },
    couplesTip: 'Lest euch die Karte abwechselnd vor.',
    feelAsk: 'Wie hat sich diese Karte angefühlt?',
    feelings: {
      1: 'Schwer',
      2: 'Mulmig',
      3: 'Okay',
      4: 'Gut',
      5: 'Richtig schön',
    },
    pass: 'Passen',
    back: 'Vorherige Karte',
    progress: (i, n) => `${i} von ${n}`,
    roundDone: (name) => `${name}: geschafft`,
    upNext: (name) => `Als Nächstes: ${name}`,
    keepGoing: 'Weiterspielen',
    endNow: 'Hier aufhören und den Rückblick sehen',
    change: 'Anderes Deck wählen',
    note: 'Passen geht immer, ohne Begründung. Wenn etwas Schweres zur Sprache kommt, hör zuerst zu.',
    soloNote:
      'Überspring jede Karte, die du willst. Wenn etwas Schweres hochkommt, sprich heute mit jemandem.',
    youthNote:
      'Passen geht immer. Wenn jemand etwas erzählt, das dir Sorgen macht, sag es jemandem aus der Jugendleitung oder einem Erwachsenen, dem du vertraust.',
    help: 'Kostenlose Hilfe finden',
    shareTitle: 'Spielt ihr im Videocall?',
    shareText:
      'Schick diesen Link. Alle bekommen dieselben Karten in derselben Reihenfolge.',
    share: 'Dieses Deck teilen',
    copied: 'Link kopiert',
    sharedNote:
      'Dasselbe Deck wie bei deinen Freunden. Geht gemeinsam zur nächsten Karte.',
    recapTitle: 'So hat sich das Deck angefühlt',
    recapCount: (felt, passed) => {
      const cards = felt === 1 ? 'einer Karte' : `${felt} Karten`;
      return passed
        ? `Bei ${cards} hast du ein Gefühl angetippt, bei ${passed === 1 ? 'einer' : passed} hast du gepasst.`
        : `Bei ${cards} hast du ein Gefühl angetippt.`;
    },
    private: 'Das siehst nur du. Es bleibt auf diesem Handy.',
    chartTitle: 'Karte für Karte',
    chartHint: 'Je höher, desto besser hat sich die Karte angefühlt.',
    chartPoint: (n, feeling) => `Karte ${n}: ${feeling}`,
    everyCard: 'Alle Karten',
    mostLabel: 'Am häufigsten',
    bestLabel: 'Am schönsten',
    hardestLabel: 'Am schwersten',
    roundsTitle: 'Nach Runden',
    noneFelt:
      'Diesmal hast du bei jeder Karte gepasst. Du kannst jederzeit wieder spielen.',
    readings: {
      bright: {
        title: 'Das hat gutgetan.',
        text: 'Echte Gespräche verbinden. Bleib dran: plan die nächste Runde, bevor du es vergisst.',
      },
      rising: {
        title: 'Es wurde von Karte zu Karte besser.',
        text: 'Die tieferen Karten haben sich besser angefühlt als die ersten. Menschen öffnen sich, wenn sie sich gehört fühlen.',
      },
      mixed: {
        title: 'Manches leicht, manches schwer.',
        text: 'So fühlen sich ehrliche Gespräche an. Gerade bei den schweren Karten kommen sich Menschen oft näher.',
      },
      heavy: {
        title: 'Manche Karten waren schwer.',
        text: 'Sei gut zu dir. In Psalm 34 heißt es, dass Gott ganz nah bei denen ist, deren Herz gebrochen ist. Wenn sich noch etwas schwer anfühlt, sprich heute mit jemandem.',
      },
    },
    closeTitle: 'Bevor du gehst',
    invite: 'Bei Jesus ist jeder willkommen, an jedem Tag der Woche.',
    inviteText:
      'Wenn du mit ihm anfangen oder zu ihm zurückkommen möchtest, kannst du so beten, laut oder leise:',
    prayer:
      'Jesus, danke, dass du mich liebst. Ich möchte dich kennen und dir nachfolgen. Vergib mir und führe mein Leben, heute und jeden Tag. Amen.',
    askPrayer: 'Um Gebet bitten',
    askPrayerText: 'Ein Hope Carrier betet für dich.',
    again: 'Dieses Deck noch mal spielen',
    otherDeck: 'Anderes Deck wählen',
    save: 'Speichern oder drucken',
  },

  cards: {
    // Die ganze Bande, round 1: warm up.
    'a1-home-food':
      'Welches Essen schmeckt für dich nach Zuhause, und wer hat es am besten gekocht?',
    'a1-weather':
      'Wenn deine Woche ein Wetterbericht wäre, was würde er sagen?',
    'a1-entrance-song':
      'Welches Lied sollte jedes Mal laufen, wenn du einen Raum betrittst?',
    'a1-smile': 'Welche Kleinigkeit hat dich diese Woche zum Lächeln gebracht?',
    'a1-kid-dream':
      'Was wolltest du als Kind mal werden? Wie nah bist du drangekommen?',
    'a1-bible-dinner':
      'Mit welcher Person aus der Bibel würdest du gern mal zu Abend essen? Was würdest du sie fragen?',
    'a1-surprise-skill': 'Was kannst du, womit hier niemand rechnen würde?',
    'a1-best-today': 'Was war heute das Beste an deinem Tag?',
    'a1-tradition': 'Welche Familientradition würdest du niemals aufgeben?',
    'a1-replay-day':
      'Wenn du einen Tag deines Lebens noch mal erleben könntest, welchen würdest du nehmen?',
    'a1-look-forward': 'Worauf freust du dich diesen Monat?',
    'a1-sunrise':
      'Entweder oder: Sonnenaufgang am Strand oder Stadtlichter bei Nacht?',
    'a1-roadtrip':
      'Entweder oder: ein Roadtrip mit Freunden oder ein ruhiges Wochenende zu Hause?',
    'a1-car-worship':
      'Entweder oder: Lobpreis laut im Auto oder leise in deinem Zimmer?',
    'a1-future-past':
      'Entweder oder: deine Zukunft kennen oder deine Vergangenheit ändern? Erklär deine Wahl.',
    'a1-appreciate':
      'Reihum: Sag der Person links von dir eine Sache, die du an ihr schätzt.',
    // Die ganze Bande, round 2: go deeper.
    'a2-faith-shaper':
      'Wer hat deinen Glauben am meisten geprägt? Was hat diese Person getan?',
    'a2-hard-lesson': 'Welche Lektion hast du auf die harte Tour gelernt?',
    'a2-yourself': 'Wann fühlst du dich am meisten wie du selbst?',
    'a2-wrong-about': 'Was schätzen Leute an dir oft falsch ein?',
    'a2-answered':
      'Wann hat Gott ein Gebet ganz anders beantwortet, als du erwartet hast?',
    'a2-outgrown-fear':
      'Welche Angst hast du hinter dir gelassen? Wie kam es dazu?',
    'a2-more-time': 'Wofür hättest du gern mehr Zeit?',
    'a2-rested':
      'Wann hast du dich zuletzt richtig erholt gefühlt? Woran lag das?',
    'a2-stuck': 'Wo in deinem Leben steckst du gerade fest?',
    'a2-wonder':
      'Welche Frage über Gott oder den Glauben beschäftigt dich bis heute?',
    'a2-2am':
      'Wen würdest du um 2 Uhr nachts anrufen? Warum gerade diese Person?',
    'a2-quiet-pride':
      'Worauf bist du stolz, obwohl du selten darüber sprichst?',
    'a2-good-friend': 'Was macht für dich eine gute Freundschaft aus?',
    'a2-word-rest':
      'In Matthäus 11,28 lädt Jesus alle zu sich ein, die müde sind und schwer zu tragen haben, damit sie bei ihm zur Ruhe kommen. Was lastet in letzter Zeit auf dir?',
    'a2-word-iron':
      'In Sprüche 27,17 heißt es: So wie Eisen Eisen schärft, schärfen Freunde einander. Wer bringt dich auf diese Weise weiter?',
    'a2-difference':
      'Erzähl jemandem hier, wann diese Person dir mal richtig gutgetan hat, auch wenn es nur eine Kleinigkeit war.',
    'a2-thankful':
      'Alle nennen eine Sache, für die sie heute dankbar sind. Nichts doppelt.',
    'a2-see-god':
      'Such dir jemanden hier aus und beende diesen Satz für die Person: „Ich sehe Gott in dir, wenn …“',
    // Die ganze Bande, round 3: heart to heart.
    'a3-carrying':
      'Was trägst du mit dir herum, wovon die meisten nichts wissen? Erzähl nur so viel, wie sich richtig anfühlt.',
    'a3-close-god':
      'Wann hast du dich Gott am nächsten gefühlt? Was war da los?',
    'a3-far-god':
      'Wann hast du dich weit weg von Gott gefühlt? Was hat dir geholfen, zurückzufinden?',
    'a3-not-in-room':
      'Was sollen Leute über dich sagen, wenn du gerade nicht dabei bist?',
    'a3-accept': 'Welchen Teil deiner Geschichte lernst du noch anzunehmen?',
    'a3-cannot-fail':
      'Was würdest du wagen, wenn du wüsstest, dass du nicht scheitern kannst?',
    'a3-forgive':
      'Gibt es jemanden, dem du vergeben solltest, oder den du um Vergebung bitten möchtest? Namen sind nicht nötig.',
    'a3-grow': 'Worin möchtest du dieses Jahr wachsen?',
    'a3-hope': 'Wie sieht Hoffnung für dich gerade aus?',
    'a3-support': 'Wie können dich die anderen hier diesen Monat unterstützen?',
    'a3-word-love':
      'In Römer 8,38-39 steht, dass uns nichts von Gottes Liebe trennen kann. Wo in deinem Leben brauchst du das heute?',
    'a3-word-mercy':
      'In Klagelieder 3,22-23 heißt es, dass Gottes Erbarmen jeden Morgen neu ist. Wie sähe ein Neuanfang für dich aus?',
    'a3-strengths':
      'Geht reihum und nennt für jede Person eine Stärke, die ihr an ihr seht.',
    'a3-remember':
      'Alle erzählen eine Sache von heute Abend, die sie sich merken wollen.',
    'a3-pray-right':
      'Bete für die Person rechts von dir. Frag sie vorher, wofür du beten darfst.',
    'a3-pray-close':
      'Gebet zum Schluss: Eine Person dankt Gott für alle hier, Name für Name.',

    // Nur wir zwei, round 1: warm up.
    'c1-first-impression':
      'Was war dein allererster Eindruck von mir? Sei ehrlich.',
    'c1-fav-memory': 'Was ist bisher deine Lieblingserinnerung an uns?',
    'c1-little-habit': 'Welche kleine Angewohnheit von mir liebst du heimlich?',
    'c1-dream-date':
      'Wohin würdest du mich zum perfekten Date mitnehmen, wenn Geld keine Rolle spielen würde?',
    'c1-our-song': 'Bei welchem Lied musst du an uns denken?',
    'c1-try-together':
      'Was wolltest du schon immer mal mit mir zusammen ausprobieren?',
    'c1-laugh': 'Wann haben wir zusammen am meisten gelacht?',
    'c1-lazy-day': 'Wie verbringst du am liebsten einen faulen Tag mit mir?',
    'c1-knew': 'Wann wusstest du zum ersten Mal, dass du mich magst?',
    'c1-cook':
      'Was sollten wir zusammen kochen, und wer hat in der Küche das Sagen?',
    'c1-book-title':
      'Wenn jemand ein Buch über uns schreiben würde, wie würde es heißen?',
    'c1-dinner-out':
      'Entweder oder: ein ruhiges Abendessen zu zweit oder ein großer Abend mit Freunden?',
    'c1-plan-trip':
      'Entweder oder: jedes Detail vom Urlaub planen oder vor Ort schauen, was kommt?',
    'c1-notes-gifts':
      'Entweder oder: ein Liebeszettel oder ein Überraschungsgeschenk? Was bedeutet dir mehr?',
    'c1-talk-cool':
      'Entweder oder: sofort drüber reden oder erst mal runterkommen?',
    'c1-eyes':
      'Schaut euch 30 Sekunden lang in die Augen, ohne zu reden. Erzählt euch dann, was ihr gefühlt habt.',
    // Nur wir zwei, round 2: go deeper.
    'c2-loved': 'Wann fühlst du dich von mir am meisten geliebt?',
    'c2-safe': 'Was mache ich, wodurch du dich bei mir geborgen fühlst?',
    'c2-family-keep':
      'Was aus der Familie, in der du groß geworden bist, möchtest du bei uns beibehalten? Und was sollen wir anders machen?',
    'c2-hidden-stress': 'Was stresst dich, ohne dass ich es vielleicht merke?',
    'c2-hard-day':
      'Wie kann ich dich an einem schweren Tag besser unterstützen?',
    'c2-dream': 'Von welchem Traum hast du mir bisher kaum erzählt?',
    'c2-heard':
      'Wenn wir uns nicht einig sind: Was hilft dir, dich gehört zu fühlen?',
    'c2-learned-love': 'Was hast du durch mich über Liebe gelernt?',
    'c2-god-working': 'Wo siehst du Gott in unserer Beziehung am Werk?',
    'c2-good-week': 'Wie sieht für dich eine gute gemeinsame Woche aus?',
    'c2-unsaid':
      'Gibt es etwas, das du mir schon lange sagen wolltest, aber nicht wusstest, wie?',
    'c2-excited': 'Worauf freust du dich in unserer Zukunft am meisten?',
    'c2-pray-more': 'Wie könnten wir öfter zusammen beten?',
    'c2-word-patient':
      'In 1. Korinther 13 heißt es, dass Liebe geduldig und freundlich ist. Wo möchtest du in dieser Art zu lieben noch wachsen?',
    'c2-word-cord':
      'In Prediger 4,12 steht, dass ein Seil aus drei Strängen nicht so schnell reißt. Wie könnte es diesen Monat aussehen, Gott in die Mitte unserer Beziehung zu stellen?',
    'c2-three-things':
      'Sagt euch gegenseitig drei Dinge, die ihr diese Woche aneinander geschätzt habt. Wechselt euch ab.',
    'c2-thank-god':
      'Haltet euch an den Händen. Dankt Gott beide für eine Sache, die ihr aneinander liebt.',
    'c2-feel-close':
      'Sagt euch gegenseitig, wie dieser Satz für euch weitergeht: „Ich fühle mich dir nah, wenn …“',
    // Nur wir zwei, round 3: heart to heart.
    'c3-future-fear':
      'Welche Angst hast du, wenn du an unsere Zukunft denkst? Ich höre zu, ohne es lösen zu wollen.',
    'c3-hurt':
      'Gibt es etwas zwischen uns, das noch wehtut? Erzähl nur, wofür du schon bereit bist.',
    'c3-helped-grow': 'Wie habe ich dir geholfen zu wachsen?',
    'c3-love-better': 'Wie kann ich dich diesen Monat besser lieben?',
    'c3-alone':
      'Wann hast du dich in unserer Beziehung allein gefühlt? Was hätte dir geholfen?',
    'c3-home-feel':
      'Wie soll sich unser Zuhause für die Menschen anfühlen, die uns besuchen?',
    'c3-see-jesus':
      'Was sollen Menschen von Jesus sehen, wenn sie uns anschauen?',
    'c3-promise': 'Welches Versprechen möchtest du mir heute geben?',
    'c3-grace': 'Wo brauchst du gerade Gnade von mir?',
    'c3-understand':
      'Welchen Teil deiner Geschichte soll ich besser verstehen?',
    'c3-word-gentle':
      'Epheser 4,2 lädt uns ein, demütig, sanft und geduldig zu sein und einander in Liebe zu tragen. Wo brauchen wir mehr Geduld miteinander?',
    'c3-word-forgive':
      'In Kolosser 3,13 werden wir ermutigt, einander zu vergeben, so wie der Herr uns vergeben hat. Gibt es etwas, das wir gemeinsam loslassen sollten?',
    'c3-sorry-thanks':
      'Sagt abwechselnd Entschuldigung für eine kleine Sache und dann Danke für eine große.',
    'c3-remember':
      'Nenn eine Sache aus diesen Karten, die wir nicht vergessen sollen.',
    'c3-pray-each': 'Betet laut füreinander. Kurz und von Herzen.',
    'c3-pray-close':
      'Zum Schluss: Haltet euch an den Händen und dankt Gott füreinander, mit je einem Satz.',

    // Hustle & Herz, round 1: warm up.
    's1-monday': 'Wie sieht dein typischer Montagmorgen aus?',
    's1-first-job': 'Was war dein erster Job, und was hat er dir beigebracht?',
    's1-comfort-food':
      'Was ist dein liebstes Seelenfutter nach einem langen Tag?',
    's1-best-advice':
      'Was ist der beste Rat, den du je im Job bekommen hast? Von wem kam er?',
    's1-friday': 'Wie schaltest du am Freitagabend ab?',
    's1-adult-skill':
      'Was hast du erst im Erwachsenenleben gelernt und bist stolz darauf?',
    's1-weird-job':
      'Was ist der seltsamste Job, den du je hattest oder von dem du gehört hast?',
    's1-any-job':
      'Wenn du einen Tag lang jeden Job machen könntest, welcher wäre es?',
    's1-small-win': 'Was war diese Woche ein kleiner Erfolg für dich?',
    's1-live-abroad': 'In welcher Stadt würdest du gern ein Jahr lang leben?',
    's1-bucket': 'Was steht dieses Jahr auf deiner Bucket List?',
    's1-home-cafe': 'Entweder oder: Homeoffice oder Arbeiten im Café?',
    's1-bird-owl':
      'Entweder oder: Lerche oder Nachteule? Spielt dein Job da mit?',
    's1-promotion':
      'Entweder oder: eine große Beförderung in einer neuen Stadt oder derselbe Job in der Nähe der Menschen, die du liebst?',
    's1-travel': 'Entweder oder: allein Urlaub machen oder mit einer Gruppe?',
    's1-compliment':
      'Reihum: Mach der Person links von dir ein Kompliment, das nichts mit ihrer Arbeit zu tun hat.',
    // Hustle & Herz, round 2: go deeper.
    's2-worth':
      'Worin findest du deinen Wert, wenn es im Job mal richtig schlecht läuft?',
    's2-success': 'Wie sieht Erfolg für dich aus, abgesehen vom Geld?',
    's2-single':
      'Was ist gerade das Schwerste am Singlesein? Und was das Beste?',
    's2-lonely': 'Was tust du, wenn sich Einsamkeit breitmacht?',
    's2-pressure':
      'Welchen Druck spürst du von Familie oder Freunden wegen deiner Lebensentscheidungen?',
    's2-burnout':
      'Wann hast du dich zuletzt ausgebrannt gefühlt? Was hat dir geholfen, dich zu erholen?',
    's2-god-work': 'Wo siehst du Gott in deinem Arbeitsalltag?',
    's2-rest': 'Wie sieht Erholung in deiner Woche aus, ganz ehrlich?',
    's2-advice':
      'Wen fragst du um Rat, wenn es um große Lebensentscheidungen geht?',
    's2-no-money':
      'Was würdest du mit deinem Leben machen, wenn Geld keine Rolle spielen würde?',
    's2-friendships':
      'Wie möchtest du dieses Jahr in deinen Freundschaften wachsen?',
    's2-hope-relationship':
      'Was wünschst du dir von einer zukünftigen Beziehung, falls du eine willst?',
    's2-habit':
      'Welche Gewohnheit versuchst du gerade aufzubauen oder loszuwerden?',
    's2-word-work':
      'In Kolosser 3,23 heißt es, dass wir alles mit ganzem Herzen tun sollen, als würden wir es für den Herrn tun. Wie könnte das einen ganz normalen Arbeitstag verändern?',
    's2-word-plans':
      'In Jeremia 29,11 steht, dass Gott Pläne hat, um seinem Volk Hoffnung und Zukunft zu geben. Welchen Teil deiner Zukunft musst du ihm noch anvertrauen?',
    's2-helps': 'Alle erzählen, wie ihre Arbeit jemand anderem hilft.',
    's2-proud':
      'Erzähl eine Sache, auf die du dieses Jahr stolz bist. Alle jubeln dir zu.',
    's2-great-friend':
      'Such dir jemanden hier aus und sag der Person, warum es so schön ist, mit ihr befreundet zu sein.',
    // Hustle & Herz, round 3: heart to heart.
    's3-on-hold':
      'Welchen Traum hast du auf Eis gelegt? Was bräuchte es, um wieder anzufangen?',
    's3-title': 'Wo bist du versucht, dich über deinen Jobtitel zu definieren?',
    's3-season':
      'Was wünschst du dir, dass Leute an deiner jetzigen Lebensphase verstehen?',
    's3-peace': 'Wann spürst du am meisten Frieden mit Gott?',
    's3-give-fear':
      'Welche Angst vor der Zukunft würdest du gern bei Gott abgeben?',
    's3-family-far':
      'Wer war für dich wie Familie, als du weit weg von deiner Familie warst?',
    's3-say-no':
      'Wozu musst du Nein sagen, damit du Ja sagen kannst zu dem, was wirklich zählt?',
    's3-serve': 'Wie könntest du in dieser Lebensphase anderen dienen?',
    's3-full-life':
      'Wie sieht ein erfülltes Leben für dich aus, verheiratet oder single?',
    's3-keep-going':
      'Wie können wir uns diesen Monat gegenseitig ermutigen, dranzubleiben?',
    's3-word-name':
      'In Jesaja 43,1 heißt es, dass Gott dich beim Namen gerufen hat und du zu ihm gehörst. Was bedeutet das heute für dich?',
    's3-word-first':
      'In Matthäus 6,33 steht, dass du zuerst nach Gottes Reich fragen sollst, und er sorgt für das, was du brauchst. Wie sähe es diese Woche aus, ihn an die erste Stelle zu setzen?',
    's3-rest-plan':
      'Erzähl, wie du dich diese Woche erholen wirst. Jemand aus der Runde fragt später nach.',
    's3-god-doing':
      'Sag jeder Person hier, wo du Gott gerade in ihrem Leben am Werk siehst.',
    's3-pray-work':
      'Betet füreinander, für die Arbeit und die Beziehungen der anderen. Ganz einfach, ohne große Worte.',
    's3-pray-close':
      'Gebet zum Schluss: Dankt Gott, dass jede Person hier geliebt ist, egal in welcher Lebensphase.',

    // Ungefiltert, round 1: warm up.
    'y1-random-phone': 'Was ist gerade das Randomste auf deinem Handy?',
    'y1-rewatch':
      'Welche Serie oder welchen Film könntest du immer wieder schauen?',
    'y1-emoji':
      'Welches Emoji benutzt du am meisten, und was sagt das über dich?',
    'y1-superpower':
      'Wenn du einen Tag lang eine Superkraft hättest, welche wäre es?',
    'y1-best-food': 'Was war das Beste, was du diese Woche gegessen hast?',
    'y1-repeat-song': 'Welchen Song hörst du gerade in Dauerschleife?',
    'y1-weird-good': 'Worin bist du komischerweise richtig gut?',
    'y1-school-funny':
      'Was ist das Lustigste, das dir je in der Schule passiert ist?',
    'y1-text': 'Mit wem schreibst du am liebsten, und warum?',
    'y1-weekend': 'Wie sieht dein Traumwochenende aus?',
    'y1-app': 'Welche App könntest du niemals löschen?',
    'y1-phone-music':
      'Entweder oder: eine Woche ohne Handy oder einen Monat ohne Musik?',
    'y1-famous':
      'Entweder oder: berühmt sein oder richtig gut in etwas, das keiner sieht?',
    'y1-time-travel':
      'Entweder oder: zurück in die Vergangenheit oder ab in die Zukunft?',
    'y1-worship-game':
      'Entweder oder: Worship-Abend oder Spieleabend? Nur eins geht.',
    'y1-two-truths':
      'Zwei Wahrheiten, eine Lüge: Erzähl drei Dinge über dich. Alle raten, was gelogen ist.',
    // Ungefiltert, round 2: go deeper.
    'y2-assume': 'Was denken Leute über dich, das gar nicht stimmt?',
    'y2-pressure':
      'Wo spürst du gerade am meisten Druck: Schule, Familie, Freunde oder Social Media?',
    'y2-trust':
      'Woran merkst du, dass du jemandem aus deinem Freundeskreis vertrauen kannst?',
    'y2-left-out': 'Was machst du, wenn du dich ausgeschlossen fühlst?',
    'y2-social':
      'Wenn du eine Sache an Social Media ändern könntest, welche wäre es?',
    'y2-never-asked': 'Welche Frage über Gott hast du noch nie laut gestellt?',
    'y2-look-up': 'Zu wem schaust du auf, und warum?',
    'y2-fail': 'Wobei hast du Angst zu versagen?',
    'y2-break': 'Woran merkst du, dass du eine Pause brauchst?',
    'y2-adults':
      'Was wünschst du dir, dass Erwachsene über deine Generation verstehen?',
    'y2-god-real': 'Wann hat sich Gott für dich richtig echt angefühlt?',
    'y2-for-god': 'Was würdest du eines Tages gern für Gott tun?',
    'y2-mistake': 'Welcher Fehler hat dir etwas Wichtiges beigebracht?',
    'y2-word-young':
      'In 1. Timotheus 4,12 heißt es, dass niemand dich kleinmachen soll, nur weil du jung bist. Wo kannst du gerade ein Vorbild sein?',
    'y2-word-made':
      'Psalm 139 sagt, dass Gott dich mit viel Sorgfalt gemacht hat und dich durch und durch kennt. Bei welchem Teil von dir fällt es dir schwer zu glauben, dass Gott ihn mit Absicht so gemacht hat?',
    'y2-compliment':
      'Mach der Person rechts von dir ein echtes Kompliment über das, was sie als Mensch ausmacht.',
    'y2-prayer-need':
      'Alle erzählen eine Sache, für die sie sich diese Woche Gebet wünschen. Jemand schreibt alles auf.',
    'y2-seen-god':
      'Erzähl, wo du Gott schon bei jemandem hier am Werk gesehen hast.',
    // Ungefiltert, round 3: heart to heart.
    'y3-heavy':
      'Was Schweres trägst du in letzter Zeit mit dir herum? Erzähl nur so viel, wie sich okay anfühlt.',
    'y3-lonely':
      'Wann fühlst du dich einsam, sogar wenn Leute um dich herum sind?',
    'y3-life-about': 'Worum soll es in deinem Leben gehen?',
    'y3-lie':
      'Welche Lüge glaubst du manchmal über dich selbst? Was sagt Gott stattdessen?',
    'y3-make-right':
      'Gibt es jemanden, mit dem du etwas wieder in Ordnung bringen solltest?',
    'y3-follow':
      'Wie sieht es aus, Jesus an einem ganz normalen Dienstag nachzufolgen?',
    'y3-younger': 'Was würdest du deinem jüngeren Ich sagen?',
    'y3-trust':
      'Was hilft dir, Gott zu vertrauen, wenn das Leben gerade keinen Sinn ergibt?',
    'y3-step': 'Welchen Schritt im Glauben möchtest du diesen Monat wagen?',
    'y3-back': 'Wie können wir dir diese Woche den Rücken stärken?',
    'y3-word-friend':
      'In Johannes 15,15 nennt Jesus die, die ihm folgen, seine Freunde. Was bedeutet es dir, dass Jesus auch dich so nennt?',
    'y3-word-worry':
      'In Philipper 4,6-7 steht, dass du jede Sorge im Gebet zu Gott bringen kannst und sein Frieden dein Herz beschützt. Welche Sorge möchtest du ihm heute abgeben?',
    'y3-differently':
      'Erzähl eine Sache, die du diese Woche wegen heute Abend anders machen willst.',
    'y3-blessing':
      'Sprich der Person links von dir einen Segen zu: „Ich glaube, Gott wird dich gebrauchen, um …“',
    'y3-pray-pairs':
      'Tut euch zu zweit zusammen und betet eine Minute lang füreinander.',
    'y3-pray-close':
      'Gebet zum Schluss: Eine Person betet für die ganze Gruppe, Name für Name.',
  },

  solo: {
    'a1-appreciate':
      'Schreib heute jemandem und sag der Person eine Sache, die du an ihr schätzt.',
    'a2-difference':
      'Denk an eine Person, die dir mehr geholfen hat, als sie ahnt. Dank Gott für sie und nenn dabei ihren Namen.',
    'a2-thankful':
      'Nenn fünf Dinge, für die du heute dankbar bist, laut oder auf Papier.',
    'a2-see-god':
      'Beende diesen Satz über jemanden, den du lieb hast: „Ich sehe Gott in dir, wenn …“ Dann sag es der Person.',
    'a3-strengths':
      'Schreib drei Stärken auf, die Gott dir gegeben hat. Dank ihm für jede einzelne.',
    'a3-remember':
      'Schreib eine Sache aus diesen Karten auf, die du dir merken willst.',
    'a3-pray-right':
      'Sag Gott mit deinen eigenen Worten, was dir gerade auf dem Herzen liegt.',
    'a3-pray-close':
      'Gebet zum Schluss: Dank Gott für die Menschen in deinem Leben, Name für Name.',
    's1-compliment':
      'Schreib eine Sache auf, die du an dir magst und die nichts mit deinem Job zu tun hat.',
    's2-helps':
      'Schreib drei Menschen auf, denen deine Arbeit hilft, auch im Kleinen. Dank Gott für sie.',
    's2-proud':
      'Schreib eine Sache auf, auf die du dieses Jahr stolz bist, und dank Gott dafür.',
    's2-great-friend':
      'Schreib einer Person aus deinem Freundeskreis, was du an ihr bewunderst.',
    's3-rest-plan':
      'Trag dir diese Woche eine Stunde echte Erholung in den Kalender ein und halt sie dir frei.',
    's3-god-doing':
      'Schreib eine Sache auf, die Gott in letzter Zeit in deinem Leben tut.',
    's3-pray-work':
      'Bete mit deinen eigenen Worten für deine Arbeit und deine Zukunft.',
    's3-pray-close':
      'Gebet zum Schluss: Dank Gott, dass du geliebt bist, egal in welcher Lebensphase.',
    'y1-two-truths':
      'Such dir auf deinem Handy ein Foto von einem guten Tag. Dank Gott dafür.',
    'y2-compliment': 'Schreib eine Sache auf, die du an dir als Person magst.',
    'y2-prayer-need':
      'Schreib eine Sache auf, für die du diese Woche beten willst.',
    'y2-seen-god':
      'Denk daran, wo du Gott bei jemandem aus deinem Freundeskreis am Werk gesehen hast. Sag es der Person diese Woche.',
    'y3-differently':
      'Such dir eine Sache aus, die du diese Woche anders machen willst. Schreib sie dahin, wo du sie siehst.',
    'y3-blessing':
      'Beende diesen Satz und heb ihn dir auf: „Ich glaube, Gott wird mich gebrauchen, um …“',
    'y3-pray-pairs':
      'Nimm dir eine Minute und erzähl Gott von deiner Woche, vom Guten und vom Schweren.',
    'y3-pray-close':
      'Gebet zum Schluss: Bitte Gott um Hilfe, eine Sache von heute Abend in deinem Alltag zu leben.',
  },
};
