import type { FreedomPathContent } from '../types';

export const ANXIETY_FR: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Se libérer de l’anxiété : 21 jours gratuits | HopeBegins',
  metaDescription:
    'Un programme gratuit de 21 jours contre l’anxiété. Quelques minutes par jour : respiration lente, pensées vérifiées, et ce que tu évites, affronté pas à pas.',
  keywords: [
    'comment calmer l’anxiété',
    'comment gérer l’anxiété',
    'crise d’angoisse que faire',
    'exercices contre l’anxiété',
    'TCC anxiété',
    'comment arrêter d’angoisser',
    'exercice de respiration anxiété',
  ],
  intro: [
    'Ce programme est pour toi si l’anxiété s’invite sans arrêt dans tes journées, de la poitrine serrée avant le travail aux invitations que tu finis toujours par décliner. En 21 jours, tu comprends comment l’anxiété agit dans ton corps et dans tes pensées, et tu t’entraînes à la faire baisser, de la respiration lente jusqu’à affronter ce que tu évites, en commençant par le plus facile.',
    'Chaque jour prend quelques minutes. Il s’ouvre sur une phrase qui parle de ta journée, puis te donne une idée, un exercice à faire en quelques touches, et une mission pour plus tard, loin du téléphone. Le bilan du jour te demande si tu as fait un pas courageux, comme aller vers ce que l’anxiété te pousse à éviter, ou utiliser un outil au lieu de fuir. Chaque oui s’ajoute à un total qui ne baisse jamais. Si tu manques un jour ou si l’anxiété gagne une manche, rien ne repart à zéro, et tes réponses restent sur ton téléphone.',
  ],
  marker: {
    ask: 'Un pas courageux aujourd’hui ?',
    yes: 'J’ai fait un pas courageux aujourd’hui',
    hard: 'L’anxiété a gagné aujourd’hui',
    yesReply:
      'Ça compte. Chaque pas courageux, même petit, apprend à ton alarme que tu peux faire face. Bravo pour aujourd’hui.',
    hardReply:
      'Merci de le dire franchement. Repense au moment où l’anxiété a gagné aujourd’hui, et demain, essaie un morceau plus petit. Là, tout de suite, deux minutes de respiration lente vont t’aider. Tes jours courageux restent comptés.',
    count: { one: '{n} jour courageux', many: '{n} jours courageux' },
  },
  sos: {
    label: 'L’anxiété monte en ce moment ?',
    note: 'Deux minutes de respiration lente',
    tool: 'breathe',
  },
  wins: { one: '{n} vague apaisée', many: '{n} vagues apaisées' },
  kit: {
    reasons: 'Pourquoi je fais ça',
    signs: 'Comment l’anxiété se manifeste dans mon corps',
    triggers: 'Quand elle a tendance à arriver',
    tools: 'Ce qui me calme le plus vite',
    words: 'Ce que je me dis',
    habits: 'Les habitudes qui m’aident',
    steps: 'Les pas vers ce que j’évite',
    people: 'Les personnes que je peux contacter',
  },
  help: {
    title: 'Quand chercher plus d’aide',
    text: [
      'Parles-en à un médecin ou à un professionnel de santé mentale si, depuis quelques semaines, l’anxiété t’empêche d’aller au travail ou en cours, de dormir ou de voir du monde, ou si tu fais des crises de panique. Si tu as de nouveaux symptômes physiques, comme une douleur dans la poitrine ou du mal à respirer, consulte d’abord un médecin pour écarter une cause physique.',
      'La thérapie marche bien contre l’anxiété. La TCC (thérapie cognitive et comportementale), l’approche qui inspire ce programme, fait partie des traitements les plus étudiés, et un psy ou un thérapeute peut l’adapter à ta vie. Si tu repousses depuis longtemps le moment de réserver une première séance, ça peut devenir un des pas de ce programme.',
      'Si tu penses à mettre fin à tes jours, appelle une ligne d’écoute maintenant. Parler à quelqu’un tout de suite peut t’aider à passer l’heure qui vient.',
    ],
  },
  days: [
    {
      title: 'Ton système d’alarme',
      opener:
        'Quand ton cœur s’emballe avant une réunion, ou que ta poitrine se serre dans un bus coincé dans les bouchons, tu peux avoir l’impression que quelque chose ne va pas chez toi. Aujourd’hui, tu découvres ce que fait vraiment ton corps, et tu touches les endroits où tu le sens.',
      idea: [
        'L’anxiété, c’est l’alarme de ton corps. Quand ton cerveau perçoit un danger, il accélère ton cœur et ta respiration pour que tu puisses fuir ou te battre. C’est utile quand le danger est réel.',
        'Le souci, c’est que la tienne sonne aussi à 2 h du matin, ou quand ton chef prononce ton nom. Rien n’est cassé en toi. Ton alarme est juste trop sensible, et les 20 jours qui viennent servent à la régler.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt:
          'Comment l’anxiété se manifeste-t-elle dans ton corps ? Touche tout ce qui correspond.',
        options: [
          'Le cœur qui s’emballe',
          'La poitrine serrée',
          'Une respiration courte et rapide',
          'L’estomac noué',
          'Les mains qui tremblent',
          'Les épaules tendues',
          'La transpiration',
          'Impossible de tenir en place',
          'Les pensées qui défilent à toute vitesse',
        ],
      },
      mission:
        'Chaque fois que ta poitrine se serre aujourd’hui, dis-toi tout bas : c’est mon alarme.',
      carry:
        'Une alarme qui sonne fort ne veut pas toujours dire qu’il y a le feu.',
    },
    {
      title: 'Expirer plus longtemps',
      opener:
        'Dans un RER bondé arrêté entre deux gares, ou dans une salle d’attente avant qu’on t’appelle, ta respiration peut devenir courte et rapide sans que tu le remarques. Aujourd’hui, tu apprends à la ralentir sans que personne autour de toi ne le voie.',
      idea: [
        'Quand l’alarme se déclenche, ta respiration devient rapide et superficielle. Une expiration lente et longue renvoie le message que tout va bien, et ton cœur commence à ralentir.',
        'La respiration est la seule partie de l’alarme que tu peux contrôler exprès. Inspire sur environ quatre temps, expire sur six. Deux minutes suffisent souvent à baisser l’alarme d’un cran, dans le métro comme à ton bureau.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Essaie deux minutes de respiration lente maintenant, avec chaque expiration plus longue que l’inspiration.',
      },
      mission:
        'Sur ton trajet aujourd’hui, inspire sur 4 temps et expire sur 6, cinq fois de suite.',
      carry:
        'Avant un moment difficile aujourd’hui, prends trois respirations lentes, avec une longue expiration.',
    },
    {
      title: 'Quand elle arrive',
      opener:
        'L’angoisse arrive-t-elle le dimanche soir, au lit après le long déjeuner chez ta grand-mère, avec le lundi qui approche ? Touche les moments où elle vient le plus souvent : ils iront dans le plan que tu construis au jour 21.',
      idea: [
        'L’anxiété a souvent ses horaires. Chez beaucoup de gens, elle monte le dimanche soir ou le jour où arrive une facture, et elle empire avec la fatigue ou la faim.',
        'Une fois que tu connais tes heures, tu peux t’organiser : respirer avant la réunion, laisser le téléphone charger hors de la chambre. Si la tienne semble venir de nulle part, touche ça aussi, et regarde à nouveau dans une semaine.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt:
          'Quand l’anxiété a-t-elle tendance à arriver chez toi ? Touche tout ce qui correspond.',
        options: [
          'Le travail ou les études',
          'L’argent',
          'Ma santé',
          'Ce que les autres pensent de moi',
          'La famille',
          'Quand je pense à l’avenir',
          'La nuit',
          'Les infos et les réseaux sociaux',
          'Sans raison apparente',
        ],
      },
      mission:
        'Avant de dormir, écris une ligne sur le moment où l’anxiété est arrivée aujourd’hui et ce qui s’est passé juste avant.',
      carry:
        'Si l’anxiété monte aujourd’hui, regarde l’heure et ce que tu faisais juste avant.',
    },
    {
      title: 'Revenir à l’instant présent',
      opener:
        'Une remarque sèche d’un client ou d’un chef, et ton esprit file déjà vers la plainte et le mail à la direction avec ton nom dedans, alors que ton corps est toujours à ton bureau. Aujourd’hui, tu t’entraînes à ramener ton attention dans la pièce.',
      idea: [
        'L’anxiété parle surtout de l’avenir. Elle demande sans cesse « et si » : et si je me plantais, et s’ils m’en voulaient ? Ton corps réagit comme si ce moment était déjà là.',
        'Tes sens, eux, ne parlent que du présent. Nommer ce que tu vois et ce qu’il y a sous tes mains ramène ton attention dans la pièce, et l’alarme a moins de prise.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Avec l’ancrage 5-4-3-2-1, sers-toi de tes cinq sens pour revenir ici. Prends ton temps.',
      },
      mission:
        'À midi, nomme cinq choses que tu vois avant de prendre ton téléphone.',
      carry:
        'Quand ton esprit part en avant aujourd’hui, nomme une chose que tu vois et une que tu entends.',
    },
    {
      title: 'Elle monte, puis redescend',
      opener:
        'Si un numéro inconnu sur ton écran te noue l’estomac, que fais-tu ensuite, en général ? Tu laisses sonner, puis tu cherches le numéro sur internet ? L’exercice plus bas montre ce que ces petits soulagements font au sentiment après coup.',
      idea: [
        'L’anxiété vient par vagues. Elle monte, atteint un pic et redescend, souvent en quelques minutes, si tu la laisses passer. La combattre ou la fuir a tendance à faire durer la vague.',
        'Les gestes qui soulagent vite, comme vérifier ou partir, aident un instant. Ils disent aussi à ton alarme que ce sentiment était dangereux, alors la prochaine fois elle sonne plus tôt. Touche ce que tu fais d’habitude.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Que fais-tu d’habitude quand la vague monte ? Touche une réponse pour voir ce qu’elle produit.',
        options: [
          'Partir ou éviter la situation',
          'Regarder mon téléphone',
          'Demander à quelqu’un si tout va bien',
          'Ressasser encore et encore',
          'Étouffer ce que je ressens',
          'Scroller pour oublier',
          'M’occuper sans arrêt',
        ],
        replies: [
          'Partir soulage vite, et rend la fois suivante plus dure. Essaie de rester une minute de plus que tu le voudrais, et regarde ce que fait la vague.',
          'Le téléphone détourne ton esprit un instant, et l’inquiétude t’attend quand tu relèves la tête. Avant de le prendre, respire lentement trois fois.',
          'Demander te rassure jusqu’au doute suivant, et il faut redemander. Attends d’abord dix minutes, et vois si le sentiment baisse tout seul.',
          'Ressasser donne l’impression de régler le problème, mais en général ça garde juste l’alarme allumée. Note l’inquiétude et regarde-la plus tard, à une heure fixée.',
          'Un sentiment étouffé a tendance à revenir. Nomme-le plutôt, à voix haute si tu peux : c’est de l’anxiété, et ça va passer.',
          'Scroller l’engourdit un moment et te donne souvent de nouvelles raisons de t’inquiéter. Essaie plutôt deux minutes de marche ou un verre d’eau.',
          'S’occuper marche jusqu’à ce que tu t’arrêtes, et l’inquiétude t’attend dans le calme. Fais exprès une pause d’une minute et laisse le sentiment monter puis redescendre.',
        ],
      },
      mission:
        'Quand une vague monte aujourd’hui, mets un minuteur de trois minutes et ne fais rien jusqu’à ce qu’il sonne.',
      carry:
        'Si une vague arrive aujourd’hui, laisse-la monter et regarde-la redescendre toute seule.',
    },
    {
      title: 'Attraper les « et si »',
      opener:
        'Un message de ton chef qui dit juste « On peut parler après le boulot ? » peut remplir tout un après-midi de « et si ». Aujourd’hui, tu prends celui qui crie le plus fort et tu le vérifies.',
      idea: [
        'Tes pensées et ton alarme se nourrissent l’une l’autre. Une pensée comme « Et si je ratais tout ? » accélère ton cœur, et un cœur qui bat vite rend la pensée plus vraie.',
        'Une pensée inquiète est une supposition, et une supposition, ça se vérifie. Est-ce vraiment probable ? Que dirais-tu à une personne proche qui aurait la même pensée ? Pose-toi les deux questions avant d’y croire.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Prends la pensée inquiète la plus forte du jour et vérifie-la, une touche à la fois.',
      },
      mission:
        'Écris un « et si » aujourd’hui, et à côté, ce qui va plus probablement se passer.',
      carry:
        'Quand un « et si » arrive aujourd’hui, demande-toi : qu’est-ce qui est le plus probable ?',
    },
    {
      title: 'Les pièges de pensée',
      opener:
        'Si une heure sans réponse dans le groupe WhatsApp des amis devient « ils en ont marre de moi », tu viens de rencontrer un piège de pensée. Aujourd’hui, tu repères ceux où tu tombes le plus, et comment les attraper.',
      idea: [
        'Un esprit anxieux tombe toujours dans les mêmes pièges, comme s’attendre au pire ou deviner ce que pensent les autres. Ils reviennent plus souvent quand la fatigue s’installe.',
        'Dès que tu peux dire « ça, c’est lire dans les pensées », la pensée ressemble plutôt à une vieille habitude. Chaque piège a une question qui le démasque. Touches-en un ci-dessous pour la voir.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Quels pièges te parlent ? Touches-en un pour voir comment le repérer.',
        options: [
          'S’attendre au pire',
          'Prédire l’avenir',
          'Lire dans les pensées',
          'Tout ou rien',
          'Les « il faut »',
          'Tout prendre pour soi',
        ],
        replies: [
          'Une erreur au travail devient la perte de ton emploi. Demande-toi : qu’est-ce qui est le plus probable, et est-ce que je ferais face si le pire arrivait ?',
          'Tu as la certitude que ça va mal tourner avant même que ça arrive. Compte combien de fois tes prédictions inquiètes se sont vraiment réalisées.',
          'Tu décides que tu sais ce que les gens pensent de toi, et c’est en général le pire. Que sais-tu vraiment, et que devines-tu ?',
          'C’est la réussite totale ou l’échec total, sans rien entre les deux. À quoi ressemblerait un six sur dix ici ?',
          'Des règles comme « Je ne dois jamais faire d’erreur » dirigent ta journée. Imposerais-tu cette règle à quelqu’un que tu aimes ?',
          'La mauvaise humeur d’un proche devient ta faute, alors qu’elle peut avoir mille causes. Pense à deux autres choses qui pourraient l’expliquer.',
        ],
      },
      mission:
        'Ce soir, sur papier, écris une pensée inquiète de la journée et le nom de son piège.',
      carry:
        'Attrape un piège de pensée aujourd’hui et appelle-le par son nom.',
    },
    {
      title: 'Donner une heure aux soucis',
      opener:
        'Les soucis pour la facture d’électricité ou la tension de ta mère n’attendent pas le bon moment. Ils débarquent à ton bureau et te suivent jusque sous la douche. Tu vas leur donner un moment à eux.',
      idea: [
        'Essayer d’arrêter de s’inquiéter marche rarement. Le quart d’heure des soucis propose autre chose : un moment pour s’inquiéter, environ 15 minutes à la même heure chaque jour, où tu gardes tes inquiétudes.',
        'Quand un souci arrive, note-le et dis-lui « Plus tard ». Pendant ton quart d’heure, demande-toi pour chacun : est-ce que je peux y faire quelque chose ? Si oui, choisis la première chose à faire. Si non, raye-le pour aujourd’hui.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Mets de côté les soucis du jour, puis retrouve-les pendant ton quart d’heure des soucis.',
      },
      mission:
        'Pendant ton quart d’heure des soucis aujourd’hui, assieds-toi à une table, loin de ton lit, et passe ta liste en revue.',
      carry:
        'À chaque souci qui arrive aujourd’hui, dis : plus tard, pendant mon quart d’heure.',
    },
    {
      title: 'Les bases de ton corps',
      opener:
        'Ton petit-déjeuner, c’est un grand café avalé sur le chemin du travail, puis un autre à la machine à café vers dix heures ? Une partie de ce cœur qui s’emballe pourrait venir de la caféine. Choisis un petit changement à essayer cette semaine.',
      idea: [
        'Le café et les boissons énergisantes accélèrent ton cœur, et un cœur rapide ressemble beaucoup à de l’anxiété. Les tremblements d’un repas sauté aussi. Et le manque de sommeil rend l’alarme plus facile à déclencher.',
        'L’alcool calme certaines personnes le temps d’une soirée et rend le lendemain pire. Ces choses causent rarement l’anxiété. Elles montent le volume, et elles sont plus faciles à changer que bien d’autres.',
      ],
      practice: {
        kind: 'pick',
        kit: 'habits',
        prompt:
          'Quels petits changements pourrais-tu essayer cette semaine ? Touche ceux qui te conviennent.',
        options: [
          'Moins de café après le déjeuner',
          'Une heure de coucher régulière',
          'De vrais repas, petit-déjeuner compris',
          'Une courte marche chaque jour',
          'Moins d’alcool',
          'Le téléphone posé une heure avant de dormir',
          'Plus d’eau dans la journée',
        ],
      },
      mission:
        'Prépare ce soir le petit-déjeuner de demain, pour pouvoir manger avant de partir.',
      carry:
        'Aujourd’hui, soigne une des bases : un vrai déjeuner, par exemple, ou un coucher plus tôt.',
    },
    {
      title: 'Bouger pour évacuer',
      opener:
        'Les jours où ton pied tape sous le bureau du matin au soir, ton corps refuse souvent de se poser, même quand tu t’allonges enfin pour scroller. Choisis une façon de bouger aujourd’hui, et fais-la avant la fin de la journée.',
      idea: [
        'L’anxiété remplit ton corps d’énergie pour fuir ou te battre. Quand tu restes immobile, cette énergie n’a nulle part où aller, alors elle tourne en rond sous forme de tension et de pensées agitées.',
        'Bouger en brûle une partie, et tu te poses plus facilement ensuite. Ça peut rester tout simple. Une marche rapide compte, et danser sur une chanson dans ta chambre aussi.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une façon de bouger aujourd’hui, puis coche-la quand c’est fait.',
        options: [
          'Marcher 10 minutes',
          'M’étirer 5 minutes',
          'Danser sur une chanson',
          'Prendre les escaliers',
          'Faire une minute de sauts en étoile',
          'Ranger une pièce, vite',
        ],
      },
      mission:
        'Après le travail aujourd’hui, marche dix minutes avant de t’asseoir ou d’ouvrir ton téléphone.',
      carry:
        'Quand l’anxiété bourdonne dans ton corps aujourd’hui, bouge. Même une petite marche aide.',
    },
    {
      title: 'Ce que tu évites',
      opener:
        'Quand tu envoies « Pas en forme ce soir, je passe mon tour » une heure avant une soirée, le soulagement arrive vite. Plus tard, en faisant défiler les stories de tout le monde, il pèse souvent plus lourd. Aujourd’hui, tu regardes honnêtement ce que tu esquives ces derniers temps.',
      idea: [
        'Éviter marche tout de suite. Tu sautes l’appel ou tu repousses le médecin, et le soulagement te semble prouver que tu avais raison.',
        'Comme tu n’y vas jamais, tu ne découvres jamais que c’était faisable. La peur garde la même taille, et la liste de ce que tu évites s’allonge. Aujourd’hui, tu te contentes de regarder la liste.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Qu’est-ce que tu évites ces derniers temps ? Touche tout ce qui correspond, et laisse ça là pour aujourd’hui.',
        options: [
          'Un appel ou un message',
          'Un lieu',
          'Une conversation',
          'Une tâche ou une échéance',
          'Aller chez le médecin',
          'Sortir avec des gens',
          'Les réunions de famille',
          'Prendre la parole',
        ],
      },
      mission:
        'Note chaque chose que tu as envie d’éviter aujourd’hui, au moment où ça arrive.',
      carry:
        'Tout ce que tu évites aujourd’hui va sur la liste. Demain, tu commences par le bas.',
    },
    {
      title: 'Construire ton échelle',
      opener:
        'Regarder une longue liste de choses que tu évites peut t’épuiser avant même d’en avoir fait une seule. Aujourd’hui, tu les ranges dans l’ordre, la plus facile en bas, et tu trouves un premier pas assez petit pour le faire vraiment.',
      idea: [
        'On sort de l’évitement en affrontant les choses dans l’ordre, la plus facile d’abord. Un bon premier barreau donne un peu le trac, tout en restant clairement faisable. S’il te fait très peur, découpe-le en plus petit.',
        'Reste sur chaque barreau jusqu’à ce que l’anxiété baisse, et refais-le plusieurs fois avant de monter. La deuxième fois est souvent plus facile que la première, et c’est le signe qu’il est temps de passer au suivant.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Quels pas pourrais-tu faire ? Touche ceux qui semblent durs mais possibles.',
        options: [
          'Répondre à un appel d’un numéro inconnu',
          'Envoyer le message que je repousse',
          'Passer un appel de deux minutes',
          'Aller jusqu’au lieu et revenir',
          'Commencer la tâche pendant cinq minutes',
          'Dire une chose en groupe ou en réunion',
          'Réserver la consultation que je repousse',
          'Dire oui à un petit moment entre amis',
          'Rester deux minutes avec ce que je ressens',
        ],
      },
      mission:
        'Écris ton échelle sur papier, la plus facile en bas, et entoure le premier barreau.',
      carry: 'Commence par le barreau du bas, même s’il te semble trop facile.',
    },
    {
      title: 'Faire un pas',
      opener:
        'Qu’y a-t-il sur le barreau du bas de ton échelle ? Peut-être répondre à un numéro inconnu, ou envoyer le message qui attend depuis une semaine. Aujourd’hui, tu le fais, ou tu fais un pas plus petit s’il te paraît encore trop grand.',
      idea: [
        'Aujourd’hui, tu montes sur le premier barreau de ton échelle. Attends-toi à ce que l’anxiété monte quand tu commences. Ça veut dire que l’exercice fonctionne.',
        'Reste jusqu’à ce qu’elle commence à redescendre, souvent plus tôt que prévu. Note-la sur dix au début, puis à la fin. Si ça devient trop, arrête, respire lentement, et choisis un pas plus petit la prochaine fois.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis comment tu feras ton pas aujourd’hui, puis coche-le quand c’est fait.',
        options: [
          'Faire le plus petit pas de ma liste',
          'Le faire juste deux minutes',
          'Le faire avec quelqu’un à côté de moi',
          'Le faire, puis noter mon anxiété sur 10',
        ],
      },
      mission:
        'Fais ton premier pas avant midi aujourd’hui, pour laisser moins de temps à l’inquiétude de grossir.',
      carry:
        'Si l’anxiété monte pendant ton pas, c’est que tu t’entraînes. Reste, et laisse-la redescendre.',
    },
    {
      title: 'Lâcher une habitude de sécurité',
      opener:
        'Combien de fois relis-tu un message avant de l’envoyer, et combien de fois vérifies-tu s’il a été lu ? Essaie aujourd’hui de te passer d’une de ces habitudes, un peu, et observe ce qui se passe.',
      idea: [
        'Les habitudes de sécurité sont des choses que tu fais pour calmer l’anxiété, comme demander qu’on te rassure ou relire un message avant de l’envoyer. Elles soulagent un instant.',
        'Avec le temps, ton alarme en conclut que c’est l’habitude qui a évité le pire, alors elle reste en alerte. Lâches-en une, même un peu, et tu vois que tout s’est bien passé sans elle. Si vérifier ou demander te prend des heures chaque jour, un psy ou un thérapeute peut t’accompagner là-dedans.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une habitude de sécurité à lâcher aujourd’hui, juste un peu.',
        options: [
          'Demander qu’on me rassure une fois de moins',
          'Vérifier une fois, puis arrêter',
          'Envoyer un message sans le relire',
          'Rester cinq minutes de plus avant de partir',
          'Laisser tomber la préparation en trop',
        ],
      },
      mission:
        'La prochaine fois que tu veux vérifier ou redemander, attends dix minutes.',
      carry:
        'Saute une vérification aujourd’hui et vois comment tu t’en sors sans elle.',
    },
    {
      title: 'Te parler comme à un ami',
      opener:
        'Quand ta voix a tremblé en réunion, une deuxième voix t’attend souvent près de la machine à café, celle qui dit que tout le monde l’a remarqué. Aujourd’hui, tu choisis quoi lui répondre.',
      idea: [
        'Les moments d’anxiété viennent souvent avec une voix intérieure dure : « Mais qu’est-ce qui ne va pas chez toi ? Reprends-toi. » Cette voix ajoute de la peur à la peur et fait sonner l’alarme plus fort.',
        'Essaie de lui répondre comme le ferait un bon ami. Choisis tes mots à l’avance, car ils sont durs à trouver sur le moment. Prends des phrases auxquelles tu crois, même si elles te semblent bizarres à dire les premières fois.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Quels mots t’aideraient dans un moment d’anxiété ? Touche ceux qui sonnent vrai.',
        options: [
          'C’est de l’anxiété. Ça va passer.',
          'J’ai déjà traversé ça.',
          'Je peux ressentir ça et faire quand même ce qui compte.',
          'Une chose à la fois.',
          'Mon corps essaie de me protéger.',
          'Je peux supporter de ne pas encore savoir.',
          'Je peux encore prendre une respiration lente.',
        ],
      },
      mission:
        'Recopie une de tes phrases douces sur un petit papier et glisse-le dans ton portefeuille.',
      carry:
        'Si la voix dure se réveille aujourd’hui, réponds-lui avec une de tes phrases douces.',
    },
    {
      title: 'Vivre sans savoir',
      opener:
        'Vouloir savoir à coup sûr qui viendra aux retrouvailles de promo, ou ce que diront les résultats d’une prise de sang, peut te faire demander et vérifier toute la journée. Aujourd’hui, tu t’entraînes à laisser exprès une petite question sans réponse.',
      idea: [
        'Une grande part de l’anxiété est une faim de certitude. Tu cherches et tu demandes jusqu’à ce que le doute se taise, et ce calme ne dure jamais, parce que personne ne peut être certain des autres ou de l’avenir.',
        'Supporter de ne pas savoir devient plus facile avec l’entraînement. Commence là où ça coûte peu, comme attendre une heure avant de vérifier si on t’a répondu. Les grandes inconnues deviennent ensuite un peu plus faciles.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une petite façon de t’entraîner à ne pas savoir aujourd’hui.',
        options: [
          'Décider une petite chose sans faire de recherches',
          'Envoyer un message, puis ranger le téléphone',
          'Laisser un projet ouvert',
          'Attendre une heure avant de vérifier',
          'Répondre « peut-être » à un « et si »',
        ],
      },
      mission:
        'Choisis ton déjeuner ou ton chemin du retour aujourd’hui sans demander à personne ni chercher avant.',
      carry:
        'Réponds « peut-être » à un « et si » aujourd’hui, et reprends ce que tu faisais.',
    },
    {
      title: 'Une minute de présent',
      opener:
        'Ton esprit peut passer tout le trajet jusqu’au travail sur un truc prévu samedi, pendant que le café dans ta main refroidit. Aujourd’hui, tu t’entraînes à le ramener à la tasse, chaque fois qu’il s’égare.',
      idea: [
        'La pleine conscience, c’est ramener ton attention sur ce que tu fais maintenant, chaque fois que l’anxiété la tire vers l’avenir. Tu vas la perdre vite. La ramener, c’est justement l’exercice.',
        'Ça marche mieux dans les moments ordinaires, comme la première gorgée de café ou le trajet jusqu’à l’arrêt de bus. Une minute d’attention complète offre à ton esprit une courte pause loin des « et si ».',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis un moment ordinaire à vivre lentement aujourd’hui, avec toute ton attention.',
        options: [
          'Boire quelque chose lentement',
          'Écouter cinq sons',
          'Manger une bouchée lentement',
          'Sentir mes pieds quand je marche',
          'Me laver les mains lentement',
        ],
      },
      mission:
        'Mange lentement les trois premières bouchées de ton prochain repas, en faisant attention au goût.',
      carry:
        'Donne toute ton attention à une minute ordinaire aujourd’hui. Quand ton esprit s’égare, ramène-le.',
    },
    {
      title: 'Mettre quelqu’un dans la confidence',
      opener:
        '« Ça va » est la réponse facile quand ta sœur ou une amie te demande pourquoi on t’entend si peu ces temps-ci. Aujourd’hui, tu choisis quelqu’un qui pourrait entendre la vérité, même en une seule phrase.',
      idea: [
        'L’anxiété te pousse à te taire. Tu as peur de déranger, ou que les gens ne comprennent pas, et gardée à l’intérieur, elle paraît souvent plus grosse qu’elle ne l’est.',
        'En parler à une personne de confiance soulage souvent, et quelqu’un peut alors prendre de tes nouvelles les jours difficiles. La première phrase peut être courte : « L’anxiété me pèse ces temps-ci. »',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt:
          'Vers qui pourrais-tu te tourner ? Touche les personnes qui te viennent à l’esprit.',
        options: [
          'Un ami ou une amie',
          'Quelqu’un de ma famille',
          'Mon ou ma partenaire',
          'Quelqu’un du travail ou des études',
          'Un mentor ou un responsable de confiance',
          'Un psy ou un thérapeute',
          'Une ligne d’écoute gratuite',
        ],
      },
      mission:
        'Ce soir, dis ou écris à une personne de confiance : « L’anxiété me pèse ces temps-ci. »',
      carry:
        'Parles-en à une personne. Tu décideras plus tard ce que tu veux dire de plus.',
    },
    {
      title: 'Ce que l’anxiété t’a coûté',
      opener:
        'Cette année, combien d’anniversaires et de soirées entre amis l’anxiété t’a-t-elle fait annuler ? Aujourd’hui, tu comptes ce qu’elle t’a coûté et tu décides ce que tu veux récupérer en premier.',
      idea: [
        'L’anxiété prend les choses assez lentement pour que tu arrêtes de compter : une fête manquée par-ci, une nuit perdue à cause des « et si » par-là.',
        'Savoir ce que tu veux récupérer te donne une raison de faire les pas difficiles de ce programme. Quand un pas te fait peur, te rappeler pourquoi tu le fais t’aide à aller jusqu’au bout.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Que veux-tu reprendre à l’anxiété ? Touche tout ce qui compte pour toi.',
        options: [
          'Du temps avec les gens que j’aime',
          'Mieux dormir',
          'Réussir au travail ou dans mes études',
          'Essayer de nouvelles choses',
          'Profiter du moment',
          'Ma santé',
          'Redevenir moi-même',
        ],
      },
      mission:
        'Écris ta raison principale sur un petit papier près de ta porte, là où tu la verras demain.',
      carry: 'Dans un moment difficile aujourd’hui, pense d’abord à ta raison.',
    },
    {
      title: 'Ce qui marche pour toi',
      opener:
        'De tout ce que tu as essayé ici, quel outil as-tu vraiment utilisé quand ça allait mal, à ton bureau ou sur le chemin du retour ? Ceux que tu choisis iront dans ton plan demain.',
      idea: [
        'Tu as essayé beaucoup d’outils en trois semaines, et quelques-uns ont sans doute fait l’essentiel du travail. Ce ne seront pas les mêmes pour tout le monde.',
        'Choisis les tiens maintenant, au calme, pour ne pas devoir les chercher le cœur battant. Un outil qui a aidé, même un peu, a sa place sur la liste. Ils iront dans ton plan demain.',
      ],
      practice: {
        kind: 'pick',
        kit: 'tools',
        prompt:
          'Quels outils ont le mieux marché pour toi ? Touche ceux que tu veux dans ton plan.',
        options: [
          'La respiration lente',
          'L’ancrage 5-4-3-2-1',
          'Le quart d’heure des soucis',
          'Vérifier mes pensées',
          'Nommer le piège de pensée',
          'Une marche',
          'Parler à quelqu’un',
          'Mes phrases douces',
          'Une minute d’attention complète',
        ],
      },
      mission:
        'Pendant ton trajet ou ta pause aujourd’hui, utilise ton meilleur outil deux minutes, au calme.',
      carry: 'Ce que tu pratiques les jours calmes t’aidera les jours durs.',
    },
    {
      title: 'Ton plan',
      opener:
        'Tout ce que tu as touché ces derniers jours se rassemble maintenant sur une page, le plan que tu peux ouvrir à 2 h du matin ou en route vers une conversation difficile. Aujourd’hui, tu le lis une fois en entier, au calme.',
      idea: [
        'L’anxiété peut ressembler à un cœur qui s’emballe sans explication. Maintenant, tu sais que c’est une alarme qui se déclenche trop facilement, et tu as des moyens de la faire baisser.',
        'Elle sonnera encore, peut-être un dimanche soir ou avant quelque chose de nouveau. Ce jour-là, ouvre le plan ci-dessous. Il est fait de tes propres choix, et le prochain barreau de ton échelle s’y trouve.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Voici ton plan, construit à partir de tes choix. Ouvre-le quand l’alarme se déclenche.',
      },
      mission:
        'Choisis ton prochain barreau, donne-lui une date, et dis à une personne ce que c’est.',
      carry:
        'Quand l’alarme sonnera de nouveau, ouvre ton plan et utilise un de ses outils.',
    },
  ],
};
