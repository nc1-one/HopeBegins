import type { GuideCopy } from './types';

export const fr: GuideCopy = {
  ui: {
    title: 'Hope',
    subtitle: 'Ton coach IA sur HopeBegins',
    disclosure:
      'Hope est un coach IA, pas une personne ni un thérapeute. Si tu es en danger, appelle la ligne de crise de ton pays.',
    reviewed:
      'Ses réponses sont rédigées à partir de la version anglaise relue par Hope Alegata, RPm, psychométricienne agréée aux Philippines et cofondatrice de HopeBegins.',
    close: 'Fermer',
    restart: 'Recommencer',
    inputLabel: 'Écrire quelques mots à Hope',
    placeholder: 'Ou dis-le-moi en quelques mots',
    send: 'Envoyer',
    typing: 'Hope écrit',
    you: 'Toi',
    hope: 'Hope',
    stays: 'Ce que tu écris reste sur cet appareil.',
    handoffButton: 'En parler avec Hope AI',
    handoffNote:
      'Hope AI est notre chat d’écoute sur Bonfire, un service séparé. Il peut parler avec toi à toute heure, mais il ne remplace pas un thérapeute et ne peut pas t’aider en cas d’urgence.',
    personButton: 'Voir les lignes gratuites de ton pays',
    personNote: 'De vraies personnes à l’écoute, là où tu vis.',
    crisisTitle: 'Des lignes gratuites à appeler maintenant',
    bible: 'Louis Segond (1910)',
    prayerTitle: 'Une courte prière',
    prayer:
      'Seigneur, tu sais ce que je porte aujourd’hui. Donne-moi ta paix et montre-moi un petit pas pour la suite. Merci d’être toujours près de moi. Au nom de Jésus, amen.',
    stepsTitle: 'Tes prochains pas sur HopeBegins',
    storyLabel: 'Une histoire vraie',
    before: 'Avant',
    now: 'Maintenant',
    afterFelt: 'Comment te sens-tu maintenant ?',
    done: 'C’est fait',
    notNow: 'Pas maintenant',
    stop: 'Arrêter',
  },
  ratings: {
    light: 'Un peu',
    heavy: 'Assez lourd',
    veryHeavy: 'Très lourd',
    tooMuch: 'Plus que je ne peux porter',
  },
  felt: {
    calmer: 'Plus calme',
    same: 'À peu près pareil',
    worse: 'Moins bien',
  },
  rated: {
    light:
      'C’est bien de l’avoir remarqué tôt. Les petites émotions sont plus faciles à apaiser avant qu’elles ne grandissent.',
    heavy:
      'Ça fait beaucoup à porter. On va d’abord alléger un peu, puis faire un plan.',
    veryHeavy:
      'Merci de me le dire. On va tout ralentir ensemble. Si tu veux aussi une vraie personne à tes côtés, il suffit d’un clic.',
  },
  invite: {
    breathe:
      'Respirons ensemble pendant environ 40 secondes : inspire sur 4 temps, expire sur 6. Expirer plus longtemps dit à ton corps qu’il peut se poser.',
    ground:
      'On va te recentrer avec tes cinq sens. Ça ramène ton esprit ici, maintenant. Environ une minute.',
    oneThing:
      'Quand tout semble lourd, une petite chose peut te remettre en mouvement. Choisis quelque chose que tu peux faire dans les 10 prochaines minutes.',
    message:
      'On va contacter une personne. Je te propose un message que tu peux copier et envoyer.',
  },
  start: {
    breathe: 'Respire avec moi',
    ground: 'Me recentrer maintenant',
    oneThing: 'Choisir une petite chose',
    message: 'Aide-moi à contacter quelqu’un',
  },
  reaction: {
    better: [
      'C’est un vrai progrès, et c’est toi qui l’as fait.',
      'Retiens ceci : chaque fois que ça devient lourd, tu peux revenir à ce petit pas.',
    ],
    steady: [
      'Tant mieux, ça reste léger. De petites habitudes aident à le garder ainsi.',
    ],
    same: [
      'Certains poids mettent plus de temps à s’alléger, c’est normal. Tu as quand même fait quelque chose de bon pour toi.',
    ],
    worse: [
      'Merci d’être honnête avec moi. C’est peut-être le bon moment pour parler à une vraie personne :',
    ],
  },
  breathe: {
    in: 'Inspire',
    out: 'Expire',
    round: (round, rounds) => `Respiration ${round} sur ${rounds}`,
    finished:
      'Bravo. Sens tes épaules et ta mâchoire, et laisse-les se relâcher.',
  },
  ground: [
    'Regarde autour de toi. Nomme 5 choses que tu vois.',
    'Remarque 4 choses que tu sens au toucher, comme tes pieds sur le sol ou tes vêtements sur ta peau.',
    'Écoute et trouve 3 choses que tu entends.',
    'Trouve 2 odeurs autour de toi, ou pense à 2 odeurs que tu aimes.',
    'Nomme 1 goût dans ta bouche, ou 1 bonne chose de ta journée.',
  ],
  groundFinished: 'Bravo. Tu as ramené ton esprit dans l’instant présent.',
  oneThing: {
    options: [
      'Boire un verre d’eau',
      'Me passer de l’eau sur le visage',
      'Sortir 5 minutes',
      'Manger un petit quelque chose',
      'Ranger un petit coin',
      'Prendre une douche',
      'M’étirer 2 minutes',
      'Ouvrir une fenêtre pour aérer',
    ],
    go: 'Bon choix. Vas-y maintenant, je reste là. Appuie ci-dessous quand tu es de retour.',
    didIt: 'Je l’ai fait',
  },
  message: {
    templates: [
      'Coucou, c’est un peu dur pour moi en ce moment. On peut se parler cette semaine ?',
      'Ça ne va pas trop aujourd’hui. Tu pourrais prendre de mes nouvelles plus tard ?',
      'Tu me manques. Je peux t’appeler ce soir ?',
    ],
    copy: 'Copier',
    copied: 'Copié',
    sent: 'Je l’ai envoyé',
  },
  nodes: {
    hello: [
      'Coucou, moi c’est Hope, ton coach IA sur HopeBegins.',
      'Ensemble, on va mettre un mot sur ce que tu ressens, faire un petit pas tout de suite et trouver ce qui t’aide ici. Comment te sens-tu aujourd’hui ?',
    ],
    helloNight: [
      'Coucou, moi c’est Hope, ton coach IA. Il est tard, et ça me fait plaisir que tu m’écrives.',
      'Si ta tête ne veut pas se reposer ce soir, on peut la ralentir ensemble. Comment te sens-tu en ce moment ?',
    ],
    greet: [
      'Bonjour. Ça me fait plaisir que tu passes.',
      'Comment te sens-tu aujourd’hui ?',
    ],
    feelings: ['Comment te sens-tu en ce moment ?'],
    moreFeelings: [
      'En voici quelques autres. Choisis celui qui se rapproche le plus de ce que tu ressens, ou pose une question sur un souci courant.',
    ],
    checkBack: ['Te revoilà. Comment te sens-tu maintenant ?'],
    better: [
      'Ça me fait plaisir. Les petits pas s’additionnent, et tu viens d’en faire un.',
      'Voici comment continuer :',
    ],
    anxious: [
      'L’anxiété se manifeste souvent par une poitrine serrée, un cœur qui s’emballe et des pensées en « et si » qui ne s’arrêtent pas. C’est ton corps qui essaie de te protéger, même quand aucun danger n’est devant toi.',
      'À quel point ça te pèse en ce moment ?',
    ],
    low: [
      'Quand on n’a pas le moral, tout peut sembler gris, même ce que tu aimais avant. Tu as quand même pris le temps de passer ici, et ça compte.',
      'À quel point ça te pèse en ce moment ?',
    ],
    tired: [
      'La fatigue de tout va plus loin qu’un besoin de sommeil. Elle vient du fait de porter beaucoup, longtemps : le travail, la famille, les factures, les attentes.',
      'À quel point ça te pèse en ce moment ?',
    ],
    alone: [
      'La solitude peut se faire sentir même dans une maison pleine ou un bureau animé. Avoir besoin de quelqu’un près de soi fait partie de la façon dont Dieu nous a créés.',
      'À quel point ça te pèse en ce moment ?',
    ],
    sleep: [
      'Ne pas trouver le sommeil pendant que ta tête rejoue tout, c’est épuisant. Les pensées se font plus fortes la nuit, parce que tout le reste se tait.',
      'À quel point ça te pèse en ce moment ?',
    ],
    stressed: [
      'Les échéances, les factures, la famille et les heures dans les transports peuvent vite s’accumuler. Le stress, c’est ton corps qui dit que la charge est lourde en ce moment.',
      'À quel point ça te pèse en ce moment ?',
    ],
    lost: [
      'Ne pas savoir quoi faire de sa vie, c’est fréquent, surtout après un grand changement ou quand tout le monde autour semble avoir trouvé sa voie.',
      'À quel point ça te pèse en ce moment ?',
    ],
    angry: [
      'La colère arrive souvent quand quelque chose compte pour toi ou te semble injuste. L’émotion en elle-même est normale. Ce qui compte, c’est ce que tu en fais ensuite.',
      'À quel point ça te pèse en ce moment ?',
    ],
    unsure: [
      'Ce qu’on ressent est parfois difficile à nommer. Le bilan du jour t’aide à trouver le mot en 20 secondes.',
      'Ou choisis ce qui s’en rapproche le plus :',
    ],
    okay: [
      'Ça me fait plaisir de l’entendre.',
      'Les bons jours sont le moment idéal pour prendre des habitudes qui te porteront dans les jours plus durs. Voici comment :',
    ],
    quickStep: [],
    doBreathe: [
      'Suis le cercle. Inspire par le nez, expire lentement par la bouche.',
    ],
    doGround: [
      'Prends ton temps pour chaque étape. Appuie sur « C’est fait » quand tu veux passer à la suivante.',
    ],
    doOneThing: ['Laquelle peux-tu faire dans les 10 prochaines minutes ?'],
    doMessage: [
      'Choisis un message, copie-le et envoie-le à une personne de confiance. Un message court suffit.',
    ],
    afterRate: [
      'Bravo d’avoir fait ça.',
      'À quel point ça te pèse maintenant ?',
    ],
    compare: [],
    plan: [
      'Voici un plan auquel tu peux revenir quand tu veux sur HopeBegins :',
    ],
    hopeless: [
      'Merci vraiment de me l’avoir dit. Quand l’espoir semble parti, personne ne devrait porter ça seul.',
      'Est-ce que je peux te poser une question directe ? Est-ce que tu penses à mettre fin à ta vie ?',
    ],
    burden: [
      'Avoir l’impression d’être un fardeau, c’est une pensée douloureuse, et beaucoup de gens l’ont quand ils traversent une période difficile. Elle peut sembler vraie, et pourtant elle ne dit pas toute la vérité sur toi. Les personnes qui tiennent à toi veulent savoir quand tu as mal.',
      'Est-ce que je peux te poser une question directe ? Est-ce que tu penses à mettre fin à ta vie ?',
    ],
    hopelessSafe: [
      'Ça me rassure que tu sois en sécurité en ce moment.',
      'Quand tout pèse lourd, un petit pas suffit pour aujourd’hui. Voici un plan pour les jours qui viennent :',
    ],
    crisis: {
      say: [
        'Merci de me l’avoir dit. Ça compte beaucoup que tu l’aies fait.',
        'S’il te plaît, contacte quelqu’un maintenant. Ces lignes sont gratuites, et les personnes au bout du fil savent comment aider :',
      ],
      then: ['Ces pensées peuvent s’apaiser avec la bonne aide.'],
    },
    helpNow: [
      'Voici des lignes gratuites que tu peux appeler maintenant, à toute heure :',
    ],
    danger: [
      'Ça me fait de la peine que ça t’arrive. Personne n’a le droit de te faire du mal.',
      'Si tu es en danger maintenant, appelle le numéro d’urgence. Ces lignes peuvent aussi t’aider :',
    ],
    why: ['Qu’est-ce qui te pèse le plus ?'],
    school: [
      'Les examens, les rendus et les notes peuvent donner l’impression que tout ton avenir se joue maintenant. Tu vaux plus qu’un seul résultat.',
      'Voici une façon d’avancer morceau par morceau :',
    ],
    work: [
      'Les longues journées, un chef difficile ou un travail que tu ne peux pas quitter peuvent t’user. Ta valeur ne se mesure pas à tout ce que tu arrives à porter.',
      'Ces étapes peuvent t’aider à récupérer :',
    ],
    family: [
      'La famille peut apporter le plus d’amour et aussi le plus de blessures. La pression de subvenir aux besoins des tiens, les conflits à la maison ou un parent qui ne comprend pas, ça vaut la peine d’en parler avec quelqu’un.',
      'Voici ce qui peut aider :',
    ],
    heart: [
      'Un cœur brisé peut faire mal dans tout le corps. Prends le temps de faire le deuil de ce que tu espérais.',
      'D’autres sont passés par là aussi. Voici ce qui peut aider :',
    ],
    money: [
      'Les soucis d’argent peuvent empêcher de dormir, surtout quand d’autres comptent sur toi. Écrire ce que tu dois et un prochain pas peut alléger le poids.',
      'Essaie ceci :',
    ],
    health: [
      'Les inquiétudes pour ta santé sont réelles et lourdes. Pour tout ce qui touche ton corps, un médecin ou un centre de santé est le bon endroit pour demander.',
      'Pour l’inquiétude elle-même, voici ce qui peut aider :',
    ],
    grief: [
      'Toutes mes condoléances. Le deuil n’a pas d’horaire, et le manque montre combien tu aimes cette personne.',
      'Tu peux demander que quelqu’un prie pour toi, et lire comment d’autres ont traversé ça :',
    ],
    faith: [
      'Les questions et les doutes peuvent faire partie de la foi. Beaucoup de personnes dans la Bible les ont portés directement à Dieu.',
      'Voici de quoi t’aider pour le prochain pas :',
    ],
    verse: ['Voici un verset pour toi. Lis-le lentement, peut-être deux fois.'],
    prayNow: {
      say: [
        'Voici une courte prière. Dis-la lentement, à voix haute ou dans ton cœur.',
      ],
      then: ['Un Hope Carrier peut aussi continuer à prier pour toi :'],
    },
    handoff: [
      'En parler peut aider. Je suis un coach pour les petits pas rapides, alors pour une conversation plus longue, je te passe à Hope AI.',
      'Hope AI est notre chat d’écoute. Il peut parler avec toi, à toute heure :',
    ],
    sharing: [
      'Merci de m’avoir confié ça. On dirait que tu portes beaucoup.',
      'Mon point fort, ce sont les petits pas rapides, alors pour une conversation plus longue, je te passe à Hope AI. Il peut t’écouter et en parler avec toi, à toute heure :',
    ],
    person: [
      'Sur les lignes d’écoute gratuites de ton pays, de vraies personnes t’écoutent. Tu peux en appeler une :',
    ],
    concerns: [
      'Voici des soucis que beaucoup de gens portent. Choisis-en un et je t’accompagne pas à pas.',
    ],
    concernsMore: ['En voici d’autres :'],
    cNormal: [
      'Oui. L’anxiété, la tristesse ou la fatigue font partie de la vie humaine, surtout dans les périodes difficiles. Ça ne veut pas dire que quelque chose ne va pas chez toi.',
      'Ce qui compte, c’est combien de temps ça dure et à quel point ça te gêne. Si c’est là presque tous les jours depuis deux semaines ou plus, ou si ça t’empêche de dormir, de manger, d’étudier ou de travailler, parles-en à un médecin ou à un psychologue. En attendant, voici ce qui aide :',
    ],
    cDepressed: [
      'La tristesse va et vient en général, et tu peux encore apprécier certaines choses. La dépression, elle, reste la plus grande partie de la journée, presque tous les jours, pendant deux semaines ou plus. Elle peut t’enlever l’envie, le sommeil, l’appétit et l’énergie.',
      'Seul un médecin ou un professionnel de santé mentale peut le dire avec certitude. Si ça te ressemble, demander de l’aide est un premier pas important :',
    ],
    cHelp: {
      say: [
        'Parle à un médecin ou à un professionnel de santé mentale si ce que tu ressens dure deux semaines ou plus, t’empêche de dormir, de manger, de travailler ou d’étudier, ou si tu utilises l’alcool ou d’autres choses pour tenir le coup.',
        'Si tu as des pensées de te faire du mal ou de mettre fin à ta vie, contacte quelqu’un dès aujourd’hui :',
      ],
      then: ['Voici comment commencer :'],
    },
    cOverthinking: [
      'Ruminer, c’est ta tête qui essaie de tout résoudre d’un coup pour te protéger. En général, ça fait paraître les choses plus grosses qu’elles ne le sont.',
      'Deux choses aident le plus : donner à tes soucis un moment précis, et vérifier si une pensée est un fait ou une peur. Commence par calmer ton corps :',
    ],
    cCalm: [
      'Le moyen le plus rapide de calmer ton corps, c’est ta respiration. Expirer plus longtemps que tu n’inspires dit à ton cœur de ralentir.',
      'Essaie avec moi maintenant, et garde ceci pour plus tard :',
    ],
    cPanic: [
      'Une crise d’angoisse fait peur, et elle passe. Ton corps déclenche une alarme alors que tu n’es pas en danger.',
      'Te recentrer avec tes sens ramène ton esprit là où tu es. Si tu as mal à la poitrine, du mal à respirer qui ne passe pas, ou un doute sur le fait que ce soit une crise d’angoisse, demande tout de suite une aide médicale.',
    ],
    cFaith: [
      'Non. L’anxiété et la dépression ne sont pas le signe d’une foi faible ni d’un péché. Beaucoup de croyants fidèles dans la Bible ont connu une tristesse accablante : David l’a déversée dans les Psaumes, Élie s’est assis sous un arbre, épuisé et effrayé, et Jésus a été envahi de tristesse à Gethsémané.',
      'Dieu te rejoint là où tu en es. Te faire aider par des médecins et des psychologues fait partie de prendre soin de la vie qu’il t’a donnée. Voici ce qui peut aider :',
    ],
    cTell: [
      'Commence par une personne de confiance, à un moment calme. Des mots simples suffisent : « C’est un peu dur pour moi en ce moment. On peut parler ? »',
      'Si le dire à voix haute te semble difficile, un message marche aussi. Je peux t’aider à en écrire un maintenant :',
    ],
    cBadDay: [
      'Les jours sans, vise petit. Le but, c’est de passer la journée, en douceur.',
      'Voici une façon simple de la traverser, une étape à la fois :',
    ],
    cSleep: [
      'Ta tête ralentit quand ton corps se sent en sécurité. Un rituel du soir régulier aide : la même heure de coucher, les écrans rangés, et tes soucis notés avant de t’allonger.',
      'Voici un plan pour le coucher :',
    ],
    cMotivation: [
      'Quand la motivation a disparu, l’attendre marche rarement. Faire d’abord une toute petite chose ramène souvent un peu d’énergie.',
      'Commençons tout petit :',
    ],
    cCompare: [
      'Les réseaux sociaux montrent les meilleurs moments des autres et aucun de leurs jours difficiles. Comparer ta vie de tous les jours à leurs temps forts semblera toujours injuste.',
      'Voici comment prendre du recul :',
    ],
    cFar: [
      'Être loin de chez soi, pour un travail à l’étranger ou pour des études, peut faire ressentir beaucoup de solitude, même quand tu le fais pour les gens que tu aimes. Ils te manquent, et ça montre combien ils comptent pour toi.',
      'Garder le lien aide, même par de petits gestes :',
    ],
    cFailure: [
      'Rater un examen ou un concours, ou perdre ton travail, ça fait mal, et ça ne dit rien de définitif sur qui tu es. Beaucoup de gens repartent après un coup dur comme celui-là.',
      'Voici comment faire le premier pas pour te relever :',
    ],
    faq: ['Bien sûr. Qu’est-ce que tu veux savoir ?'],
    faqMore: ['Voici d’autres questions qu’on nous pose :'],
    faqWhat: [
      'HopeBegins est un soutien gratuit, porté par la foi, pour toute personne anxieuse, triste, épuisée ou seule. Il est né aux Philippines et parle maintenant six langues.',
      'Tu y trouves des outils pour te calmer, un plan gratuit, la prière, Hope AI et les lignes d’écoute gratuites là où tu vis.',
    ],
    faqFree: [
      'Oui. Tout est gratuit ici : les outils, le plan, le bilan du jour, la prière, Hope AI et les e-mails.',
      'HopeBegins vit grâce aux dons de personnes qui veulent aider, si un jour tu as envie de donner.',
    ],
    faqPrivate: [
      'Ton plan, tes bilans et tes notes dans les outils restent dans le navigateur de ton appareil. Ils ne nous sont pas envoyés.',
      'Ce que tu m’écris reste aussi sur ton appareil. Nous comptons les visites et les clics sur les liens, jamais ce que tu écris. Hope AI fonctionne avec Bonfire, un service séparé qui traite tes messages.',
    ],
    faqAccount: [
      'Non. Tu peux utiliser les outils, le plan, le bilan du jour, les jeux et Hope AI sans t’inscrire.',
      'Seules les demandes de prière et Daily Hope demandent ton e-mail, pour pouvoir te répondre.',
    ],
    faqAi: [
      'Je suis Hope, ton coach IA. Je t’aide à mettre un mot sur ce que tu ressens, à faire tout de suite un petit pas, et à trouver ce qui t’aide sur HopeBegins.',
      'Hope AI est notre chat d’écoute pour les conversations plus longues, à toute heure. Aucun de nous deux ne remplace un thérapeute ni ne peut t’aider en cas d’urgence. Pour parler à une vraie personne, il y a les lignes gratuites de ton pays.',
    ],
    faqPray: [
      'Oui. Envoie une demande de prière et un Hope Carrier, l’un de nos bénévoles, priera pour toi. Nos Hope Carriers prient en anglais et en filipino.',
      'Tu peux aussi prier maintenant avec une courte prière.',
    ],
    faqFaith: [
      'HopeBegins repose sur la foi chrétienne. Nous prions Dieu par Jésus, et les versets de la Bible accompagnent des pas concrets.',
      'Tout le monde est le bienvenu, quelles que soient tes croyances. La foi va de pair avec de bons soins de médecins et de thérapeutes, sans jamais les remplacer.',
    ],
    faqTherapy: [
      'HopeBegins offre un soutien gratuit : des outils inspirés des TCC, la prière et des personnes à l’écoute.',
      'Pour une thérapie, un diagnostic ou un traitement, un médecin ou un thérapeute est la bonne personne. En cas d’urgence, appelle une ligne de crise.',
    ],
    friend: {
      say: [
        'Merci de veiller sur cette personne. Écouter sans se presser de tout régler, ça aide beaucoup.',
        'Si elle parle de mettre fin à sa vie, reste avec elle et appelez ensemble une ligne de crise :',
      ],
      then: ['Voici de quoi t’aider à trouver les mots :'],
    },
    faqGive: [
      'Merci de vouloir aider. Tu peux faire un don, ou donner de ton temps comme Hope Carrier qui prie pour les autres.',
    ],
    faqDailyHope: [
      'Daily Hope, c’est un court e-mail encourageant chaque jour pendant 21 jours. C’est gratuit, il suffit de ton nom et de ton e-mail.',
    ],
    faqPlan: [
      'Réponds à 9 questions rapides et reçois un plan gratuit et personnel, avec des outils pour te calmer et de petits pas chaque jour.',
      'Tes réponses restent sur ton téléphone.',
    ],
    faqCheckIn: [
      'Le bilan du jour prend environ 20 secondes. Choisis ce que tu ressens, reçois une petite chose à essayer, et ton jasmin pousse à chaque retour.',
      'Tout reste sur ton téléphone.',
    ],
    faqTour: ['Voici ce que tu trouves aussi sur HopeBegins :'],
    faqLanguages: [
      'HopeBegins parle anglais, taglish, français, allemand, espagnol et coréen.',
      'Touche le globe en haut de la page pour changer de langue.',
    ],
    thanks: ['Avec plaisir. Je suis là quand tu en as besoin.'],
    fallback: [
      'Je suis un coach IA pour les petits pas rapides, et je n’ai pas bien compris.',
      'Tu peux dire ce que tu ressens, choisir un souci courant, poser une question, ou en parler avec Hope AI.',
    ],
  },
  choices: {
    feelings: 'Autre chose',
    'feelings:tell': 'Dire à Hope comment je me sens',
    'feelings:same': 'Pareil',
    moreFeelings: 'Autre chose',
    better: 'Un peu mieux',
    anxious: 'J’angoisse',
    low: 'Je n’ai pas le moral',
    tired: 'Tout me fatigue',
    alone: 'La solitude me pèse',
    sleep: 'Mes pensées m’empêchent de dormir',
    stressed: 'Le stress m’épuise',
    lost: 'Je ne sais plus où j’en suis',
    angry: 'Je suis en colère',
    unsure: 'Je ne sais pas trop ce que je ressens',
    okay: 'Ça va plutôt bien',
    'plan:skip': 'Passer directement à mon plan',
    hopeless: 'Je n’ai plus d’espoir',
    burden: 'J’ai l’impression d’être un fardeau',
    hopelessSafe: 'Non, mais tout est lourd',
    'hopelessSafe:safe': 'Je suis en sécurité pour l’instant',
    'crisis:yes': 'Oui, j’y pense',
    helpNow: 'J’ai besoin d’aide maintenant',
    'helpNow:skip': 'Je préfère ne pas répondre',
    danger: 'Quelqu’un me fait du mal',
    why: 'Dire à Hope ce qu’il y a derrière',
    school: 'Les études ou les examens',
    work: 'Le travail',
    family: 'La famille',
    heart: 'Une relation ou une rupture',
    money: 'L’argent',
    health: 'Ma santé',
    grief: 'Une personne que j’ai perdue',
    faith: 'La foi, ou Dieu me semble loin',
    verse: 'Un verset biblique pour ça',
    prayNow: 'Prie avec moi',
    handoff: 'J’ai besoin d’en parler',
    'handoff:else': 'Autre chose',
    person: 'Parler à une vraie personne',
    concerns: 'Un souci courant',
    concernsMore: 'D’autres soucis',
    cNormal: 'C’est normal de me sentir comme ça ?',
    cDepressed: 'Je fais une dépression ou je suis juste triste ?',
    cHelp: 'Quand demander l’aide d’un professionnel ?',
    cOverthinking: 'Comment arrêter de ruminer ?',
    cCalm: 'Comment me calmer vite ?',
    cPanic: 'Que faire pendant une crise d’angoisse ?',
    cFaith: 'L’anxiété, c’est un manque de foi ?',
    cTell: 'Comment dire à quelqu’un que ça ne va pas ?',
    cBadDay: 'Comment traverser une mauvaise journée ?',
    cSleep: 'Comment mieux dormir ?',
    cMotivation: 'Je n’ai plus de motivation',
    cCompare: 'Je me compare sans arrêt aux autres',
    cFar: 'Je vis loin des miens',
    cFailure: 'J’ai échoué ou perdu mon travail',
    faq: 'Une question sur HopeBegins',
    faqMore: 'Plus de questions',
    faqWhat: 'C’est quoi HopeBegins ?',
    faqFree: 'C’est gratuit ?',
    faqPrivate: 'Ce que je partage reste privé ?',
    faqAccount: 'Faut-il créer un compte ?',
    faqAi: 'C’est quoi Hope AI ?',
    faqPray: 'Quelqu’un peut prier pour moi ?',
    faqFaith: 'HopeBegins est chrétien ?',
    faqTherapy: 'C’est une thérapie ?',
    friend: 'Quelqu’un de proche va mal',
    faqGive: 'Comment aider ou donner ?',
    faqDailyHope: 'C’est quoi Daily Hope ?',
    faqPlan: 'C’est quoi le plan gratuit ?',
    faqCheckIn: 'C’est quoi le bilan du jour ?',
    faqTour: 'Qu’est-ce qu’il y a d’autre ?',
    faqLanguages: 'Quelles langues ?',
  },
  cards: {
    anxietyPage: {
      title: 'Calmer ton anxiété en 2 minutes',
      note: 'Respiration lente, 5-4-3-2-1 et un petit jeu',
    },
    panicPage: {
      title: 'Une crise d’angoisse ?',
      note: 'Que faire maintenant, étape par étape',
    },
    anxietyVerses: {
      title: 'Versets bibliques contre l’anxiété',
      note: 'Des paroles à garder quand tu t’inquiètes',
    },
    depressedPage: {
      title: 'Quand tu déprimes',
      note: 'Un petit pas, quelqu’un à qui écrire, et quand demander de l’aide',
    },
    downVerses: {
      title: 'Versets bibliques quand on est triste',
      note: 'Du réconfort dans la Bible pour les jours lourds',
    },
    tiredPage: {
      title: 'Marre de tout',
      note: 'Une petite chose et une respiration lente',
    },
    alonePage: {
      title: 'Personne à qui parler',
      note: 'Un message à envoyer à quelqu’un aujourd’hui',
    },
    sleepPage: {
      title: 'Je n’arrive pas à dormir, je pense trop',
      note: 'Une note pour tes soucis et une respiration lente avant de dormir',
    },
    burnoutPage: {
      title: 'Burn-out',
      note: 'Les signes, une respiration lente et un petit pas',
    },
    lostPage: {
      title: 'Je ne sais plus où j’en suis',
      note: 'Un petit pas et quelqu’un à qui écrire',
    },
    getStarted: {
      title: 'Commencer ici',
      note: 'Une parole pour toi, une prière guidée et la suite',
    },
    tools: {
      title: 'Outils pour te calmer',
      note: 'Respiration, 5-4-3-2-1, tri des pensées, temps pour les soucis et plus',
    },
    plan: {
      title: 'Ton plan gratuit',
      note: '9 questions rapides, puis de petits pas chaque jour',
    },
    checkIn: {
      title: 'Bilan du jour',
      note: '20 secondes par jour pour remarquer ce que tu ressens',
    },
    prayers: {
      title: 'Envoyer une demande de prière',
      note: 'Un Hope Carrier priera pour toi',
    },
    dailyHope: {
      title: 'Daily Hope',
      note: 'Un court e-mail encourageant chaque jour pendant 21 jours',
    },
    hopecasts: {
      title: 'HopeCasts',
      note: 'De courts messages d’espoir à écouter, en anglais',
    },
    devotions: { title: 'Devotions', note: 'Un peu de Bible chaque jour' },
    stories: {
      title: 'Histoires d’espoir',
      note: 'De vraies histoires de périodes difficiles',
    },
    games: {
      title: 'Jeux',
      note: 'De petits jeux pour laisser ta tête souffler',
    },
    fliptalk: {
      title: 'FlipTalk',
      note: 'Des cartes chrétiennes pour des conversations plus profondes',
    },
    friendGuide: {
      title: 'Que dire à un ami en dépression',
      note: 'Les mots qui aident et ceux à éviter',
    },
    give: {
      title: 'Faire un don',
      note: 'Aide HopeBegins à rester gratuit',
    },
    volunteer: {
      title: 'Devenir Hope Carrier',
      note: 'Donner de ton temps pour prier pour les autres',
    },
    approach: {
      title: 'Notre approche',
      note: 'Pourquoi HopeBegins existe et comment il aide',
    },
    privacy: {
      title: 'Confidentialité',
      note: 'Ce que nous gardons et ce qui reste sur ton téléphone',
    },
    help: {
      title: 'Lignes d’écoute gratuites',
      note: 'Lignes de crise et d’écoute dans ton pays',
    },
    safetyPlan: {
      title: 'Fais ton plan de sécurité',
      note: 'Six étapes pour les moments difficiles, gardées sur ton téléphone',
    },
  },
  steps: {
    calm: {
      when: 'Tout de suite',
      text: 'Calme ton corps avec une respiration lente ou le 5-4-3-2-1',
    },
    panicGuide: {
      when: 'Si une crise d’angoisse arrive',
      text: 'Suis le guide étape par étape en cas de crise d’angoisse',
    },
    thoughtCheck: {
      when: 'Quand une pensée ne te lâche pas',
      text: 'Essaie « Vérifier une pensée » dans les outils',
    },
    worryTime: {
      when: 'Chaque soir',
      text: 'Donne 15 minutes à tes soucis avec le quart d’heure des soucis, puis mets-les de côté',
    },
    worryNote: {
      when: 'Au coucher',
      text: 'Note tes soucis sur papier pour que ta tête puisse se reposer',
    },
    oneThing: {
      when: 'Aujourd’hui',
      text: 'Choisis une petite chose que tu peux finir en 10 minutes',
    },
    breatheTired: {
      when: 'Quand tu n’as plus d’énergie',
      text: 'Deux minutes de respiration lente, puis une petite chose',
    },
    messageOne: {
      when: 'Aujourd’hui',
      text: 'Envoie un message à une personne de confiance',
    },
    plan: {
      when: 'Cette semaine',
      text: 'Fais ton plan gratuit : 9 questions rapides, puis de petits pas chaque jour',
    },
    checkIn: {
      when: 'Chaque jour',
      text: 'Un bilan de 20 secondes pour remarquer ce que tu ressens',
    },
    dailyHope: {
      when: 'Chaque matin',
      text: 'Un court e-mail d’espoir, chaque jour pendant 21 jours',
    },
    anxietyVerses: {
      when: 'Quand tu as besoin de mots',
      text: 'Des versets bibliques pour les moments d’anxiété',
    },
    downVerses: {
      when: 'Quand tu as besoin de réconfort',
      text: 'Des versets bibliques pour les jours lourds',
    },
    prayer: {
      when: 'À tout moment',
      text: 'Demande à un Hope Carrier de prier pour toi',
    },
    person: {
      when: 'Quand c’est lourd',
      text: 'Appelle une ligne d’écoute gratuite de ton pays',
    },
    hopecasts: {
      when: 'Quand lire, c’est trop',
      text: 'Écoute un court message d’espoir, en anglais',
    },
    devotions: {
      when: 'Chaque jour',
      text: 'Lis une courte méditation de la Bible',
    },
    burnout: {
      when: 'Cette semaine',
      text: 'Découvre les signes du burn-out et comment récupérer',
    },
    lostPage: { when: 'Aujourd’hui', text: 'Trouve ton prochain pas' },
    depressedPage: {
      when: 'Aujourd’hui',
      text: 'Découvre les signes de la dépression et quand demander de l’aide',
    },
    games: {
      when: 'Quand ta tête a besoin d’une pause',
      text: 'Joue à un jeu de 2 minutes',
    },
    getStarted: {
      when: 'Tout de suite',
      text: 'Une parole pour toi, une prière guidée et la suite',
    },
    helplines: {
      when: 'Aujourd’hui',
      text: 'Enregistre les lignes d’écoute gratuites de ton pays',
    },
    fliptalk: {
      when: 'Cette semaine',
      text: 'Ouvre-toi à quelqu’un avec les cartes de conversation FlipTalk',
    },
    friendGuide: {
      when: 'Pour cette personne',
      text: 'Que dire à quelqu’un de proche qui va mal',
    },
  },
  stories: {
    overthinking: 'Ruminer la nuit, et ce qui a aidé',
    panic: 'Une première crise d’angoisse, et ce qui a aidé',
    farFromHome: 'Travailler à l’étranger, loin de sa famille',
    newCity: 'La solitude dans une nouvelle ville',
    failedExam: 'Échouer à un concours et se relever',
    thesis: 'Projet de fin d’études, stress et épuisement',
    lostJob: 'Perdre son emploi et trouver la suite',
    nightShift: 'L’épuisement d’un travail de nuit',
    breadwinner: 'L’aîné qui porte toute la famille',
    breakup: 'Se remettre d’une rupture',
    grief: 'Le deuil d’une grand-mère',
    noMotivation: 'Quand on n’a plus envie de rien',
    comparing: 'Arrêter de se comparer sur les réseaux sociaux',
    debt: 'Les dettes, le stress et les nuits blanches',
    godFar: 'Quand Dieu semble loin',
    prayWords: 'Prier quand on ne trouve pas les mots',
    givingUp: 'Quand on a envie de tout abandonner',
    startOver: 'Repartir de zéro dans la vie',
    socialAnxiety: 'L’anxiété sociale, un petit pas à la fois',
  },
};
