import type { FreedomPathContent } from '../types';

export const OVERTHINKING_FR: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'Comment arrêter de ruminer : 21 jours gratuits | HopeBegins',
  metaDescription:
    'Un programme gratuit de 21 jours pour arrêter de ruminer. Chaque jour, une idée, un exercice de TCC en quelques touches et une mission pour sortir des boucles.',
  keywords: [
    'comment arrêter de ruminer',
    'arrêter de trop réfléchir',
    'ruminations',
    'comment arrêter de ruminer la nuit',
    'pensées qui tournent en boucle',
    'comment arrêter de s’inquiéter',
    'je n’arrive pas à arrêter de penser',
  ],
  intro: [
    'Ce programme est pour toi si ton esprit ne lâche rien, qu’il s’agisse d’une conversation que tu rejoues sur le trajet du retour ou des « et si » sur demain qui démarrent dès que la lumière s’éteint. Ruminer donne l’impression de régler le problème. La plupart du temps, ça t’empêche juste de dormir. En 21 jours, tu apprends à repérer une boucle tôt et à en sortir, et tu termines avec un plan construit à partir de tes propres réponses.',
    'Chaque jour prend environ cinq minutes. Il s’ouvre sur une phrase qui parle de ta journée, puis te donne une courte idée tirée de la TCC, un exercice à faire en quelques touches, et une mission pour plus tard. Le bilan du jour compte les jours où tu sors d’une boucle, et ce total ne baisse jamais. Un jour manqué ou une nuit où la boucle gagne ne remet rien à zéro, et tes réponses restent sur ton téléphone.',
  ],
  marker: {
    ask: 'Réussi à sortir d’une boucle aujourd’hui ?',
    yes: 'J’ai réussi à sortir d’une boucle aujourd’hui',
    hard: 'La boucle a gagné aujourd’hui',
    yesReply:
      'Bien joué. Chaque fois que tu en sors, la boucle suivante devient un peu plus facile à repérer.',
    hardReply:
      'Certains jours, la boucle gagne. Note l’heure où elle a démarré : c’est le moment à surveiller demain. Pour l’instant, mets « Je remarque que j’ai cette pensée : » devant elle, et prends du recul. Ton total reste le même.',
    count: {
      one: '{n} jour hors de la boucle',
      many: '{n} jours hors de la boucle',
    },
  },
  sos: {
    label: 'Ta tête tourne en boucle ?',
    note: 'Prendre du recul face à la pensée, en deux minutes',
    tool: 'unhook',
  },
  wins: { one: '{n} sortie de boucle', many: '{n} sorties de boucle' },
  kit: {
    reasons: 'Pourquoi je fais ça',
    loops: 'Ce sur quoi mon esprit tourne en boucle',
    times: 'Quand les boucles démarrent',
    signs: 'Les premiers signes d’une boucle',
    swaps: 'Ce qui m’en sort',
    words: 'Ce que je me dis',
    setup: 'Comment je règle mon téléphone et mes soirées',
    people: 'À qui je peux parler',
  },
  help: {
    title: 'Quand chercher plus d’aide',
    text: [
      'Parles-en à un médecin ou à un professionnel de santé mentale si les ruminations s’accompagnent d’un moral bas presque tous les jours depuis deux semaines ou plus, ou si tu dors mal depuis des semaines. Demande de l’aide aussi si tes pensées te font peur ou ne s’arrêtent pas, ou si elles t’empêchent de tenir au travail, en cours ou au quotidien.',
      'La thérapie marche bien contre les ruminations. Une TCC avec un professionnel formé apprend le même genre de compétences que ce programme, avec quelqu’un à tes côtés pour les adapter à ta vie.',
      'Si tu as des pensées de mettre fin à tes jours, appelle une ligne d’écoute maintenant, ou va aux urgences les plus proches. Le numéro est sur cette page, et quelqu’un est prêt à t’écouter.',
    ],
  },
  days: [
    {
      title: 'La boucle',
      opener:
        'À quoi pense ton esprit quand la lumière s’éteint et que le téléphone est enfin retourné sur la table de nuit ? Pour certains, c’est une conversation de l’après-midi, pour d’autres une facture à payer avant la fin du mois. Aujourd’hui, tu nommes les sujets sur lesquels le tien revient sans cesse.',
      idea: [
        'Ruminer donne l’impression de chercher une solution, comme si la réponse était à un tour de plus. En général, l’heure se termine là où elle a commencé, avec plus de fatigue.',
        'Il y en a deux sortes. La rumination rejoue le passé, ce que tu as dit ou aurais dû faire. L’inquiétude répète l’avenir et ce qui pourrait mal tourner. Les deux tournent en rond sans arriver nulle part. Pour en sortir, ça aide de savoir sur quels sujets ton esprit revient.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Sur quoi ton esprit tourne-t-il le plus en boucle ? Touche tout ce qui correspond.',
        kit: 'loops',
        options: [
          'Ce que j’ai dit ou fait',
          'Mes erreurs',
          'Ce que les gens pensent de moi',
          'L’avenir',
          'L’argent',
          'Mes relations',
          'Les décisions à prendre',
          'Ma santé',
          'Le travail ou les études',
        ],
      },
      mission:
        'Sur n’importe quel bout de papier, écris la chose que ton esprit a le plus rejouée aujourd’hui. Quelques mots suffisent.',
      carry:
        'Remarque quand ton esprit tourne en rond aujourd’hui. C’est tout le travail du premier jour.',
    },
    {
      title: 'Quand ça démarre',
      opener:
        'Ça peut démarrer juste après avoir appuyé sur « envoyer », ou quand la maison devient enfin silencieuse et que le frigo est le seul bruit. Aujourd’hui, tu guettes le moment où tes boucles commencent, et tu le notes.',
      idea: [
        'Les boucles ont souvent leurs horaires. Pour beaucoup de gens, c’est au lit, lumière éteinte. Pour d’autres, c’est juste après une conversation, ou sur le trajet du retour.',
        'Si tu connais tes moments, tu peux avoir quelque chose de prêt avant que la boucle arrive. Les prochains jours te donnent justement de quoi te préparer.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Quand tes boucles démarrent-elles, en général ? Touche tout ce qui correspond.',
        kit: 'times',
        options: [
          'Au lit',
          'Après avoir parlé à quelqu’un',
          'Après avoir envoyé un message',
          'Quand il n’y a personne autour de moi',
          'En scrollant',
          'Sous la douche',
          'Dans les transports',
          'Après une erreur',
          'Quand la fatigue arrive',
        ],
      },
      mission:
        'Chaque fois qu’une boucle démarre aujourd’hui, note l’heure et l’endroit où tu es.',
      carry:
        'Quand une boucle démarre aujourd’hui, regarde l’heure. Tes boucles ont sûrement leurs horaires.',
    },
    {
      title: 'Lui donner un nom',
      opener:
        'Quand ton pouce remonte pour relire la conversation d’hier avant même que tu l’aies décidé, une boucle a déjà commencé. Aujourd’hui, tu t’entraînes à attraper ce moment et à lui donner un nom.',
      idea: [
        'Nommer une boucle paraît trop simple pour marcher. Pourtant, te dire « Tiens, revoilà la boucle » te place un pas en dehors de la pensée. Tu en parles, au lieu d’être dedans.',
        'La pensée ne part généralement pas tout de suite. Tu gagnes une ou deux secondes pour choisir ce que tu fais ensuite, et certains jours, ça suffit pour poser le téléphone.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Choisis une façon de nommer une boucle aujourd’hui.',
        options: [
          'Me dire « Revoilà la boucle »',
          'Donner un surnom à ma boucle habituelle',
          'Nommer le sujet en trois mots',
          'Expirer lentement après l’avoir nommée',
        ],
      },
      mission:
        'Fais un bâton sur un papier pour chaque boucle que tu nommes aujourd’hui, et compte-les ce soir.',
      carry: 'Revoilà la boucle. Nomme-la, puis reviens à ce que tu faisais.',
    },
    {
      title: 'Est-ce que je peux y faire quelque chose ?',
      opener:
        'Certains soucis t’accompagnent toute la semaine, du trajet du matin jusqu’au dîner. Est-ce que tu peux vraiment faire quelque chose pour les tiens aujourd’hui ? Tu les tries selon la réponse, puis tu passes à l’action pour ceux qui ont un oui.',
      idea: [
        'Une part d’inquiétude est utile. Si tu as un partiel vendredi, elle peut te pousser à réviser ce soir. D’autres soucis ne te donnent rien à faire, comme ce qu’un ami voulait dire par une réponse sèche.',
        'Alors fais le tri. S’il y a quelque chose à faire, le souci devient une tâche, et tu fais la tâche. Sinon, mets-le de côté et continue ta journée.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Pense à un souci. Quelle réponse lui correspond le mieux ?',
        options: [
          'Je peux agir dessus aujourd’hui',
          'Je peux agir dessus plus tard',
          'Ça ne dépend pas de moi',
          'Je ne sais pas encore',
        ],
        replies: [
          'Alors il peut devenir une tâche. Trouve la partie faisable en dix minutes, et fais-la aujourd’hui.',
          'Note-le dans ton agenda avec un jour et une heure. D’ici là, il peut attendre.',
          'C’est le genre le plus dur à lâcher. Mets-le de côté, et mets ton énergie dans quelque chose que tu peux changer aujourd’hui.',
          'Repère quand tu en sauras plus, comme une date de réponse, et range le souci jusqu’à ce jour-là.',
        ],
      },
      mission:
        'Choisis le souci sur lequel tu peux agir, et fais-en le premier petit bout avant le dîner.',
      carry:
        'Demande-toi une fois : est-ce que je peux y faire quelque chose maintenant ? Si oui, fais-le. Sinon, pose-le.',
    },
    {
      title: 'Prendre du recul face à une pensée',
      opener:
        'Une pensée comme « J’ai tout gâché » peut te suivre du petit-déjeuner au déjeuner, en boucle pendant que tu fais tout le reste. Aujourd’hui, tu essaies une petite phrase qui te permet de l’entendre sans te laisser emporter.',
      idea: [
        'Certaines pensées t’accrochent comme un hameçon : « J’ai eu l’air ridicule. » « Ils m’en veulent. » Plus tu te disputes avec elles, plus elles serrent.',
        'Au lieu de discuter, mets « Je remarque que j’ai cette pensée : » devant. Les mots restent les mêmes, et maintenant tu les regardes passer, comme un bus que tu ne prends pas. La pensée peut revenir. Tu continues ta journée quand même.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Choisis une pensée qui s’accroche à toi, et prends du recul face à elle.',
      },
      mission:
        'Écris sur papier la pensée la plus collante du jour, en commençant par « Je remarque que j’ai cette pensée : », puis plie la feuille et range-la.',
      carry:
        'Quand une pensée t’accroche aujourd’hui, mets « Je remarque que j’ai cette pensée » devant.',
    },
    {
      title: 'Un horaire pour les soucis',
      opener:
        'Les soucis ne demandent pas si c’est le bon moment. Ils débarquent en plein cours, ou pendant que tu comptes ta monnaie à la boulangerie. Aujourd’hui, tu leur donnes un moment à eux, et tu t’entraînes à leur dire d’attendre.',
      idea: [
        'Se dire d’arrêter de s’inquiéter marche rarement. Donner un horaire aux soucis marche mieux : 15 minutes à la même heure chaque jour, après le dîner et bien avant de te coucher.',
        'Dans la journée, quand un souci surgit, écris un mot pour lui et dis-lui « Plus tard ». Pendant ton quart d’heure des soucis, reprends la liste. Quand le minuteur sonne, arrête, même si tu n’as pas fini.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Garde ce qui te trotte dans la tête pour ton quart d’heure des soucis, ou commence-le maintenant.',
      },
      mission:
        'Mets un minuteur de 15 minutes pour ton quart d’heure des soucis aujourd’hui, et arrête quand il sonne, même au milieu d’un souci.',
      carry:
        'Quand un souci arrive aujourd’hui, dis-lui : plus tard, pendant mon quart d’heure.',
    },
    {
      title: 'Sortir de ta tête',
      opener:
        'Pendant une longue attente, combien de temps passes-tu vraiment là où tu es ? Dans la salle d’attente du médecin ou dans les bouchons, on est souvent ailleurs, à rejouer ou à répéter. Aujourd’hui, tu utilises tes sens pour revenir à l’endroit où tu te trouves.',
      idea: [
        'Les ruminations se passent dans le passé ou dans l’avenir. Tes yeux et tes oreilles ne parlent que du présent. Si tu t’obliges à nommer ce qu’il y a devant toi, il reste moins de place pour le film qui tourne en boucle.',
        'Tu repartiras sans doute dans la boucle en cours de route. Quand ça arrive, reprends à partir de la dernière chose que tu as nommée.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Avec l’ancrage 5-4-3-2-1, sers-toi de tes cinq sens pour revenir là où tu es.',
      },
      mission:
        'Dans ton prochain trajet ou ta prochaine file d’attente aujourd’hui, nomme trois choses que tu vois et deux que tu entends.',
      carry:
        'Quand tu tournes en rond dans ta tête, regarde autour de toi et nomme trois choses que tu vois.',
    },
    {
      title: 'Est-ce vrai ?',
      opener:
        '« Je rate toujours tout. » « Je n’arriverai jamais à m’en sortir. » Tard le soir, ce genre de pensées peut sonner comme des faits. Aujourd’hui, tu compares la plus forte à ce que tu sais vraiment.',
      idea: [
        'Les boucles tournent souvent sur des pensées qui semblent vraies et ne sont jamais vérifiées. « J’ai tout gâché. » « Ils me trouvent pénible. » Ce sont des pièges de pensée, comme sauter aux conclusions ou s’attendre au pire.',
        'Pour en vérifier une, liste ce qui va dans son sens et ce qui la contredit, comme si une personne proche l’avait dite sur elle-même. Puis écris une pensée plus juste, qui tient compte des deux. Vise une version à laquelle tu crois, même un peu.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Choisis la pensée la plus forte du jour et vérifie à quel point elle est vraie.',
      },
      mission:
        'À midi aujourd’hui, écris un fait qui ne colle pas avec ta pensée la plus forte.',
      carry:
        'Une pensée qui semble vraie mérite quand même d’être vérifiée. Demande-toi : que dirais-je à un ami ?',
    },
    {
      title: 'Agir au lieu d’analyser',
      opener:
        'Reformuler une phrase pendant une heure peut te laisser avec une sixième version qui ressemble beaucoup à la deuxième. Quand tu t’en rends compte aujourd’hui, tu fermes l’ordinateur et tu donnes à tes mains un travail de dix minutes.',
      idea: [
        'Réfléchir encore fait rarement sortir d’une boucle. Faire la vaisselle ou envoyer ce fameux mail peut y arriver, parce que ton attention doit aller dans tes mains pendant un moment.',
        'Choisis quelque chose que tu peux finir en dix minutes environ. Les tâches redoutées se révèlent souvent plus petites une fois commencées, et même si ce n’est pas le cas, la vaisselle est faite.',
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt: 'Choisis une petite chose et fais-la, au lieu d’y penser.',
      },
      mission:
        'Avant le dîner, répare ou termine une petite chose à la maison que tu repousses.',
      carry:
        'Quand tu te surprends à analyser, fais une petite chose avec tes mains.',
    },
    {
      title: 'Des décisions assez bonnes',
      opener:
        'Au comptoir de la cantine, avec la file qui s’allonge derrière toi, chaque plat peut ressembler à un choix que tu risques de regretter. Aujourd’hui, tu donnes une limite de temps aux petites décisions, et tu t’en tiens à ton choix.',
      idea: [
        'Ruminer peut faire du choix du déjeuner un travail d’une demi-heure. Comparer chaque option ressemble à de la prudence. Pour les petits choix, les options se valent souvent, alors comparer encore ne fait qu’ajouter du stress.',
        'Donne une limite aux petites décisions, comme deux minutes ou compter jusqu’à dix, et arrête de vérifier une fois ton choix fait. Parfois, tu prendras la moins bonne option. Pour un déjeuner, le pire qui puisse arriver, c’est un repas juste correct.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Choisis une petite décision à prendre vite aujourd’hui.',
        options: [
          'Répondre à un message sans le réécrire',
          'Choisir une tenue en une minute',
          'Choisir un film et m’y tenir',
          'Acheter le truc ou laisser tomber',
          'Dire oui ou non à une sortie',
        ],
      },
      mission:
        'À ton prochain repas, choisis ce que tu manges avant d’avoir compté jusqu’à dix.',
      carry:
        'Pour les petits choix, deux minutes suffisent. Choisis, puis laisse ça tranquille.',
    },
    {
      title: 'On te regarde moins que tu crois',
      opener:
        'Si ton oncle te demande au déjeuner du dimanche si tu as enfin trouvé du travail et que tu ris un peu trop fort, ce moment peut tourner en boucle tout l’après-midi. Aujourd’hui, tu découvres combien d’attention les gens te portent vraiment.',
      idea: [
        'Après un moment gênant, on a l’impression que tout le monde l’a vu et que personne ne l’oubliera. Les psychologues appellent ça l’effet projecteur. La plupart des gens sont occupés par leurs propres soucis et nous prêtent bien moins d’attention qu’on le croit.',
        'Le moment que tu rejoues s’est sans doute déjà effacé pour l’autre personne, même s’il est encore là pour toi.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Lequel tourne en boucle chez toi ? Touche-le.',
        options: [
          'Un truc gênant que j’ai dit',
          'Un message resté sans réponse',
          'Une erreur au travail ou en cours',
          'Mon apparence',
          'Quelqu’un avait l’air agacé',
        ],
        replies: [
          'Une phrase maladroite sort en général de leur tête dès le sujet suivant. C’est toi qui continues à la rejouer.',
          '« Vu » sans réponse veut souvent dire une journée chargée, ou plus de batterie. Si c’est important, une relance demain, c’est tout à fait correct.',
          'La personne qui a vu l’erreur en a sûrement vu plein d’autres. Tu te souviendras de celle-ci bien plus longtemps qu’elle.',
          'La plupart des gens sont occupés à vérifier leur propre allure, alors ce qui te gênait chez toi leur a sans doute échappé.',
          'Son humeur venait sans doute de sa propre journée. Si ça te travaille encore, pose-lui la question simplement.',
        ],
      },
      mission:
        'À ton prochain repas avec d’autres, compte combien de fois la conversation tourne autour de toi.',
      carry:
        'Les gens pensent à toi bien moins que tu le crains. Quand le film repart, mets-le sur pause.',
    },
    {
      title: 'Les écrans qui nourrissent la boucle',
      opener:
        'Un message laissé en « vu » peut devenir une dizaine de relectures de la conversation avant minuit, plus quelques réponses tapées puis effacées. Aujourd’hui, tu règles ton téléphone pour rendre ça plus difficile.',
      idea: [
        'Le téléphone rend les boucles faciles à nourrir. Tu relis une vieille conversation pour vérifier ton ton, ou tu cherches un symptôme à minuit. On a l’impression que ça va calmer l’inquiétude, et en général ça l’augmente.',
        'Changer les réglages de ton téléphone marche mieux que compter sur ta volonté à 1 h du matin. Choisis un ou deux changements que tu garderais vraiment cette semaine.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Choisis les changements que tu vas essayer cette semaine.',
        kit: 'setup',
        options: [
          'Le téléphone charge hors de ma chambre',
          'Je ne relis plus les vieilles conversations',
          'Je ne regarde plus qui est en ligne',
          'Un groupe très bavard en sourdine',
          'Les infos une fois par jour',
          'Pas de recherches de symptômes',
          'Une heure sans écran avant de dormir',
          'Notifications coupées la nuit',
        ],
      },
      mission:
        'Trouve une prise hors de ta chambre, ou à l’autre bout de la pièce, et laisse ton téléphone là ce soir.',
      carry:
        'Avant de relire ou de chercher, demande-toi : est-ce que ça va régler la question, ou nourrir la boucle ?',
    },
    {
      title: 'Vider ta tête avant de dormir',
      opener:
        'Si tu repasses la journée de demain dans le noir, encore et encore, pour ne rien oublier, ta tête fait le travail d’un carnet. Ce soir, tu confies ce travail à une note.',
      idea: [
        'Les boucles deviennent bruyantes la nuit. La maison est calme, et un cerveau fatigué rend chaque souci plus gros qu’il ne le paraîtra au petit-déjeuner.',
        'Une minute avant de dormir, mets chaque souci en un ou deux mots, même d’une seule touche. Une fois qu’il est écrit, il y a moins de raisons de le ressasser dans le noir pour ne pas l’oublier.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          'Ce soir, nomme ce qui te trotte dans la tête pour que ça puisse attendre demain matin.',
      },
      mission:
        'Pose un stylo et du papier près de ton lit. Si un souci arrive dans la nuit, écris un mot et recouche-toi.',
      carry:
        'Les soucis paraissent plus gros la nuit. Écris le mot, et occupe-t’en demain matin.',
    },
    {
      title: 'Ce qui t’absorbe',
      opener:
        'Y a-t-il quelque chose que tu pourrais faire pendant des heures sans regarder ton téléphone une seule fois, comme gratter une guitare ou un foot entre potes au city stade ? Fais la liste de ce qui t’absorbe à ce point, pour l’avoir sous la main quand une boucle démarre.',
      idea: [
        'Une boucle a besoin de ton attention pour continuer. Les activités qui la prennent toute, comme cuisiner ou réparer quelque chose, lui laissent moins de carburant. Les meilleures occupent tes mains.',
        'Pense à la dernière fois où tu as perdu la notion du temps, dans le bon sens. Ce que tu faisais va sur ta liste pour la prochaine boucle.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Qu’est-ce qui t’absorbe au point de faire taire la boucle ? Touche tout ce qui correspond.',
        kit: 'swaps',
        options: [
          'Cuisiner',
          'Jouer ou chanter de la musique',
          'Dessiner ou écrire',
          'Un jeu',
          'Le sport',
          'Réparer quelque chose',
          'Jardiner',
          'Lire',
          'Une balade avec quelqu’un',
        ],
      },
      mission:
        'Passe 20 minutes aujourd’hui sur une activité qui t’absorbe, avec ton téléphone dans une autre pièce.',
      carry:
        'Quand une boucle démarre, tourne-toi vers quelque chose qui occupe tes mains ou ta tête.',
    },
    {
      title: 'Une voix plus douce',
      opener:
        'Comment te parles-tu après un mail de refus, ou une erreur au travail ? Pour beaucoup de gens, la voix intérieure devient vite dure. Aujourd’hui, tu choisis les phrases que tu aimerais entendre à la place.',
      idea: [
        '« Pourquoi je n’arrive pas à arrêter d’y penser ? » ressemble à une question. Dans une boucle, ça agit comme un deuxième souci posé sur le premier. Une phrase calme, celle qu’un ami dirait pour t’apaiser, aide davantage.',
        'Choisis des phrases que tu dirais vraiment. Les courtes se retiennent mieux quand ton esprit est occupé.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Choisis les phrases que tu aimerais entendre quand une boucle démarre.',
        kit: 'words',
        options: [
          'Y repenser encore ne réglera rien',
          'Ça peut attendre mon quart d’heure des soucis',
          'Le mieux est l’ennemi du bien',
          'Je ne peux pas encore le savoir, et ça va',
          'Les pensées ne sont pas des faits',
          'Je reviens à ce qui est devant moi',
          'J’ai déjà traversé des choses difficiles',
        ],
      },
      mission:
        'Écris ta phrase préférée sur un petit papier aujourd’hui et glisse-le dans ton portefeuille.',
      carry:
        'Quand une boucle démarre aujourd’hui, dis-toi une de tes phrases, lentement.',
    },
    {
      title: 'Peut-être, peut-être pas',
      opener:
        'Après un entretien d’embauche ou un examen médical, l’attente peut remplir toute une soirée de « et si ». Aujourd’hui, tu t’entraînes à une réponse en trois mots qui ne cherche à rien régler.',
      idea: [
        'Une grande partie des ruminations est une quête de certitude : que le partiel s’est bien passé, qu’un ami ne t’en veut pas. La plupart des choses de la vie ne peuvent pas être sues à coup sûr, alors la quête ne finit jamais.',
        'Répondre « peut-être, peut-être pas » à un « et si » laisse la question ouverte, exprès. Ça va sembler inachevé. C’est l’envie de trancher qui fait tourner la boucle, alors t’habituer à cette sensation, c’est ça l’exercice.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une façon de t’entraîner à vivre sans savoir aujourd’hui.',
        options: [
          'Répondre « peut-être, peut-être pas »',
          'Laisser une question sans réponse aujourd’hui',
          'Sauter une recherche pour trouver une réponse',
          'Faire un plan sans plan de secours',
          'Faire confiance à une décision déjà prise',
        ],
      },
      mission:
        'Garde tes mails et tes messageries fermés pendant une heure ce soir, et fais quelque chose de tes mains.',
      carry:
        'Quand un « et si » arrive, réponds : peut-être, peut-être pas. Puis reviens à ta journée.',
    },
    {
      title: 'En parler, une fois',
      opener:
        '« Tu crois vraiment que c’est le bon choix ? » Si tu as posé trois fois cette question à ta grande sœur ou à un proche pour une seule décision, aujourd’hui tu choisis à qui parler, et tu t’entraînes à ne demander qu’une fois.',
      idea: [
        'Dire une inquiétude à voix haute à quelqu’un de confiance peut la faire rétrécir. L’entendre avec ta propre voix, et entendre son avis, la ramène à sa vraie taille.',
        'Le piège, c’est de poser la même question encore et encore. Chaque réponse apporte quelques minutes de soulagement, puis le doute revient et tu redemandes. Dis-le une fois, et laisse sa réponse tenir.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'À qui pourrais-tu parler quand une inquiétude devient lourde ? Touche tout ce qui correspond.',
        kit: 'people',
        options: [
          'Un ami ou une amie',
          'Quelqu’un de ma famille',
          'Mon ou ma partenaire',
          'Un mentor ou un responsable de confiance',
          'Un psy ou un thérapeute',
          'Une ligne d’écoute gratuite',
        ],
      },
      mission:
        'Parle d’une inquiétude à une personne de confiance aujourd’hui, et pose ta question une seule fois.',
      carry: 'Demande une fois, et laisse sa réponse suffire.',
    },
    {
      title: 'Le droit à l’erreur',
      opener:
        'Lire un message quatre fois avant de l’envoyer, puis une fois de plus après pour traquer les fautes de frappe, ça finit par peser sur une journée. Aujourd’hui, tu t’entraînes à considérer une petite chose comme faite avant qu’elle soit parfaite.',
      idea: [
        'Le perfectionnisme et les ruminations vont ensemble. Si chaque message et chaque choix doivent être parfaits, ton esprit les vérifiera encore et encore. La barre est si haute que rien ne semble jamais fini.',
        'Entraîne-toi en laissant partir exprès de petites choses imparfaites, et regarde ce qui se passe. En général, rien. Après quelques fois, vérifier une seule fois commence à sembler suffisant.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Choisis une petite chose imparfaite à faire aujourd’hui.',
        options: [
          'Publier une photo sans la refaire',
          'Laisser exprès une petite chose inachevée',
          'Poser une question au travail ou en cours',
          'Partager une idée avant qu’elle soit parfaite',
          'Rire d’une petite erreur',
        ],
      },
      mission:
        'Envoie aujourd’hui un message ou un mail après une seule relecture, et ne le rouvre pas.',
      carry: 'Laisse partir une chose aujourd’hui après une seule relecture.',
    },
    {
      title: 'Que ferais-tu de ce temps ?',
      opener:
        'Les ruminations prennent plus que du sommeil. Elles peuvent te prendre tout un déjeuner du dimanche chez ta grand-mère, à table avec la moitié de ta tête ailleurs. Aujourd’hui, tu nommes ce pour quoi tu veux récupérer ce temps.',
      idea: [
        'Essaie d’additionner les heures que les boucles t’ont prises cette semaine, entre les nuits sans sommeil et les conversations relues. Que ferais-tu ne serait-ce que de la moitié ?',
        'Écris ta réponse. Les mauvais soirs, « Je veux dormir » est plus facile à suivre que « Je devrais arrêter de ruminer ».',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Pourquoi veux-tu sortir des boucles ? Touche tout ce qui correspond.',
        kit: 'reasons',
        options: [
          'Pour mieux dormir',
          'Pour être là avec les gens que j’aime',
          'Pour avancer dans ce que j’ai à faire',
          'Pour profiter de mon temps libre',
          'Pour porter moins de poids',
          'Pour décider plus vite',
          'Pour me traiter avec plus de douceur',
        ],
      },
      mission:
        'Pose ta raison principale sur une carte, à côté de l’endroit où ton téléphone charge la nuit.',
      carry:
        'Quand une boucle t’attire aujourd’hui, rappelle-toi pourquoi tu veux récupérer ce temps.',
    },
    {
      title: 'Les premiers signes',
      opener:
        'Avant qu’une boucle prenne le dessus, ta mâchoire peut se serrer, ou ton pouce peut ouvrir le même mail pour la troisième fois. Aujourd’hui, tu trouves les signes qui apparaissent en premier chez toi.',
      idea: [
        'Les boucles montent petit à petit. Ça commence parfois par la relecture d’un message, et une heure plus tard, tu rejoues toute la semaine. En sortir est bien plus facile dans les premières minutes.',
        'Certains premiers signes sont des choses que tu fais, comme revérifier. D’autres sont dans ton corps, comme une mâchoire serrée. Choisis ceux qui arrivent en premier chez toi.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Qu’est-ce qui te dit qu’une boucle commence ? Touche tout ce qui correspond.',
        kit: 'signs',
        options: [
          'Relire des messages',
          'Rejouer une conversation dans ma tête',
          'Impossible de m’endormir',
          'Reposer la même question',
          'Vérifier les choses encore et encore',
          'Repousser les décisions',
          'Mâchoire ou épaules crispées',
          'Scroller sans vraiment regarder',
        ],
      },
      mission:
        'Au déjeuner et au dîner aujourd’hui, arrête-toi dix secondes et cherche tes premiers signes.',
      carry:
        'Quand tu repères un premier signe aujourd’hui, sors de la boucle tout de suite, tant qu’elle est petite.',
    },
    {
      title: 'Ton plan',
      opener:
        'Un soir de fatigue ou d’attente de nouvelles, une boucle peut encore démarrer à 2 h du matin. Pendant 20 jours, tu as choisi ce qui t’aide à en sortir. Aujourd’hui, ces choix deviennent un seul plan, à ouvrir quand ça arrive.',
      idea: [
        'Tu vas sans doute encore ruminer parfois, et certaines nuits, la boucle gagnera. Ce que tu as maintenant, ce sont quelques choses à essayer quand elle démarre, comme nommer la boucle ou la garder pour ton quart d’heure des soucis.',
        'Ton plan ci-dessous est fait de tes choix. Quand une boucle revient, ouvre-le et essaie la première chose qui convient. Si tu as oublié comment marche un outil, tu peux rouvrir n’importe lequel des 21 jours.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Voici le plan que tu as construit avec tes choix, sur 21 jours.',
      },
      mission:
        'Recopie les lignes de ton plan dont tu aurais besoin à 2 h du matin, et colle-les près de ton lit.',
      carry:
        'Quand la prochaine boucle démarre, ouvre ton plan et essaie la première chose qui y figure.',
    },
  ],
};
