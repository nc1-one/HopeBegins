import type { LangPack } from '../words';

/** “3 cartes”, “1 carte”: French puts 0 and 1 in the singular. */
const cartes = (n: number) => `${n} carte${n > 1 ? 's' : ''}`;

/**
 * FlipTalk in French (France first). Same shape as ./en.ts.
 *
 * Rules from docs/translation-guide.md: tu, warm and spoken, nothing that
 * depends on the reader's gender, no dashes, French spacing (U+00A0 before
 * high punctuation and inside guillemets). Bible cards put the passage in
 * our own words, with Louis Segond book names (Ésaïe).
 */
export const fr: LangPack = {
  ui: {
    title: 'FlipTalk.',
    subtitle:
      'Des cartes pour parler vraiment de la vie et de la foi. Choisis un paquet, retourne une carte et indique ce que tu as ressenti.',
    pickDeck: 'Choisis un paquet',
    decks: {
      all: {
        name: 'Tous à table',
        text: 'Entre amis, en famille ou en groupe de maison.',
      },
      couples: {
        name: 'Tête-à-tête',
        text: 'Pour les couples, mariés ou non.',
      },
      singles: {
        name: 'Métro, boulot, cœur',
        text: 'Pour les jeunes actifs célibataires.',
      },
      youth: {
        name: 'Sans filtre',
        text: 'Pour les jeunes, du collège à la fac.',
      },
    },
    cardCount: (n) => cartes(n),
    who: 'Qui joue ?',
    group: 'En groupe',
    solo: 'Juste moi',
    soloHint: 'Réfléchis à chaque carte, ou parles-en à Dieu.',
    forTwo: 'Se joue à deux',
    resume: (deck, n, total) =>
      `Reprendre « ${deck} », carte ${n} sur ${total}`,
    howTitle: 'Comment jouer',
    how: [
      'Choisis un paquet. Lis la carte à voix haute et réponds.',
      'Touche un visage pour dire ce que la carte t’a fait ressentir. Tu peux passer quand tu veux, sans te justifier.',
      'À la fin, découvre ton ressenti sur le paquet, carte par carte.',
    ],
    rounds: { 1: 'Brise-glace', 2: 'On creuse', 3: 'À cœur ouvert' },
    kinds: {
      quick: 'Tu préfères',
      do: 'Action',
      word: 'Dans la Bible',
      pray: 'Prière',
    },
    couplesTip:
      'Une personne lit la carte à l’autre, puis vous inversez les rôles.',
    feelAsk: 'Cette carte t’a fait quel effet ?',
    feelings: {
      1: 'Lourd',
      2: 'Mal à l’aise',
      3: 'Ça va',
      4: 'Bien',
      5: 'J’ai adoré',
    },
    pass: 'Passer',
    back: 'Carte précédente',
    progress: (i, n) => `${i} sur ${n}`,
    roundDone: (name) => `Manche « ${name} » terminée`,
    upNext: (name) => `Manche suivante : ${name}`,
    keepGoing: 'Continuer',
    endNow: 'Arrêter ici et voir ton récap',
    change: 'Choisir un autre paquet',
    note: 'Tu peux passer quand tu veux, sans te justifier. Si quelque chose de lourd est partagé, écoute d’abord.',
    soloNote:
      'Passe une carte quand tu veux. Si quelque chose de lourd remonte, parles-en à quelqu’un aujourd’hui.',
    youthNote:
      'Tu peux passer quand tu veux. Si quelqu’un partage quelque chose qui t’inquiète, parles-en à un responsable du groupe de jeunes ou à un adulte de confiance.',
    help: 'Trouver de l’aide gratuite',
    shareTitle: 'Vous jouez en visio ?',
    shareText:
      'Envoie ce lien. Tout le monde a les mêmes cartes dans le même ordre.',
    share: 'Partager ce paquet',
    copied: 'Lien copié',
    sharedNote:
      'Le même paquet que tes amis. Passez à la carte suivante ensemble.',
    recapTitle: 'Ton ressenti sur ce paquet',
    recapCount: (felt, passed) =>
      passed
        ? `Tu as donné ton ressenti sur ${cartes(felt)} et tu en as passé ${passed}.`
        : `Tu as donné ton ressenti sur ${cartes(felt)}.`,
    private: 'Il n’y a que toi qui vois ça. Ça reste sur ce téléphone.',
    chartTitle: 'Carte par carte',
    chartHint: 'Plus le point est haut, plus la carte t’a fait du bien.',
    chartPoint: (n, feeling) => `Carte ${n} : ${feeling}`,
    everyCard: 'Toutes les cartes',
    mostLabel: 'Le plus souvent',
    bestLabel: 'La plus agréable',
    hardestLabel: 'La plus lourde',
    roundsTitle: 'Par manche',
    noneFelt: 'Tu as passé toutes les cartes cette fois. Rejoue quand tu veux.',
    readings: {
      bright: {
        title: 'Ça a fait du bien.',
        text: 'Parler vrai, ça rapproche. Garde l’élan : prévois la prochaine partie avant d’oublier.',
      },
      rising: {
        title: 'C’était de mieux en mieux.',
        text: 'Les cartes plus personnelles sont mieux passées que les premières. Quand on nous écoute vraiment, on s’ouvre.',
      },
      mixed: {
        title: 'Des cartes faciles, d’autres plus dures.',
        text: 'C’est ça, une conversation honnête. Souvent, c’est avec les cartes difficiles qu’on se rapproche.',
      },
      heavy: {
        title: 'Certaines cartes étaient lourdes.',
        text: 'Prends soin de toi, avec douceur. Le Psaume 34 dit que le Seigneur reste tout près des cœurs brisés. Si quelque chose te pèse encore, parles-en à quelqu’un aujourd’hui.',
      },
    },
    closeTitle: 'Avant de partir',
    invite: 'Jésus accueille tout le monde, n’importe quel jour de la semaine.',
    inviteText:
      'Si tu veux commencer avec lui, ou revenir vers lui, tu peux prier ceci, à voix haute ou en silence :',
    prayer:
      'Jésus, merci de m’aimer. Je veux te connaître et te suivre. Pardonne-moi, et conduis ma vie, aujourd’hui et chaque jour. Amen.',
    askPrayer: 'Demander qu’on prie pour toi',
    askPrayerText: 'Un Hope Carrier priera pour toi.',
    again: 'Rejouer ce paquet',
    otherDeck: 'Choisir un autre paquet',
    save: 'Enregistrer ou imprimer',
  },

  cards: {
    // All In (Tous à table), round 1: warm up.
    'a1-home-food':
      'Quel plat a pour toi le goût de la maison, et qui le cuisine le mieux ?',
    'a1-weather':
      'Si ta semaine était un bulletin météo, il annoncerait quoi ?',
    'a1-entrance-song':
      'Quelle chanson devrait passer chaque fois que tu entres dans une pièce ?',
    'a1-smile': 'Quelle petite chose t’a fait sourire cette semaine ?',
    'a1-kid-dream':
      'Enfant, tu rêvais de faire quoi plus tard ? Et aujourd’hui, tu en es loin ?',
    'a1-bible-dinner':
      'Quel personnage de la Bible inviterais-tu à dîner ? Qu’est-ce que tu lui demanderais ?',
    'a1-surprise-skill':
      'Tu as quel talent caché qui étonnerait tout le monde ici ?',
    'a1-best-today': 'Quel a été le meilleur moment de ta journée ?',
    'a1-tradition':
      'Quelle tradition de famille tu ne lâcherais pour rien au monde ?',
    'a1-replay-day':
      'Si tu pouvais revivre une journée de ta vie, laquelle choisirais-tu ?',
    'a1-look-forward': 'Qu’est-ce que tu attends avec impatience ce mois-ci ?',
    'a1-sunrise':
      'Tu préfères le lever du soleil sur la plage ou les lumières de la ville la nuit ?',
    'a1-roadtrip':
      'Tu préfères un road trip entre amis ou un week-end tranquille à la maison ?',
    'a1-car-worship':
      'Tu préfères les chants de louange à fond dans la voiture ou tout doucement dans ta chambre ?',
    'a1-future-past':
      'Tu préfères connaître ton avenir ou changer ton passé ? Explique ton choix.',
    'a1-appreciate':
      'À tour de rôle : dis une chose que tu apprécies chez la personne à ta gauche.',
    // All In (Tous à table), round 2: go deeper.
    'a2-faith-shaper':
      'Qui a le plus marqué ta foi ? Qu’est-ce que cette personne a fait ?',
    'a2-hard-lesson': 'Quelle leçon as-tu apprise à tes dépens ?',
    'a2-yourself': 'Quand est-ce que tu te sens le plus toi-même ?',
    'a2-wrong-about': 'Sur quoi les gens se trompent souvent à ton sujet ?',
    'a2-answered':
      'Quand Dieu a-t-il répondu à une de tes prières d’une façon que tu n’attendais pas ?',
    'a2-outgrown-fear':
      'Quelle peur as-tu laissée derrière toi ? Comment ça s’est fait ?',
    'a2-more-time': 'Tu aimerais avoir plus de temps pour quoi ?',
    'a2-rested':
      'C’était quand, la dernière fois que tu as vraiment pu te reposer ? Qu’est-ce qui a aidé ?',
    'a2-stuck':
      'Dans quel domaine de ta vie tu as l’impression de faire du surplace en ce moment ?',
    'a2-wonder': 'Quelle question sur Dieu ou la foi te travaille encore ?',
    'a2-2am':
      'Qui appellerais-tu à 2 h du matin ? Qu’est-ce qui fait que c’est cette personne-là ?',
    'a2-quiet-pride':
      'Quelle est ta petite fierté secrète, celle dont tu parles rarement ?',
    'a2-good-friend': 'Pour toi, c’est quoi, une vraie amitié ?',
    'a2-word-rest':
      'Dans Matthieu 11:28, Jésus invite toutes les personnes épuisées, qui en portent trop, à venir à lui pour trouver le repos. Qu’est-ce qui te pèse ces temps-ci ?',
    'a2-word-iron':
      'Proverbes 27:17 dit qu’on s’aiguise entre amis, comme le fer aiguise le fer. Qui te tire vers le haut, toi ?',
    'a2-difference':
      'Choisis quelqu’un ici et raconte-lui un geste de sa part qui a compté pour toi, même tout petit.',
    'a2-thankful':
      'Tout le monde : cite une chose pour laquelle tu dis merci aujourd’hui. Pas le droit de répéter.',
    'a2-see-god':
      'Choisis quelqu’un ici et dis-lui : « Je vois Dieu en toi quand… » Termine la phrase.',
    // All In (Tous à table), round 3: heart to heart.
    'a3-carrying':
      'Qu’est-ce que tu portes en ce moment que la plupart des gens ignorent ? Partage seulement ce qui te semble juste.',
    'a3-close-god':
      'À quel moment Dieu t’a semblé le plus proche ? Qu’est-ce qui se passait dans ta vie ?',
    'a3-far-god':
      'À quel moment Dieu t’a semblé loin ? Qu’est-ce qui t’a permis de revenir vers lui ?',
    'a3-not-in-room':
      'Qu’est-ce que tu aimerais que les gens disent de toi quand tu n’es pas là ?',
    'a3-accept':
      'Quelle partie de ton histoire tu apprends encore à accepter ?',
    'a3-cannot-fail':
      'Qu’est-ce que tu tenterais si tu savais que tu ne pouvais pas échouer ?',
    'a3-forgive':
      'Y a-t-il quelqu’un à qui tu as besoin de pardonner, ou à qui demander pardon ? Pas besoin de donner de nom.',
    'a3-grow': 'En quoi aimerais-tu grandir cette année ?',
    'a3-hope': 'Pour toi, en ce moment, l’espoir, ça ressemble à quoi ?',
    'a3-support': 'Comment le groupe peut-il te soutenir ce mois-ci ?',
    'a3-word-love':
      'Romains 8:38-39 dit que rien, absolument rien, ne peut nous couper de l’amour de Dieu. Dans quel domaine de ta vie as-tu besoin de l’entendre aujourd’hui ?',
    'a3-word-mercy':
      'Lamentations 3:22-23 dit que la tendresse de Dieu est toute neuve chaque matin. À quoi ressemblerait un nouveau départ pour toi ?',
    'a3-strengths':
      'À tour de rôle, cite un point fort que tu vois chez chaque personne du groupe.',
    'a3-remember':
      'Tout le monde : partage une chose de ce soir que tu veux retenir.',
    'a3-pray-right':
      'Prie pour la personne à ta droite. Demande-lui d’abord pour quoi elle aimerait que tu pries.',
    'a3-pray-close':
      'Terminez par la prière : une personne remercie Dieu pour tout le monde ici, prénom par prénom.',

    // Just Us (Tête-à-tête), round 1: warm up.
    'c1-first-impression':
      'Quelle a été ta toute première impression de moi ? Sois honnête.',
    'c1-fav-memory': 'Quel est ton souvenir préféré de nous deux, jusqu’ici ?',
    'c1-little-habit': 'Quelle petite habitude chez moi tu adores en secret ?',
    'c1-dream-date':
      'Si l’argent n’était pas un souci, tu m’emmènerais où pour le rendez-vous en amoureux idéal ?',
    'c1-our-song': 'Quelle chanson te fait penser à nous ?',
    'c1-try-together': 'Qu’est-ce que tu as toujours rêvé d’essayer à deux ?',
    'c1-laugh': 'C’était quand, notre plus gros fou rire ensemble ?',
    'c1-lazy-day':
      'Quelle est ta façon préférée de passer une journée à ne rien faire avec moi ?',
    'c1-knew': 'À quel moment tu as compris que je te plaisais ?',
    'c1-cook':
      'Qu’est-ce qu’on devrait cuisiner à deux, et qui dirige les opérations ?',
    'c1-book-title':
      'Si quelqu’un écrivait un livre sur nous, quel en serait le titre ?',
    'c1-dinner-out':
      'Tu préfères un petit dîner à deux ou une grande soirée entre amis ?',
    'c1-plan-trip':
      'Tu préfères organiser nos vacances dans les moindres détails ou improviser une fois sur place ?',
    'c1-notes-gifts':
      'Tu préfères un petit mot doux ou un cadeau surprise ? Qu’est-ce qui te touche le plus ?',
    'c1-talk-cool':
      'Quand ça coince entre nous, tu préfères en parler tout de suite ou laisser d’abord retomber la pression ?',
    'c1-eyes':
      'Regardez-vous dans les yeux pendant 30 secondes, sans parler. Puis dites-vous ce que vous avez ressenti.',
    // Just Us (Tête-à-tête), round 2: go deeper.
    'c2-loved': 'Quand est-ce que tu sens le plus que je t’aime ?',
    'c2-safe':
      'Qu’est-ce que je fais qui t’aide à te sentir en sécurité avec moi ?',
    'c2-family-keep':
      'Qu’est-ce que tu aimerais qu’on garde de la famille dans laquelle tu as grandi ? Et qu’est-ce que tu aimerais qu’on fasse autrement ?',
    'c2-hidden-stress':
      'Qu’est-ce qui te stresse et que je ne remarque peut-être pas ?',
    'c2-hard-day':
      'Comment je peux mieux te soutenir quand tu passes une sale journée ?',
    'c2-dream': 'De quel rêve tu ne m’as pas encore beaucoup parlé ?',
    'c2-heard':
      'Quand on n’est pas d’accord, qu’est-ce qui te donne l’impression que je t’écoute vraiment ?',
    'c2-learned-love': 'Qu’est-ce que tu as appris sur l’amour grâce à moi ?',
    'c2-god-working': 'Où vois-tu Dieu à l’œuvre dans notre couple ?',
    'c2-good-week': 'Pour toi, à quoi ressemble une bonne semaine à deux ?',
    'c2-unsaid':
      'Est-ce qu’il y a quelque chose que tu voulais me dire sans savoir comment ?',
    'c2-excited': 'Qu’est-ce qui te réjouit le plus dans notre avenir ?',
    'c2-pray-more': 'Comment on pourrait prier ensemble plus souvent ?',
    'c2-word-patient':
      '1 Corinthiens 13 dit que l’amour sait patienter et qu’il est bienveillant. Dans quel aspect de cet amour-là tu aimerais grandir ?',
    'c2-word-cord':
      'Ecclésiaste 4:12 dit qu’une corde tressée avec trois brins est difficile à casser. Ce mois-ci, ça ressemblerait à quoi de garder Dieu au centre de notre couple ?',
    'c2-three-things':
      'À tour de rôle, dites-vous trois choses que vous avez appréciées cette semaine.',
    'c2-thank-god':
      'Prenez-vous la main et, à tour de rôle, remerciez Dieu pour une chose que vous aimez chez l’autre.',
    'c2-feel-close':
      'À tour de rôle, terminez cette phrase : « Je me sens proche de toi quand… »',
    // Just Us (Tête-à-tête), round 3: heart to heart.
    'c3-future-fear':
      'Quelle peur as-tu pour notre avenir ? Je vais t’écouter sans chercher à tout régler.',
    'c3-hurt':
      'Est-ce qu’il y a quelque chose entre nous qui te fait encore mal ? Partage seulement ce que tu te sens capable de dire.',
    'c3-helped-grow': 'En quoi est-ce que je t’ai fait grandir ?',
    'c3-love-better': 'Comment je peux mieux t’aimer ce mois-ci ?',
    'c3-alone':
      'À quel moment as-tu ressenti de la solitude dans notre couple ? Qu’est-ce qui aurait pu t’aider ?',
    'c3-home-feel':
      'Qu’est-ce que tu aimerais que les gens ressentent en venant chez nous ?',
    'c3-see-jesus':
      'Qu’est-ce que tu aimerais que les gens voient de Jésus en nous regardant ?',
    'c3-promise': 'Quelle promesse aimerais-tu me faire aujourd’hui ?',
    'c3-grace':
      'Sur quoi as-tu besoin d’un peu plus de grâce de ma part en ce moment ?',
    'c3-understand':
      'Quelle partie de ton histoire aimerais-tu que je comprenne mieux ?',
    'c3-word-gentle':
      'Éphésiens 4:2 nous appelle à vivre avec humilité, douceur et patience, et à nous accepter avec amour, défauts compris. Sur quoi avons-nous besoin de plus de patience entre nous ?',
    'c3-word-forgive':
      'Colossiens 3:13 nous demande de nous pardonner mutuellement, comme le Seigneur nous a pardonné. Y a-t-il quelque chose qu’on a besoin de lâcher ensemble ?',
    'c3-sorry-thanks':
      'À tour de rôle : demandez pardon pour une petite chose, puis dites merci pour une grande.',
    'c3-remember':
      'Partage une chose de ces cartes dont tu veux qu’on se souvienne.',
    'c3-pray-each':
      'À tour de rôle, priez à voix haute pour l’autre. Faites court, et du fond du cœur.',
    'c3-pray-close':
      'Pour terminer ensemble : prenez-vous la main et remerciez Dieu pour l’autre, une phrase par personne.',

    // Hustle & Heart (Métro, boulot, cœur), round 1: warm up.
    's1-monday': 'Ton lundi matin type, ça ressemble à quoi ?',
    's1-first-job':
      'Quel a été ton premier job, et qu’est-ce qu’il t’a appris ?',
    's1-comfort-food': 'Quel est ton plat réconfort après une longue journée ?',
    's1-best-advice':
      'Quel est le meilleur conseil qu’un manager ou un mentor t’a donné ?',
    's1-friday': 'Comment tu décompresses le vendredi soir ?',
    's1-adult-skill':
      'Qu’est-ce que tu as appris à faire une fois adulte, et qui te donne une vraie fierté ?',
    's1-weird-job':
      'Quel est le job le plus bizarre que tu as fait, ou dont tu as entendu parler ?',
    's1-any-job':
      'Si tu pouvais faire n’importe quel métier pendant une journée, ce serait lequel ?',
    's1-small-win': 'Quelle a été ta petite victoire de la semaine ?',
    's1-live-abroad': 'Dans quelle ville tu adorerais vivre pendant un an ?',
    's1-bucket': 'Qu’est-ce qu’il y a sur ta bucket list cette année ?',
    's1-home-cafe': 'Tu préfères télétravailler chez toi ou dans un café ?',
    's1-bird-owl':
      'Tu es plutôt du matin ou du soir ? Et ton boulot, il est d’accord ?',
    's1-promotion':
      'Tu préfères une grosse promotion dans une nouvelle ville ou le même poste près des gens que tu aimes ?',
    's1-travel': 'Tu préfères partir en solo ou en groupe ?',
    's1-compliment':
      'À tour de rôle, fais un compliment à la personne à ta gauche sur autre chose que son travail.',
    // Hustle & Heart (Métro, boulot, cœur), round 2: go deeper.
    's2-worth':
      'Les jours où ça se passe mal au travail, où trouves-tu ta valeur ?',
    's2-success':
      'Pour toi, réussir, ça ressemble à quoi, en dehors de l’argent ?',
    's2-single':
      'Le plus dur quand on est célibataire, en ce moment, c’est quoi ? Et le meilleur ?',
    's2-lonely': 'Qu’est-ce que tu fais quand la solitude débarque ?',
    's2-pressure':
      'Quelle pression ressens-tu de la part de ta famille ou de tes amis sur tes choix de vie ?',
    's2-burnout':
      'C’était quand, la dernière fois que tu étais à bout ? Qu’est-ce qui t’a permis de te relever ?',
    's2-god-work': 'Où vois-tu Dieu dans ton travail de tous les jours ?',
    's2-rest': 'Honnêtement, le repos, il a quelle place dans ta semaine ?',
    's2-advice':
      'Vers qui tu te tournes pour un conseil sur les grandes décisions de ta vie ?',
    's2-no-money':
      'Qu’est-ce que tu ferais de ta vie si l’argent n’était pas un souci ?',
    's2-friendships':
      'Comment aimerais-tu grandir dans tes amitiés cette année ?',
    's2-hope-relationship':
      'Qu’est-ce que tu espères d’une future relation amoureuse, si tu en veux une ?',
    's2-habit': 'Quelle habitude essaies-tu de prendre ou de perdre ?',
    's2-word-work':
      'Colossiens 3:23 dit de mettre tout son cœur dans ce qu’on fait, comme si on travaillait pour le Seigneur. Qu’est-ce que ça pourrait changer dans une journée de boulot ordinaire ?',
    's2-word-plans':
      'Jérémie 29:11 dit que Dieu a de bons projets pour son peuple, pleins d’espoir et d’avenir. Quelle part de ton avenir as-tu besoin de lui confier ?',
    's2-helps':
      'Tout le monde : partage une façon dont ton travail aide quelqu’un.',
    's2-proud':
      'Partage ta plus belle fierté de l’année. Tout le monde applaudit.',
    's2-great-friend':
      'Choisis quelqu’un ici et dis-lui ce qui rend son amitié si précieuse.',
    // Hustle & Heart (Métro, boulot, cœur), round 3: heart to heart.
    's3-on-hold':
      'Quel rêve as-tu mis de côté ? Qu’est-ce qu’il faudrait pour t’y remettre ?',
    's3-title': 'À quel moment as-tu tendance à te définir par ton poste ?',
    's3-season':
      'Qu’est-ce que tu aimerais que les gens comprennent de la saison de vie que tu traverses ?',
    's3-peace': 'Quand est-ce que tu te sens le plus en paix avec Dieu ?',
    's3-give-fear': 'Quelle peur de l’avenir aimerais-tu remettre à Dieu ?',
    's3-family-far':
      'Qui a été une famille pour toi quand la tienne était loin ?',
    's3-say-no':
      'À quoi as-tu besoin de dire non, pour pouvoir dire oui à ce qui compte vraiment ?',
    's3-serve':
      'Comment pourrais-tu servir quelqu’un d’autre dans cette saison ?',
    's3-full-life':
      'Pour toi, une vie épanouie, ça ressemble à quoi, dans le mariage comme dans le célibat ?',
    's3-keep-going':
      'Comment on peut s’encourager les uns les autres ce mois-ci ?',
    's3-word-name':
      'Ésaïe 43:1 dit que Dieu te connaît par ton nom et que tu lui appartiens. Qu’est-ce que ça te fait d’entendre ça aujourd’hui ?',
    's3-word-first':
      'Matthieu 6:33 dit de mettre le royaume de Dieu en premier, et qu’il s’occupera de ce dont tu as besoin. Cette semaine, ça ressemblerait à quoi de le mettre en premier ?',
    's3-rest-plan':
      'Partage une façon dont tu vas te reposer cette semaine. Quelqu’un se charge de te demander si tu l’as fait.',
    's3-god-doing':
      'Dis à chaque personne une chose que tu vois Dieu faire dans sa vie.',
    's3-pray-work':
      'Priez les uns pour les autres, pour le travail et les relations. Faites simple.',
    's3-pray-close':
      'Terminez par la prière : remerciez Dieu pour l’amour qu’il porte à chaque personne ici, quelle que soit sa saison de vie.',

    // No Filter (Sans filtre), round 1: warm up.
    'y1-random-phone':
      'Quel est le truc le plus random sur ton téléphone en ce moment ?',
    'y1-rewatch': 'Quelle série ou quel film tu pourrais revoir mille fois ?',
    'y1-emoji':
      'Quel emoji tu utilises le plus, et qu’est-ce que ça dit de toi ?',
    'y1-superpower':
      'Si tu avais un superpouvoir pendant une journée, ce serait lequel ?',
    'y1-best-food':
      'C’est quoi, le meilleur truc que tu as mangé cette semaine ?',
    'y1-repeat-song': 'Quel son tu écoutes en boucle en ce moment ?',
    'y1-weird-good': 'C’est quoi, ton talent un peu bizarre ?',
    'y1-school-funny':
      'Quel est le truc le plus drôle qui te soit arrivé en cours ?',
    'y1-text': 'À qui tu préfères envoyer des messages, et pourquoi ?',
    'y1-weekend': 'Ton week-end de rêve, ça ressemble à quoi ?',
    'y1-app': 'Quelle appli tu ne pourrais jamais supprimer ?',
    'y1-phone-music':
      'Tu préfères une semaine sans téléphone ou un mois sans musique ?',
    'y1-famous':
      'Tu préfères la célébrité ou un vrai talent que personne ne voit ?',
    'y1-time-travel':
      'Tu préfères remonter dans le passé ou partir dans le futur ?',
    'y1-worship-game':
      'Tu préfères une soirée louange ou une soirée jeux ? Un seul choix.',
    'y1-two-truths':
      'Deux vérités, un mensonge : dis trois choses sur toi. Les autres devinent laquelle est fausse.',
    // No Filter (Sans filtre), round 2: go deeper.
    'y2-assume': 'Quelle idée les gens se font de toi, alors que c’est faux ?',
    'y2-pressure':
      'D’où vient le plus de pression pour toi en ce moment : les cours, la famille, les amis ou les réseaux ?',
    'y2-trust':
      'À quoi tu reconnais une personne de confiance parmi tes amis ?',
    'y2-left-out':
      'Qu’est-ce que tu fais quand tu as l’impression qu’on te laisse de côté ?',
    'y2-social':
      'Si tu pouvais changer une chose sur les réseaux sociaux, ce serait quoi ?',
    'y2-never-asked':
      'Quelle question sur Dieu tu n’as jamais osé poser à voix haute ?',
    'y2-look-up': 'Qui t’inspire, et pourquoi ?',
    'y2-fail': 'Qu’est-ce que tu as peur de rater ?',
    'y2-break': 'Comment tu sais que tu as besoin d’une pause ?',
    'y2-adults':
      'Qu’est-ce que tu aimerais que les adultes comprennent sur ta génération ?',
    'y2-god-real': 'À quel moment Dieu t’a semblé vraiment réel ?',
    'y2-for-god': 'Qu’est-ce que tu aimerais faire pour Dieu un jour ?',
    'y2-mistake': 'Quelle erreur t’a appris quelque chose d’important ?',
    'y2-word-young':
      '1 Timothée 4:12 dit de ne laisser personne te prendre de haut parce que tu es jeune. Où est-ce que tu peux montrer l’exemple dès maintenant ?',
    'y2-word-made':
      'Le Psaume 139 dit que Dieu a pris soin de te former et qu’il te connaît par cœur. Quelle partie de toi as-tu du mal à voir comme voulue par Dieu ?',
    'y2-compliment':
      'Fais un vrai compliment à la personne à ta droite sur sa personnalité.',
    'y2-prayer-need':
      'Tout le monde : partage un sujet de prière pour cette semaine. Quelqu’un les note.',
    'y2-seen-god':
      'Raconte comment tu as vu Dieu agir dans la vie de quelqu’un ici.',
    // No Filter (Sans filtre), round 3: heart to heart.
    'y3-heavy':
      'Qu’est-ce qui te pèse ces derniers temps ? Partage seulement ce que tu veux bien dire.',
    'y3-lonely':
      'À quels moments la solitude te pèse, même avec du monde autour ?',
    'y3-life-about': 'Qu’est-ce que tu aimerais que ta vie raconte ?',
    'y3-lie':
      'Quel mensonge sur toi il t’arrive de croire ? Et qu’est-ce que Dieu en dit, lui ?',
    'y3-make-right':
      'Est-ce qu’il y a quelqu’un avec qui tu dois arranger les choses ?',
    'y3-follow': 'Suivre Jésus un mardi normal, ça ressemble à quoi ?',
    'y3-younger': 'Qu’est-ce que tu dirais à ton toi plus jeune ?',
    'y3-trust':
      'Qu’est-ce qui t’aide à faire confiance à Dieu quand plus rien ne semble avoir de sens ?',
    'y3-step': 'Quel pas de foi tu veux faire ce mois-ci ?',
    'y3-back': 'Comment on peut être là pour toi cette semaine ?',
    'y3-word-friend':
      'Dans Jean 15:15, Jésus appelle ses disciples ses amis. Qu’est-ce que ça te fait de savoir que Jésus t’offre son amitié ?',
    'y3-word-worry':
      'Philippiens 4:6-7 dit d’apporter chaque inquiétude à Dieu dans la prière, et que sa paix veillera sur ton cœur. Quel souci aimerais-tu lui confier ?',
    'y3-differently':
      'Partage une chose que tu vas faire autrement cette semaine grâce à ce soir.',
    'y3-blessing':
      'Prononce une bénédiction sur la personne à ta gauche : « Je crois que Dieu va se servir de toi pour… »',
    'y3-pray-pairs':
      'Mettez-vous par deux et prenez une minute pour prier pour votre binôme.',
    'y3-pray-close':
      'Terminez par la prière : une personne prie pour tout le groupe, prénom par prénom.',
  },

  solo: {
    'a1-appreciate':
      'Aujourd’hui, envoie un message à quelqu’un pour lui dire une chose que tu apprécies dans sa façon d’être.',
    'a2-difference':
      'Pense à une personne qui a compté pour toi plus qu’elle ne l’imagine. Remercie Dieu pour elle, en disant son prénom.',
    'a2-thankful':
      'Cite cinq choses pour lesquelles tu dis merci aujourd’hui, à voix haute ou sur papier.',
    'a2-see-god':
      'Pense à quelqu’un que tu aimes et termine cette phrase : « Je vois Dieu en toi quand… » Puis dis-le-lui.',
    'a3-strengths':
      'Note trois points forts que Dieu t’a donnés. Remercie-le pour chacun.',
    'a3-remember': 'Note une chose de ces cartes que tu veux retenir.',
    'a3-pray-right':
      'Dis à Dieu ce que tu as sur le cœur en ce moment, avec tes mots.',
    'a3-pray-close':
      'Termine par la prière : remercie Dieu pour les personnes de ta vie, en disant leur prénom.',
    's1-compliment':
      'Note une chose que tu aimes chez toi et qui n’a rien à voir avec ton travail.',
    's2-helps':
      'Note trois personnes que ton travail aide, même un peu. Remercie Dieu pour elles.',
    's2-proud':
      'Note ta plus belle fierté de l’année, et remercie Dieu pour elle.',
    's2-great-friend':
      'Envoie un message à quelqu’un de proche pour lui dire ce que tu admires dans son caractère.',
    's3-rest-plan':
      'Bloque une heure de vrai repos dans ton agenda cette semaine, et protège-la.',
    's3-god-doing':
      'Note une chose que tu vois Dieu faire dans ta vie ces temps-ci.',
    's3-pray-work': 'Prie pour ton travail et ton avenir, avec tes mots.',
    's3-pray-close':
      'Termine par la prière : remercie Dieu de t’aimer, quelle que soit la saison que tu vis.',
    'y1-two-truths':
      'Retrouve sur ton téléphone une photo d’une belle journée. Remercie Dieu pour ce moment.',
    'y2-compliment': 'Note une chose que tu aimes dans la personne que tu es.',
    'y2-prayer-need': 'Note un sujet de prière pour cette semaine.',
    'y2-seen-god':
      'Pense à un moment où tu as vu Dieu agir dans la vie d’une personne proche de toi. Dis-le-lui cette semaine.',
    'y3-differently':
      'Choisis une chose que tu vas faire autrement cette semaine. Écris-la là où tu la verras.',
    'y3-blessing':
      'Termine cette phrase et garde-la : « Je crois que Dieu va se servir de moi pour… »',
    'y3-pray-pairs':
      'Prends une minute pour parler à Dieu de ta semaine, les bons moments comme les plus durs.',
    'y3-pray-close':
      'Termine par la prière : demande à Dieu de t’aider à vivre une chose que tu retiens de ce soir.',
  },
};
