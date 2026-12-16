import type { FreedomPathContent } from '../types';

export const UNFORGIVENESS_FR: FreedomPathContent = {
  slug: 'unforgiveness',
  metaTitle: 'Pardonner et lâcher prise en 21 jours | HopeBegins',
  metaDescription:
    'Un programme gratuit de 21 jours pour poser une vieille blessure, quelques minutes par jour. Calmer la colère, garder tes limites et retrouver la paix.',
  keywords: [
    'comment pardonner à quelqu’un',
    'comment lâcher prise sur une rancune',
    'pardonner et passer à autre chose',
    'pardonner à sa famille',
    'arrêter d’en vouloir à quelqu’un',
    'se libérer de la colère et du ressentiment',
    'pardonner sans se réconcilier',
  ],
  intro: [
    'Ce programme est pour toi si une vieille blessure te suit encore, comme une dispute de famille ou des mots qui font mal des années après. En 21 jours, tu t’entraînes à calmer la colère quand elle monte, et tu apprends à arrêter de faire payer l’autre. Ici, pardonner veut dire poser la rancune pour ta propre paix. Ça ne veut jamais dire que c’était acceptable, ni oublier, ni refaire confiance, ni se réconcilier.',
    'Si quelqu’un te fait encore du mal, ta sécurité passe en premier et le pardon peut attendre. Tu gardes tes limites du début à la fin, et c’est toi qui décides si et quand. Chaque jour prend environ cinq minutes, avec une phrase d’ouverture, une idée, un exercice à faire en quelques touches et une mission pour plus tard. Le bilan du jour marque les jours où tu as choisi la paix, et le total ne baisse jamais. Un jour manqué ou difficile ne remet rien à zéro, et tes réponses restent sur ce téléphone.',
  ],
  marker: {
    ask: 'Tu as choisi la paix aujourd’hui ?',
    yes: 'Aujourd’hui, j’ai choisi la paix',
    hard: 'Aujourd’hui, ça a été plus fort que moi',
    yesReply:
      'Ça compte, même si ça faisait encore mal. Aujourd’hui, tu as laissé la rancune de côté, sans repasser la scène et sans rendre la pareille. Ces jours-là s’additionnent.',
    hardReply:
      'Merci de le dire. Qu’est-ce qui a tout rallumé aujourd’hui ? Essaie deux minutes de respiration lente, puis fais quelque chose de doux pour toi. Ton total ne bouge pas, et demain tu pourras choisir à nouveau.',
    count: {
      one: '{n} jour de paix choisie',
      many: '{n} jours de paix choisie',
    },
  },
  sos: {
    label: 'Une vieille blessure se réveille ?',
    note: 'Deux minutes pour redescendre',
    tool: 'breathe',
  },
  wins: {
    one: '{n} montée de colère apaisée',
    many: '{n} montées de colère apaisées',
  },
  kit: {
    reasons: 'Pourquoi je fais ça',
    flares: 'Quand ça se réveille',
    costs: 'Ce que la rancune me coûte',
    boundaries: 'Mes limites',
    words: 'Ce que je me dis',
    people: 'Qui m’aide à guérir',
    steps: 'Mes prochaines étapes',
  },
  help: {
    title: 'Quand chercher plus d’aide',
    text: [
      'Certaines blessures demandent plus d’aide qu’un téléphone ne peut en donner. Parle à un thérapeute, un psychologue ou un médecin si la blessure vient de violences ou d’un traumatisme, si la colère ou un moral en berne durent depuis des semaines, ou si ça touche ton sommeil, ton travail ou ta façon de traiter les autres.',
      'Parler à un thérapeute aide face au pardon et à la colère. Un bon psy écoute sans juger et t’aide à guérir à ton rythme, que tu te réconcilies un jour ou non.',
      'Si quelqu’un te fait encore du mal, ta sécurité passe en premier : parles-en à une personne de confiance, à un psy ou à la police. Si tu as des pensées de mettre fin à ta vie, appelle une ligne d’écoute maintenant. Parler à quelqu’un tout de suite peut t’aider à traverser l’heure qui vient.',
    ],
  },
  days: [
    {
      title: 'Ce que tu portes',
      opener:
        'La personne qui t’a fait du mal vit peut-être loin, ou n’est plus dans ta vie depuis longtemps, et la blessure peut quand même t’accompagner chaque matin dans le métro, jusqu’au travail ou à la fac. Aujourd’hui, tu choisis tes propres raisons de vouloir t’en libérer.',
      idea: [
        'Une vieille blessure peut te suivre pendant des années. Tu la repasses le soir, et il suffit qu’on prononce un prénom à table pour que ta mâchoire se serre. Porter ça tous les jours, ça épuise.',
        'Ce programme t’aide à en poser une partie, pour toi. Commence par le pourquoi. Un mauvais jour, une raison que tu as choisie toi-même tient mieux qu’une raison qu’on t’a donnée.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          'Pourquoi veux-tu t’en libérer ? Touche tout ce qui compte pour toi.',
        options: [
          'Dormir d’une traite',
          'Retrouver la paix',
          'Avoir plus de patience avec ma famille',
          'Prendre soin de ma santé',
          'Arrêter de repasser la scène dans ma tête',
          'Redevenir moi-même',
          'Profiter à nouveau des fêtes de famille',
          'Donner mon énergie à ce qui compte',
        ],
      },
      mission:
        'Écris ta raison principale sur un bout de papier et pose-le près de ton oreiller.',
      carry:
        'Tu peux vouloir la paix et être encore en colère contre ce qui s’est passé.',
    },
    {
      title: 'Ce que pardonner ne veut pas dire',
      opener:
        'Quand quelqu’un te dit de pardonner et de passer à autre chose, parce que « la famille, c’est la famille », est-ce que tout en toi dit non ? Voici ce que le pardon te demande dans ce programme, et ce qu’il ne te demande jamais.',
      idea: [
        'Dans ce programme, pardonner veut dire deux choses. Tu arrêtes de laisser la blessure diriger tes journées, et tu arrêtes d’essayer de faire payer l’autre. Ça ne veut pas dire l’excuser, oublier, lui refaire confiance ou te réconcilier.',
        'Tu peux pardonner et garder tes limites. Si quelqu’un te fait encore du mal, ta sécurité passe en premier et le pardon peut attendre. Le mal qu’on t’a fait n’a jamais été ta faute, et c’est toi qui décides si et quand.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Quelle peur monte quand tu entends « pardonner » ? Touche-en une pour voir une réponse.',
        options: [
          'Ça voudrait dire que c’était acceptable',
          'Ça voudrait dire lui refaire confiance',
          'Ça voudrait dire oublier',
          'Ça voudrait dire lui rouvrir ma porte',
          'Ça voudrait dire que l’autre a gagné',
          'Ça voudrait dire ne plus avoir le droit d’être en colère',
        ],
        replies: [
          'Pardonner dit clairement que c’était mal et que ça a fait mal. Ensuite, tu choisis de ne plus laisser ça diriger ta vie.',
          'La confiance se regagne lentement, par les actes, et tu peux pardonner avec ou sans elle.',
          'Tu t’en souviendras sans doute toujours. Pardonner change à quel point le souvenir pique, et combien de fois il prend toute la place.',
          'C’est toi qui décides qui s’approche de toi, et tu peux pardonner à distance.',
          'L’autre ne le saura peut-être jamais, et c’est toi qui retrouves tes nuits.',
          'La colère est un signal normal que quelque chose n’allait pas. Tu peux la ressentir et choisir quand même ce que tu en fais.',
        ],
      },
      mission:
        'En rentrant aujourd’hui, dis-toi une fois : « Je pardonne pour ma paix, et c’est moi qui choisis quand. »',
      carry:
        'Pardonner, c’est pour ta paix. Ça ne rend jamais acceptable ce qui s’est passé.',
    },
    {
      title: 'Quand ça se réveille',
      opener:
        'Une seule publication de cette personne dans ton fil, dans le bus du retour, peut te serrer la poitrine pour le reste de la soirée. D’ici la fin de la journée, tu auras la liste des moments qui ont tendance à tout rallumer.',
      idea: [
        'Les vieilles blessures se réveillent souvent aux mêmes moments, comme pendant les fêtes ou devant un certain genre de publication. Ce sont tes déclencheurs. Ton corps réagit d’abord, et la colère est là avant la moindre pensée.',
        'Quand tu connais les tiens, ils ne te prennent plus par surprise. Tu peux masquer un compte avant Noël, ou décider à l’avance de quitter une fête plus tôt.',
      ],
      practice: {
        kind: 'pick',
        kit: 'flares',
        prompt:
          'Quand est-ce que la blessure a tendance à se réveiller ? Touche tout ce qui correspond.',
        options: [
          'Quand je vois ses publications',
          'Les réunions de famille',
          'Les fêtes et les dates anniversaires',
          'La nuit, dans le silence',
          'Quand quelqu’un parle de cette personne',
          'Quand on parle d’argent',
          'Un certain lieu ou une certaine chanson',
          'Quand la fatigue ou le stress s’accumulent',
        ],
      },
      mission:
        'La prochaine fois que ça se réveille, dis doucement « Tiens, un déclencheur » et prends une respiration lente.',
      carry: 'Ce qui se réveille te montre où se trouve encore la blessure.',
    },
    {
      title: 'Calmer le corps d’abord',
      opener:
        'Croiser cette personne au mariage d’un cousin peut te donner envie de lâcher sur-le-champ tout ce que tu retiens depuis des années. Les deux minutes de respiration de l’exercice du jour te donnent du temps avant de parler.',
      idea: [
        'Quand une vieille blessure se réveille, ton corps réagit comme s’il y avait un combat. Ton cœur s’accélère et tu as du mal à réfléchir. C’est un mauvais moment pour répondre à quoi que ce soit.',
        'Expire plus longtemps que tu n’inspires, pendant environ deux minutes. Ça ralentit ton cœur. La colère sera peut-être encore là après, et tu verras plus clairement quoi en faire.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Essaie deux minutes de respiration lente maintenant, pour qu’elle soit prête la prochaine fois que ça se réveille.',
      },
      mission:
        'La prochaine fois que la colère monte aujourd’hui, respire lentement pendant deux minutes avant de parler ou d’écrire.',
      carry: 'Calme d’abord ton corps. Décide ensuite.',
    },
    {
      title: 'Ce que ça te coûte',
      opener:
        'Combien de réunions de famille et de réveillons de Noël as-tu évités, ou quittés tôt, parce que cette personne risquait d’être là ? Aujourd’hui, tu fais le compte de ce que cette rancune t’a coûté jusqu’ici.',
      idea: [
        'On a l’impression que la rancune punit l’autre. La plupart du temps, l’autre la sent à peine. C’est toi qui passes des nuits sans dormir et qui rates les réunions de famille.',
        'Écrire ce qu’elle te coûte te donne une raison simple de la poser. Choisis une chose à reprendre en premier. Le sommeil est souvent un bon point de départ.',
      ],
      practice: {
        kind: 'pick',
        kit: 'costs',
        prompt:
          'Qu’est-ce que porter ça t’a coûté ? Touche tout ce qui est vrai.',
        options: [
          'Le sommeil',
          'Ma tranquillité d’esprit',
          'Ma patience avec ceux que j’aime',
          'Des heures à repasser la scène',
          'Des fêtes de famille que je rate',
          'Des tensions dans mon corps',
          'Ma santé',
          'De l’énergie pour le travail et la maison',
          'Le plaisir que j’avais avant',
        ],
      },
      mission:
        'Reprends ce soir une chose que la rancune t’a prise, comme te coucher tôt ou jouer aux cartes en famille.',
      carry: 'La rancune te coûte plus qu’elle ne coûte à l’autre.',
    },
    {
      title: 'La scène qui repasse',
      opener:
        'En pleine vaisselle ou au milieu d’un mail, toute la scène peut se remettre à défiler, et vingt minutes passent avant que tu t’en rendes compte. L’outil du jour t’aide à en sortir plus tôt.',
      idea: [
        'Repasser une blessure peut donner l’impression de la régler. En général, ça rouvre juste la plaie, et la colère repart de zéro. On appelle ça la rumination.',
        'Pour en sortir, tu peux mettre « Je remarque que j’ai cette pensée » devant la scène. Elle devient une pensée que tu as, au lieu de quelque chose qui t’arrive maintenant. Puis reviens à ce que faisaient tes mains.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Essaie de prendre du recul face à la scène qui revient le plus souvent.',
      },
      mission:
        'Quand la scène recommence, mets « Je remarque que j’ai cette pensée » devant, et reviens à ce que tu faisais.',
      carry:
        'Une scène qui repasse est un souvenir. Elle ne t’arrive pas maintenant.',
    },
    {
      title: 'Nommer la blessure',
      opener:
        'Si quelqu’un te demandait ce qui t’a fait le plus mal, tu commencerais par ce que l’autre a fait, ou par ce que ça t’a pris ? Aujourd’hui, tu nommes précisément ce qui a été abîmé, avec des mots simples.',
      idea: [
        'C’est difficile de lâcher une blessure qu’on n’a pas nommée. « Ça m’a fait mal », c’est trop vague. « On m’a fait honte devant toute la famille » te donne quelque chose sur quoi travailler.',
        'Le dire simplement enlève souvent un peu de la douleur, et ça te montre ce dont il faut prendre soin. Ce qui s’est passé était réel, et le mal qu’on t’a fait n’a jamais été ta faute.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Qu’est-ce qui a été abîmé ? Touche tout ce qui est vrai.',
        options: [
          'Ma confiance',
          'Ma réputation',
          'Ma sécurité',
          'Ma famille',
          'De l’argent ou des biens',
          'Mon enfance',
          'L’amour que j’attendais',
          'Mon sens de la justice',
        ],
      },
      mission:
        'Écris une phrase honnête sur ce qui t’a fait le plus mal, et range-la là où personne d’autre ne la lira.',
      carry:
        'Dis exactement ce qui t’a fait mal. Une blessure floue est plus difficile à poser.',
    },
    {
      title: 'Tes limites',
      opener:
        'Dans beaucoup de familles, la vieille dispute finit tôt ou tard par refaire surface dans le groupe WhatsApp, avec une tante qui te demande ce que tu en penses. Décide maintenant ce que tu feras, et ce que tu ne feras pas, quand ça arrivera.',
      idea: [
        'Une limite, c’est une décision sur ce que toi, tu vas faire, comme quitter la conversation quand la vieille dispute revient. Elle dépend de tes actes, donc elle marche que l’autre coopère ou non.',
        'Dis-la une fois, en une phrase calme, puis tiens-la. Les longues explications appellent la dispute. Tu peux pardonner à quelqu’un et garder tes limites en même temps.',
      ],
      practice: {
        kind: 'pick',
        kit: 'boundaries',
        prompt:
          'Quelles limites protégeraient ta paix ? Touche celles que tu vas garder.',
        options: [
          'Je peux limiter le contact',
          'Je choisis de quoi on parle',
          'Je pars quand le ton monte',
          'Je laisse ça hors des groupes WhatsApp',
          'Je demande aux proches de ne plus servir d’intermédiaires',
          'Je peux refuser de prêter de l’argent',
          'Je peux masquer ou ne plus suivre, pour l’instant',
        ],
      },
      mission:
        'Mets en sourdine une conversation ou un compte qui réveille la blessure, et laisse-le en sourdine une semaine.',
      carry:
        'Tu peux pardonner à quelqu’un et quand même quitter le groupe WhatsApp.',
    },
    {
      title: 'Si ça continue encore',
      opener:
        'Certaines blessures ont pris fin il y a des années, d’autres se répètent chaque fois que tu partages le même toit que cette personne. Aujourd’hui, tu regardes de quel genre est la tienne, et ce que ça veut dire pour ta sécurité.',
      idea: [
        'Avant de travailler sur le pardon, demande-toi si le mal a cessé. Une blessure du passé et une blessure qui continue ne te demandent pas la même chose.',
        'Si quelqu’un te fait encore du mal, ou si tu ne te sens pas en sécurité, ta sécurité passe en premier et le pardon peut attendre. Parles-en aujourd’hui à une personne de confiance, à un psy ou à la police.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Est-ce que ça continue ?',
        options: [
          'C’est fini',
          'Ça arrive encore parfois',
          'Je vois souvent cette personne',
          'Je ne me sens pas en sécurité avec elle',
        ],
        replies: [
          'Alors tu peux soigner la vieille blessure à ton rythme, depuis un endroit où tu es en sécurité maintenant.',
          'Garde des limites fermes tant que ça dure, et parle à une personne de confiance de la façon d’y mettre fin.',
          'Prévois des visites courtes et calmes avec un moyen de partir, et appuie-toi sur tes limites à chaque fois.',
          'Ta sécurité passe en premier et le pardon peut attendre. Parles-en aujourd’hui à une personne de confiance, à un psy ou à la police, et appelle la ligne d’écoute indiquée sur cette page si tu as besoin d’aide maintenant.',
        ],
      },
      mission:
        'Choisis une phrase calme pour partir aujourd’hui, comme « Je dois y aller maintenant », et dis-la une fois à voix haute.',
      carry:
        'Ta sécurité passe en premier. Le pardon peut attendre aussi longtemps qu’il le faut.',
    },
    {
      title: 'Son point de vue, sans l’excuser',
      opener:
        'Que se passait-il dans la vie de cette personne l’année où c’est arrivé ? Aujourd’hui, tu fais une supposition prudente, et ce qu’elle a fait reste tout aussi injuste qu’avant.',
      idea: [
        'Cette étape consiste à deviner ce que vivait l’autre à ce moment-là. Le deuil et les soucis d’argent font dire des choses qu’on ne dirait jamais un jour ordinaire.',
        'Comprendre pourquoi n’excuse rien. Tu peux voir pourquoi quelqu’un a fait quelque chose et dire quand même que c’était mal. Souvent, la colère retombe un peu quand l’autre redevient une personne à tes yeux.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Que vivait peut-être cette personne ? Touche-en une pour voir une réponse.',
        options: [
          'Un deuil',
          'La peur de manquer d’argent',
          'La pression de la famille',
          'Sa propre vieille blessure',
          'L’orgueil',
          'Ne pas voir à quel point ça faisait mal',
          'Je ne sais pas',
        ],
        replies: [
          'En plein deuil, on s’en prend souvent à la personne la plus proche. Ça peut expliquer le moment, et le mal que ça t’a fait reste réel.',
          'Quand l’argent manque, on se sent acculé et on s’accroche à ce qui reste, et tu méritais quand même un traitement juste.',
          'Peut-être que quelqu’un d’autre dans la famille poussait derrière. Les mots sont quand même sortis de sa bouche.',
          'On transmet souvent la blessure qu’on porte, et ça explique les choses sans les rendre acceptables.',
          'L’orgueil rend les excuses très difficiles pour certains, alors n’attends pas des excuses pour commencer à aller mieux.',
          'Certaines personnes ne voient jamais le mal qu’elles font. Ta douleur compte, qu’elles le voient ou non.',
          'Tu ne le sauras peut-être jamais, et tu peux quand même laisser de la place à une raison que tu ne vois pas.',
        ],
      },
      mission:
        'Écris deux phrases, une sur ce que l’autre traversait peut-être, et une sur ce qui te fait encore mal.',
      carry: 'Tu peux comprendre pourquoi et dire quand même que c’était mal.',
    },
    {
      title: 'Quand on t’a pardonné',
      opener:
        'Quelque part au lycée ou dans un ancien boulot, quelqu’un t’a sans doute pardonné une parole ou un geste. Va chercher ce souvenir aujourd’hui, et ce que ça faisait d’être de ce côté-là.',
      idea: [
        'Pense à une fois où quelqu’un a laissé passer quelque chose pour toi, comme une promesse non tenue ou une parole dure. Essaie de te rappeler le jour où on t’a dit que ce n’était pas grave.',
        'Ce souvenir ne te fera pas pardonner sur-le-champ. Il te rappelle que tu as déjà été de l’autre côté, et il devient plus difficile de voir l’autre comme entièrement mauvais.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Quand est-ce qu’on a laissé passer quelque chose pour toi ? Touche tout ce qui te revient.',
        options: [
          'Une parole dure de ma part',
          'Une promesse que je n’ai pas tenue',
          'Une fois où j’ai déçu quelqu’un',
          'Une fois où j’ai perdu mon calme',
          'Une fois où je n’étais pas là',
          'Une chose dite dans le dos de quelqu’un',
          'Une dette que j’ai mis du temps à rembourser',
        ],
      },
      mission:
        'Remercie quelqu’un qui t’a pardonné un jour, même par un simple message.',
      carry: 'Quelqu’un, un jour, a laissé passer quelque chose pour toi.',
    },
    {
      title: 'Décider',
      opener:
        'Attendre d’avoir envie de pardonner peut prendre des années. La décision qui t’attend aujourd’hui, tu peux la prendre même en colère, et tu vas en noter la date.',
      idea: [
        'Le pardon se fait souvent en deux temps. D’abord, tu décides d’arrêter de faire payer l’autre, que ce soit par la vengeance ou par un silence qui punit. Tu peux prendre cette décision aujourd’hui, même si la colère est encore là.',
        'Les sentiments prennent plus de temps, parfois des mois. Quand la colère revient, tu reviens à la décision déjà prise au lieu de repartir de zéro.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une façon de marquer ta décision, puis coche-la quand c’est fait.',
        options: [
          'Écrire ma décision sur papier',
          'La dire à voix haute quand personne n’est là',
          'En parler à une personne de confiance',
          'Noter la date d’aujourd’hui dans mon téléphone',
          'Prier',
        ],
      },
      mission:
        'Colle un mot qui dit « J’ai choisi la paix » là où tu regardes en premier le matin.',
      carry: 'Décide d’abord. Les sentiments peuvent mettre des mois à suivre.',
    },
    {
      title: 'La lettre qu’on n’envoie pas',
      opener:
        'Il y a sans doute un discours que tu répètes depuis des années, sous la douche ou dans le bus du retour, pour le jour où tu pourras enfin tout dire. Aujourd’hui, il passe sur le papier, en quelques lignes que personne d’autre ne lira.',
      idea: [
        'Une lettre que tu n’enverras pas te laisse tout dire sans que personne ne réponde. Écrire sur une blessure de cette façon aide beaucoup de gens à y voir plus clair.',
        'Quatre lignes suffisent : ce qui s’est passé, le mal que ça t’a fait, ce que tu aurais voulu entendre, et ce que tu lâches. Garde-la ou déchire-la ensuite, comme tu préfères.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis les parties que tu fais aujourd’hui. Tu peux aussi tout dire à voix haute.',
        options: [
          'Écrire une ligne sur ce qui s’est passé',
          'Écrire une ligne sur le mal que ça m’a fait',
          'Écrire ce que j’aurais voulu entendre',
          'Écrire ce que je lâche',
          'Dire la lettre à voix haute à la place',
          'La garder dans un endroit à moi',
          'La déchirer quand j’ai fini',
        ],
      },
      mission:
        'Après la lettre, fais quelque chose qui t’apaise, comme une douche chaude ou te coucher tôt.',
      carry: 'Écris tout. Envoyer quoi que ce soit, c’est une autre décision.',
    },
    {
      title: 'Des mots pour quand ça se réveille',
      opener:
        'Quand ça se réveille pendant une fête ou tard le soir, les mots qui tournent dans ta tête aggravent souvent les choses. Aujourd’hui, tu choisis quelques phrases courtes, les tiennes, à te dire à la place.',
      idea: [
        'Quand la colère déborde, rien de sage ne vient à l’esprit. Alors choisis maintenant quelques phrases courtes, tant que tu es calme, et l’une d’elles sera prête quand un cousin se penchera vers toi avec un ragot.',
        'Que ça se réveille après quelques bonnes semaines, c’est courant. Quelqu’un a touché un point sensible, et la décision que tu as prise tient toujours.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          'Quels mots t’aident quand ça se réveille ? Touche ceux que tu veux garder.',
        options: [
          'C’est une vieille blessure, et maintenant je suis en sécurité.',
          'Je peux être en colère et choisir quand même la paix.',
          'D’abord me calmer, décider ensuite.',
          'J’ai choisi d’arrêter de lui faire payer.',
          'Ses mots ne décident pas de qui je suis.',
          'Ça se réveille, et ma décision tient.',
          'Je peux répondre plus tard, ou jamais.',
        ],
      },
      mission:
        'Recopie ta phrase préférée sur une petite carte et garde-la dans ton portefeuille ou ton sac.',
      carry: 'Un mauvais jour n’efface pas ta décision.',
    },
    {
      title: 'Arrêter de compter les points',
      opener:
        'Y a-t-il une publication que tu as à moitié écrite dans ta tête, sans aucun nom, que toute ta famille comprendrait quand même ? Aujourd’hui, tu repères la façon de te venger dans laquelle tu tombes le plus souvent.',
      idea: [
        'Faire payer quelqu’un, c’est souvent discret, comme une publication pleine de sous-entendus ou un silence boudeur. Ça paraît juste pendant une minute. Ensuite, ça entretient le conflit, et c’est toi qui dois continuer à l’alimenter.',
        'Repère la façon que tu utilises le plus. Quand tu te surprends à le faire, aie une autre option toute prête.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Quelles façons de faire payer l’autre repères-tu chez toi ? Touche-en une pour voir ce qu’elle coûte et quoi faire à la place.',
        options: [
          'Publier des choses sur cette personne',
          'Raconter ses défauts aux autres',
          'Le silence pour punir',
          'Espérer que ça tourne mal pour l’autre',
          'Compter les points',
          'Les piques dans le groupe WhatsApp',
        ],
        replies: [
          'Une publication laisse toute la famille donner son avis et garde le conflit en public. Écris-la plutôt sur papier, puis jette-la.',
          'Énumérer ses défauts te fait revivre la blessure. Dis à une personne de confiance ce que tu ressens, plutôt que ce que l’autre a fait.',
          'Un silence qui punit entretient aussi ta propre tension. Si tu as besoin de distance, dis-le une fois, calmement : « J’ai besoin d’un peu d’espace pour l’instant. »',
          'Souhaiter du malheur à l’autre le garde dans ta tête toute la journée. Mets plutôt ce temps dans quelque chose qui est à toi.',
          'Le score n’est jamais à égalité. Quand tu te surprends à compter, expire lentement et laisse tomber.',
          'Les piques dans un groupe WhatsApp entraînent toute la famille. Tape-les plutôt dans tes notes, attends un jour, puis efface-les.',
        ],
      },
      mission:
        'Aujourd’hui, laisse tomber ta façon habituelle de faire payer l’autre, et passe ce temps sur quelque chose qui te plaît.',
      carry:
        'Faire payer l’autre entretient le conflit. Tu peux arrêter ta part.',
    },
    {
      title: 'Laisser le corps lâcher prise',
      opener:
        'Regarde tes épaules, là, maintenant. Si elles remontent presque jusqu’aux oreilles, c’est là que la rancune s’est installée. Choisis aujourd’hui une façon d’en secouer un peu.',
      idea: [
        'Une rancune ancienne se loge souvent dans le corps, comme une mâchoire serrée ou un estomac toujours noué. Y réfléchir plus fort ne défera pas ça.',
        'Bouger aide davantage. Quinze minutes de marche ou un étirement des épaules donnent à la tension un endroit où aller, et pleurer compte aussi, si ça vient.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une façon d’aider ton corps à lâcher prise aujourd’hui, puis coche-la quand c’est fait.',
        options: [
          'Marcher 15 minutes',
          'Étirer mes épaules et ma mâchoire',
          'Me laisser pleurer si ça vient',
          'L’écrire puis déchirer la feuille',
          'Balayer ou ranger une pièce',
          'Secouer mes bras et mes jambes',
          'Danser sur une chanson à fond',
        ],
      },
      mission:
        'Avant de dormir, desserre ta mâchoire et prends cinq respirations lentes.',
      carry: 'Ta mâchoire et tes épaules ont porté ça, elles aussi.',
    },
    {
      title: 'Lui reparler, ou pas ?',
      opener:
        'À l’approche d’un anniversaire en famille ou de Noël, la vieille question revient. Veux-tu que cette personne fasse de nouveau partie de ta vie, et de quelle façon ? Aujourd’hui, tu trouves ta propre réponse, quoi qu’en pense le reste de la famille.',
      idea: [
        'Pardonner à quelqu’un et reprendre contact sont deux décisions séparées. Beaucoup de gens pardonnent et ne se reparlent jamais. D’autres s’en tiennent à un bonjour poli aux réunions de famille.',
        'Pense à ce que tu veux et à ce qui est sûr pour toi. Si lui parler n’est pas sûr, la distance est le bon choix. Ce que tu choisis maintenant, tu pourras le changer plus tard.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Qu’est-ce que tu veux avec cette personne, maintenant ?',
        options: [
          'Renouer',
          'Une paix polie, sans plus',
          'De la distance pour l’instant',
          'Je ne peux pas encore décider',
          'Ce n’est pas sûr de lui parler',
        ],
        replies: [
          'Vas-y doucement, commence petit, et laisse la confiance revenir avec le temps, à travers ses actes.',
          'Un petit salut ou un bonjour poli aux réunions de famille suffit, et ça pourra grandir plus tard si l’envie est là des deux côtés.',
          'La distance peut protéger ta paix pendant que tu guéris, et tu peux quand même pardonner de là où tu es.',
          'Alors laisse la question de côté pour l’instant et continue à prendre soin de ta paix. Elle sera toujours là le mois prochain.',
          'Ta sécurité passe en premier. Tiens-toi à l’écart de cette personne et parle à quelqu’un de confiance, à un psy ou à la police, et appelle la ligne d’écoute indiquée sur cette page si tu as besoin d’aide maintenant.',
        ],
      },
      mission:
        'En une phrase, dis à quelqu’un de confiance ce que tu veux pour l’instant avec cette personne.',
      carry: 'Pardonner et se revoir, ce sont deux décisions différentes.',
    },
    {
      title: 'Si tu reprends contact',
      opener:
        'Un premier message après un long silence peut rester des jours dans tes brouillons pendant que tu changes un mot, puis le remets. Aujourd’hui, tu décides quoi envoyer, si tu envoies quelque chose, et comment prendre soin de toi quelle que soit la réponse.',
      idea: [
        'Si tu décides de reprendre contact, commence par un simple bonjour. Laisse de côté la vieille dispute et toute demande d’excuses. Un bonjour tout simple a les meilleures chances de bien se passer.',
        'Écris-le, attends un jour, et relis-le à tête reposée. Avant de l’envoyer, réfléchis à ce que tu feras si personne ne répond.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Choisis une chose à faire aujourd’hui, puis coche-la quand c’est fait.',
        options: [
          'Écrire un court message et attendre un jour',
          'Demander à une personne de confiance de le relire',
          'Envoyer un petit bonjour',
          'Décider d’attendre encore, et écrire pourquoi',
          'Écrire ce que je ferai s’il n’y a pas de réponse',
        ],
      },
      mission:
        'Avant de dormir ce soir, décide comment tu prendras soin de toi si aucune réponse ne vient.',
      carry: 'Envoie-le pour toi. Répondre ou non, ça dépend de l’autre.',
    },
    {
      title: 'Qui t’aide à guérir',
      opener:
        'Qui peux-tu appeler à 22 h sans avoir à tout réexpliquer depuis le début ? Nomme ces personnes aujourd’hui, même si la liste est courte.',
      idea: [
        'Ressasser une blessure la nuit, sans personne à qui parler, a tendance à la faire grossir. Choisis une ou deux personnes qui t’apaisent au lieu de remuer les choses, comme un ami qui écoute ou un psy.',
        'Quand ça se réveille, appelle l’une d’elles avant que la scène se remette à tourner. Le dire à voix haute à quelqu’un qui ne prend pas parti, en général, ça réduit la douleur.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: 'Qui t’aide à guérir ? Touche tout ce qui correspond.',
        options: [
          'Un ami ou une amie proche',
          'Un frère ou une sœur',
          'Un de mes parents',
          'Mon ou ma partenaire',
          'Un psy',
          'Un mentor ou un responsable de confiance',
          'Un groupe de parole',
          'Une ligne d’écoute gratuite',
        ],
      },
      mission:
        'Appelle une personne de ta liste et dis-lui franchement comment s’est passée ta semaine.',
      carry:
        'Appelle quelqu’un avant que la scène recommence, plutôt qu’après.',
    },
    {
      title: 'Tes prochaines étapes',
      opener:
        'Les réunions de famille ne s’arrêteront pas après ces 21 jours, et les moments qui remuent tout non plus. Aujourd’hui, tu choisis ce que tu vas continuer à faire une fois le programme terminé.',
      idea: [
        'La colère reviendra de temps en temps, souvent pendant les fêtes ou quand quelqu’un remue les choses. À chaque fois, tu refais le même choix qu’avant. Pour la plupart des gens, ça devient plus facile, même si ça ne se fait pas en ligne droite.',
        'Choisis des étapes que tu ferais vraiment un mardi ordinaire. Une ou deux, c’est largement assez.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          'Qu’est-ce que tu vas continuer à faire ? Touche tes prochaines étapes.',
        options: [
          'Me calmer quand ça se réveille',
          'Garder mes limites',
          'Choisir la paix chaque matin',
          'Parler à un psy',
          'Arrêter de répéter la scène',
          'Reprendre contact quand ce sera le bon moment',
          'Me souvenir des fois où on m’a pardonné',
          'Rester en dehors des disputes en ligne',
        ],
      },
      mission: 'Choisis une étape de ta liste et fais-la avant d’aller dormir.',
      carry:
        'Choisis des étapes que tu peux tenir même pendant une semaine chargée.',
    },
    {
      title: 'Ton plan',
      opener:
        'La prochaine fois que son prénom revient au déjeuner du dimanche chez mamie, ça aide d’avoir un plan à ouvrir en une minute. Aujourd’hui, tu en as un, fait de tes propres choix.',
      idea: [
        'Voici tout ce que tu as choisi pendant ces trois semaines, de tes raisons du premier jour aux personnes que tu appellerais.',
        'La vieille blessure reviendra encore à des moments inattendus, pendant une fête de famille ou quand un prénom est prononcé. Quand ça arrive, ouvre ce plan et prends la partie qui t’aide. L’autre ne s’excusera peut-être jamais. Rien dans ce plan ne dépend de lui ou d’elle.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Voici le plan que tu as construit. Rouvre-le la prochaine fois que la vieille blessure se réveille.',
      },
      mission:
        'Fais une capture d’écran de ton plan, ou recopie la partie la plus utile sur la carte de ton portefeuille.',
      carry:
        'L’autre ne s’excusera peut-être jamais. Tu peux quand même retrouver tes nuits.',
    },
  ],
};
