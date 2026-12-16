import type { FaithSet } from '../faith';
import type { FreedomSlug } from '../types';

/*
 * Ein Wort der Hoffnung an den Tagen 7, 14 und 21. Die Verse kommen per
 * Schlüssel aus src/lib/blog/verses.ts (Luther 1912); die Texte hier
 * geben die Schrift in eigenen Worten wieder und zitieren sie nicht.
 */
export const FAITH_DE: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'Ein voller Kopf',
      body: [
        'Wenn dein Kopf jede Stille mit der schlimmsten Vermutung füllt, kennt Psalm 94 dieses Gefühl. Wer ihn schrieb, hatte viel Kummer im Herzen, und er erzählt, wie Gottes Trost ihn mitten darin erreicht und froh gemacht hat.',
        'Du kannst beten, auch wenn deine Gedanken noch durcheinander sind. Gott wartet nicht darauf, dass du sie vorher ordnest.',
      ],
      verse: 'psa-94-19',
      prayer:
        'Gott, meine Gedanken rennen mir ständig voraus. Hilf mir, eine Vermutung von dem zu unterscheiden, was wahr ist. Amen.',
    },
    14: {
      title: 'Mit Angst und mit Hoffnung',
      body: [
        'Diese Woche hast du Dinge getan, die dir die Angst ausreden wollte, vermutlich mit flauem Magen. Psalm 56 hat jemand geschrieben, der auch Angst hatte. Wenn er sich fürchtete, setzte er seine Hoffnung auf Gott, mitsamt der Angst.',
        'An schweren Tagen sieht Glaube oft so aus. Du gehst den Schritt, obwohl du noch Angst hast, und bittest Gott, bei dir zu bleiben.',
      ],
      verse: 'psa-56-3',
      prayer:
        'Herr, ich habe Angst vor diesem Schritt. Ich gehe ihn trotzdem. Bleib bei mir. Amen.',
    },
    21: {
      title: 'Kommt her zu mir',
      body: [
        'Jesus sah einmal viele müde, sorgenbeladene Menschen und lud sie ein, zu ihm zu kommen und bei ihm Ruhe zu finden. Er verlangte nicht, dass sie sich vorher beruhigen.',
        'Christen glauben, dass er das ernst meinte. Er ist am Kreuz gestorben und auferstanden, damit jeder Mensch so zu Gott kommen kann, wie er ist, mit Angst oder ohne. Diese Ruhe ist ein Geschenk, und sie geht Hand in Hand mit deinem Plan und jeder Hilfe, die du bekommst.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        'Jesus, ich bin müde davon, das zu tragen. Ich komme zu dir, so wie ich bin. Schenk mir deine Ruhe. Amen.',
    },
  },
  overthinking: {
    7: {
      title: 'Nur heute',
      body: [
        'Den Kopf zu dem zurückzuholen, was vor dir liegt, ist eine alte Idee. Auch Jesus lenkte den Blick der Menschen auf das Heute. Er ließ sie die Vögel und die Blumen auf dem Feld anschauen und sagte, dass jeder Tag genug eigene Plage hat.',
        'Das Morgen liegt in Gottes Hand. Das Heute ist der Tag, den du leben kannst.',
      ],
      verse: 'mat-6-34',
      prayer:
        'Gott, mein Kopf rennt ständig ins Morgen. Hol mich zurück ins Heute. Amen.',
    },
    14: {
      title: 'Gib es ab',
      body: [
        'Beschäftigte Hände können dir eine Stunde Abstand von einer Schleife verschaffen. Petrus nennt noch einen anderen Ort für deine Sorgen, nämlich bei Gott.',
        'Er sagt, du sollst sie auf ihn werfen, so wie man eine Last abwirft, die man nicht mehr tragen kann. Seine Begründung ist kurz. Gott sorgt für dich, auch bei den Sorgen um zwei Uhr nachts.',
      ],
      verse: '1pe-5-7',
      prayer:
        'Herr, hier ist die Schleife, die ich immer wieder abspiele. Ich gebe sie dir. Amen.',
    },
    21: {
      title: 'Bewahrt',
      body: [
        'Paulus schrieb aus dem Gefängnis an die Gemeinde in Philippi. Er riet ihnen, jede Sorge mit Dank im Gebet zu Gott zu bringen, und schrieb, dass Gottes Frieden ihre Herzen und Gedanken bewahren würde, so wie Soldaten eine Stadt bewachen.',
        'Dieser Frieden kommt durch Jesus, der gestorben und auferstanden ist, um Menschen zu Gott zurückzubringen. Du kannst heute Abend darum bitten, und morgen Abend wieder.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jesus, bewahre heute Nacht meine Gedanken, wenn die Schleifen anfangen. Danke, dass du mich zu Gott zurückgebracht hast. Amen.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'Wohin mit echter Schuld',
      body: [
        'Manches, was du trägst, war nie deins. Manches schon. Für den Teil, der wirklich deiner ist, zeigt Johannes einen schlichten Weg: Sag Gott die Wahrheit darüber. Er verspricht, dass Gott vergibt und dich rein macht, weil Gott treu ist.',
        'Falsche Schuld geht einen anderen Weg. Benenn sie und leg sie ab. Gott hat sie dir nie aufgeladen.',
      ],
      verse: '1jn-1-9',
      prayer:
        'Gott, dieser Teil ist meiner. Es tut mir leid. Danke, dass du mir vergibst. Hilf mir, abzulegen, was nie meins war. Amen.',
    },
    14: {
      title: 'Alle Morgen neu',
      body: [
        'Freundlich mit dir selbst zu sein, kann sich fremd anfühlen, fast unverdient. Die Klagelieder entstanden, nachdem Jerusalem niedergebrannt war, und mitten in dieser Trauer schreibt der Verfasser, dass Gottes Barmherzigkeit jeden Morgen neu ist.',
        'Wenn Gott dir jeden Morgen mit Barmherzigkeit begegnet, kannst du ein wenig davon auch an dir selbst ausprobieren. Eine Hand auf der Brust und die Worte, die du einem guten Freund sagen würdest, sind ein guter Anfang.',
      ],
      verse: 'lam-3-22-23',
      prayer:
        'Gott, ich bin hart zu mir. Danke, dass deine Barmherzigkeit heute Morgen neu ist. Lehre mich, mit mir so zu reden, wie du mit mir redest. Amen.',
    },
    21: {
      title: 'Ein Platz am Tisch',
      body: [
        'Jesus erzählte von einem Sohn, der seinen Anteil am Familienvermögen durchgebracht hatte und beschämt nach Hause kam, eine Entschuldigung im Kopf. Sein Vater sah ihn schon von Weitem, lief ihm entgegen, umarmte ihn und feierte ein Fest. Der Sohn bekam seinen Platz am Tisch zurück.',
        'Jesus beschrieb damit Gott. Er ist gestorben und auferstanden, damit jeder Mensch so nach Hause kommen kann, ganz gleich, was er durchgebracht hat.',
      ],
      verse: '2co-5-17',
      prayer:
        'Vater, ich bin nach Hause gekommen. Danke, dass du mir entgegengelaufen bist. Hilf mir, meinen Platz an deinem Tisch einzunehmen. Amen.',
    },
  },
  unforgiveness: {
    7: {
      title: 'Nah bei zerbrochenen Herzen',
      body: [
        'Laut auszusprechen, was am meisten wehgetan hat, ist schwer. Die Psalmen sind voll von Menschen, die Gott genau das sagen: wer sie verraten hat, welcher Freund sich gegen sie gewandt hat. Nichts davon ist ihm zu roh.',
        'Du kannst ihm genau erzählen, was passiert ist, mit deinen eigenen Worten.',
      ],
      verse: 'psa-34-18',
      prayer:
        'Gott, das hat am meisten wehgetan. Du hast gesehen, wie es passiert ist. Bleib mir nah, während es heilt. Amen.',
    },
    14: {
      title: 'Soweit es an dir liegt',
      body: [
        'Wenn jemand eine alte Wunde aufreißt, kostet es echte Kraft, die eigenen Worte zu wählen. Paulus schrieb über Frieden mit einer Bedingung: wenn es möglich ist, soweit es an euch liegt.',
        'Ein Teil des Friedens liegt bei dir, ein anderer nicht. Du kannst deinen Teil tun, deine Grenzen wahren und den Rest Gott überlassen. Frieden zu wählen heißt nie, dass du dich weiter verletzen lassen sollst.',
      ],
      verse: 'rom-12-18',
      prayer:
        'Herr, die alte Wut ist wieder da. Hilf mir, meinen Teil zu tun und den Rest dir zu überlassen. Beschütze mich. Amen.',
    },
    21: {
      title: 'Uns wurde zuerst vergeben',
      body: [
        'In der Bibel beginnt das Vergeben damit, dass einem selbst vergeben wurde. Christen glauben, dass Jesus am Kreuz die Last jedes Unrechts getragen hat, auch unseres, und auferstanden ist, damit Vergebung ein Geschenk sein kann.',
        'Dort finden viele Menschen die Kraft zu vergeben, langsam. Das kann aus sicherer Entfernung geschehen, und es verlangt nie, dass du so tust, als wäre die Verletzung klein gewesen.',
      ],
      verse: 'eph-4-32',
      prayer:
        'Jesus, danke, dass du mir vergeben hast. Hilf mir zu vergeben, auch wenn es langsam geht. Heile, was noch wehtut. Amen.',
    },
  },
  porn: {
    7: {
      title: 'Ein Weg hindurch',
      body: [
        'Eine Liste mit Alternativen kann schneller wirken, als du denkst. Paulus schrieb, dass die Versuchungen, mit denen wir kämpfen, allen Menschen bekannt sind, und dass Gott treu ist. Er sorgt dafür, dass eine Versuchung ein Ende findet und du sie tragen kannst.',
        'Manchmal sieht das aus wie kaltes Wasser im Gesicht oder ein Gang zum Späti. Diesen Weg zu nehmen zählt, und du kannst Gott dafür danken.',
      ],
      verse: '1co-10-13',
      prayer:
        'Gott, wenn der Drang kommt, zeig mir den Weg hindurch und hilf mir, ihn zu gehen. Amen.',
    },
    14: {
      title: 'Hilfe um zwei Uhr nachts',
      body: [
        'Einen Drang um zwei Uhr nachts auszuhalten, kann sich einsam anfühlen. Der Hebräerbrief sagt, dass Jesus in allem versucht wurde wie wir, also kennt er diesen Moment von innen.',
        'Darum kannst du mitten im Drang beten und sofort um Hilfe bitten, ohne zu warten, bis es dir besser geht.',
      ],
      verse: 'heb-4-15-16',
      prayer:
        'Jesus, du weißt, wie sich das anfühlt. Hilf mir, jetzt gleich. Amen.',
    },
    21: {
      title: 'Wirklich frei',
      body: [
        'Dein Plan ist fertig. Bewahr ihn dort auf, wo du ihn siehst, etwa als Karte im Portemonnaie. In Johannes 8 spricht Jesus von einer Freiheit, die tiefer geht als Gewohnheiten: Vergebung und ein Platz in Gottes Familie.',
        'Er ist gestorben und auferstanden, um das möglich zu machen, und es ist ein Geschenk. Es hing nie an einer makellosen Bilanz, und ein Ausrutscher nimmt es dir nicht weg.',
      ],
      verse: 'jhn-8-36',
      prayer:
        'Jesus, ich will die Freiheit, die du schenkst. Danke, dass deine Liebe bleibt, auch wenn ich ausrutsche. Amen.',
    },
  },
};
