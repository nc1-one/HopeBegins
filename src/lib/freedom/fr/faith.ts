import type { FaithSet } from '../faith';
import type { FreedomSlug } from '../types';

/**
 * Une parole d’espérance à la fin de chaque semaine (jours 7, 14 et 21).
 * Les versets viennent de src/lib/blog/verses.ts (Louis Segond 1910) par
 * leur clé : ici, on paraphrase sans citer.
 */
export const FAITH_FR: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'Une tête trop pleine',
      body: [
        'Quand ton esprit remplit un silence avec la pire supposition, le psaume 94 connaît ce sentiment. Celui qui l’a écrit avait la tête pleine de pensées agitées, et il raconte que les consolations de Dieu l’ont rejoint au beau milieu d’elles.',
        'Tu peux prier avec tes pensées en désordre. Dieu ne te demande pas de les ranger d’abord.',
      ],
      verse: 'psa-94-19',
      prayer:
        'Dieu, mes pensées courent toujours devant moi. Aide-moi à distinguer une supposition de ce qui est vrai. Amen.',
    },
    14: {
      title: 'Avoir peur et faire confiance',
      body: [
        'Cette semaine, tu as fait des choses que l’anxiété te disait d’éviter, sans doute avec l’estomac noué. Le psaume 56 a été écrit par quelqu’un qui avait peur, lui aussi. Quand la crainte le prenait, il choisissait de se confier en Dieu, avec la peur toujours là.',
        'Les jours difficiles, la foi ressemble souvent à ça. Tu fais le pas en ayant encore peur, et tu demandes à Dieu de rester près de toi.',
      ],
      verse: 'psa-56-3',
      prayer:
        'Seigneur, ce pas me fait peur. Je le fais quand même. Reste près de moi. Amen.',
    },
    21: {
      title: 'Viens comme tu es',
      body: [
        'Un jour, Jésus a regardé une foule de gens fatigués et inquiets, et il les a invités à venir à lui pour trouver du repos. Il ne leur a pas demandé de se calmer d’abord.',
        'Les chrétiens croient qu’il le pensait vraiment. Il est mort sur la croix et il est ressuscité pour que chacun puisse venir à Dieu tel qu’il est, anxieux ou non. Ce repos est un cadeau, et il va de pair avec ton plan et toute l’aide que tu reçois.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        'Jésus, porter ça m’épuise. Je viens à toi comme je suis. Donne-moi ton repos. Amen.',
    },
  },
  overthinking: {
    7: {
      title: 'Juste aujourd’hui',
      body: [
        'Ramener ton esprit à ce qui est devant toi, c’est une vieille idée. Jésus, lui aussi, tournait les gens vers le présent. Il leur disait de regarder les oiseaux et les fleurs des champs, et rappelait que chaque journée a déjà assez de ses propres soucis.',
        'Demain est entre les mains de Dieu. Aujourd’hui, c’est le jour que tu peux vivre.',
      ],
      verse: 'mat-6-34',
      prayer:
        'Dieu, mon esprit file sans cesse vers demain. Ramène-moi à aujourd’hui. Amen.',
    },
    14: {
      title: 'Lui confier tes soucis',
      body: [
        'Des mains occupées peuvent t’offrir une heure loin d’une boucle. Pierre, lui, propose de déposer tes soucis sur Dieu.',
        'Il parle de s’en décharger, comme on lâche un fardeau devenu trop lourd. Sa raison tient en peu de mots. Dieu prend soin de toi, y compris des soucis de 2 h du matin.',
      ],
      verse: '1pe-5-7',
      prayer:
        'Seigneur, voici la boucle que je rejoue sans arrêt. Je te la confie. Amen.',
    },
    21: {
      title: 'Sous bonne garde',
      body: [
        'Paul a écrit aux chrétiens de Philippes depuis sa prison. Il les invitait à apporter chaque souci à Dieu dans la prière, avec reconnaissance, et disait que la paix de Dieu garderait leur cœur et leurs pensées, comme des soldats gardent une ville.',
        'Cette paix vient par Jésus, qui est mort et ressuscité pour ramener les gens à Dieu. Tu peux la demander ce soir, et encore demain soir.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jésus, garde mes pensées ce soir quand les boucles commencent. Merci de me ramener à Dieu. Amen.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'Que faire d’une vraie culpabilité',
      body: [
        'Une part de ce que tu portes n’a jamais été à toi. Une autre part, si. Pour celle qui est vraiment la tienne, Jean donne un chemin simple, qui consiste à dire la vérité à Dieu. Il promet que Dieu pardonnera et purifiera, parce qu’il est fidèle.',
        'La fausse culpabilité se traite autrement. Nomme-la et pose-la. Dieu ne te l’a jamais confiée.',
      ],
      verse: '1jn-1-9',
      prayer:
        'Dieu, cette part-là est à moi. Je regrette. Merci de me pardonner. Aide-moi à poser ce qui n’a jamais été à moi. Amen.',
    },
    14: {
      title: 'Nouvelles chaque matin',
      body: [
        'La douceur envers toi-même peut sembler étrange, voire imméritée. Le livre des Lamentations a été écrit après l’incendie de Jérusalem, et au milieu de ce deuil, l’auteur dit que les bontés de Dieu se renouvellent chaque matin.',
        'Si Dieu t’accueille chaque matin avec bonté, tu peux essayer d’en avoir un peu pour toi. Une main sur la poitrine et les mots que tu dirais à un ami, c’est un bon début.',
      ],
      verse: 'lam-3-22-23',
      prayer:
        'Dieu, je me juge durement. Merci pour ta bonté, nouvelle ce matin. Apprends-moi à me parler comme tu me parles. Amen.',
    },
    21: {
      title: 'Une place à table',
      body: [
        'Jésus a raconté l’histoire d’un fils qui avait dépensé sa part de l’héritage et qui rentrait chez lui plein de honte, en répétant ses excuses. Son père l’a vu de loin, a couru vers lui, l’a serré dans ses bras et a organisé une fête. Le fils a retrouvé sa place à table.',
        'Jésus parlait de Dieu. Il est mort et ressuscité pour que chacun puisse rentrer ainsi à la maison, quoi qu’il ait dépensé.',
      ],
      verse: '2co-5-17',
      prayer:
        'Père, me voici de retour à la maison. Merci de courir à ma rencontre. Aide-moi à reprendre ma place à ta table. Amen.',
    },
  },
  unforgiveness: {
    7: {
      title: 'Près des cœurs brisés',
      body: [
        'Dire à voix haute ce qui a fait le plus mal, c’est dur. Les psaumes sont pleins de gens qui disent exactement ça à Dieu : qui les a trahis, quel ami s’est retourné contre eux. Rien de tout cela n’est trop brut pour lui.',
        'Tu peux lui raconter exactement ce qui s’est passé, avec tes propres mots.',
      ],
      verse: 'psa-34-18',
      prayer:
        'Dieu, voilà ce qui m’a fait le plus mal. Tu as tout vu. Reste près de moi pendant que ça guérit. Amen.',
    },
    14: {
      title: 'Autant que cela dépend de toi',
      body: [
        'Quand quelqu’un réveille une vieille blessure, choisir ses mots demande un vrai effort. Paul a écrit sur la paix en posant une condition : si c’est possible, et autant que cela dépend de toi.',
        'Une part de la paix dépend de toi, une autre non. Tu peux faire ta part, garder tes limites et laisser le reste à Dieu. Choisir la paix ne veut jamais dire laisser quelqu’un continuer à te faire du mal.',
      ],
      verse: 'rom-12-18',
      prayer:
        'Seigneur, la vieille colère est revenue. Aide-moi à faire ma part et à te laisser le reste. Garde-moi en sécurité. Amen.',
    },
    21: {
      title: 'Le pardon reçu d’abord',
      body: [
        'Dans la Bible, pardonner aux autres commence par le pardon qu’on reçoit. Les chrétiens croient que Jésus a pris sur lui, à la croix, le prix de chaque tort, les nôtres compris, et qu’il est ressuscité, pour que le pardon devienne un cadeau.',
        'Beaucoup de gens y trouvent la force de pardonner, lentement. Ça peut se faire à bonne distance, et ça ne demande jamais de faire comme si la blessure était petite.',
      ],
      verse: 'eph-4-32',
      prayer:
        'Jésus, merci de me pardonner. Aide-moi à pardonner, même lentement. Guéris ce qui fait encore mal. Amen.',
    },
  },
  porn: {
    7: {
      title: 'Une issue',
      body: [
        'Une liste de remplacements peut agir plus vite qu’on ne le croit. Paul a écrit que les tentations que nous vivons sont communes à tous, et qu’avec chacune, Dieu prépare aussi le moyen d’en sortir.',
        'Parfois, ce moyen, c’est de l’eau froide ou un tour jusqu’à la boulangerie. Le prendre compte, et tu peux en remercier Dieu.',
      ],
      verse: '1co-10-13',
      prayer:
        'Dieu, quand l’envie arrive, montre-moi la sortie et aide-moi à la prendre. Amen.',
    },
    14: {
      title: 'De l’aide à 2 h du matin',
      body: [
        'Tenir face à une envie à deux heures du matin peut donner un grand sentiment de solitude. L’épître aux Hébreux dit que Jésus a été tenté en toutes choses comme nous, alors il connaît ce moment de l’intérieur.',
        'Tu peux donc prier au milieu d’une envie et demander de l’aide tout de suite, sans attendre d’aller mieux.',
      ],
      verse: 'heb-4-15-16',
      prayer: 'Jésus, tu sais ce que c’est. Aide-moi maintenant. Amen.',
    },
    21: {
      title: 'Vraiment libre',
      body: [
        'Ton plan est prêt. Garde-le là où tu le verras, comme une carte dans ton portefeuille. En Jean 8, Jésus parle d’une liberté qui va plus loin que les habitudes : recevoir le pardon et faire partie de la famille de Dieu.',
        'Il est mort et ressuscité pour rendre cela possible, et c’est un cadeau. Ça n’a jamais dépendu d’un passé sans faute, et un écart ne l’annule pas.',
      ],
      verse: 'jhn-8-36',
      prayer:
        'Jésus, je veux la liberté que tu donnes. Merci parce que ton amour ne repart pas à zéro quand je fais un écart. Amen.',
    },
  },
};
