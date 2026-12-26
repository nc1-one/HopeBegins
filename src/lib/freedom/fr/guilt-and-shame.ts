import type { FreedomPathContent } from '../types';

export const GUILT_AND_SHAME_FR: FreedomPathContent = {
  slug: 'guilt-and-shame',
  metaTitle: 'Se libérer de la culpabilité et de la honte | HopeBegins',
  metaDescription:
    'Un programme gratuit de 21 jours pour te libérer de la culpabilité et de la honte. Assumer ta part, réparer, et te parler à nouveau avec douceur.',
  keywords: [
    'comment arrêter de culpabiliser',
    'se libérer de la culpabilité',
    'comment se débarrasser de la honte',
    'différence entre culpabilité et honte',
    'comment se pardonner à soi-même',
    'sentiment d’être un échec',
    'arrêter d’être dur avec soi-même',
    'exercices d’autocompassion',
  ],
  intro: [
    'Ce programme est pour toi si la culpabilité ou la honte te pèse, à cause de quelque chose que tu as fait ou d’une petite voix qui répète que tu n’es jamais à la hauteur. En 21 jours, tu apprends à distinguer la culpabilité de la honte, puis à assumer la part qui est vraiment la tienne et à réparer là où c’est possible.',
    'Chaque jour commence par une phrase sur ta propre vie, puis t’apporte une idée, un exercice à faire en quelques touches et une mission pour plus tard. Le bilan du jour te demande si tu t’es parlé avec douceur, et chaque oui s’ajoute à un total qui ne baisse jamais. Un jour manqué ou un jour difficile ne remet rien à zéro, et tes réponses restent sur ton téléphone.',
  ],
  marker: {
    ask: 'Tu t’es parlé avec douceur aujourd’hui ?',
    yes: 'Aujourd’hui, je me suis parlé avec douceur',
    hard: 'Je me suis parlé durement',
    yesReply:
      'Ça compte. Quand tu te traites avec douceur, reconnaître une erreur fait moins peur. Ce qui a aidé aujourd’hui, refais-le demain.',
    hardReply:
      'Merci pour ta franchise. À quel moment ta voix critique a-t-elle parlé le plus fort aujourd’hui ? C’est ce moment-là qu’il faut prévoir pour la prochaine fois. Pour l’instant, pose une main sur ta poitrine et dis-toi une phrase douce. Ton total ne bouge pas.',
    count: { one: '{n} jour de douceur', many: '{n} jours de douceur' },
  },
  sos: {
    label: 'Spirale de honte ?',
    note: 'Deux minutes pour prendre du recul face à la pensée',
    tool: 'unhook',
  },
  wins: {
    one: '{n} spirale interrompue',
    many: '{n} spirales interrompues',
  },
  kit: {
    reasons: 'Pourquoi je fais ça',
    triggers: 'Quand la honte me tombe dessus',
    owned: 'La part qui me revient',
    repairs: 'Comment je vais réparer',
    words: 'Ce que je me dis',
    people: 'À qui je peux parler franchement',
    values: 'Les valeurs que je veux vivre',
    signs: 'Les signes que je me cache à nouveau',
    steps: 'Mes prochaines étapes',
  },
  help: {
    title: 'Quand chercher plus d’aide',
    text: [
      'La culpabilité et la honte vont souvent avec un moral en berne. Consulte un médecin, un psy ou un thérapeute si tu as le moral à plat presque tous les jours depuis deux semaines ou plus, si tu dors ou manges mal, si tu t’éloignes de tout le monde ou si tu n’arrives pas à arrêter de ressasser ce qui s’est passé.',
      'Parler à un thérapeute aide face à la culpabilité et à la honte. Des approches comme les TCC et la thérapie centrée sur la compassion aident beaucoup de gens, et un bon psy écoute sans juger. Si ce que tu portes vient de violences ou d’un événement terrifiant, cherche un thérapeute formé au psychotraumatisme.',
      'La honte peut amener des pensées de mettre fin à ta vie. Si tu as ces pensées, appelle une ligne d’écoute maintenant. Parler à quelqu’un tout de suite peut t’aider à traverser l’heure qui vient, et tu mérites cette aide.',
    ],
  },
  days: [
    {
      title: 'Ce que tu veux retrouver',
      opener:
        'Qu’est-ce que tu retrouverais si la culpabilité ou la honte que tu portes pesait un peu moins lourd ? Pour certains, c’est une place au déjeuner du dimanche chez mamie, pour d’autres une nuit sans tout rejouer dans leur tête. Aujourd’hui, tu mets des mots sur ce que toi, tu veux retrouver.',
      idea: [
        'La honte rétrécit ton monde. Tu sautes un déjeuner du dimanche, puis tous les autres, et bientôt ta chambre est le seul endroit où tu te sens à peu près bien.',
        'Avant de t’attaquer au sentiment, écris ce que tu veux retrouver, avec tes mots. Les jours où se cacher paraît plus simple, cette raison te donne un cap. Ce que tu choisis aujourd’hui revient au jour 21, en première page de ton plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Qu’est-ce que tu veux retrouver ? Touche tout ce qui compte pour toi.',
        options: [
          'Retrouver ma place à la table familiale',
          'Regarder les gens dans les yeux',
          'Dormir sans tout rejouer dans ma tête',
          'Arrêter de me cacher des gens que j’aime',
          'Réparer les choses avec quelqu’un',
          'Me sentir à nouveau moi-même',
          'Me parler avec plus de douceur',
          'Profiter des bonnes choses sans culpabiliser',
          'Avancer dans ma vie',
        ],
      },
      mission:
        'Écris ta raison principale sur un bout de papier et glisse-le dans ton portefeuille.',
      carry:
        'La honte te dit de rester dans ta chambre. Ta raison te dit de descendre déjeuner.',
    },
    {
      title: 'Culpabilité ou honte ?',
      opener:
        'Dans le métro du retour, deux pensées arrivent parfois presque en même temps, « Je les ai déçus » et, plus fort, « Je suis un échec ». Elles se ressemblent, et une seule des deux te donne quelque chose à faire. Aujourd’hui, tu apprends à entendre la différence.',
      idea: [
        'La culpabilité dit « J’ai fait quelque chose de mal ». Elle parle d’un acte, donc elle peut mener quelque part, vers des excuses ou un plan pour rembourser. La honte dit « Je ne vaux rien ». Elle vise toute ta personne, il n’y a rien à réparer là-dedans, alors elle pousse plutôt à se cacher.',
        'Une culpabilité qui correspond à ce qui s’est passé mérite d’être écoutée. La honte n’aide presque jamais personne à changer. Le plus souvent, elle garde les gens enfermés dans leur chambre.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Touche une pensée pour voir si c’est de la culpabilité ou de la honte.',
        options: [
          'J’ai déçu ma famille',
          'Je suis un échec',
          'J’ai fait du mal à quelqu’un que j’aime',
          'Tout le monde voit que je ne vaux rien',
          'Je n’ai pas tenu une promesse',
          'Je suis un poids pour les autres',
        ],
        replies: [
          'Ça, c’est de la culpabilité. Elle parle de quelque chose que tu as fait, donc il y a une piste : « Je les ai déçus, et je peux commencer à réparer. »',
          'De la honte. Elle fait d’un projet raté un verdict sur toute ta personne. Une pensée plus juste : « Une chose que j’ai tentée a échoué, et je peux apprendre et réessayer. »',
          'De la culpabilité, et elle montre que cette personne compte pour toi. Tu pourrais te dire : « Je lui ai fait du mal. Je peux l’assumer et lui demander ce qui l’aiderait. »',
          'Ça, c’est la honte qui devine ce que tout le monde pense. Plus proche de la vérité : « Là, j’ai l’impression que tout se voit, et ma valeur n’est pas soumise au vote. »',
          'De la culpabilité pour un acte précis, donc tu peux y répondre : « Je ne l’ai pas tenue. Je peux dire la vérité et tenir la prochaine. »',
          'De la honte, sur qui tu es. Tout le monde a des besoins, et les gens qui tiennent à toi peuvent entendre les tiens.',
        ],
      },
      mission:
        'Chaque fois qu’une pensée dure arrive aujourd’hui, regarde si elle commence par « j’ai fait » ou par « je suis ».',
      carry:
        'La culpabilité dit « J’ai fait quelque chose de mal ». La honte dit « Je ne vaux rien ». Écoute laquelle parle.',
    },
    {
      title: 'Quand ça te tombe dessus',
      opener:
        'Il suffit parfois qu’un ancien de ta promo poste sa nouvelle voiture à 1 h du matin, ou qu’une tante te lance « Bon, et maintenant ? », pour que ton ventre se noue. Ces moments reviennent, donc tu peux apprendre à les reconnaître. Aujourd’hui, tu dresses ta liste.',
      idea: [
        'La honte a souvent ses déclencheurs, comme une certaine question ou une certaine heure de la nuit. Quand tu connais les tiens, tu peux te dire « Tiens, mon déclencheur de fin de mois » au lieu de « Ça prouve que je ne vaux rien ».',
        'Ça permet aussi de t’organiser. Si le groupe WhatsApp de la famille te met à terre tous les dimanches, tu sais déjà que dimanche arrive.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt:
          'Quand est-ce que la honte te tombe dessus ? Touche tout ce qui correspond.',
        options: [
          'Les réunions de famille',
          'La réussite des autres sur les réseaux',
          'Quand on parle d’argent',
          'Quand on me demande « Bon, et maintenant ? »',
          'Tard le soir',
          'La fin du mois',
          'Une erreur au travail',
          'Quand je suis avec mes parents',
          'Quand quelqu’un est gentil avec moi',
        ],
      },
      mission:
        'Quand un de tes déclencheurs se présente aujourd’hui, dis-toi « Tiens, un déclencheur » et continue ce que tu faisais.',
      carry:
        'Un déclencheur allume la honte. Il ne dit rien de vrai sur ta valeur.',
    },
    {
      title: 'Ce que la honte te fait faire',
      opener:
        'Quand quelqu’un frappe à ta porte pour savoir si ça va, qu’est-ce qui sort en général ? Chez beaucoup de gens qui portent de la honte, c’est un « Ça va » rapide, puis le téléphone jusqu’à 3 h du matin. Aujourd’hui, tu regardes ce que la honte te pousse à faire.',
      idea: [
        'La honte veut sortir du sentiment, et vite. Alors tu te caches dans ta chambre, ou tu restes sur ton téléphone jusqu’à ne plus rien sentir.',
        'Ça marche, pendant une heure à peu près. Le problème, c’est que tu ne découvres jamais si les autres t’accepteraient quand même, alors la honte reste là où elle était.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Qu’est-ce que la honte te fait faire ? Touche une réponse pour voir une autre façon de faire.',
        options: [
          'Me cacher',
          'Éviter les gens',
          'Trop travailler',
          'Essayer de plaire à tout le monde',
          'M’en prendre aux autres',
          'M’anesthésier en scrollant ou en buvant',
          'M’excuser sans arrêt',
        ],
        replies: [
          'Se cacher rassure sur le moment. La prochaine fois, reste quelques minutes de plus dans la pièce et regarde ce qui se passe vraiment.',
          'Plus l’évitement dure, plus il est difficile à défaire. Envoie un petit message aujourd’hui, même deux lignes.',
          'Quand tu travailles pour prouver ta valeur, il n’y a jamais de ligne d’arrivée. Choisis une heure pour t’arrêter aujourd’hui, et repose-toi quand même.',
          'Vouloir plaire à tout le monde, c’est la honte qui essaie de mériter sa place. Essaie un « non » franc cette semaine, sur un petit truc, et regarde ce qui se passe.',
          'S’en prendre aux autres, c’est souvent la honte tournée vers l’extérieur. Quand tu t’en rends compte, respire et reviens avec un « pardon » tout simple.',
          'Scroller ou boire baisse le volume ce soir et le remonte demain. Choisis une heure à laquelle le téléphone ou le verre part dans une autre pièce.',
          'S’excuser pour tout finit par te rapetisser. Garde tes excuses pour les vraies erreurs, et essaie « Merci d’avoir patienté » au lieu de « Pardon pour le retard ».',
        ],
      },
      mission:
        'La prochaine fois que tu as envie de quitter la pièce, reste dix minutes de plus.',
      carry:
        'Te cacher soulage pendant une heure. Dix minutes de plus avec les autres, ça aide plus longtemps.',
    },
    {
      title: 'La voix critique',
      opener:
        'Une casserole qui brûle ou un chiffre faux dans un tableau, et la voix dans ta tête te répète déjà que tu ne sers à rien. Aujourd’hui, tu notes mot pour mot ce qu’elle dit et tu le confrontes aux faits.',
      idea: [
        'La voix critique prend une seule erreur et en fait une preuve sur toute ta vie. Elle ressemble souvent à quelqu’un de ton passé, et elle sonne vrai surtout parce que tu l’as entendue tant de fois.',
        'Vérifier une pensée, c’est la mettre à l’épreuve. Écris les mots exacts, liste les faits pour et contre, puis écris une version qu’un ami honnête approuverait.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Écris une chose que ta voix critique t’a dite aujourd’hui, puis confronte-la aux faits.',
      },
      mission:
        'Prends ta voix critique sur le fait une fois avant ce soir et demande-toi : « Est-ce que je dirais ça à un ami ? »',
      carry:
        'Ta voix critique parle fort. Parler fort ne lui donne pas raison.',
    },
    {
      title: 'Prendre du recul face à l’étiquette',
      opener:
        'Un mot comme « échec » peut surgir pendant que tu fais la vaisselle ou que tu tombes sur la bonne nouvelle de quelqu’un, puis peser sur ta poitrine le reste de la journée. Aujourd’hui, tu t’entraînes à tenir ce mot à distance.',
      idea: [
        'Certaines pensées collent comme des étiquettes. « Je suis un échec. » « Je suis une déception. » Les contredire peut les rendre plus fortes. Prendre du recul, c’est faire un pas en arrière et voir la pensée comme des mots qui traversent ton esprit.',
        'Essaie de mettre « Je remarque que j’ai cette pensée » devant. Les mots restent, et tu gagnes un peu de distance, assez pour choisir ce que tu fais ensuite.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Choisis l’étiquette que tu entends le plus souvent, et entraîne-toi à prendre du recul face à elle.',
      },
      mission:
        'Devant la prochaine étiquette dure, ajoute « Je remarque que j’ai cette pensée », à voix haute ou dans ta tête.',
      carry:
        'Une étiquette reste une pensée, même quand elle revient tous les jours.',
    },
    {
      title: 'Vraie ou fausse culpabilité ?',
      opener:
        'Si la tension de ta mère remonte encore, ou si un frère ou une sœur fait un mauvais choix, la culpabilité peut te tomber dessus comme si c’était de ta faute. Aujourd’hui, tu regardes quelle part de ce poids t’appartient vraiment.',
      idea: [
        'La vraie culpabilité correspond à quelque chose que tu as fait ou pas fait, et elle pousse à réparer. La fausse culpabilité porte sur ce qui n’a jamais été à toi, comme les choix de quelqu’un d’autre ou la maladie d’un proche.',
        'La fausse culpabilité pèse tout aussi lourd. Pourtant il n’y a rien à réparer, puisque tu ne l’as pas fait, alors la seule chose à faire, c’est de la poser.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Touche une chose qui rend souvent les gens coupables, pour voir si c’est à toi de la porter.',
        options: [
          'Les choix de quelqu’un d’autre',
          'Le mal qu’on m’a fait',
          'La maladie d’un proche',
          'Dire non',
          'Me reposer',
          'Avoir survécu alors que d’autres non',
          'Avoir fait exprès de blesser quelqu’un',
        ],
        replies: [
          'Les choix des autres leur appartiennent. Les aimer ne fait pas de leurs choix un poids que tu dois porter.',
          'Le mal et la maltraitance qu’on t’a fait subir ne sont jamais ta faute. La responsabilité revient à la personne qui les a commis.',
          'Une maladie a souvent de nombreuses causes, la plupart hors de ton contrôle. Tu peux prendre soin de cette personne et arrêter quand même de t’en vouloir.',
          'Dire non, c’est poser une limite normale et saine. La culpabilité que tu ressens est réelle, et il n’y a pourtant rien à réparer.',
          'Le repos est un besoin de base. Tu peux te reposer sans l’avoir mérité d’abord.',
          'Avoir survécu, c’est quelque chose qui t’est arrivé. Laisse-toi le temps du deuil, et parle à un psy si cette culpabilité reste lourde.',
          'Là, c’est une vraie culpabilité, et c’est à toi de l’assumer. Laisse-la te mener vers des excuses sincères et une façon de réparer.',
        ],
      },
      mission:
        'Sur un bout de papier, écris une culpabilité qui n’a jamais été la tienne, puis barre-la.',
      carry: 'Porte ce qui est à toi. Pose ce qui ne l’a jamais été.',
    },
    {
      title: 'Ta part à toi',
      opener:
        'Quelle part de ce qui a mal tourné était vraiment la tienne ? Si la voix dans ta tête répond « tout », cette réponse mérite d’être vérifiée. Aujourd’hui, tu calcules ta vraie part, une tranche à la fois.',
      idea: [
        'Quand quelque chose tourne mal, la honte dit que tout est de ta faute. Le camembert des responsabilités permet de vérifier. Dessine un cercle et donne une part à chaque cause possible, comme les choix des autres ou un mauvais concours de circonstances.',
        'Dessine ta propre part en dernier. Si tu commences par toi, tu as tendance à te donner tout le camembert. Ce qui reste est en général réel, et plus petit que ce que disait la honte.',
      ],
      practice: {
        kind: 'pick',
        kit: 'owned',
        prompt:
          'Quelles parts te reviennent ? Touche celles qui correspondent, et sois juste.',
        options: [
          'Je n’ai pas assez anticipé',
          'Je n’ai pas demandé conseil',
          'J’ai caché le problème',
          'J’ai trop promis',
          'Je n’ai pas écouté les avertissements',
          'J’ai trahi la confiance de quelqu’un',
          'J’ai dit quelque chose qui a blessé quelqu’un',
          'J’ai laissé un problème traîner trop longtemps',
        ],
      },
      mission:
        'Dessine ton propre camembert sur papier, les autres causes d’abord, et colorie seulement ta part.',
      carry:
        'Assume pleinement ta part. Laisse les autres parts là où elles doivent être.',
    },
    {
      title: 'Réparer',
      opener:
        'Il y a peut-être une somme que tu as trop peur de calculer, ou une conversation avec tes parents que tu repousses sans cesse à la semaine prochaine. Aujourd’hui, tu choisis une façon de commencer à réparer, et tu lui donnes une date.',
      idea: [
        'Une culpabilité juste t’indique une réparation, c’est-à-dire quelque chose qui aide la personne blessée d’une façon qu’elle peut voir. En général, ça commence par la vérité, puis par quelque chose de régulier, comme rembourser un peu chaque mois.',
        'Un grand geste impressionne pendant une semaine environ. La confiance revient par les petites choses sans éclat faites à l’heure, et une fois que tu répares, la culpabilité a moins à dire.',
      ],
      practice: {
        kind: 'pick',
        kit: 'repairs',
        prompt:
          'Comment pourrais-tu commencer à réparer ? Touche ce qui correspond.',
        options: [
          'Présenter des excuses claires',
          'Dire toute la vérité',
          'Rembourser petit à petit',
          'Demander ce dont l’autre a besoin',
          'Tenir une promesse cette semaine',
          'Réparer ce que je peux réparer',
          'Être là quand je dis que je serai là',
        ],
      },
      mission: 'Choisis une réparation et note le jour où tu la feras.',
      carry:
        'La culpabilité sert à quelque chose quand elle te pousse à réparer.',
    },
    {
      title: 'De vraies excuses',
      opener:
        'Presque tout le monde a déjà dit un « pardon » qui finissait par « mais j’étais sous pression », et senti que ça sonnait comme une justification. Si tu dois des excuses à quelqu’un, aujourd’hui tu travailles à les faire comme il faut.',
      idea: [
        'De vraies excuses disent ce que tu as fait, demandent pardon sans « mais », demandent comment l’autre l’a vécu et proposent une façon de réparer. « Pardon, mais j’avais trop de stress » en fait une défense.',
        'Excuse-toi seulement pour ce qui est à toi. Ensuite, écoute, même quand c’est dur à entendre. Le pardon peut prendre du temps, ou ne jamais venir, et ça, c’est à l’autre de le décider.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une étape vers de vraies excuses, puis coche-la quand c’est fait.',
        options: [
          'Écrire une phrase qui dit ce que j’ai fait',
          'Dire pardon sans « mais »',
          'Demander comment l’autre l’a vécu',
          'Proposer une façon de réparer',
          'M’entraîner une fois à voix haute',
        ],
      },
      mission:
        'Si tu peux joindre cette personne sans danger, présente-lui des excuses claires, sans « mais ».',
      carry: 'De vraies excuses n’ont pas de « mais ». Ensuite, tu écoutes.',
    },
    {
      title: 'La honte grandit dans le secret',
      opener:
        'Les messages des amis peuvent rester des semaines sans réponse quand répondre voudrait dire expliquer ce qui s’est passé. Aujourd’hui, tu réfléchis à qui tu pourrais te confier, même si le moment d’en parler n’est pas encore venu.',
      idea: [
        'Dans le silence, ton esprit écrit la pire version de ce que les gens pensent de toi, et personne n’est là pour la corriger. En parler à une personne qui écoute sans juger te donne une vraie réaction à comparer, souvent plus douce que celle que tu imaginais.',
        'Retourner te cacher après une bonne semaine arrive souvent. Quand ça arrive, pense à une personne qui a déjà été gentille avec toi.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'À qui pourrais-tu te confier ? Touche tout ce qui correspond.',
        options: [
          'Un ami ou une amie proche',
          'Un frère ou une sœur',
          'Un de mes parents',
          'Mon ou ma partenaire',
          'Un psy',
          'Un mentor ou un responsable de confiance',
          'Une ligne d’écoute gratuite',
        ],
      },
      mission:
        'Décide à qui tu vas en parler cette semaine, et écris son prénom là où tu le verras.',
      carry:
        'La honte grandit dans le secret et rétrécit dès qu’une personne de confiance est au courant.',
    },
    {
      title: 'En parler à une personne',
      opener:
        'Un message qui raconte à un ami ce qui s’est vraiment passé est souvent tapé et effacé plusieurs fois avant de partir. Aujourd’hui, tu en écris un à une personne de confiance, et tu décides s’il part ce soir ou s’il reste un moment dans tes brouillons.',
      idea: [
        'Garde le premier message court. Dis ce qui s’est passé et ce que tu attends de l’autre, même si c’est seulement « Tu peux juste m’écouter ? »',
        'C’est toi qui décides de ce que tu partages. Un texto suffit pour un premier essai, et tu pourras dire le reste en face plus tard.',
      ],
      practice: {
        kind: 'tool',
        tool: 'message',
        prompt:
          'Écris un message court et sincère à une personne de confiance. Envoie-le maintenant ou garde-le pour plus tard.',
      },
      mission:
        'Envoie le message, ou dis-le en face, à une personne en qui tu as confiance.',
      carry:
        'En parler à une seule personne fait d’un secret quelque chose dont on peut parler.',
    },
    {
      title: 'Des mots doux',
      opener:
        'La voix critique a souvent une phrase toute prête dès que tu ouvres un site d’offres d’emploi ou que tu regardes ton compte en banque. Aujourd’hui, tu choisis à la place les mots qu’un bon ami te dirait, ceux que tu veux entendre les jours difficiles.',
      idea: [
        'L’autocompassion, c’est te parler comme tu parlerais à un ami qui a fait une erreur et qui s’en veut terriblement.',
        'On peut croire que c’est se chercher des excuses. En pratique, les gens qui ne passent pas leur temps à s’attaquer eux-mêmes ont moins de mal à reconnaître ce qu’ils ont fait et à le réparer.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Touche les mots que tu veux entendre un jour difficile.',
        options: [
          'J’ai fait une erreur, et je compte quand même.',
          'Je peux assumer ça sans me détester.',
          'Tout le monde se trompe, moi aussi.',
          'Je suis une personne, pas un verdict.',
          'J’apprends, et apprendre prend du temps.',
          'Je peux réparer, pas à pas.',
          'Qu’est-ce que je dirais à un ami, là, maintenant ?',
          'Ce sentiment est lourd, et il va passer.',
        ],
      },
      mission:
        'Colle ta phrase préférée sur le miroir devant lequel tu te brosses les dents.',
      carry:
        'Regarde l’erreur en face, et traite avec douceur la personne qui l’a faite.',
    },
    {
      title: 'Te parler comme à un ami',
      opener:
        'Si tu te réveilles à 5 h avec la poitrine serrée et la pire journée qui repasse déjà, ta main file sans doute d’abord vers ton téléphone. L’exercice du jour, c’est de faire à la place une chose douce pour toi.',
      idea: [
        'Quand ça fait mal, dis-le simplement, sans en rajouter et sans faire comme si tout allait bien. Puis parle-toi comme tu parlerais à un ami réveillé à 5 h dans cet état.',
        'Ton corps peut aider. Une main sur la poitrine et une respiration lente peuvent calmer l’alarme que la honte déclenche. Les premières fois, ça paraît bizarre.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis un geste doux pour toi aujourd’hui, puis coche-le quand c’est fait.',
        options: [
          'Poser une main sur ma poitrine une minute',
          'Me dire « C’est dur, et c’est humain »',
          'M’écrire une phrase gentille',
          'Me reposer sans l’avoir mérité',
          'Prendre un vrai repas, lentement',
          'Marcher tranquillement dehors',
          'Prier',
        ],
      },
      mission:
        'Cet après-midi, repose-toi quinze minutes loin de ton téléphone, sans l’avoir mérité d’abord.',
      carry: 'Traite-toi aujourd’hui comme tu traiterais un ami à ta place.',
    },
    {
      title: 'Comme tout le monde',
      opener:
        'Dans ta famille, il y a sans doute quelqu’un dont l’entreprise a fait faillite, ou qui a traîné une dette pendant des années sans en parler à personne. Aujourd’hui, tu mets à l’épreuve l’idée que tu es la seule personne à avoir échoué comme ça.',
      idea: [
        'La honte te dit que personne d’autre n’a échoué aussi gravement. Y croire t’éloigne justement des gens les plus susceptibles de te répondre « Moi aussi ».',
        'La plupart des gens ont un échec dont ils parlent rarement, souvent une histoire d’argent. S’en souvenir peut faire passer de « Qu’est-ce qui ne va pas chez moi ? » à « Ça arrive à plein de gens ».',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Touche une pensée pour voir une réponse plus douce et plus juste.',
        options: [
          'Personne d’autre n’échoue comme ça',
          'Les autres ne feraient jamais ça',
          'Il n’y a que moi qui me cache',
          'Tout le monde a sa vie en main',
          'Personne ne comprendrait',
        ],
        replies: [
          'Des entreprises ferment et des gens perdent de l’argent tous les jours. La plupart n’en parlent jamais sur les réseaux.',
          'La plupart des gens ont fait quelque chose qu’ils regrettent et l’ont gardé pour eux. Ton entourage peut comprendre plus que tu ne le crois.',
          'Se cacher est l’une des réactions les plus courantes face à la honte. Tu peux recommencer à sortir, un déjeuner du dimanche après l’autre.',
          'Tu compares ton intérieur à leur vitrine. Personne ne poste le mois où son entreprise a fermé.',
          'Quelqu’un près de toi a sans doute porté quelque chose de semblable. Pour savoir qui, il faut en parler à quelques personnes.',
        ],
      },
      mission:
        'Demande à un proche plus âgé ou à un ami de te raconter un échec, et ce qui l’a aidé.',
      carry:
        'La plupart des gens que tu respectes ont échoué un jour et n’en ont rien dit.',
    },
    {
      title: 'Affronter une chose',
      opener:
        'Y a-t-il un voisin que tu évites en changeant de trottoir, ou un repas de famille que tu trouves toujours une raison de sauter ? Aujourd’hui, tu en choisis un à affronter, quelque chose d’assez petit pour être fait avant ce soir.',
      idea: [
        'La honte te tient loin des gens et des endroits qui la déclenchent. Les éviter paraît plus sûr, et ça t’empêche aussi de découvrir que tu peux y faire face.',
        'Choisis une chose que tu évites et qui est assez petite pour aujourd’hui. Décide avant d’y aller combien de temps tu restes, et autorise-toi à partir quand le temps est écoulé. Après quelques essais, ça ne paraît plus impossible.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une chose que la honte t’a fait éviter, puis coche-la quand c’est fait.',
        options: [
          'M’asseoir à un repas de famille',
          'Répondre à un message que j’ai ignoré',
          'Regarder mes factures pendant dix minutes',
          'Répondre dans le groupe WhatsApp',
          'Passer devant un endroit que j’évite',
          'Saluer un voisin que j’esquive',
        ],
      },
      mission:
        'Choisis un endroit ou une personne que la honte t’a fait éviter, fixe-toi une limite de temps, et vas-y.',
      carry: 'La honte rétrécit un peu chaque fois que tu y vas quand même.',
    },
    {
      title: 'Qui tu veux être',
      opener:
        'Dans dix ans, qu’est-ce que tu aimerais que ta famille dise de toi quand ton nom revient au déjeuner du dimanche ? Aujourd’hui, tu choisis ce qui compte pour la personne que tu veux être, quoi qu’il se soit passé avant.',
      idea: [
        'La honte garde ton regard fixé sur ce que tu as mal fait. Les valeurs le tournent vers la personne que tu veux être dans tes meilleurs jours. Contrairement aux objectifs, une valeur n’est jamais terminée, et tu peux agir selon elle dès aujourd’hui, quel que soit ton passé.',
        'Choisis-en quelques-unes qui comptent pour toi. Demain, tu feras une chose qui va avec l’une d’elles.',
      ],
      practice: {
        kind: 'pick',
        kit: 'values',
        prompt:
          'Quelles valeurs veux-tu vivre ? Touche celles qui comptent le plus.',
        options: [
          'L’honnêteté',
          'La fiabilité',
          'La gentillesse',
          'Le courage',
          'Le goût de l’effort',
          'La générosité',
          'Que ma famille puisse compter sur moi',
          'Être là pour mes amis',
          'La patience, avec moi et avec les autres',
        ],
      },
      mission:
        'Sur papier, écris ta valeur principale et une chose qu’une personne qui la vit ferait demain.',
      carry:
        'Ton passé est écrit. Qui tu es cet après-midi, ça dépend encore de toi.',
    },
    {
      title: 'Un pas guidé par tes valeurs',
      opener:
        'Être honnête ou fiable, ça peut ressembler à quelque chose d’aussi simple que rappeler quelqu’un quand tu l’avais promis, ou envoyer une candidature avant le déjeuner. Choisis un pas de ce genre aujourd’hui et fais-le avant d’aller dormir.',
      idea: [
        'Une valeur prend son sens quand tu la mets en pratique. Demande-toi : « Que ferait une personne fiable dans l’heure qui vient ? » Puis fais cette chose-là, même si c’est seulement aller chercher quelqu’un à l’heure.',
        'La honte dit que rien ne compte tant que toute ta vie n’est pas réglée. Une candidature envoyée aujourd’hui compte aujourd’hui, quoi qu’en dise la honte.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis un pas guidé par tes valeurs pour aujourd’hui, puis coche-le quand c’est fait.',
        options: [
          'Tenir une petite promesse',
          'Envoyer une candidature ou un message',
          'Aider à la maison sans qu’on me le demande',
          'Faire une tâche que je repousse',
          'Donner dix minutes à quelqu’un qui en a besoin',
          'Remercier quelqu’un qui est resté à mes côtés',
        ],
      },
      mission:
        'Avant de dormir, note une chose faite aujourd’hui qui allait avec tes valeurs, même toute petite.',
      carry:
        'Une promesse tenue en dit plus sur toi que n’importe quelle étiquette.',
    },
    {
      title: 'Les signes que tu te caches à nouveau',
      opener:
        'Après un refus ou une semaine difficile, ce qui lâche en premier est souvent petit, comme répondre au téléphone ou manger en famille. Aujourd’hui, tu listes tes premiers signes pour les repérer plus facilement.',
      idea: [
        'Le repli revient en général lentement. Tu sautes un appel, puis tu trouves une excuse pour rater un déjeuner, et une semaine plus tard tu es de nouveau dans ta chambre. Les premiers changements sont les plus faciles à inverser.',
        'Écris tes signes maintenant, tant que tu te sens stable, parce que tu les repéreras moins bien une fois qu’ils auront commencé. Quand tu en vois un, écris à quelqu’un ou ouvre ton plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'Touche les premiers signes que tu voudrais repérer.',
        options: [
          'Ignorer les appels et les messages',
          'Rester tard sur mon téléphone',
          'Trouver des excuses pour éviter la famille',
          'Dire « ça va » quand ça ne va pas',
          'Trop travailler pour ne pas penser',
          'Boire plus que d’habitude',
          'M’en prendre à mes proches',
          'M’excuser de nouveau pour tout',
          'Sauter des repas',
        ],
      },
      mission:
        'Dis tes premiers signes à une personne et demande-lui de te prévenir si elle en remarque un.',
      carry:
        'Repérer un signe tôt, c’est une victoire. Ça empêche un mauvais jour de devenir un mauvais mois.',
    },
    {
      title: 'Tes prochaines étapes',
      opener:
        'La prochaine mauvaise soirée viendra sans doute après une fête de famille ou un nouveau refus, vers 23 h, quand les vieilles pensées reviennent. Aujourd’hui, tu choisis les étapes qui iront dans ton plan pour ce moment-là.',
      idea: [
        'Un plan qu’on peut vérifier marche mieux qu’une bonne intention. « Faire mieux », ça ne se vérifie pas. « Un café avec un ami tous les jeudis », si.',
        'Choisis les étapes qui collent à ta vie, et vérifie qu’au moins une est prévue pour les mauvaises soirées. Elles seront dans ton plan demain.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'Touche les prochaines étapes que tu vas suivre.',
        options: [
          'Continuer mon plan de réparation',
          'Parler chaque semaine à une personne de confiance',
          'Venir aux moments en famille',
          'Continuer à chercher un travail ou une formation',
          'Me redire mes mots doux les jours difficiles',
          'Voir un psy si ça devient trop lourd',
          'Me reposer sans culpabiliser',
          'Revenir à ce plan chaque semaine',
        ],
      },
      mission:
        'Ajoute une prochaine étape dans l’agenda de ton téléphone, avec un jour et une heure.',
      carry:
        'Un plan avec un jour et une heure vaut mieux qu’une grande promesse.',
    },
    {
      title: 'Ton plan',
      opener:
        'Tout ce que tu as touché ces dernières semaines, de ce que tu veux retrouver à la personne à qui tu pourrais écrire à minuit, tient maintenant dans un seul plan sur cette page. Lis-le une fois maintenant, et décide quand tu le rouvriras.',
      idea: [
        'Au jour 1, tu as choisi ce que tu voulais retrouver. Depuis, tu as dessiné ta propre part du camembert, et peut-être présenté des excuses sans « mais ». Certaines choses se sont bien passées, d’autres non.',
        'La honte reviendra certains soirs, souvent après un refus ou une réunion de famille. Ces soirs-là, ouvre ce plan et écris à la personne de ta liste.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Voici le plan que tu as construit. Lis-le une fois en entier maintenant, et rouvre-le la prochaine fois que la honte te dira de rester dans ta chambre.',
      },
      mission:
        'Lis ton plan à une personne de confiance, ou fais une capture d’écran pour l’avoir sous la main un soir difficile.',
      carry: 'Tu peux assumer ton passé et garder ta place à table.',
    },
  ],
};
