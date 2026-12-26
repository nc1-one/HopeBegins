import type { GuideCopy } from './types';

export const de: GuideCopy = {
  ui: {
    title: 'Hope',
    subtitle: 'Dein KI-Coach bei HopeBegins',
    disclosure:
      'Hope ist ein KI-Coach, kein Mensch, und ersetzt keine Beratung. Wenn du in Gefahr bist, ruf ein Krisentelefon an.',
    reviewed:
      'Die Antworten beruhen auf der englischen Fassung, geprüft von Hope Alegata, RPm, Psychometrikerin mit Zulassung auf den Philippinen und Mitgründerin von HopeBegins.',
    close: 'Schließen',
    restart: 'Neu anfangen',
    inputLabel: 'Schreib Hope ein paar Worte',
    placeholder: 'Oder erzähl es mir in ein paar Worten',
    send: 'Senden',
    typing: 'Hope schreibt',
    you: 'Du',
    hope: 'Hope',
    stays: 'Was du schreibst, bleibt auf diesem Gerät.',
    handoffButton: 'Mit Hope AI darüber reden',
    handoffNote:
      'Hope AI ist unser Chat zum Zuhören bei Bonfire, einem eigenen Dienst. Hope AI kann jederzeit mit dir reden, ersetzt aber keine Beratung und hilft nicht im Notfall.',
    personButton: 'Kostenlose Hilfetelefone in deinem Land',
    personNote: 'Echte Menschen, die dir zuhören, dort, wo du lebst.',
    crisisTitle: 'Kostenlose Nummern, die du jetzt anrufen kannst',
    bible: 'Lutherbibel (1912)',
    prayerTitle: 'Ein kurzes Gebet',
    prayer:
      'Gott, du weißt, was ich heute trage. Bitte schenk mir deinen Frieden und zeig mir einen kleinen nächsten Schritt. Danke, dass deine Hand mich immer erreicht. Im Namen von Jesus, Amen.',
    stepsTitle: 'Deine nächsten Schritte bei HopeBegins',
    storyLabel: 'Eine echte Geschichte',
    before: 'Vorher',
    now: 'Jetzt',
    afterFelt: 'Wie fühlst du dich jetzt?',
    done: 'Fertig',
    notNow: 'Jetzt nicht',
    stop: 'Stopp',
  },
  ratings: {
    light: 'Ein bisschen',
    heavy: 'Ziemlich schwer',
    veryHeavy: 'Sehr schwer',
    tooMuch: 'Mehr, als ich aushalten kann',
  },
  felt: { calmer: 'Ruhiger', same: 'Ungefähr gleich', worse: 'Schlechter' },
  rated: {
    light:
      'Gut, dass du es früh bemerkst. Um kleine Gefühle kann man sich leichter kümmern, bevor sie größer werden.',
    heavy:
      'Das ist viel zu tragen. Lass uns das zuerst ein bisschen leichter machen und danach einen Plan aufstellen.',
    veryHeavy:
      'Danke, dass du es mir sagst. Lass uns zusammen alles ein bisschen langsamer machen. Wenn du dir auch einen echten Menschen an deiner Seite wünschst, ist das nur einen Tipp entfernt.',
  },
  invite: {
    breathe:
      'Lass uns etwa 40 Sekunden zusammen atmen: auf 4 einatmen, auf 6 ausatmen. Längeres Ausatmen zeigt deinem Körper, dass er zur Ruhe kommen darf.',
    ground:
      'Lass uns dich mit deinen fünf Sinnen erden. Das holt deine Gedanken zurück ins Hier und Jetzt. Dauert etwa eine Minute.',
    oneThing:
      'Wenn sich alles schwer anfühlt, kann eine kleine Sache dich wieder in Bewegung bringen. Such dir etwas aus, das du in den nächsten 10 Minuten schaffen kannst.',
    message:
      'Lass uns einem Menschen schreiben. Ich gebe dir eine Nachricht, die du kopieren und abschicken kannst.',
  },
  start: {
    breathe: 'Atme mit mir',
    ground: 'Hilf mir, mich zu erden',
    oneThing: 'Eine kleine Sache aussuchen',
    message: 'Hilf mir, jemandem zu schreiben',
  },
  reaction: {
    better: [
      'Das ist echter Fortschritt, und du hast es selbst geschafft.',
      'Merk dir das: Wenn es wieder schwer wird, kannst du jederzeit zu diesem Schritt zurückkommen.',
    ],
    steady: [
      'Gut, es bleibt leicht. Kleine Gewohnheiten helfen, dass es so bleibt.',
    ],
    same: [
      'Manche Lasten brauchen länger, bis sie leichter werden, und das ist normal. Du hast trotzdem etwas Gutes für dich getan.',
    ],
    worse: [
      'Danke, dass du ehrlich zu mir bist. Vielleicht ist jetzt ein guter Moment, mit einem echten Menschen zu reden:',
    ],
  },
  breathe: {
    in: 'Einatmen',
    out: 'Ausatmen',
    round: (round, rounds) => `Atemzug ${round} von ${rounds}`,
    finished:
      'Gut gemacht. Achte auf deine Schultern und deinen Kiefer und lass sie locker werden.',
  },
  ground: [
    'Schau dich um. Nenne 5 Dinge, die du sehen kannst.',
    'Spür 4 Dinge, die du fühlen kannst, zum Beispiel deine Füße auf dem Boden oder deine Kleidung auf der Haut.',
    'Achte auf 3 Dinge, die du hören kannst.',
    'Finde 2 Dinge, die du riechen kannst, oder denk an 2 Gerüche, die du magst.',
    'Nenne 1 Sache, die du schmecken kannst, oder 1 gute Sache an diesem Tag.',
  ],
  groundFinished:
    'Gut gemacht. Du hast deine Gedanken zurück ins Jetzt geholt.',
  oneThing: {
    options: [
      'Ein Glas Wasser trinken',
      'Mir das Gesicht waschen',
      '5 Minuten rausgehen',
      'Eine Kleinigkeit essen',
      'Eine kleine Ecke aufräumen',
      'Duschen',
      'Mich 2 Minuten dehnen',
      'Ein Fenster aufmachen und lüften',
    ],
    go: 'Gute Wahl. Mach es gleich jetzt, ich warte hier auf dich. Tipp unten, wenn du wieder da bist.',
    didIt: 'Hab ich gemacht',
  },
  message: {
    templates: [
      'Hey, mir geht es in letzter Zeit nicht so gut. Können wir diese Woche mal reden?',
      'Mir geht es heute nicht gut. Kannst du dich später mal bei mir melden?',
      'Ich vermisse dich. Kann ich dich heute Abend anrufen?',
    ],
    copy: 'Kopieren',
    copied: 'Kopiert',
    sent: 'Hab ich abgeschickt',
  },
  nodes: {
    hello: [
      'Hallo, ich bin Hope, dein KI-Coach bei HopeBegins.',
      'Zusammen geben wir dem, was du fühlst, einen Namen, machen gleich jetzt einen kleinen Schritt und finden, was dir hier hilft. Wie fühlst du dich heute?',
    ],
    helloNight: [
      'Hallo, ich bin Hope, dein KI-Coach. Es ist spät, und ich bin froh, dass du dich meldest.',
      'Wenn dein Kopf heute Nacht nicht zur Ruhe kommt, können wir gemeinsam etwas Tempo rausnehmen. Wie fühlst du dich gerade?',
    ],
    greet: ['Hallo. Schön, dass du da bist.', 'Wie fühlst du dich heute?'],
    feelings: ['Wie fühlst du dich gerade?'],
    moreFeelings: [
      'Hier sind noch ein paar. Wähl das, was am ehesten passt, oder frag nach einer häufigen Sorge.',
    ],
    checkBack: ['Schön, dass du wieder da bist. Wie fühlst du dich jetzt?'],
    better: [
      'Das freut mich. Kleine Schritte summieren sich, und du hast einen gemacht.',
      'So bleibst du dran:',
    ],
    anxious: [
      'Angst zeigt sich oft als enge Brust, rasendes Herz und „Was wäre, wenn“-Gedanken, die nicht aufhören. Dein Körper versucht, dich zu schützen, auch wenn gerade keine Gefahr vor dir steht.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    low: [
      'Wenn es dir schlecht geht, kann alles grau aussehen, sogar die Dinge, die dir früher Freude gemacht haben. Du bist trotzdem hierhergekommen, und das zählt.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    tired: [
      'Wenn dir alles zu viel ist, brauchst du mehr als nur Schlaf. Das kommt davon, dass du lange Zeit viel getragen hast: Arbeit, Familie, Rechnungen, Erwartungen.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    alone: [
      'Einsamkeit kann man auch in einer vollen Wohnung oder einem vollen Büro spüren. Sich nach Nähe zu sehnen gehört dazu, wie Gott uns gemacht hat.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    sleep: [
      'Wach zu liegen, während dein Kopf alles noch einmal abspielt, ist erschöpfend. Nachts werden Gedanken lauter, weil alles andere still ist.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    stressed: [
      'Deadlines, Rechnungen, die Familie und langes Pendeln können sich schnell stapeln. Stress ist dein Körper, der dir sagt: Die Last ist gerade schwer.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    lost: [
      'Nicht zu wissen, was du mit deinem Leben anfangen sollst, kennen viele, besonders nach einer großen Veränderung oder wenn alle anderen ihr Leben scheinbar im Griff haben.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    angry: [
      'Wut zeigt sich oft, wenn dir etwas wichtig ist oder sich ungerecht anfühlt. Das Gefühl selbst ist in Ordnung. Was zählt, ist, was du als Nächstes tust.',
      'Wie schwer fühlt es sich gerade an?',
    ],
    unsure: [
      'Gefühle sind manchmal schwer zu benennen. Der tägliche Check-in hilft dir, in 20 Sekunden ein Wort dafür zu finden.',
      'Oder wähl das, was am ehesten passt:',
    ],
    okay: [
      'Das freut mich zu hören.',
      'Gute Tage sind eine gute Zeit, um Gewohnheiten aufzubauen, die dich durch schwerere Tage tragen. So geht es:',
    ],
    quickStep: [],
    doBreathe: [
      'Folge dem Kreis. Durch die Nase ein, langsam durch den Mund aus.',
    ],
    doGround: [
      'Lass dir bei jedem Schritt Zeit. Tipp auf Fertig, wenn du bereit für den nächsten bist.',
    ],
    doOneThing: ['Was davon kannst du in den nächsten 10 Minuten machen?'],
    doMessage: [
      'Wähl eine Nachricht, kopier sie und schick sie an jemanden, dem du vertraust. Eine kurze Nachricht reicht.',
    ],
    afterRate: [
      'Gut, dass du das gemacht hast.',
      'Wie schwer fühlt es sich jetzt an?',
    ],
    compare: [],
    plan: [
      'Hier ist ein Plan, zu dem du bei HopeBegins immer wieder zurückkommen kannst:',
    ],
    hopeless: [
      'Ich bin wirklich froh, dass du es mir sagst. Wenn die Hoffnung weg scheint, sollte niemand das allein tragen.',
      'Darf ich dich etwas direkt fragen? Denkst du daran, dir das Leben zu nehmen?',
    ],
    burden: [
      'Das Gefühl, eine Last für andere zu sein, ist ein schmerzhafter Gedanke, und viele Menschen haben ihn, wenn es ihnen schlecht geht. Er kann sich wahr anfühlen, und trotzdem ist er nicht die ganze Wahrheit über dich. Die Menschen, denen du wichtig bist, wollen wissen, wenn du leidest.',
      'Darf ich dich etwas direkt fragen? Denkst du daran, dir das Leben zu nehmen?',
    ],
    hopelessSafe: [
      'Ich bin froh, dass du gerade sicher bist.',
      'Wenn sich alles schwer anfühlt, reicht für heute ein kleiner Schritt. Hier ist ein Plan für die nächsten Tage:',
    ],
    crisis: {
      say: [
        'Danke, dass du es mir sagst. Ich bin wirklich froh darüber.',
        'Bitte wende dich jetzt an jemanden. Diese Nummern sind kostenlos, und die Menschen dort wissen, wie sie helfen können:',
      ],
      then: ['Solche Gedanken können mit der richtigen Hilfe leiser werden.'],
    },
    helpNow: [
      'Hier sind kostenlose Nummern, die du jetzt anrufen kannst, rund um die Uhr:',
    ],
    danger: [
      'Es tut mir leid, dass dir das passiert. Niemand hat das Recht, dir wehzutun.',
      'Wenn du gerade in Gefahr bist, ruf den Notruf an. Auch diese Nummern können helfen:',
    ],
    why: ['Was belastet dich am meisten?'],
    school: [
      'Prüfungen, Abgaben und Noten können sich anfühlen, als hinge deine ganze Zukunft daran. Du bist mehr als ein einzelnes Ergebnis.',
      'So kannst du es Stück für Stück angehen:',
    ],
    work: [
      'Lange Arbeitstage, ein schwieriger Chef oder ein Job, aus dem du nicht rauskommst, können dich zermürben. Dein Wert hängt nicht davon ab, wie viel du tragen kannst.',
      'Diese Schritte können dir helfen, dich zu erholen:',
    ],
    family: [
      'In der Familie erleben wir oft die meiste Liebe und auch die meisten Verletzungen. Der Druck, für alle zu sorgen, Streit zu Hause oder Eltern, die dich nicht verstehen: Darüber lohnt es sich, mit jemandem zu reden.',
      'Das kann helfen:',
    ],
    heart: [
      'Liebeskummer kann im ganzen Körper wehtun. Gib dir Zeit, um das zu betrauern, worauf du gehofft hast.',
      'Andere haben das auch durchgemacht. Das kann helfen:',
    ],
    money: [
      'Geldsorgen können dich nachts wach halten, besonders wenn andere auf dich angewiesen sind. Aufzuschreiben, was du schuldest, und einen nächsten Schritt festzulegen, kann die Last leichter machen.',
      'Probier das:',
    ],
    health: [
      'Sorgen um deine Gesundheit sind echt und schwer. Bei allem, was deinen Körper betrifft, ist eine Ärztin, ein Arzt oder eine Praxis die richtige Anlaufstelle.',
      'Für die Sorge selbst kann das helfen:',
    ],
    grief: [
      'Es tut mir so leid, dass du jemanden verloren hast. Trauer hat keinen Zeitplan, und das Vermissen zeigt, wie sehr du diesen Menschen liebst.',
      'Du kannst jemanden bitten, für dich zu beten, und lesen, wie andere damit umgegangen sind:',
    ],
    faith: [
      'Fragen und Zweifel können zum Glauben dazugehören. Viele Menschen in der Bibel haben sie direkt vor Gott gebracht.',
      'Das kann dir beim nächsten Schritt helfen:',
    ],
    verse: [
      'Hier ist ein Bibelvers für dich. Lies ihn langsam, vielleicht zweimal.',
    ],
    prayNow: {
      say: [
        'Hier ist ein kurzes Gebet. Sprich es langsam, laut oder in deinem Herzen.',
      ],
      then: ['Ein Hope Carrier kann auch weiter für dich beten:'],
    },
    handoff: [
      'Darüber zu reden kann helfen. Ich bin ein Coach für kleine, schnelle Schritte, darum gebe ich dich für ein längeres Gespräch an Hope AI weiter.',
      'Hope AI ist unser Chat zum Zuhören. Hope AI kann mit dir reden, rund um die Uhr:',
    ],
    sharing: [
      'Danke, dass du mir das erzählst. Das klingt nach sehr viel, was du trägst.',
      'Am besten kann ich bei kleinen, schnellen Schritten helfen. Für ein längeres Gespräch gebe ich dich an Hope AI weiter. Hope AI kann dir zuhören und mit dir darüber reden, rund um die Uhr:',
    ],
    person: [
      'Bei den kostenlosen Hilfetelefonen in deinem Land hören dir echte Menschen zu, dort, wo du lebst. Du kannst sie anrufen:',
    ],
    concerns: [
      'Das sind Sorgen, die viele Menschen kennen. Wähl eine aus, und ich gehe sie mit dir durch.',
    ],
    concernsMore: ['Hier sind weitere:'],
    cNormal: [
      'Ja. Angst, Traurigkeit oder Erschöpfung gehören zum Menschsein, besonders in schweren Zeiten. Das heißt nicht, dass mit dir etwas nicht stimmt.',
      'Wichtig ist, wie lange es anhält und wie sehr es dich einschränkt. Wenn es zwei Wochen oder länger an den meisten Tagen da ist oder dir Schlafen, Essen, Lernen oder Arbeiten schwer macht, sprich mit einer Ärztin, einem Arzt oder einer Beratungsstelle. Bis dahin hilft das:',
    ],
    cDepressed: [
      'Traurigkeit kommt und geht meist, und du kannst dich trotzdem noch über manches freuen. Eine Depression bleibt den größten Teil des Tages, fast jeden Tag, zwei Wochen oder länger. Sie kann dir Interesse, Schlaf, Appetit und Energie nehmen.',
      'Nur eine Ärztin, ein Arzt oder eine Fachperson für psychische Gesundheit kann das sicher sagen. Wenn du dich darin wiedererkennst, ist es ein starker erster Schritt, dir Hilfe zu holen:',
    ],
    cHelp: {
      say: [
        'Sprich mit einer Ärztin, einem Arzt oder einer Fachperson für psychische Gesundheit, wenn das Gefühl zwei Wochen oder länger anhält, wenn es dir schwerfällt zu schlafen, zu essen, zu arbeiten oder zu lernen, oder wenn du Alkohol oder anderes nimmst, um damit klarzukommen.',
        'Wenn du Gedanken hast, dir etwas anzutun oder dir das Leben zu nehmen, hol dir noch heute Hilfe:',
      ],
      then: ['So kannst du anfangen:'],
    },
    cOverthinking: [
      'Grübeln ist dein Kopf, der versucht, alles auf einmal zu lösen, um dich zu schützen. Meist lässt es die Dinge größer wirken, als sie sind.',
      'Zwei Dinge helfen am meisten: deinen Sorgen eine feste Zeit zu geben und zu prüfen, ob ein Gedanke eine Tatsache oder eine Befürchtung ist. Fang damit an, deinen Körper zu beruhigen:',
    ],
    cCalm: [
      'Am schnellsten beruhigst du deinen Körper über deinen Atem. Wenn du länger aus- als einatmest, sagt das deinem Herzen, dass es langsamer schlagen kann.',
      'Probier es jetzt mit mir, und heb dir das hier für später auf:',
    ],
    cPanic: [
      'Eine Panikattacke macht Angst, und sie geht vorbei. Dein Körper schlägt Alarm, obwohl du nicht in Gefahr bist.',
      'Dich mit deinen Sinnen zu erden, holt deine Gedanken dahin zurück, wo du gerade bist. Wenn du Schmerzen in der Brust hast, Atemnot, die nicht nachlässt, oder wenn du nicht sicher bist, ob es Panik ist, hol dir sofort medizinische Hilfe.',
    ],
    cFaith: [
      'Nein. Angst und Depression sind kein Zeichen von schwachem Glauben oder von Sünde. Viele gläubige Menschen in der Bibel kannten überwältigende Traurigkeit: David schüttete sie in den Psalmen aus, Elia saß erschöpft und voller Angst unter einem Baum, und Jesus war in Gethsemane von Traurigkeit überwältigt.',
      'Gott begegnet dir mitten darin. Hilfe bei Ärztinnen, Ärzten und Beratungsstellen zu holen, gehört dazu, gut für das Leben zu sorgen, das er dir geschenkt hat. Das kann helfen:',
    ],
    cTell: [
      'Fang mit einem Menschen an, dem du vertraust, in einem ruhigen Moment. Einfache Worte reichen: „Mir geht es in letzter Zeit nicht gut. Können wir reden?“',
      'Wenn es dir schwerfällt, es laut zu sagen, geht auch eine Nachricht. Ich kann dir jetzt mit einer helfen:',
    ],
    cBadDay: [
      'Nimm dir an einem schlechten Tag nur wenig vor. Das Ziel ist, sanft durch den heutigen Tag zu kommen.',
      'So kommst du durch, ein Schritt nach dem anderen:',
    ],
    cSleep: [
      'Dein Kopf kommt zur Ruhe, wenn sich dein Körper sicher fühlt. Ein fester Ablauf vor dem Schlafen hilft: jeden Abend dieselbe Schlafenszeit, Bildschirme weg und Sorgen aufschreiben, bevor du dich hinlegst.',
      'Hier ist ein Plan für den Abend:',
    ],
    cMotivation: [
      'Wenn die Motivation weg ist, bringt es selten etwas, auf sie zu warten. Oft kommt ein bisschen Energie zurück, wenn du zuerst eine kleine Sache machst.',
      'Lass uns ganz klein anfangen:',
    ],
    cCompare: [
      'Social Media zeigt die besten Momente anderer Menschen und keinen ihrer schweren Tage. Wenn du deinen Alltag mit ihren Highlights vergleichst, fühlt sich das immer unfair an.',
      'So kannst du ein Stück Abstand gewinnen:',
    ],
    cFar: [
      'Weit weg von der Familie zu sein, ist einsam, auch wenn du es für die Menschen tust, die du liebst. Dass du sie vermisst, zeigt, wie viel sie dir bedeuten.',
      'In Verbindung zu bleiben hilft, auch mit kleinen Dingen:',
    ],
    cFailure: [
      'Durch eine Prüfung zu fallen oder den Job zu verlieren tut weh, und es sagt nichts Endgültiges darüber, wer du bist. Viele Menschen fangen nach so einem Rückschlag noch einmal an.',
      'So machst du den ersten Schritt, um wieder aufzustehen:',
    ],
    faq: ['Klar. Was möchtest du wissen?'],
    faqMore: ['Hier sind weitere Fragen, die Menschen stellen:'],
    faqWhat: [
      'HopeBegins ist kostenlose Hilfe für die psychische Gesundheit, für alle, die Angst haben, traurig, erschöpft oder einsam sind. Es hat auf den Philippinen angefangen und spricht jetzt sechs Sprachen.',
      'Du findest hier Übungen zum Ruhigwerden, einen kostenlosen Plan, Gebet, Hope AI und die kostenlosen Hilfetelefone dort, wo du lebst.',
    ],
    faqFree: [
      'Ja. Alles hier ist kostenlos: die Übungen, der Plan, der Check-in, Gebet, Hope AI und die E-Mails.',
      'HopeBegins lebt von Spenden von Menschen, die helfen möchten, falls du irgendwann etwas geben magst.',
    ],
    faqPrivate: [
      'Dein Plan, deine Check-ins und deine Notizen in den Übungen bleiben im Browser auf deinem Gerät. Sie werden nicht an uns geschickt.',
      'Was du mir schreibst, bleibt auch auf deinem Gerät. Wir zählen Besuche und Klicks auf Links, nie das, was du schreibst. Hope AI läuft über Bonfire, einen eigenen Dienst, der deine Nachrichten verarbeitet.',
    ],
    faqAccount: [
      'Nein. Du kannst die Übungen, den Plan, den Check-in, die Spiele und Hope AI ohne Anmeldung nutzen.',
      'Nur Gebetsanliegen und Daily Hope fragen nach deiner E-Mail, damit wir dir antworten können.',
    ],
    faqAi: [
      'Ich bin Hope, dein KI-Coach. Ich helfe dir, zu benennen, was du fühlst, gleich einen kleinen Schritt zu machen und bei HopeBegins zu finden, was dir hilft.',
      'Hope AI ist unser Chat zum Zuhören für längere Gespräche, rund um die Uhr. Keiner von uns beiden kann dich beraten oder im Notfall helfen. Für einen echten Menschen gibt es die kostenlosen Hilfetelefone in deinem Land.',
    ],
    faqPray: [
      'Ja. Schick ein Gebetsanliegen, und ein Hope Carrier, einer unserer Ehrenamtlichen, betet für dich. Unsere Hope Carrier beten auf Englisch und Filipino.',
      'Du kannst auch jetzt gleich mit einem kurzen Gebet beten.',
    ],
    faqFaith: [
      'HopeBegins steht auf dem christlichen Glauben. Wir beten zu Gott durch Jesus, und Bibelverse stehen neben praktischen Schritten.',
      'Alle sind willkommen, egal was du glaubst. Glaube geht Hand in Hand mit guter ärztlicher und therapeutischer Hilfe und ersetzt sie nie.',
    ],
    faqTherapy: [
      'HopeBegins bietet kostenlose Unterstützung: Übungen auf Grundlage der KVT, Gebet und Menschen, die zuhören.',
      'Für Therapie, eine Diagnose oder Medikamente sind Ärztinnen, Ärzte oder Therapeutinnen und Therapeuten die richtigen Ansprechpersonen. Im Notfall ruf ein Krisentelefon an.',
    ],
    friend: {
      say: [
        'Danke, dass du auf diesen Menschen achtest. Zuhören, ohne gleich alles lösen zu wollen, hilft sehr.',
        'Wenn die Person davon spricht, sich das Leben zu nehmen, bleib bei ihr und ruf gemeinsam mit ihr ein Krisentelefon an:',
      ],
      then: ['Das hilft dir, die richtigen Worte zu finden:'],
    },
    faqGive: [
      'Danke, dass du helfen möchtest. Du kannst spenden oder deine Zeit als Hope Carrier schenken, der für andere betet.',
    ],
    faqDailyHope: [
      'Daily Hope ist eine kurze, ermutigende E-Mail jeden Tag, 21 Tage lang. Kostenlos, du brauchst nur deinen Namen und deine E-Mail.',
    ],
    faqPlan: [
      'Beantworte 9 kurze Fragen und bekomm einen kostenlosen, persönlichen Plan mit Übungen zum Ruhigwerden und kleinen Schritten für jeden Tag.',
      'Deine Antworten bleiben auf deinem Handy.',
    ],
    faqCheckIn: [
      'Der tägliche Check-in dauert etwa 20 Sekunden. Tipp an, wie du dich fühlst, bekomm eine kleine Sache zum Ausprobieren, und deine Blume wächst jedes Mal, wenn du wiederkommst.',
      'Alles bleibt auf deinem Handy.',
    ],
    faqTour: ['Das findest du außerdem bei HopeBegins:'],
    faqLanguages: [
      'HopeBegins spricht Englisch, Taglish, Französisch, Deutsch, Spanisch und Koreanisch.',
      'Tipp oben auf der Seite auf den Globus, um die Sprache zu wechseln.',
    ],
    thanks: ['Gern geschehen. Ich bin da, wann immer du mich brauchst.'],
    fallback: [
      'Ich bin ein KI-Coach für kleine, schnelle Schritte und habe das nicht ganz verstanden.',
      'Du kannst wählen, wie du dich fühlst, eine häufige Sorge aussuchen, eine Frage stellen oder mit Hope AI darüber reden.',
    ],
  },
  choices: {
    feelings: 'Etwas anderes',
    'feelings:tell': 'Hope sagen, wie es mir geht',
    'feelings:same': 'Ungefähr gleich',
    moreFeelings: 'Etwas anderes',
    better: 'Ein bisschen besser',
    anxious: 'Ich habe Angst',
    low: 'Mir geht es schlecht',
    tired: 'Mir ist alles zu viel',
    alone: 'Ich fühle mich allein',
    sleep: 'Ich kann vor lauter Grübeln nicht schlafen',
    stressed: 'Ich bin gestresst oder ausgebrannt',
    lost: 'Ich fühle mich verloren',
    angry: 'Ich bin wütend oder frustriert',
    unsure: 'Ich weiß nicht genau, was ich fühle',
    okay: 'Mir geht es ganz gut',
    'plan:skip': 'Direkt zu meinem Plan',
    hopeless: 'Ich habe keine Hoffnung mehr',
    burden: 'Ich fühle mich wie eine Last',
    hopelessSafe: 'Nein, aber alles ist so schwer',
    'hopelessSafe:safe': 'Ich bin gerade sicher',
    'crisis:yes': 'Ja, daran denke ich',
    helpNow: 'Ich brauche jetzt Hilfe',
    'helpNow:skip': 'Das möchte ich nicht sagen',
    danger: 'Jemand tut mir weh',
    why: 'Hope sagen, was dahintersteckt',
    school: 'Schule, Studium oder Prüfungen',
    work: 'Arbeit oder Job',
    family: 'Familie',
    heart: 'Beziehung oder Trennung',
    money: 'Geld',
    health: 'Meine Gesundheit',
    grief: 'Jemand, den ich verloren habe',
    faith: 'Glaube, oder Gott fühlt sich fern an',
    verse: 'Ein Bibelvers dazu',
    prayNow: 'Bete mit mir',
    handoff: 'Ich möchte darüber reden',
    'handoff:else': 'Etwas anderes',
    person: 'Mit einem echten Menschen reden',
    concerns: 'Eine häufige Sorge',
    concernsMore: 'Weitere Sorgen',
    cNormal: 'Ist es normal, sich so zu fühlen?',
    cDepressed: 'Bin ich depressiv oder nur traurig?',
    cHelp: 'Wann sollte ich mir professionelle Hilfe holen?',
    cOverthinking: 'Wie höre ich auf zu grübeln?',
    cCalm: 'Wie werde ich schnell ruhiger?',
    cPanic: 'Was tun bei einer Panikattacke?',
    cFaith: 'Ist Angst ein Mangel an Glauben?',
    cTell: 'Wie sage ich jemandem, dass es mir schlecht geht?',
    cBadDay: 'Wie komme ich durch einen schlechten Tag?',
    cSleep: 'Wie kann ich besser schlafen?',
    cMotivation: 'Ich habe keine Motivation',
    cCompare: 'Ich vergleiche mich ständig mit anderen',
    cFar: 'Ich bin weit weg von meiner Familie',
    cFailure: 'Ich bin durchgefallen oder habe meinen Job verloren',
    faq: 'Eine Frage zu HopeBegins',
    faqMore: 'Weitere Fragen',
    faqWhat: 'Was ist HopeBegins?',
    faqFree: 'Ist das kostenlos?',
    faqPrivate: 'Bleibt privat, was ich teile?',
    faqAccount: 'Brauche ich ein Konto?',
    faqAi: 'Was ist Hope AI?',
    faqPray: 'Kann jemand für mich beten?',
    faqFaith: 'Ist HopeBegins christlich?',
    faqTherapy: 'Ist das eine Therapie?',
    friend: 'Jemandem, der mir nahesteht, geht es schlecht',
    faqGive: 'Wie kann ich helfen oder spenden?',
    faqDailyHope: 'Was ist Daily Hope?',
    faqPlan: 'Was ist der kostenlose Plan?',
    faqCheckIn: 'Was ist der tägliche Check-in?',
    faqTour: 'Was gibt es hier noch?',
    faqLanguages: 'Welche Sprachen?',
  },
  cards: {
    anxietyPage: {
      title: 'Was hilft gegen Angst',
      note: 'Langsames Atmen, 5-4-3-2-1 und ein kurzes Spiel',
    },
    panicPage: {
      title: 'Eine Panikattacke?',
      note: 'Was du jetzt tun kannst, Schritt für Schritt',
    },
    anxietyVerses: {
      title: 'Bibelverse gegen Angst',
      note: 'Worte zum Festhalten, wenn du dir Sorgen machst',
    },
    depressedPage: {
      title: 'Bin ich depressiv?',
      note: 'Ein kleiner Schritt, jemand zum Schreiben und wann du Hilfe holst',
    },
    downVerses: {
      title: 'Bibelverse, wenn du traurig bist',
      note: 'Trost aus der Bibel für schwere Tage',
    },
    tiredPage: {
      title: 'Ich kann nicht mehr',
      note: 'Eine kleine Sache und langsames Atmen',
    },
    alonePage: {
      title: 'Ich fühle mich einsam',
      note: 'Eine Nachricht, die du heute jemandem schicken kannst',
    },
    sleepPage: {
      title: 'Kann nicht schlafen, die Gedanken kreisen',
      note: 'Ein Sorgenzettel und langsames Atmen vor dem Schlafen',
    },
    burnoutPage: {
      title: 'Burnout',
      note: 'Die Anzeichen, langsames Atmen und ein kleiner Schritt',
    },
    lostPage: {
      title: 'Ich fühle mich verloren',
      note: 'Ein kleiner Schritt und jemand zum Schreiben',
    },
    getStarted: {
      title: 'Hier anfangen',
      note: 'Ein Wort für dich, ein Gebet zum Mitbeten und die nächsten Schritte',
    },
    tools: {
      title: 'Übungen zum Ruhigwerden',
      note: 'Atmen, 5-4-3-2-1, Gedanken-Check, Sorgenzeit und mehr',
    },
    plan: {
      title: 'Dein kostenloser Plan',
      note: '9 kurze Fragen, dann kleine Schritte für jeden Tag',
    },
    checkIn: {
      title: 'Täglicher Check-in',
      note: '20 Sekunden am Tag, um zu merken, wie es dir geht',
    },
    prayers: {
      title: 'Ein Gebetsanliegen schicken',
      note: 'Ein Hope Carrier betet für dich',
    },
    dailyHope: {
      title: 'Daily Hope',
      note: 'Eine kurze, ermutigende E-Mail jeden Tag, 21 Tage lang',
    },
    hopecasts: {
      title: 'HopeCasts',
      note: 'Kurze Botschaften der Hoffnung zum Anhören, auf Englisch',
    },
    devotions: { title: 'Andachten', note: 'Jeden Tag ein Stück Bibel' },
    stories: {
      title: 'Geschichten der Hoffnung',
      note: 'Echte Geschichten aus schweren Zeiten',
    },
    games: {
      title: 'Spiele',
      note: 'Kurze Spiele, damit dein Kopf eine Pause bekommt',
    },
    fliptalk: {
      title: 'FlipTalk',
      note: 'Gesprächskarten für ehrliche Gespräche',
    },
    friendGuide: {
      title: 'Was sagt man einem depressiven Menschen',
      note: 'Worte, die helfen, und Worte, die du besser meidest',
    },
    give: {
      title: 'Spenden',
      note: 'Hilf mit, dass HopeBegins kostenlos bleibt',
    },
    volunteer: {
      title: 'Hope Carrier werden',
      note: 'Schenk deine Zeit und bete für andere',
    },
    approach: {
      title: 'Unser Ansatz',
      note: 'Warum es HopeBegins gibt und wie es hilft',
    },
    privacy: {
      title: 'Datenschutz',
      note: 'Was wir speichern und was auf deinem Handy bleibt',
    },
    help: {
      title: 'Kostenlose Hilfetelefone',
      note: 'Krisen- und Gesprächstelefone in deinem Land',
    },
    safetyPlan: {
      title: 'Mach deinen Sicherheitsplan',
      note: 'Sechs Schritte für schwere Momente, gespeichert auf deinem Handy',
    },
  },
  steps: {
    calm: {
      when: 'Gleich jetzt',
      text: 'Beruhige deinen Körper mit langsamem Atmen oder 5-4-3-2-1',
    },
    panicGuide: {
      when: 'Wenn Panik kommt',
      text: 'Folge der Anleitung bei Panik, Schritt für Schritt',
    },
    thoughtCheck: {
      when: 'Wenn ein Gedanke dich nicht loslässt',
      text: 'Probier den Gedanken-Check unter Übungen',
    },
    worryTime: {
      when: 'Jeden Abend',
      text: 'Gib deinen Sorgen 15 Minuten in der Sorgenzeit und leg sie dann beiseite',
    },
    worryNote: {
      when: 'Vor dem Schlafen',
      text: 'Schreib einen Sorgenzettel, damit dein Kopf zur Ruhe kommt',
    },
    oneThing: {
      when: 'Heute',
      text: 'Such dir eine kleine Sache aus, die du in 10 Minuten schaffst',
    },
    breatheTired: {
      when: 'Wenn du ausgelaugt bist',
      text: 'Zwei Minuten langsam atmen, dann eine kleine Sache',
    },
    messageOne: {
      when: 'Heute',
      text: 'Schick eine Nachricht an jemanden, dem du vertraust',
    },
    plan: {
      when: 'Diese Woche',
      text: 'Mach deinen kostenlosen Plan: 9 kurze Fragen, dann kleine Schritte für jeden Tag',
    },
    checkIn: {
      when: 'Jeden Tag',
      text: 'Ein Check-in in 20 Sekunden, um zu merken, wie es dir geht',
    },
    dailyHope: {
      when: 'Jeden Morgen',
      text: 'Eine kurze E-Mail voller Hoffnung, jeden Tag, 21 Tage lang',
    },
    anxietyVerses: {
      when: 'Wenn du Worte brauchst',
      text: 'Bibelverse für Momente der Angst',
    },
    downVerses: {
      when: 'Wenn du Trost brauchst',
      text: 'Bibelverse für schwere Tage',
    },
    prayer: {
      when: 'Jederzeit',
      text: 'Bitte einen Hope Carrier, für dich zu beten',
    },
    person: {
      when: 'Wenn es schwer ist',
      text: 'Ruf ein kostenloses Hilfetelefon in deinem Land an',
    },
    hopecasts: {
      when: 'Wenn Lesen zu viel ist',
      text: 'Hör dir eine kurze Botschaft der Hoffnung an, auf Englisch',
    },
    devotions: {
      when: 'Jeden Tag',
      text: 'Lies eine kurze Andacht aus der Bibel',
    },
    burnout: {
      when: 'Diese Woche',
      text: 'Lerne die Anzeichen von Burnout kennen und wie du dich erholst',
    },
    lostPage: { when: 'Heute', text: 'Finde deinen nächsten Schritt' },
    depressedPage: {
      when: 'Heute',
      text: 'Lerne die Anzeichen einer Depression kennen und wann du Hilfe holen solltest',
    },
    games: {
      when: 'Wenn dein Kopf eine Pause braucht',
      text: 'Spiel ein Spiel für 2 Minuten',
    },
    getStarted: {
      when: 'Gleich jetzt',
      text: 'Ein Wort für dich, ein Gebet zum Mitbeten und die nächsten Schritte',
    },
    helplines: {
      when: 'Heute',
      text: 'Speicher dir die kostenlosen Hilfetelefone in deinem Land',
    },
    fliptalk: {
      when: 'Diese Woche',
      text: 'Öffne dich jemandem mit den FlipTalk-Gesprächskarten',
    },
    friendGuide: {
      when: 'Für die andere Person',
      text: 'Was du einem Menschen sagen kannst, dem es schlecht geht',
    },
  },
  stories: {
    overthinking: 'Nachts grübeln, und was geholfen hat',
    panic: 'Eine erste Panikattacke in der S-Bahn, und was geholfen hat',
    farFromHome: 'Heimweh auf Montage, weit weg von der Familie',
    newCity: 'Einsam in einer neuen Stadt',
    failedExam: 'Durchs Staatsexamen gefallen und wieder aufgestanden',
    thesis: 'Stress mit der Bachelorarbeit und ausgebrannt im Studium',
    lostJob: 'Den Job verloren und den nächsten Schritt gefunden',
    nightShift: 'Erschöpft vom Nachtdienst',
    breadwinner: 'Das älteste Kind, das die Familie trägt',
    breakup: 'Weitermachen nach einer Trennung',
    grief: 'Trauer um die Oma',
    noMotivation: 'Wenn du auf nichts mehr Lust hast',
    comparing: 'Sich auf Social Media mit anderen vergleichen',
    debt: 'Schulden, Stress und schlaflose Nächte',
    godFar: 'Wenn Gott weit weg scheint',
    prayWords: 'Beten, wenn dir die Worte fehlen',
    givingUp: 'Wenn du nicht mehr kannst',
    startOver: 'Im Leben neu anfangen',
    socialAnxiety: 'Soziale Angst, ein kleiner Schritt nach dem anderen',
  },
};
