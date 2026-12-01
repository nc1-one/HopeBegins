import type { GuideCopy } from './types';

export const fr: GuideCopy = {
  ui: {
    launcher: 'Hope',
    launcherLabel: 'Parler avec Hope, le guide de HopeBegins',
    title: 'Hope',
    subtitle: 'Ton guide sur HopeBegins',
    close: 'Fermer',
    restart: 'Recommencer',
    inputLabel: 'Écrire quelques mots à Hope',
    placeholder: 'Ou écris quelques mots',
    send: 'Envoyer',
    typing: 'Hope écrit',
    you: 'Toi',
    hope: 'Hope',
    stays: 'Ce que tu écris reste sur cet appareil.',
    handoffButton: 'En parler avec Hope AI',
    handoffNote:
      'Hope AI est un chat IA sur Bonfire, un service séparé. Il t’écoute à toute heure, mais il ne remplace pas un thérapeute et ne peut pas t’aider en cas d’urgence.',
    personButton: 'Voir les lignes gratuites de ton pays',
    personNote: 'De vraies personnes à l’écoute, là où tu vis.',
    crisisTitle: 'Des lignes gratuites à appeler maintenant',
    bible: 'Louis Segond (1910)',
    prayerTitle: 'Une courte prière',
    prayer:
      'Seigneur, tu sais ce que je porte aujourd’hui. Donne-moi ta paix et montre-moi un petit pas pour la suite. Merci d’être toujours près de moi. Au nom de Jésus, amen.',
  },
  nodes: {
    hello: [
      'Coucou, ici Hope, le guide de HopeBegins. Je suis un petit robot d’aide tout simple.',
      'Comment te sens-tu aujourd’hui ?',
    ],
    greet: [
      'Bonjour. Ça me fait plaisir que tu passes.',
      'Comment te sens-tu aujourd’hui ?',
    ],
    feelings: ['Comment te sens-tu en ce moment ?'],
    moreFeelings: [
      'En voici quelques autres. Choisis celui qui se rapproche le plus de ce que tu ressens.',
    ],
    checkBack: ['Te revoilà. Comment te sens-tu maintenant ?'],
    better: [
      'Ça me fait plaisir. Les petits pas finissent par compter.',
      'Faire ton bilan chaque jour t’aide à voir ce qui te fait du bien :',
    ],
    anxious: [
      'L’anxiété peut serrer la poitrine et faire tourner les pensées à toute vitesse. Respirer lentement dit à ton corps qu’il peut se poser.',
      'Voici ce qui peut t’aider dans les deux prochaines minutes :',
    ],
    low: [
      'Ça me fait de la peine que tu n’aies pas le moral. Les journées lourdes sont bien réelles, et tu peux les traverser un petit pas à la fois.',
      'Tu peux commencer ici :',
    ],
    tired: [
      'Quand tout te fatigue, ton corps et ton cœur s’usent. Te reposer, c’est déjà un pas.',
      'Quelques façons douces de commencer :',
    ],
    alone: [
      'Se sentir seul fait mal. Merci de me l’avoir dit.',
      'Une vraie personne peut t’écouter, et un Hope Carrier peut prier pour toi.',
    ],
    sleep: [
      'Quand ta tête ne s’arrête pas la nuit, écrire ton souci peut t’aider à le poser jusqu’au matin.',
      'Essaie l’une de ces pistes :',
    ],
    stressed: [
      'Quand tout s’accumule, ça aide de choisir une seule chose et de laisser le reste attendre.',
      'Voici de quoi t’aider à y voir plus clair :',
    ],
    lost: [
      'Se sentir perdu, c’est dur, et beaucoup de gens passent par là. Tu peux trouver le prochain pas sans voir toute la route.',
      'Commence ici :',
    ],
    angry: [
      'La colère arrive souvent quand quelque chose compte pour toi ou te semble injuste.',
      'Laisse d’abord ton corps se calmer une minute. Ensuite, tu pourras décider quoi en faire :',
    ],
    unsure: [
      'Ce qu’on ressent est parfois difficile à nommer. Le bilan du jour t’aide à trouver le mot en 20 secondes.',
      'Ou choisis ce qui s’en rapproche le plus :',
    ],
    okay: [
      'Ça me fait plaisir de l’entendre.',
      'Voici de bonnes façons de garder tes journées stables :',
    ],
    hopeless: [
      'Merci vraiment de me l’avoir dit. Quand l’espoir semble parti, personne ne devrait porter ça seul.',
      'Est-ce que je peux te poser une question directe ? Est-ce que tu penses à mettre fin à ta vie ?',
    ],
    hopelessSafe: [
      'Ça me rassure que tu sois en sécurité en ce moment.',
      'Quand tout pèse lourd, un petit pas suffit pour aujourd’hui. Voici ce qui peut aider :',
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
    work: [
      'La pression des études ou du travail peut vite s’accumuler. Un petit pas à la fois rend tout ça plus léger.',
      'Voici ce qui peut aider :',
    ],
    family: [
      'La famille peut apporter le plus d’amour et aussi le plus de blessures.',
      'Ça vaut la peine d’en parler avec quelqu’un. Tu peux aussi demander à un Hope Carrier de prier pour ta famille :',
    ],
    heart: [
      'Un cœur brisé peut faire mal dans tout le corps. Prends le temps de faire le deuil de ce que tu espérais.',
      'D’autres sont passés par là aussi :',
    ],
    money: [
      'Les soucis d’argent peuvent empêcher de dormir. Écrire ce que tu dois et un prochain pas peut alléger le poids.',
      'Voici ce qui peut aider :',
    ],
    health: [
      'Les inquiétudes pour ta santé sont réelles et lourdes. Pour tout ce qui touche ton corps, un médecin ou un centre de santé est le bon endroit pour demander.',
      'Pour l’inquiétude elle-même, essaie ceci :',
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
      'En parler peut aider. Je suis un guide tout simple, alors pour ça je te passe à Hope AI.',
      'Hope AI est un chat IA qui peut t’écouter et parler avec toi, à toute heure :',
    ],
    sharing: [
      'Merci de m’avoir confié ça. On dirait que tu portes beaucoup.',
      'Je suis un guide tout simple, je ne peux pas tenir une longue conversation. Hope AI peut t’écouter et en parler avec toi, à toute heure :',
    ],
    person: [
      'Nos e-coachs parlent anglais et filipino. Pour toi, le plus simple pour parler à une vraie personne, c’est une ligne gratuite de ton pays :',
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
      'Je suis Hope, un guide tout simple. Je t’aide à t’orienter et je te montre ce qui peut aider.',
      'Hope AI, c’est autre chose : un chat IA pour des échanges plus longs, à toute heure. Il ne remplace pas un thérapeute et ne peut pas t’aider en cas d’urgence. Pour parler à une vraie personne, il y a les lignes gratuites de ton pays.',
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
      'Je suis un guide tout simple, je n’ai pas bien compris.',
      'Tu peux choisir ce que tu ressens, poser une question, ou en parler avec Hope AI.',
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
    hopeless: 'Je n’ai plus d’espoir',
    hopelessSafe: 'Non, mais tout est lourd',
    'hopelessSafe:safe': 'Je suis en sécurité pour l’instant',
    'crisis:yes': 'Oui',
    helpNow: 'J’ai besoin d’aide maintenant',
    'helpNow:skip': 'Je préfère ne pas répondre',
    danger: 'Quelqu’un me fait du mal',
    why: 'Dire à Hope ce qu’il y a derrière',
    work: 'Les études ou le travail',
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
    faq: 'J’ai une question',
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
  },
};
