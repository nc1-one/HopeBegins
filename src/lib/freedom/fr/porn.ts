import type { FreedomPathContent } from '../types';

export const PORN_FR: FreedomPathContent = {
  slug: 'porn',
  metaTitle: 'Comment arrêter le porno en 21 jours | HopeBegins',
  metaDescription:
    'Un programme gratuit et privé de 21 jours pour arrêter le porno, cinq minutes par jour. Repère tes déclencheurs et fais ton plan. Un écart ne remet rien à zéro.',
  keywords: [
    'comment arrêter le porno',
    'arrêter de regarder du porno',
    'addiction au porno',
    'dépendance au porno aide',
    'arrêter la pornographie',
    'résister à l’envie de porno',
    'arrêter le porno le soir',
    'sortir de l’addiction au porno',
  ],
  intro: [
    'Ce programme est pour toi si le porno te prend plus de temps que tu ne le voudrais, que tu aies juste envie de réduire ou que ça te semble déjà hors de contrôle. En 21 jours, tu découvres quand et pourquoi l’envie arrive, et tu construis, à partir de tes propres réponses, un plan pour ces moments précis.',
    'Chaque jour prend environ cinq minutes. Il commence par une phrase sur ta journée, puis te donne une idée, un exercice à faire en quelques touches et une mission pour plus tard. Le bilan du jour te demande si ta journée a été sans porno, et chaque oui s’ajoute à un total qui ne baisse jamais. Un jour manqué ou un écart ne remet rien à zéro, et tes réponses restent sur ton téléphone.',
  ],
  marker: {
    ask: 'Sans porno aujourd’hui ?',
    yes: 'Aujourd’hui, je n’ai pas regardé de porno',
    hard: 'La journée a été dure',
    yesReply: 'C’est noté, et ça reste dans ton total pour de bon.',
    hardReply:
      'Merci d’avoir fait ton bilan. Qu’est-ce qui est venu juste avant : l’heure, le lieu, ce que tu ressentais ? Ouvre ton plan ou ta liste de remplacements maintenant. Ton total ne bouge pas, et demain aura sa propre case.',
    count: { one: '{n} jour sans porno', many: '{n} jours sans porno' },
  },
  sos: {
    label: 'Une envie, là, maintenant ?',
    note: 'Trois minutes pour la laisser passer',
    tool: 'urge',
  },
  wins: { one: '{n} envie surmontée', many: '{n} envies surmontées' },
  kit: {
    reasons: 'Pourquoi je fais ça',
    triggers: 'Mes moments à risque',
    feelings: 'Ce que je ressens juste avant',
    signs: 'Les signaux d’alerte',
    setup: 'Comment j’organise mon téléphone et ma chambre',
    plans: 'Mes plans si-alors',
    swaps: 'Ce que je fais à la place',
    words: 'Ce que je me dis après une journée difficile',
    people: 'Qui je peux contacter',
  },
  help: {
    title: 'Quand chercher plus d’aide',
    text: [
      'Parfois, une habitude demande plus d’aide qu’un téléphone ne peut en donner. Parle à un psy, un thérapeute ou un médecin si ça te semble hors de contrôle, si ça te prend des heures chaque jour, si ça abîme tes relations, ton travail ou ton sommeil, ou si ça continue alors que tu veux arrêter.',
      'C’est plus courant qu’on ne le pense, et ça s’améliore avec de l’aide. Une thérapie par la parole comme les TCC aide beaucoup de gens à changer ce genre d’habitude, et un bon psy écoute sans juger.',
      'Si un moral en berne ou des pensées de mettre fin à ta vie viennent avec, appelle une ligne d’écoute maintenant. Parler à quelqu’un tout de suite peut t’aider à traverser l’heure qui vient.',
    ],
  },
  days: [
    {
      title: 'Pourquoi tu es là',
      opener:
        'Si tu arrives ici après une nuit de plus qui a fini plus tard que prévu, le téléphone encore sur l’oreiller, commence par te demander pourquoi tu veux que ça change. Aujourd’hui, tu choisis les raisons qui sont vraiment les tiennes.',
      idea: [
        'Cette habitude s’est renforcée chaque fois que tu l’as répétée, et elle s’affaiblit de la même façon, chaque fois que le déclencheur arrive et que tu fais autre chose. Ça prend quelques semaines.',
        'Aujourd’hui, on parle de pourquoi tu veux changer. Une raison que tu as choisie toi-même tient mieux face à l’envie qu’une règle qu’on t’a imposée. Si une seule option ci-dessous est vraie pour toi, touche seulement celle-là.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Pourquoi veux-tu changer ? Touche tout ce qui compte pour toi.',
        options: [
          'Être là, vraiment, pour les gens que j’aime',
          'Mieux dormir',
          'Me concentrer sur mon travail ou mes études',
          'Me respecter',
          'Avoir plus de temps',
          'Vivre une vraie relation, saine',
          'Vivre selon ce que je crois',
          'Reprendre le contrôle',
        ],
      },
      mission:
        'Recopie ta raison principale sur un bout de papier et glisse-le dans la coque de ton téléphone.',
      carry:
        'Repense à ta raison une fois aujourd’hui, de préférence quand le téléphone est déjà dans ta main.',
    },
    {
      title: 'La boucle de l’habitude',
      opener:
        'S’allonger avec le téléphone « juste pour scroller », c’est comme ça que ça commence pour beaucoup de gens, et vingt minutes passent sans qu’ils s’en rendent compte. Aujourd’hui, tu regardes quand et où ça a tendance à commencer pour toi.',
      idea: [
        'Une habitude tourne en boucle : un déclencheur, l’envie, le geste, puis un court moment de soulagement. C’est ce soulagement qui entretient la boucle, parce qu’il donne l’impression que le geste vaut la peine d’être répété.',
        'Commence par les déclencheurs, parce qu’ils se répètent et que c’est la partie la plus facile à repérer. Pour la plupart des gens, c’est une heure et un lieu, comme être au lit avec le téléphone après une longue journée.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt:
          'Quand est-ce que l’envie a tendance à arriver ? Touche tout ce qui correspond.',
        options: [
          'Tard le soir',
          'Dans ma chambre, sans personne',
          'Au lit avec mon téléphone',
          'Quand je m’ennuie',
          'Après une journée ou un service stressant',
          'En scrollant sur les réseaux',
          'Après avoir bu',
          'Le week-end ou les jours de repos',
          'Quand je n’arrive pas à dormir',
        ],
      },
      mission:
        'Note l’heure et l’endroit où tu es quand une envie arrive aujourd’hui.',
      carry: 'Repère un déclencheur aujourd’hui, même si tu le repères tard.',
    },
    {
      title: 'Ce qu’il y a en dessous',
      opener:
        'Quand tu sautes un repas et que tu rentres à bout de forces, est-ce que l’envie arrive pile à l’heure ? Aujourd’hui, tu apprends une vérification rapide de ce qui se cache peut-être en dessous.',
      idea: [
        'Les envies sortent rarement de nulle part. En général, un sentiment ou un besoin vient d’abord, et l’habitude est devenue le moyen le plus rapide de le couvrir. Une vérification rapide, la méthode HALT, passe en revue quatre choses : la faim, la colère, la solitude et la fatigue.',
        'Si c’est la faim, mange. Si c’est la fatigue, dors. L’habitude couvre le sentiment un moment et laisse le besoin là où il était.',
      ],
      practice: {
        kind: 'pick',
        kit: 'feelings',
        prompt:
          'Quels sentiments viennent souvent avant une envie ? Touche tout ce qui correspond.',
        options: [
          'L’ennui',
          'Le stress',
          'La solitude',
          'La tristesse',
          'L’anxiété',
          'La colère',
          'La fatigue',
          'Le rejet',
          'L’agitation',
        ],
      },
      mission:
        'À ton heure la plus risquée aujourd’hui, passe en revue HALT et occupe-toi d’abord de la réponse, même si c’est juste un en-cas.',
      carry:
        'Quand une envie arrive aujourd’hui, demande-toi d’abord si tu as mangé et dormi.',
    },
    {
      title: 'Rallonger le chemin',
      opener:
        'Si ton téléphone charge à portée de main de ton lit, l’habitude est à un seul geste chaque nuit. Aujourd’hui, tu déplaces deux ou trois choses pour qu’y arriver demande plus d’étapes.',
      idea: [
        'Quand quelque chose est à un geste, l’envie arrive avant que tu aies eu le temps de réfléchir. Créer de la friction, c’est mettre des étapes entre toi et l’habitude.',
        'Un chargeur à l’autre bout de la pièce ou un filtre qu’il faudrait désactiver ajoutent peut-être une demi-minute. C’est souvent assez pour que l’envie retombe. Installe tout ça maintenant, avant que la fatigue arrive.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt:
          'Touche les changements que tu vas faire. Commence par un seul aujourd’hui.',
        options: [
          'Mon téléphone charge hors de ma chambre',
          'Les filtres ou limites d’écran sont activés',
          'Les applis qui y mènent sont supprimées',
          'Les comptes qui me tentent ne sont plus suivis',
          'J’utilise mes appareils dans les pièces communes',
          'Je range mon téléphone à heure fixe',
        ],
      },
      mission:
        'Trouve une prise que tu ne peux pas atteindre depuis ton lit, et charge ton téléphone là quand tu te couches.',
      carry: 'Ajoute aujourd’hui une étape de plus entre toi et le téléphone.',
    },
    {
      title: 'Les envies sont des vagues',
      opener:
        'Une envie à 1 h du matin peut donner l’impression qu’elle va seulement grandir jusqu’à ce que tu cèdes. Aujourd’hui, tu t’entraînes à surfer sur la vague pendant que tout est calme, pour connaître les étapes quand une vraie envie arrivera.',
      idea: [
        'Une envie donne l’impression qu’elle va monter sans fin tant que tu n’y cèdes pas. Si tu la laisses tranquille, en général, elle monte, atteint un sommet et redescend en quelques minutes.',
        'Surfer sur l’envie, c’est ne pas la combattre et ne pas lui obéir. Tu repères où elle se trouve dans ton corps, souvent dans la poitrine ou les mains, et tu respires lentement pendant qu’elle suit son cours. Les premières fois, ça paraît bizarre et long.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Essaie « Surfer sur la vague » maintenant, même sans envie, pour que ce soit familier plus tard.',
      },
      mission:
        'La prochaine fois qu’une envie arrive, ouvre « Surfer sur la vague » et continue de respirer jusqu’à ce qu’elle retombe.',
      carry:
        'Si une envie arrive aujourd’hui, chronomètre-la. La plupart durent moins longtemps qu’elles n’en ont l’air.',
    },
    {
      title: 'Un écart ne remet rien à zéro',
      opener:
        'Qu’est-ce que tu te dis, en général, le matin après un écart ? La plupart des gens choisissent quelque chose de dur, et ça les aide rarement à arrêter. Aujourd’hui, tu choisis les mots que tu préférerais entendre à ce moment-là.',
      idea: [
        'Le moment le plus risqué après un écart, c’est l’heure qui suit, quand arrive la pensée « J’ai tout gâché, alors pourquoi arrêter maintenant ? » C’est en la croyant qu’un seul écart en devient souvent plusieurs.',
        'Alors laisse tomber le verdict et regarde ce qui s’est passé. Quel était le déclencheur, et qu’est-ce que tu ressentais ? Puis fais une chose de ton plan, comme remettre le téléphone sur son chargeur à l’autre bout de la pièce. Tes jours sans porno restent comptés.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Touche les mots que tu veux entendre après une journée difficile.',
        options: [
          'Un écart n’efface pas mes progrès.',
          'Qu’est-ce qui y a mené ? Ça m’apprend quelque chose.',
          'Aujourd’hui, je reprends mon plan.',
          'Mes jours sans porno comptent toujours.',
          'Je suis plus que cette habitude.',
          'La culpabilité me guide. La honte n’a pas le dernier mot.',
        ],
      },
      mission:
        'Colle les mots que tu as choisis à côté du chargeur de ton téléphone, là où tu les verras en tendant la main.',
      carry:
        'Après un écart, trouve le déclencheur, puis fais l’étape suivante de ton plan.',
    },
    {
      title: 'Ta liste de remplacements',
      opener:
        'À 2 h du matin, en pleine envie, rares sont ceux qui pensent à faire autre chose. Aujourd’hui, pendant que tu as la tête claire, tu choisis ce que tes mains feront à la place, et tu gardes la liste là où tu la trouveras.',
      idea: [
        'Une envie te pousse à faire quelque chose, alors donne-lui autre chose à faire. Les remplacements qui marchent le mieux changent ton corps ou ton environnement, comme de l’eau froide sur le visage ou sortir de la pièce.',
        'Choisis-les maintenant, pendant que tu peux réfléchir. En pleine envie, décider est difficile, alors que lire une liste déjà faite est beaucoup plus simple.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'Touche les remplacements que tu ferais vraiment.',
        options: [
          'Aller marcher',
          'M’asperger le visage d’eau froide',
          'Écrire ou appeler quelqu’un',
          'Prendre une douche',
          'Faire des pompes ou des squats',
          'Sortir de la pièce',
          'Me faire un thé ou un en-cas',
          'Écouter de la musique',
          'Prier',
        ],
      },
      mission:
        'Fais ton premier remplacement une fois aujourd’hui, sans envie, pour voir combien de temps ça prend vraiment.',
      carry: 'Quand l’envie arrive, lis la liste. Tu as déjà décidé.',
    },
    {
      title: 'Prévoir tes soirées',
      opener:
        'Les jours de repos et les longs week-ends sans rien de prévu finissent souvent de la même façon, au lit avec le téléphone. Aujourd’hui, tu mets un projet tout simple dans ta soirée.',
      idea: [
        'Le temps libre sans rien de prévu, c’est là que beaucoup d’écarts arrivent. Les heures vides se remplissent avec ce qui est le plus proche, et à la maison, c’est en général le téléphone.',
        'Le projet peut être tout simple. Cuisine quelque chose, ou dis à quelqu’un que tu le retrouves à 17 h, pour avoir une heure où tu dois être quelque part. Si tu travailles de nuit, ta soirée commence quand ton service se termine.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une chose à faire ce soir, puis coche-la quand c’est fait.',
        options: [
          'Prévoir un bon moment pour ce soir',
          'Proposer à un ami de se voir',
          'Passer 10 minutes sur un loisir',
          'Fixer une heure de coucher et une alarme',
          'Appeler quelqu’un de ma famille',
          'Choisir un repas simple à cuisiner',
        ],
      },
      mission:
        'Sors de ta chambre pendant une demi-heure de ton temps libre aujourd’hui, dans un endroit où il y a du monde.',
      carry:
        'Décide à quoi servent tes heures libres avant qu’elles commencent.',
    },
    {
      title: 'Les pensées qui ouvrent la porte',
      opener:
        'Certaines pensées arrivent juste avant un écart en ayant l’air parfaitement raisonnables, souvent dans le RER du retour après une journée épuisante. Lesquelles ta tête utilise-t-elle ? Aujourd’hui, tu en entends quelques-unes et tu vois comment leur répondre.',
      idea: [
        '« Juste cette fois. » « Je l’ai bien mérité. » Ce genre de pensées arrive souvent juste avant un écart, surtout dans les moments de fatigue ou de déprime, et sur le moment, elles paraissent raisonnables.',
        'Lui donner un nom, « pensée d’autorisation », même dans ta tête, met un peu de distance entre elle et toi. Puis réponds-lui comme tu répondrais à un ami qui te la dirait, honnêtement et sans faire la morale.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Touche une pensée que tu as déjà entendue dans ta tête pour voir une réponse calme.',
        options: [
          'Juste cette fois',
          'Je l’ai mérité après cette journée',
          'Personne ne le saura',
          'J’ai déjà craqué, alors autant continuer',
          'Regarder, ce n’est pas grave',
          'De toute façon, je n’arrive pas à dormir',
        ],
        replies: [
          'Donne d’abord dix minutes à celle-ci. Mets le téléphone dans une autre pièce et regarde où en est l’envie après ça.',
          'Tu mérites vraiment quelque chose après cette journée. Choisis une récompense qui te fera encore plaisir demain, comme un vrai repas ou une longue douche.',
          'Peut-être que personne ne le saura. Tu as commencé pour des raisons à toi, et elles comptent aussi quand personne ne regarde.',
          'T’arrêter ici, c’est en rester à un seul écart, et il est bien plus facile de revenir d’un écart que de trois.',
          'Regarder, c’est en général là que la boucle commence. Fermer l’appli maintenant, c’est un seul geste.',
          'Rester au lit avec le téléphone repousse souvent le sommeil. Lève-toi, va dans une autre pièce et lis jusqu’à ce que tes paupières deviennent lourdes.',
        ],
      },
      mission:
        'Enregistre dans les notes de ton téléphone la pensée d’autorisation que tu entends le plus, avec ta réponse.',
      carry:
        'Quand tu entends une pensée d’autorisation, nomme-la, et réponds-lui comme le ferait un ami.',
    },
    {
      title: 'Du lien plutôt que l’isolement',
      opener:
        'Avec combien de personnes as-tu vraiment parlé cette semaine, en dehors du travail et du groupe WhatsApp de la famille ? Si le compte honnête est petit, aujourd’hui tu notes qui tu pourrais contacter.',
      idea: [
        'Bien souvent, le porno remplace les gens. Quand tu passes beaucoup de temps sans personne, des journées entières filent sans une vraie conversation, et le téléphone est toujours là.',
        'Commence par lister qui tu pourrais contacter, puis parle à l’une de ces personnes de n’importe quoi, d’un match ou de ce que tu as mangé à midi. Au début, parler souvent aide plus que parler de choses sérieuses.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Qui pourrais-tu contacter ? Touche tout ce qui correspond.',
        options: [
          'Un ami ou une amie proche',
          'Un frère ou une sœur',
          'Un de mes parents ou un proche',
          'Mon ou ma partenaire',
          'Un mentor ou un responsable de confiance',
          'Un groupe de parole',
          'Un psy',
          'Une ligne d’écoute gratuite',
        ],
      },
      mission:
        'Écris aujourd’hui à une personne de ta liste, à propos de n’importe quoi sauf le travail.',
      carry:
        'Le porno a pris la place des gens. Donne un peu de ce temps à une vraie personne aujourd’hui.',
    },
    {
      title: 'En parler à une personne',
      opener:
        'Dire à une seule personne que tu travailles là-dessus peut sembler plus dur que l’habitude elle-même. Aujourd’hui, tu décides qui ça pourrait être et à quoi ressemblerait ta première phrase, même si tu la dis plus tard.',
      idea: [
        'Garder le secret, c’est porter ça sans personne, et ça a tendance à entretenir l’habitude. En parler à une personne de confiance aide à tenir le changement dans la durée.',
        'C’est toi qui décides de ce que tu dis. « J’essaie d’arrêter une habitude, tu peux prendre de mes nouvelles ? » suffit largement. Un message chaque semaine de quelqu’un qui sait aide surtout les jours où tu as envie de tout lâcher.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une chose à faire maintenant, puis coche-la quand c’est fait.',
        options: [
          'Choisir la personne à qui je vais le dire',
          'Écrire la première phrase que je dirai',
          'Demander à quelqu’un de prendre de mes nouvelles chaque semaine',
          'Montrer mon plan à une personne de confiance',
          'Appeler une ligne d’écoute gratuite',
          'Chercher un groupe de parole',
        ],
      },
      mission:
        'Choisis une personne de confiance et dis-lui que tu travailles sur une habitude. C’est toi qui décides de ce que tu en dis.',
      carry:
        'Une habitude tient moins bien quand une personne de confiance est au courant.',
    },
    {
      title: 'Les nuits sont les plus dures',
      opener:
        'Où ton téléphone passe-t-il la nuit ? S’il dort dans ton lit, c’est la dernière chose que tu vois avant de dormir et la première que tu attrapes. Aujourd’hui, tu choisis des habitudes de sommeil qui le gardent hors du lit.',
      idea: [
        'Pour beaucoup de gens, le moment le plus risqué, c’est la demi-heure avant de dormir, que ce soit à minuit ou à 8 h du matin. La fatigue est là, et le téléphone aussi. Quand on est fatigué, on a plus de mal à dire non à quoi que ce soit.',
        'Alors la routine du coucher sert à deux choses. Elle t’aide à dormir, et elle garde le téléphone hors du lit. Charge-le hors de portée, et utilise autre chose comme réveil.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'Touche les habitudes de sommeil que tu vas essayer.',
        options: [
          'Éteindre la lumière à heure fixe',
          'Un vrai réveil au lieu de mon téléphone',
          'Un livre papier au lieu d’un écran',
          'Pas d’écran au lit',
          'Une chambre sombre et calme, même le jour',
          'Une routine calme avant de dormir',
          'Me lever si je n’arrive pas à dormir',
        ],
      },
      mission:
        'Une demi-heure avant de dormir, mets le téléphone sur son chargeur et fais n’importe quoi qui ne soit pas un écran.',
      carry: 'Ton téléphone a sa propre place pour dormir, loin du lit.',
    },
    {
      title: 'Évacuer le stress',
      opener:
        'Quand les objectifs montent au travail ou que les partiels s’accumulent, tu le sens dans ta nuque et tes épaules le soir. Aujourd’hui, tu choisis une façon de bouger qui marche là où tu es.',
      idea: [
        'Le stress se loge dans le corps sous forme de tension, et l’habitude a été une façon de la relâcher. Bouger fait aussi ce travail, sans que tu te sentes plus mal après. Dix minutes de marche peuvent faire baisser une envie, même si elles ne la font pas toujours disparaître.',
        'Utilise ce que tu as sous la main, comme des squats à côté de ton lit ou les escaliers au travail.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une façon de bouger dans l’heure qui vient, puis coche-la.',
        options: [
          'Marcher 10 minutes',
          'Faire 20 squats',
          'Faire 10 pompes',
          'M’étirer cinq minutes',
          'Taper dans un ballon ou faire quelques paniers',
          'Danser sur deux chansons',
          'Prendre l’escalier plutôt que l’ascenseur',
        ],
      },
      mission:
        'Après le travail ou les cours aujourd’hui, bouge 15 minutes avant de t’asseoir chez toi.',
      carry:
        'Quand tes épaules remontent aujourd’hui, bouge d’abord et décide ensuite.',
    },
    {
      title: 'Surfer sur la vague, encore',
      opener:
        'Les premières fois, laisser passer une envie paraît souvent long et bizarre. Aujourd’hui, tu recommences, maintenant ou à la prochaine envie, et tu remarques combien de temps dure le pic.',
      idea: [
        'Certaines envies frappent plus fort que d’autres, en général quand quelque chose fait mal, comme une photo de ton ex ou une sale journée au travail. La vague marche de la même façon avec celles-là, même si elle peut rester plus longtemps au sommet.',
        'Chaque fois que tu en surmontes une, l’habitude perd un peu de son emprise. Au fil des semaines, beaucoup de gens trouvent que les envies viennent moins souvent et passent plus vite, avec des mauvais jours au milieu.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Surfe sur la vague encore une fois, maintenant ou à la prochaine envie.',
      },
      mission:
        'Pendant la prochaine envie, regarde l’heure quand elle est la plus forte, puis quand elle retombe.',
      carry:
        'Une envie forte peut rester au sommet un moment et redescendre quand même.',
    },
    {
      title: 'Ce que demande une vraie proximité',
      opener:
        'Qu’est-ce que tu veux vraiment, une relation un jour ou des amis qui te connaissent pour de vrai ? Aujourd’hui, tu nommes ce que tu aimerais vivre davantage avec les gens autour de toi.',
      idea: [
        'Le porno peut façonner ce que tu attends des gens sans que tu t’en rendes compte. À l’écran, la proximité est instantanée et ne va que dans un sens. Avec une vraie personne, elle prend des mois, et l’autre a ses propres humeurs et ses propres avis.',
        'Ça aide de savoir ce que tu veux avec les gens, pour qu’il y ait quelque chose à gagner en arrêtant.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Qu’est-ce que tu aimerais vivre davantage avec les gens de ta vie ?',
        options: [
          'Plus de vraies conversations',
          'Une proximité qui va dans les deux sens',
          'La confiance des gens que j’aime',
          'De l’assurance avec les autres',
          'Du respect, donné et reçu',
          'De la patience, avec les autres et avec moi',
          'Plus de bons moments entre amis',
        ],
      },
      mission:
        'Pose une vraie question à quelqu’un aujourd’hui et écoute la réponse jusqu’au bout avant de parler.',
      carry:
        'Une vraie personne, ça prend du temps à connaître, et c’est normal.',
    },
    {
      title: 'Culpabilité et honte',
      opener:
        'Après un écart, une voix dit souvent que tu ne changeras jamais, et elle peut rester forte toute la journée. Aujourd’hui, tu apprends la différence entre la culpabilité et la honte, et laquelle mérite d’être écoutée.',
      idea: [
        'La culpabilité dit « J’ai fait quelque chose de mal », et elle peut t’indiquer quoi faire autrement. La honte dit « Je ne vaux rien », et elle pousse surtout à se cacher, ce qui entretient l’habitude.',
        'Les gens qui se traitent avec douceur après un revers reprennent souvent le bon chemin plus vite. Parle-toi comme tu parlerais à un ami qui te raconterait la même chose.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Touche les mots doux que tu veux garder.',
        options: [
          'Je peux me parler avec douceur et quand même changer.',
          'J’apprends, et apprendre prend du temps.',
          'Je vais me traiter comme je traiterais un ami.',
          'Un mauvais choix ne fait pas de moi une mauvaise personne.',
          'Ma valeur n’est pas à débattre.',
          'Aujourd’hui compte, quoi qu’il se soit passé hier.',
        ],
      },
      mission:
        'Avant de dormir, lis à voix haute une des phrases que tu as choisies, même si ça te paraît bizarre.',
      carry:
        'Parle-toi avec la voix que tu prendrais pour un ami qui a fait un écart.',
    },
    {
      title: 'Les moments à risque',
      opener:
        'À ce stade, tu connais sans doute tes moments les plus risqués, peut-être l’apéro du vendredi avec les collègues ou un appartement vide pendant un long week-end. Aujourd’hui, tu écris un plan si-alors pour ces moments, pendant que tu es calme.',
      idea: [
        'Un plan si-alors relie un moment risqué à une action choisie à l’avance : « Si je passe la soirée sans personne, j’appelle quelqu’un. » Ça paraît trop simple, et ça marche quand même pour beaucoup de gens, parce que la décision a été prise avant, au calme.',
        'Commence par les moments que tu as touchés au jour 2, et écris un plan pour chacun.',
      ],
      practice: {
        kind: 'pick',
        kit: 'plans',
        prompt: 'Touche les plans si-alors qui collent à ta vie.',
        options: [
          'Si je passe la soirée sans personne, j’appelle quelqu’un.',
          'Si je ne dors pas, je me lève et je lis.',
          'Si le stress monte, je marche d’abord.',
          'Si quelque chose me déclenche en ligne, je ferme l’appli.',
          'À l’heure du coucher, mon téléphone sort de ma chambre.',
          'Si j’ai bu, mon téléphone dort hors de ma chambre.',
          'Si je m’ennuie, je pioche dans ma liste de remplacements.',
        ],
      },
      mission:
        'Va là où ton moment le plus risqué arrive d’habitude, et dis-y une fois ton principal plan si-alors.',
      carry:
        'Quand le moment arrive, suis ton plan au lieu de discuter avec l’envie.',
    },
    {
      title: 'Remplir le vide',
      opener:
        'C’est en général tard le soir et les jours de repos que le téléphone prend le plus d’heures. Aujourd’hui, tu choisis ce qui pourrait occuper une partie de ce temps, quelque chose qui te demande un petit effort.',
      idea: [
        'Réduire le porno libère du temps, souvent plus que prévu. Si ce temps reste vide, l’ennui a tendance à y ramener la vieille habitude.',
        'Remplis-le exprès avec quelque chose qui demande un peu d’effort, comme un sport ou un cours, et inscris-le dans ton agenda pour que ça se fasse vraiment.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'Touche ce à quoi tu aimerais faire de la place.',
        options: [
          'Apprendre quelque chose de nouveau',
          'M’inscrire à un sport ou à un cours',
          'Faire du bénévolat',
          'Lancer un projet créatif',
          'Passer du temps avec des amis',
          'Lire davantage',
          'Avancer vers un objectif',
        ],
      },
      mission:
        'Bloque vingt minutes dans ton agenda d’aujourd’hui pour une chose que tu as choisie, et tiens ce créneau.',
      carry:
        'Donne une partie du temps que tu récupères à quelque chose qui compte pour toi.',
    },
    {
      title: 'Ce qui change',
      opener:
        'Après presque trois semaines, que dirais-tu si un ami te demandait comment ça se passe ? Aujourd’hui, tu regardes honnêtement ce qui a changé, même un peu, et ce qui n’a pas encore bougé.',
      idea: [
        'Quand tu es en train de changer quelque chose, c’est difficile à voir. Les jours difficiles restent en mémoire, et les bons jours ordinaires se mélangent.',
        'Alors vérifie exprès. Compare un matin normal d’aujourd’hui avec un matin de la première semaine, ou compte les envies que tu as surmontées. Certaines choses iront mieux, d’autres n’auront pas encore bougé.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Qu’est-ce qui a changé jusqu’ici ? Touche tout, même les petites choses.',
        options: [
          'Un meilleur sommeil',
          'Plus de concentration',
          'Moins de culpabilité',
          'Plus de temps',
          'Plus de lien avec les gens',
          'Plus d’énergie',
          'Plus d’assurance',
          'Des envies qui passent plus vite',
          'Trop tôt pour le dire, et c’est normal',
        ],
      },
      mission:
        'Sur papier, liste tout ce qui a changé depuis le jour 1, même si ça tient en une ligne.',
      carry:
        'Cherche aujourd’hui une chose plus facile qu’il y a trois semaines.',
    },
    {
      title: 'Les signaux d’alerte',
      opener:
        'Un nouveau planning au travail ou une semaine chargée peut dérégler tes habitudes en douce, avant même qu’une envie se manifeste. Aujourd’hui, tu nommes les premiers signes dans ta propre semaine, pour qu’une personne de confiance puisse les guetter aussi.',
      idea: [
        'La plupart des écarts commencent des jours avant, avec des changements qui ont l’air anodins, comme te coucher plus tard ou trouver des excuses pour éviter certaines choses. Ce sont des signaux d’alerte, et les tiens n’appartiennent qu’à toi.',
        'Ils sont bien plus faciles à gérer qu’une envie à pleine puissance. Quand tu en repères un, ouvre ton plan et fais la première chose qui y est écrite.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'Touche les signes que tu voudrais repérer tôt.',
        options: [
          'Veiller tard avec mon téléphone',
          'Cacher ce que je fais',
          'Naviguer « juste pour regarder »',
          'M’éloigner des gens',
          'Sacrifier mon sommeil',
          'Avoir la bougeotte',
          'Me dire que ça va',
          'Laisser tomber ce qui m’aide',
        ],
      },
      mission:
        'Dis à une personne de confiance un de tes signaux d’alerte, pour qu’elle sache quoi te demander.',
      carry:
        'Un signal d’alerte repéré tôt, c’est le moment d’ouvrir ton plan.',
    },
    {
      title: 'Ton plan',
      opener:
        'Tes réponses des trois dernières semaines forment maintenant un seul plan. Aujourd’hui, tu le lis en entier pendant que tout est calme, pour savoir où se trouve chaque chose le soir où tu en auras besoin.',
      idea: [
        'Le plan ci-dessous rassemble tout ce que tu as touché en trois semaines, de tes raisons aux personnes à qui tu peux écrire. Il marche mieux si tu le lis aussi les jours ordinaires, avant d’en avoir besoin.',
        'Les envies vont continuer à venir pendant un moment, surtout après les mauvaises journées et les nuits tardives. Si tu fais un écart, ouvre le plan et cherche le moment qu’il n’avait pas prévu. Tes jours sans porno restent comptés, et rien ne repart à zéro.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Voici le plan que tu as construit. Lis-le une fois maintenant, du début à la fin.',
      },
      mission:
        'Fais une capture d’écran de ton plan, ou recopie tes remplacements sur une carte qui tient dans ton portefeuille.',
      carry:
        'Un soir difficile, ouvre ton plan avant d’ouvrir quoi que ce soit d’autre.',
    },
  ],
};
