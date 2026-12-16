import type { FreedomPathContent } from '../types';

export const UNFORGIVENESS_ES: FreedomPathContent = {
  slug: 'unforgiveness',
  metaTitle: 'Cómo perdonar y soltar el rencor en 21 días | HopeBegins',
  metaDescription:
    'Programa gratuito de 21 días para soltar una herida vieja, unos minutos al día. Calma el enojo, pon límites y encuentra paz, haga lo que haga la otra persona.',
  keywords: [
    'cómo perdonar a alguien',
    'cómo soltar el rencor',
    'cómo perdonar y seguir adelante',
    'cómo perdonar a mi familia',
    'cómo dejar de guardar rencor',
    'cómo soltar el enojo y el resentimiento',
    'perdonar sin reconciliarse',
  ],
  intro: [
    'Este programa es para ti si una herida vieja te sigue a todas partes, como una pelea familiar o unas palabras que todavía duelen años después. En 21 días practicas cómo calmar el enojo cuando se enciende, y aprendes a dejar de cobrársela a la otra persona. Aquí perdonar significa soltar el rencor por tu propia paz. Nunca significa decir que estuvo bien, olvidar, volver a confiar ni reconciliarte.',
    'Si alguien todavía te está haciendo daño, tu seguridad va primero y el perdón puede esperar. Mantienes tus límites todo el tiempo, y tú decides si perdonas y cuándo. Cada día toma unos cinco minutos, con unas líneas para empezar, una idea, una práctica que haces tocando la pantalla y una misión para más tarde. Un chequeo diario marca los días en que elegiste la paz, y el total nunca baja. Un día que faltas o un día difícil no reinicia nada, y tus respuestas se quedan en este celular.',
  ],
  marker: {
    ask: '¿Elegiste la paz hoy?',
    yes: 'Hoy elegí la paz',
    hard: 'Hoy me ganó el enojo',
    yesReply:
      'Eso cuenta, aunque todavía duela. Hoy dejaste el rencor en paz, sin repasar la escena y sin cobrártela. Esos días se van sumando.',
    hardReply:
      'Gracias por decirlo. ¿Qué lo encendió hoy? Prueba dos minutos de respiración lenta y luego haz algo amable por ti. Tu total se queda donde está, y mañana puedes volver a elegir.',
    count: {
      one: '{n} día eligiendo la paz',
      many: '{n} días eligiendo la paz',
    },
  },
  sos: {
    label: '¿Se encendió una herida vieja?',
    note: 'Dos minutos para calmarte',
    tool: 'breathe',
  },
  wins: {
    one: '{n} momento de enojo que calmaste',
    many: '{n} momentos de enojo que calmaste',
  },
  kit: {
    reasons: 'Por qué hago esto',
    flares: 'Cuando se enciende',
    costs: 'Lo que me cuesta cargarlo',
    boundaries: 'Mis límites',
    words: 'Lo que me digo',
    people: 'Quién me ayuda a sanar',
    steps: 'Mis próximos pasos',
  },
  help: {
    title: 'Cuándo buscar más ayuda',
    text: [
      'Algunas heridas necesitan más ayuda de la que puede dar un celular. Habla con un psicólogo, una psicóloga o un médico si la herida tuvo que ver con abuso o trauma, si el enojo o el ánimo bajo lleva semanas, o si afecta tu sueño, tu trabajo o cómo tratas a la gente.',
      'La terapia ayuda con el perdón y el enojo. Un buen psicólogo escucha sin juzgar y te ayuda a sanar a tu ritmo, te reconcilies o no.',
      'Si alguien todavía te está haciendo daño, tu seguridad va primero: cuéntaselo a alguien de confianza, a un psicólogo o a la policía. Si tienes pensamientos de quitarte la vida, llama ahora a la línea de crisis de tu país. Hablar con alguien de inmediato puede ayudarte a pasar la próxima hora.',
    ],
  },
  days: [
    {
      title: 'Lo que cargas',
      opener:
        'Quien te lastimó puede estar lejos o haber salido de tu vida hace mucho, y aun así la herida puede ir contigo al trabajo o a la escuela cada mañana. Hoy eliges tus propias razones para querer liberarte de ella.',
      idea: [
        'Una herida vieja puede seguirte por años. La repasas en la noche, y basta con que alguien diga un nombre en la cena para que se te apriete la mandíbula. Cargar eso todos los días cansa.',
        'Este programa trata de soltar una parte, por tu propio bien. Empieza por el porqué. En un mal día, una razón que elegiste tú es más fácil de sostener que una que te dio alguien más.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          '¿Por qué quieres liberarte de esto? Toca todo lo que te importe.',
        options: [
          'Dormir toda la noche',
          'Volver a sentir paz',
          'Tener más paciencia con mi familia',
          'Cuidar mi salud',
          'Dejar de repasarlo en mi cabeza',
          'Volver a ser yo',
          'Disfrutar otra vez las reuniones familiares',
          'Poner mi energía en lo que importa',
        ],
      },
      mission:
        'Escribe tu razón principal en un papelito y déjalo junto a tu almohada.',
      carry: 'Puedes querer paz y aun así sentir enojo por lo que pasó.',
    },
    {
      title: 'Lo que perdonar no es',
      opener:
        'Cuando alguien te dice que perdones y ya, porque la familia es la familia, ¿todo dentro de ti dice que no? Hoy ves lo que este programa te pide al perdonar, y lo que nunca te pide.',
      idea: [
        'Perdonar, como lo usa este programa, significa dos cosas. Dejas de permitir que la herida maneje tus días, y dejas de intentar que la otra persona pague. No significa excusarla, olvidar, volver a confiar ni reconciliarte.',
        'Puedes perdonar y mantener tus límites. Si alguien todavía te está haciendo daño, tu seguridad va primero y el perdón puede esperar. Que te hayan lastimado nunca fue tu culpa, y tú decides si perdonas y cuándo.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué miedo te sale cuando oyes “perdonar”? Toca uno para ver una respuesta.',
        options: [
          'Sería decir que estuvo bien',
          'Sería volver a confiar',
          'Sería olvidar',
          'Sería dejar que vuelva a mi vida',
          'Sería dejar que gane',
          'Ya no podría enojarme',
        ],
        replies: [
          'Perdonar dice con claridad que estuvo mal y que dolió, y después eliges que eso deje de manejar tu vida.',
          'La confianza se recupera despacio, por cómo actúa la otra persona, y puedes perdonar con o sin ella.',
          'Probablemente siempre lo vas a recordar, y perdonar cambia cuánto duele el recuerdo y qué tan seguido se apodera de ti.',
          'Tú decides quién se acerca, y puedes perdonar a alguien desde lejos.',
          'Puede que ni siquiera se entere, y quien recupera sus noches eres tú.',
          'El enojo es una señal normal de que algo estuvo mal, y puedes sentirlo y aun así elegir qué hacer con él.',
        ],
      },
      mission:
        'De regreso a casa hoy, dite una vez: “Perdonar es por mi paz, y yo decido cuándo”.',
      carry: 'Perdonar es por tu paz. Nunca hace que lo que pasó esté bien.',
    },
    {
      title: 'Cuando se enciende',
      opener:
        'Basta una publicación de esa persona, vista en el bus de regreso a casa, para que se te apriete el pecho el resto de la tarde. Al terminar el día de hoy vas a tener una lista de los momentos que suelen encender la herida.',
      idea: [
        'Las heridas viejas suelen encenderse en los mismos momentos, como las fiestas de fin de año o cierto tipo de publicación. Esos son tus detonantes. Tu cuerpo reacciona primero, y el enojo ya subió antes de que tengas un solo pensamiento.',
        'Cuando conoces los de siempre, dejan de tomarte por sorpresa. Puedes silenciar una cuenta antes de Navidad, o decidir de antemano que te vas temprano de una fiesta.',
      ],
      practice: {
        kind: 'pick',
        kit: 'flares',
        prompt: '¿Cuándo suele encenderse la herida? Toca todo lo que encaje.',
        options: [
          'Ver sus publicaciones en redes',
          'Reuniones familiares',
          'Fiestas y aniversarios',
          'En la noche, a solas',
          'Cuando alguien me habla de esa persona',
          'Cuando sale el tema del dinero',
          'Cierto lugar o cierta canción',
          'Cuando tengo cansancio o estrés',
        ],
      },
      mission:
        'Cuando llegue el próximo momento, di en voz baja: “Es un detonante”, y respira lento una vez.',
      carry: 'Cuando se enciende, te muestra dónde sigue la herida.',
    },
    {
      title: 'Primero calma el cuerpo',
      opener:
        'Ver a esa persona al otro lado del salón en los quince años de una prima puede darte ganas de decir ahí mismo todo lo que te has guardado. Los dos minutos de respiración que practicas hoy te dan tiempo antes de hablar.',
      idea: [
        'Cuando una herida vieja se enciende, tu cuerpo actúa como si hubiera una pelea. El corazón se acelera y cuesta pensar con claridad. Ese es un mal momento para responder cualquier cosa.',
        'Exhala más largo de lo que inhalas, durante unos dos minutos. Eso baja el ritmo del corazón. Puede que el enojo siga ahí después, y vas a tener más claro qué hacer con él.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Prueba ahora dos minutos de respiración lenta, para tenerla lista la próxima vez que se encienda.',
      },
      mission:
        'La próxima vez que hoy te suba el enojo, respira lento dos minutos antes de hablar o escribir.',
      carry: 'Primero calma el cuerpo. Después decide qué hacer.',
    },
    {
      title: 'Lo que te cuesta',
      opener:
        '¿A cuántas reuniones familiares y cenas de Nochebuena has faltado, o de cuántas te fuiste temprano, porque esa persona podía estar ahí? Hoy sumas lo que este rencor te ha costado hasta ahora.',
      idea: [
        'El rencor se siente como un castigo para la otra persona. Casi siempre esa persona apenas lo nota. Quien se queda sin dormir y falta a la reunión eres tú.',
        'Escribir lo que te cuesta te da una razón clara para soltarlo. Elige primero una cosa que quieras recuperar. El sueño suele ser un buen lugar para empezar.',
      ],
      practice: {
        kind: 'pick',
        kit: 'costs',
        prompt: '¿Qué te ha costado cargar esto? Toca todo lo que sea cierto.',
        options: [
          'Sueño',
          'Mi tranquilidad',
          'Paciencia con la gente que quiero',
          'Horas repasándolo',
          'Reuniones familiares a las que falto',
          'Tensión en el cuerpo',
          'Mi salud',
          'Energía para el trabajo y la casa',
          'Cosas que antes disfrutaba',
        ],
      },
      mission:
        'Recupera esta noche algo que el rencor te quitó, como dormir temprano o jugar una partida de cartas en familia.',
      carry: 'El rencor te cuesta más a ti que a esa persona.',
    },
    {
      title: 'La escena que se repite',
      opener:
        'A mitad de picar cebolla o de contestar un correo, toda la escena puede empezar a repetirse, y pasan veinte minutos antes de que te des cuenta. La herramienta de hoy te da una forma de salir antes.',
      idea: [
        'Repasar una herida puede sentirse como resolverla. Casi siempre solo la vuelve a abrir, y el enojo empieza de nuevo. A esto se le llama rumiar.',
        'Una salida es ponerle delante a la escena “Estoy teniendo el pensamiento de que…”. Así la escena se vuelve un pensamiento que tienes, en lugar de algo que te está pasando ahora. Luego regresa a lo que estaban haciendo tus manos.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt: 'Prueba a tomar distancia de la escena que más se te repite.',
      },
      mission:
        'Cuando empiece la escena, ponle delante “Estoy teniendo el pensamiento de que…” y vuelve a lo que hacías.',
      carry: 'Una escena repetida es un recuerdo. No te está pasando ahora.',
    },
    {
      title: 'Ponle nombre a la herida',
      opener:
        'Si alguien te preguntara qué te dolió más, ¿empezarías por lo que hizo esa persona o por lo que te quitó? Hoy nombras con palabras sencillas exactamente qué se dañó.',
      idea: [
        'Cuesta soltar una herida que no has nombrado. “Me dolió” es muy vago. “Me humilló frente a toda la familia” te da algo con qué trabajar.',
        'Decirlo tal cual muchas veces le quita algo de ardor, y te muestra qué necesita cuidado. Lo que pasó fue real, y que te lastimaran nunca fue tu culpa.',
      ],
      practice: {
        kind: 'pick',
        prompt: '¿Qué salió herido? Toca todo lo que sea cierto.',
        options: [
          'Mi confianza',
          'Mi reputación',
          'Mi seguridad',
          'Mi familia',
          'Dinero o cosas mías',
          'Mi infancia',
          'El cariño que esperaba',
          'Mi sentido de lo justo',
        ],
      },
      mission:
        'Escribe una frase honesta sobre lo que más te dolió y guárdala donde solo tú la vas a ver.',
      carry:
        'Di exactamente qué te dolió. Una herida vaga cuesta más soltarla.',
    },
    {
      title: 'Tus límites',
      opener:
        'En muchas familias, la pelea de siempre llega tarde o temprano al grupo de WhatsApp, con una tía que te pregunta qué opinas. Decide ahora qué vas a hacer y qué no cuando eso pase.',
      idea: [
        'Un límite es una decisión sobre lo que vas a hacer tú, como salirte del chat cuando vuelve la pelea de siempre. Depende de tus acciones, así que funciona aunque la otra persona no coopere.',
        'Dilo una vez, en una frase tranquila, y luego actúa. Las explicaciones largas invitan a discutir. Puedes perdonar a alguien y mantener límites con esa persona al mismo tiempo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'boundaries',
        prompt: '¿Qué límites cuidarían tu paz? Toca los que vas a mantener.',
        options: [
          'Puedo limitar el contacto',
          'Yo elijo de qué hablamos',
          'Me voy cuando se calienta la cosa',
          'Lo dejo fuera de los grupos de WhatsApp',
          'Pido a mis familiares que no traigan recados',
          'Puedo decir que no a prestar dinero',
          'Puedo silenciar o dejar de seguir por ahora',
        ],
      },
      mission:
        'Silencia un chat o una cuenta que siga encendiendo la herida, y déjalo en silencio una semana.',
      carry: 'Puedes perdonar a alguien y aun así salirte del grupo.',
    },
    {
      title: 'Si todavía está pasando',
      opener:
        'Algunas heridas terminaron hace años, y otras se repiten cada vez que comparten techo. Hoy revisas de qué tipo es la tuya, y qué significa eso para tu seguridad.',
      idea: [
        'Antes de trabajar en perdonar, pregúntate si el daño ya terminó. Una herida del pasado y una que se sigue repitiendo te piden cosas distintas.',
        'Si alguien todavía te está haciendo daño, o no te sientes a salvo, tu seguridad va primero y el perdón puede esperar. Habla hoy con alguien de confianza, con un psicólogo o con la policía.',
      ],
      practice: {
        kind: 'pick',
        prompt: '¿Todavía está pasando?',
        options: [
          'Ya terminó',
          'Todavía pasa a veces',
          'Veo seguido a esa persona',
          'No me siento a salvo cerca de esa persona',
        ],
        replies: [
          'Entonces puedes sanar la herida vieja a tu ritmo, desde un lugar donde ahora estás a salvo.',
          'Mantén límites firmes mientras siga pasando, y habla con alguien de confianza sobre cómo hacer que pare.',
          'Planea visitas cortas y tranquilas, con una forma de irte, y apóyate en tus límites cada vez.',
          'Tu seguridad va primero y el perdón puede esperar. Habla hoy con alguien de confianza, con un psicólogo o con la policía, y llama a la línea de crisis de esta página si necesitas ayuda ahora.',
        ],
      },
      mission:
        'Elige una frase tranquila para irte hoy, como “Ya me tengo que ir”, y dila una vez en voz alta.',
      carry:
        'Tu seguridad va primero. Perdonar puede esperar todo lo que haga falta.',
    },
    {
      title: 'El otro lado, sin excusas',
      opener:
        '¿Qué estaba pasando en la vida de esa persona el año en que pasó? Hoy haces una suposición cuidadosa, y lo que te hizo sigue estando igual de mal.',
      idea: [
        'Este paso trata de imaginar qué le pasaba a la otra persona en ese momento. El duelo y los problemas de dinero hacen que la gente diga cosas que nunca diría en un día normal.',
        'Entender por qué no lo excusa. Puedes ver por qué alguien hizo algo y aun así decir que estuvo mal. Muchas veces el enojo baja un poco cuando la otra persona vuelve a parecer una persona.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué podía estar pasándole? Toca una opción para ver una respuesta.',
        options: [
          'Un duelo',
          'Miedo por el dinero',
          'Presión de la familia',
          'Sus propias heridas viejas',
          'Orgullo',
          'No vio cuánto dolía',
          'No lo sé',
        ],
        replies: [
          'La gente en duelo muchas veces descarga con quien tiene más cerca. Eso puede explicar el momento, y el dolor que te causó sigue siendo real.',
          'Cuando falta el dinero, la gente se siente acorralada y se aferra a lo que queda, y aun así merecías un trato justo.',
          'Quizá alguien más de la familia la estaba presionando. Igual, esas palabras salieron de su boca.',
          'La gente muchas veces les pasa a otros el dolor que carga, y eso lo explica sin hacer que esté bien.',
          'El orgullo hace que a algunas personas les cueste muchísimo pedir perdón, así que empieza a sentirte mejor sin esperar una disculpa.',
          'Hay gente que nunca ve el daño que hace. Tu dolor cuenta, lo vea o no.',
          'Puede que nunca lo sepas, y aun así puedes dejar espacio para una razón que no alcanzas a ver.',
        ],
      },
      mission:
        'Escribe dos frases: una sobre lo que esa persona pudo estar viviendo y otra sobre lo que todavía te duele.',
      carry: 'Puedes entender por qué y aun así decir que estuvo mal.',
    },
    {
      title: 'Cuando te perdonaron',
      opener:
        'Allá en la escuela o en un trabajo anterior, probablemente alguien te perdonó algo que dijiste o hiciste. Hoy buscas ese recuerdo, y cómo se sentía estar de ese lado.',
      idea: [
        'Piensa en una vez que alguien te dejó pasar algo, como una promesa que rompiste o algo duro que dijiste. Intenta recordar el día en que te dijo que estaba bien.',
        'Recordarlo no va a hacer que perdones a nadie en el acto. Te recuerda que tú también has estado del otro lado, y hace más difícil ver a la otra persona como alguien malo y nada más.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Cuándo te dejaron pasar algo? Toca todo lo que te venga a la mente.',
        options: [
          'Algo duro que dije',
          'Una promesa que rompí',
          'Una vez que le fallé a alguien',
          'Una vez que perdí la paciencia',
          'Una vez que no estuve',
          'Algo que dije a espaldas de alguien',
          'Una deuda que tardé en pagar',
        ],
      },
      mission:
        'Dale las gracias a alguien que alguna vez te perdonó, aunque sea por mensaje.',
      carry: 'Alguna vez alguien te dejó pasar algo a ti.',
    },
    {
      title: 'Decide',
      opener:
        'Esperar a sentirte con ganas de perdonar puede tomar años. La decisión que te toca hoy la puedes tomar aunque todavía sientas enojo, y vas a anotar la fecha.',
      idea: [
        'Perdonar suele tener dos partes. La primera es decidir dejar de cobrársela a la otra persona, ya sea con venganza o con un silencio para castigar. Esa decisión la puedes tomar hoy, aunque todavía sientas enojo.',
        'Los sentimientos tardan más, a veces meses. Cuando el enojo vuelve, regresas a la decisión que ya tomaste en lugar de empezar de cero.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige una forma de dejar constancia de tu decisión y márcala cuando la hagas.',
        options: [
          'Escribir mi decisión en papel',
          'Decirla en voz alta a solas',
          'Contárselo a una persona de confianza',
          'Guardar la fecha de hoy en mi celular',
          'Orar por esto',
        ],
      },
      mission:
        'Pega una nota que diga “Elegí la paz” en lo primero que ves en la mañana.',
      carry:
        'Primero decide. Los sentimientos pueden tardar meses en alcanzar a tu decisión.',
    },
    {
      title: 'La carta que no se envía',
      opener:
        'Seguramente hay un discurso que llevas años ensayando, en la ducha o en el bus de regreso a tu casa, para el día en que por fin puedas decirlo todo. Hoy va al papel, unas líneas que solo tú vas a leer.',
      idea: [
        'Una carta que no vas a enviar te deja decirlo todo sin que nadie te conteste. Escribir así sobre una herida ayuda a mucha gente a pensar con más claridad.',
        'Cuatro líneas bastan: qué pasó, cómo te dolió, qué te habría gustado que te dijera y qué estás soltando. Después guárdala o rómpela, como prefieras.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige las partes que vas a hacer hoy. Decirlo en voz alta también sirve.',
        options: [
          'Escribir una línea sobre lo que pasó',
          'Escribir una línea sobre cómo me dolió',
          'Escribir lo que me habría gustado escuchar',
          'Escribir lo que estoy soltando',
          'Decir la carta en voz alta',
          'Guardarla en un lugar privado',
          'Romperla cuando termine',
        ],
      },
      mission:
        'Después de la carta, haz algo que te calme, como un baño caliente o dormir temprano.',
      carry: 'Escríbelo todo. Enviar algo es otra decisión.',
    },
    {
      title: 'Palabras para cuando se enciende',
      opener:
        'Cuando se enciende en una fiesta o tarde en la noche, lo que pasa por tu cabeza suele empeorarlo. Hoy eliges unas frases cortas, tuyas, para decirte en su lugar.',
      idea: [
        'Cuando el enojo te inunda, no se te ocurre nada sabio. Por eso elige ahora unas frases cortas, con la cabeza fría, y vas a tener una a la mano cuando un primo se acerque con un chisme.',
        'Que se encienda después de unas semanas buenas es común. Alguien tocó un punto sensible, y la decisión que tomaste sigue en pie.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          '¿Qué palabras te ayudan cuando se enciende? Toca las que quieras guardar.',
        options: [
          'Es una herida vieja, y ahora estoy a salvo.',
          'Puedo sentir enojo y aun así elegir la paz.',
          'Primero me calmo, después decido.',
          'Decidí dejar de cobrármela.',
          'Sus palabras no deciden quién soy.',
          'Esto se encendió, y mi decisión sigue en pie.',
          'Puedo responder después, o nunca.',
        ],
      },
      mission:
        'Copia tu frase favorita en una tarjetita y llévala en la billetera o la mochila.',
      carry: 'Un mal día no deshace tu decisión.',
    },
    {
      title: 'Deja de llevar la cuenta',
      opener:
        '¿Hay una publicación que tienes medio escrita en la cabeza, sin nombres, que igual entenderían todas tus tías? Hoy es para notar la forma de desquitarte en la que más caes.',
      idea: [
        'Cobrársela a alguien muchas veces es algo callado, como una indirecta en redes o la ley del hielo. Se siente justo durante un minuto, más o menos. Después mantiene viva la pelea, y quien tiene que sostenerla eres tú.',
        'Elige la que más haces. Cuando te descubras haciéndola, ten otra cosa preparada.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿En qué formas de desquitarte te descubres? Toca una para ver lo que cuesta y qué hacer en su lugar.',
        options: [
          'Publicar indirectas',
          'Contarles a otros sus defectos',
          'La ley del hielo',
          'Desear que le vaya mal',
          'Llevar la cuenta',
          'Sarcasmo en el grupo de WhatsApp',
        ],
        replies: [
          'Una publicación deja que cada pariente opine y mantiene la pelea a la vista de todos. Mejor escríbela en papel y luego tírala.',
          'Enumerar sus defectos te hace revivir la herida, así que cuéntale a una persona de confianza cómo te sientes, en vez de lo que hizo.',
          'Un silencio para castigar te mantiene en tensión también a ti. Si necesitas distancia, dilo una vez y con calma: “Necesito un poco de espacio por ahora”.',
          'Desear que le vaya mal te deja a esa persona en la cabeza todo el día. Pon ese tiempo en algo tuyo.',
          'La cuenta nunca queda pareja. Cuando te descubras contando, exhala despacio y suéltala.',
          'El sarcasmo en un grupo mete a toda la familia, así que escríbelo en tus notas, espera un día y luego bórralo.',
        ],
      },
      mission:
        'Hoy sáltate tu forma de siempre de desquitarte, y usa ese tiempo en algo que disfrutes.',
      carry:
        'Desquitarte mantiene viva la pelea. Tu parte la puedes detener tú.',
    },
    {
      title: 'Que el cuerpo también suelte',
      opener:
        'Revisa tus hombros ahora mismo. Si están casi pegados a las orejas, ahí es donde ha estado el rencor. Hoy eliges una forma de sacudirte un poco de eso.',
      idea: [
        'Un rencor largo casi siempre aparece en el cuerpo, muchas veces como una mandíbula apretada o un estómago siempre hecho nudo. Pensarlo más no deshace eso.',
        'Moverte ayuda más. Una caminata de quince minutos o estirar los hombros le da a la tensión por dónde salir, y llorar también cuenta, si sale.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige una forma de que tu cuerpo suelte hoy y márcala cuando la hagas.',
        options: [
          'Caminar 15 minutos',
          'Estirar los hombros y la mandíbula',
          'Dejarme llorar si sale',
          'Escribirlo y romper el papel',
          'Barrer o limpiar un cuarto',
          'Sacudir los brazos y las piernas',
          'Bailar una canción a todo volumen',
        ],
      },
      mission:
        'Antes de dormir, afloja la mandíbula y respira lento cinco veces.',
      carry: 'Tu mandíbula y tus hombros también han cargado con esto.',
    },
    {
      title: '¿Hablarle o no?',
      opener:
        'Con un cumpleaños familiar o la Navidad cerca, vuelve la pregunta de siempre: ¿quieres a esa persona otra vez en tu vida, y de qué manera? Hoy encuentras tu propia respuesta, piensen lo que piensen tus tías.',
      idea: [
        'Perdonar a alguien y volver a tener contacto son decisiones distintas. Mucha gente perdona y nunca vuelve a hablar con esa persona. Otra gente se queda con un saludo amable en las reuniones familiares.',
        'Piensa en lo que quieres y en lo que es seguro. Si hablarle no es seguro, la distancia es la decisión correcta. Lo que elijas ahora lo puedes cambiar después.',
      ],
      practice: {
        kind: 'pick',
        prompt: '¿Qué quieres ahora con esa persona?',
        options: [
          'Volver a acercarnos',
          'Una paz corta y cordial',
          'Distancia por ahora',
          'Todavía no sé qué decidir',
          'No es seguro hablarle',
        ],
        replies: [
          'Ve despacio, empieza por algo pequeño, y deja que la confianza se reconstruya con lo que esa persona hace con el tiempo.',
          'Un saludo corto y cordial en las reuniones familiares es suficiente, y puede crecer después si ambas partes quieren.',
          'La distancia puede proteger tu paz mientras sanas, y puedes perdonar desde donde estás.',
          'Entonces deja la pregunta por ahora y sigue trabajando en tu propia paz. El mes que viene va a seguir ahí.',
          'Tu seguridad va primero, así que mantente lejos de esa persona y habla con alguien de confianza, con un psicólogo o con la policía, y llama a la línea de crisis de esta página si necesitas ayuda ahora.',
        ],
      },
      mission:
        'En una frase, cuéntale a alguien de confianza qué quieres por ahora con esa persona.',
      carry:
        'Perdonar y volver a ver a esa persona son dos decisiones distintas.',
    },
    {
      title: 'Si decides escribirle',
      opener:
        'Un primer mensaje después de un largo silencio puede quedarse días en borradores mientras cambias una palabra una y otra vez. Hoy decides qué enviar, si es que envías algo, y cómo cuidarte con lo que sea que te respondan.',
      idea: [
        'Si decides buscar a esa persona, empieza con un saludo corto. Deja fuera la pelea de siempre y cualquier petición de disculpa. Un simple hola tiene más posibilidades de salir bien.',
        'Escríbelo, espera un día y vuelve a leerlo con calma. Antes de enviarlo, piensa cómo lo vas a llevar si nadie responde.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una cosa para hacer hoy y márcala cuando la hagas.',
        options: [
          'Escribir un mensaje corto y esperar un día',
          'Pedirle a alguien de confianza que lo lea',
          'Enviar un saludo corto',
          'Decidir no escribir todavía, y anotar por qué',
          'Escribir qué haré si no hay respuesta',
        ],
      },
      mission:
        'Antes de dormir, decide cómo te vas a cuidar si no llega respuesta.',
      carry:
        'Envíalo por tu propio bien. Si responde o no, le toca a esa persona.',
    },
    {
      title: 'Quién te ayuda a sanar',
      opener:
        '¿A quién de tu vida puedes llamar a las diez de la noche sin tener que explicar primero toda la historia? Hoy le pones nombre, aunque la lista sea corta.',
      idea: [
        'Repasar una herida a solas en la noche suele hacerla más grande. Elige a una o dos personas que te calmen en vez de alborotar las cosas, como una amistad que escucha o un psicólogo.',
        'Cuando se encienda, llama a una de ellas antes de que la escena arranque. Decirlo en voz alta a alguien que no va a tomar partido casi siempre la achica.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: '¿Quién te ayuda a sanar? Toca todo lo que encaje.',
        options: [
          'Una amistad cercana',
          'Un hermano o una hermana',
          'Mi mamá o mi papá',
          'Mi pareja',
          'Un psicólogo o una psicóloga',
          'Un mentor o un líder en quien confío',
          'Un grupo de apoyo',
          'Una línea de ayuda gratuita',
        ],
      },
      mission:
        'Llama a una persona de tu lista y cuéntale con honestidad cómo ha estado tu semana.',
      carry: 'Llama a alguien antes de que empiece la escena, no después.',
    },
    {
      title: 'Tus próximos pasos',
      opener:
        'Las reuniones familiares no se van a acabar después de estos 21 días, ni los momentos que te lo remueven todo. Hoy eliges lo que vas a seguir haciendo cuando termine el programa.',
      idea: [
        'El enojo va a volver de vez en cuando, casi siempre en las fiestas o cuando alguien remueve el tema. Cada vez, tomas la misma decisión que antes. Para la mayoría se vuelve más fácil, aunque no en línea recta.',
        'Elige próximos pasos que de verdad harías un martes cualquiera. Uno o dos bastan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: '¿Qué vas a seguir haciendo? Toca tus próximos pasos.',
        options: [
          'Calmarme cuando se encienda',
          'Mantener mis límites',
          'Elegir la paz cada mañana',
          'Hablar con un psicólogo o una psicóloga',
          'Dejar de ensayar la escena',
          'Acercarme cuando sea el momento',
          'Recordar las veces que me perdonaron',
          'No meterme en peleas en redes',
        ],
      },
      mission: 'Elige un paso de tu lista y hazlo antes de dormir.',
      carry: 'Elige pasos que puedas mantener en una semana pesada.',
    },
    {
      title: 'Tu plan',
      opener:
        'La próxima vez que salga su nombre en la comida del domingo en casa de la abuela, te va a servir tener un plan que puedas abrir en un minuto. Hoy lo tienes, hecho con lo que tú elegiste.',
      idea: [
        'Aquí abajo está todo lo que elegiste en estas tres semanas, desde tus razones del primer día hasta las personas a las que llamarías.',
        'La herida vieja va a volver en momentos raros, en una fiesta familiar o cuando alguien dice un nombre. Cuando pase, abre esto y usa la parte que te sirva. Puede que la otra persona nunca te pida perdón. Nada de este plan depende de ella.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Este es el plan que armaste. Ábrelo de nuevo la próxima vez que se encienda la herida vieja.',
      },
      mission:
        'Toma una captura de pantalla de tu plan, o copia la parte que más necesitas en la tarjetita de tu billetera.',
      carry:
        'Puede que nunca te pida perdón. Aun así puedes recuperar tus noches.',
    },
  ],
};
