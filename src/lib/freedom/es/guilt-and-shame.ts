import type { FreedomPathContent } from '../types';

export const GUILT_AND_SHAME_ES: FreedomPathContent = {
  slug: 'guilt-and-shame',
  metaTitle: 'Cómo soltar la culpa y la vergüenza en 21 días | HopeBegins',
  metaDescription:
    'Un programa gratuito de 21 días para soltar la culpa y la vergüenza, unos minutos al día. Asume lo tuyo, repara lo que puedas y vuelve a tratarte bien.',
  keywords: [
    'cómo dejar de sentir culpa',
    'cómo soltar la culpa',
    'cómo superar la vergüenza',
    'diferencia entre culpa y vergüenza',
    'cómo perdonarme',
    'me siento un fracaso',
    'cómo dejar de castigarme',
    'ejercicios de autocompasión',
  ],
  intro: [
    'Este programa es para ti si la culpa o la vergüenza te vienen pesando, ya sea por algo que hiciste o por una voz por dentro que te dice que no vales lo suficiente. En 21 días aprendes a distinguir la culpa de la vergüenza, a asumir la parte que de verdad es tuya y a repararla donde se pueda.',
    'Cada día empieza con unas líneas sobre tu propia vida y te da una idea, una práctica que haces tocando la pantalla y una misión para más tarde. Un chequeo diario te pregunta si te trataste con cariño, y cada sí se suma a un total que nunca baja. Si faltas un día o tienes uno difícil, nada se reinicia. Tus respuestas se quedan en tu celular.',
  ],
  marker: {
    ask: '¿Te trataste con cariño hoy?',
    yes: 'Hoy me traté con cariño',
    hard: 'Me traté con dureza',
    yesReply:
      'Eso cuenta. Cuando te tratas con más suavidad, reconocer un error da menos miedo. Lo que te haya ayudado hoy, vuelve a intentarlo mañana.',
    hardReply:
      'Gracias por tu honestidad. ¿En qué momento se puso más fuerte la voz crítica hoy? Ese es el momento que conviene planear para la próxima vez. Por ahora, pon una mano en el pecho y dite una frase amable. Tu total se queda donde está.',
    count: {
      one: '{n} día tratándote con cariño',
      many: '{n} días tratándote con cariño',
    },
  },
  sos: {
    label: '¿Espiral de vergüenza?',
    note: 'Dos minutos para tomar distancia del pensamiento',
    tool: 'unhook',
  },
  wins: {
    one: '{n} espiral de la que saliste',
    many: '{n} espirales de las que saliste',
  },
  kit: {
    reasons: 'Por qué hago esto',
    triggers: 'Cuando me llega la vergüenza',
    owned: 'Lo que me toca asumir',
    repairs: 'Cómo voy a reparar',
    words: 'Lo que me digo',
    people: 'Con quién puedo hablar con honestidad',
    values: 'Quién quiero ser',
    signs: 'Señales de que me estoy escondiendo otra vez',
    steps: 'Mis próximos pasos',
  },
  help: {
    title: 'Cuándo buscar más ayuda',
    text: [
      'La culpa y la vergüenza suelen venir con el ánimo bajo. Consulta a un médico, a un psicólogo o a una psicóloga si llevas dos semanas o más con el ánimo por el suelo casi todos los días, si no puedes dormir ni comer bien, si te alejas de todos o si no logras dejar de darle vueltas a lo que pasó.',
      'La terapia ayuda con la culpa y la vergüenza. Enfoques como la terapia cognitivo-conductual y la terapia centrada en la compasión le sirven a mucha gente, y un buen psicólogo escucha sin juzgar. Si lo que cargas viene de un abuso o de algo que te dio mucho miedo, busca a alguien con formación en trauma.',
      'La vergüenza puede traer pensamientos de quitarte la vida. Si los tienes, llama ahora a la línea de crisis de tu país. Hablar con alguien de inmediato puede ayudarte a pasar la próxima hora, y mereces esa ayuda.',
    ],
  },
  days: [
    {
      title: 'Lo que quieres recuperar',
      opener:
        '¿Qué recuperarías si te pesara un poco menos la culpa o la vergüenza que cargas? Para algunas personas es volver a la comida del domingo en casa de la abuela; para otras, una noche de sueño sin repasarlo todo. Hoy le pones palabras a lo tuyo.',
      idea: [
        'La vergüenza te va achicando el mundo. Faltas a una comida del domingo, luego a todas, y al poco tiempo tu cuarto es el único lugar donde te sientes bien.',
        'Antes de trabajar en lo que sientes, escribe con tus propias palabras qué quieres recuperar. Los días en que esconderte parezca más fácil, esa razón te da hacia dónde ir. Lo que elijas hoy vuelve el día 21 como la primera página de tu plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: '¿Qué quieres recuperar? Toca todo lo que te importe.',
        options: [
          'Sentarme otra vez a la mesa con mi familia',
          'Mirar a la gente a los ojos',
          'Dormir sin repasarlo todo',
          'Dejar de esconderme de quienes quiero',
          'Arreglar las cosas con alguien',
          'Volver a sentirme yo',
          'Tratarme con más cariño',
          'Disfrutar lo bueno sin culpa',
          'Seguir adelante con mi vida',
        ],
      },
      mission:
        'Escribe tu razón principal en un papel y guárdalo en la billetera.',
      carry:
        'La vergüenza te dice que te quedes en tu cuarto. Tu razón te dice que bajes a comer.',
    },
    {
      title: '¿Culpa o vergüenza?',
      opener:
        'En el bus de regreso a casa pueden llegar dos pensamientos casi juntos: “les fallé” y, más fuerte, “soy un fracaso”. Suenan parecidos, y solo uno te da algo que hacer. Hoy aprendes a escuchar la diferencia.',
      idea: [
        'La culpa dice: “Hice algo malo”. Habla de una acción, así que puede llevarte a algún lado, como una disculpa o un plan para pagar. La vergüenza dice: “Soy una mala persona”. Esa habla de todo lo que eres. No trae nada que arreglar, y por eso suele empujar a la gente a esconderse.',
        'Vale la pena escuchar la culpa que corresponde a lo que pasó. La vergüenza casi nunca ayuda a nadie a cambiar. Más bien deja a la gente encerrada en su cuarto.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Toca un pensamiento para ver si suena a culpa o a vergüenza.',
        options: [
          'Le fallé a mi familia',
          'Soy un fracaso',
          'Le hice daño a alguien que quiero',
          'Todos ven que no valgo nada',
          'Rompí una promesa',
          'Soy una carga para los demás',
        ],
        replies: [
          'Esta es culpa. Nombra algo que hiciste, así que tiene arreglo: “Les fallé, y puedo empezar a repararlo”.',
          'Vergüenza. Convierte un plan que salió mal en un veredicto sobre todo lo que eres. Algo más cierto: “Algo que intenté salió mal, y puedo aprender y volver a intentarlo”.',
          'Culpa, y muestra que te importa. Podrías decir: “Le hice daño. Puedo hacerme cargo y preguntarle qué necesita”.',
          'Es la vergüenza leyendo la mente de todos. Más cerca de la verdad: “Ahora me siento al descubierto, y lo que valgo no se decide por votación”.',
          'Culpa por una acción, así que puedes responderle: “La rompí. Puedo decir la verdad y cumplir la próxima”.',
          'Vergüenza, sobre quién eres. Todos tenemos necesidades, y la gente que te quiere puede escuchar las tuyas.',
        ],
      },
      mission:
        'Cada vez que hoy aparezca un pensamiento duro, fíjate si empieza con “hice” o con “soy”.',
      carry:
        'La culpa dice “hice algo malo”. La vergüenza dice “soy una mala persona”. Escucha cuál de las dos habla.',
    },
    {
      title: 'Cuando llega',
      opener:
        '¿Se te hace un nudo en el estómago cuando un excompañero de la escuela presume su casa nueva a la una de la mañana, o cuando una tía te pregunta: “¿Y ahora qué?”? Esos momentos suelen repetirse, así que puedes aprender a reconocerlos. Hoy haces tu lista.',
      idea: [
        'La vergüenza suele tener detonantes, como cierta pregunta o cierta hora de la noche. Cuando conoces los tuyos, puedes decirte “es mi detonante del día de pago” en lugar de “esto prueba que no valgo nada”.',
        'También te deja planear. Si el grupo de WhatsApp de la familia te pone mal cada domingo, ya sabes que el domingo viene.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: '¿Cuándo te llega la vergüenza? Toca todo lo que encaje.',
        options: [
          'Reuniones familiares',
          'Ver los logros de otros en redes',
          'Hablar de dinero',
          'Que me pregunten: “¿Y ahora qué?”',
          'Tarde en la noche',
          'El día de pago',
          'Un error en el trabajo',
          'Estar con mis papás',
          'Cuando alguien es amable conmigo',
        ],
      },
      mission:
        'Cuando hoy aparezca uno de tus detonantes, dite: “Es un detonante”, y sigue con lo tuyo.',
      carry:
        'Un detonante dispara la vergüenza. No dice nada cierto sobre lo que vales.',
    },
    {
      title: 'Lo que la vergüenza te hace hacer',
      opener:
        'Cuando alguien toca a tu puerta para preguntarte si estás bien, ¿qué te sale? A mucha gente que carga vergüenza le sale un “todo bien” rápido, y luego el celular hasta las tres de la mañana. Hoy miras lo que la vergüenza te lleva a hacer.',
      idea: [
        'La vergüenza quiere salir de lo que sientes, y rápido. Así que te encierras en tu cuarto o te quedas en el celular hasta no sentir nada.',
        'Funciona, más o menos una hora. El problema es que nunca llegas a saber si la gente te seguiría aceptando, y la vergüenza se queda donde estaba.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué te hace hacer la vergüenza? Toca una para ver otra salida.',
        options: [
          'Esconderme',
          'Evitar a la gente',
          'Trabajar de más',
          'Intentar complacer a todos',
          'Contestarles mal a los demás',
          'Anestesiarme con el celular o con alcohol',
          'Pedir perdón por todo',
        ],
        replies: [
          'Esconderte da alivio por un rato. La próxima vez, quédate unos minutos más donde estás y mira qué pasa de verdad.',
          'Mientras más tiempo evitas a la gente, más cuesta volver. Manda hoy un mensaje corto, aunque sean dos líneas.',
          'Cuando trabajas para demostrar lo que vales, nunca hay línea de meta. Elige una hora para parar hoy y descansa de todos modos.',
          'Complacer a todos es la vergüenza intentando ganarse un lugar. Prueba esta semana un “no” honesto en algo pequeño, y mira qué pasa.',
          'Contestar mal muchas veces es vergüenza que apunta hacia afuera. Cuando te des cuenta, respira y regresa con una disculpa corta.',
          'El celular o el alcohol bajan lo que sientes esta noche y lo suben mañana. Elige una hora para dejar el celular o el vaso en otro cuarto.',
          'Pedir perdón por todo te va encogiendo. Guárdalo para los errores reales, y prueba “gracias por esperarme” en vez de “perdón por llegar tarde”.',
        ],
      },
      mission:
        'La próxima vez que quieras irte de donde está la gente, quédate diez minutos más.',
      carry:
        'Esconderte ayuda una hora. Diez minutos más con la gente ayudan más tiempo.',
    },
    {
      title: 'La voz crítica',
      opener:
        'Se te quema el arroz o pones una cifra mal en un reporte, y la voz en tu cabeza ya te está llamando inútil. Hoy escribes exactamente lo que dice y lo comparas con los hechos.',
      idea: [
        'La voz crítica toma un error y lo convierte en prueba sobre toda tu vida. Muchas veces suena como alguien de tu pasado, y parece verdad sobre todo porque la has escuchado muchísimas veces.',
        'Revisar un pensamiento lo pone a prueba. Escribe las palabras exactas, anota los hechos a favor y en contra, y luego escribe una versión que aceptaría alguien justo.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Escribe algo que te dijo hoy tu voz crítica y revísalo contra los hechos.',
      },
      mission:
        'Atrapa a tu voz crítica una vez antes de la noche y pregúntate: “¿Le diría esto a un amigo?”.',
      carry: 'Tu voz crítica habla fuerte. Hablar fuerte no le da la razón.',
    },
    {
      title: 'Toma distancia de la etiqueta',
      opener:
        'Una palabra como “fracaso” puede aparecer mientras lavas los platos o ves las buenas noticias de alguien, y quedarse en tu pecho el resto del día. Hoy practicas mantener esa palabra a cierta distancia.',
      idea: [
        'Algunos pensamientos se pegan como etiquetas: “Soy un fracaso”. “Soy una decepción”. Discutir con ellos puede hacerlos más fuertes. Tomar distancia es dar un paso atrás y ver el pensamiento como palabras que pasan por tu mente.',
        'Prueba a ponerle delante “Estoy teniendo el pensamiento de que”. Las palabras siguen ahí, y ganas un poco de distancia, la suficiente para elegir qué hacer después.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Elige la etiqueta que más escuchas y practica tomar distancia de ella.',
      },
      mission:
        'Ponle “Estoy teniendo el pensamiento de que” a la próxima etiqueta dura, en voz alta o por dentro.',
      carry:
        'Una etiqueta es solo un pensamiento, aunque aparezca todos los días.',
    },
    {
      title: '¿Culpa real o culpa falsa?',
      opener:
        'Si a tu mamá se le vuelve a subir la presión o un hermano toma una mala decisión, la culpa puede caerte encima como si tú lo hubieras causado. Hoy revisas cuánto de esa carga te toca de verdad.',
      idea: [
        'La culpa real corresponde a algo que hiciste o dejaste de hacer, y apunta a reparar. La culpa falsa es por cosas que nunca fueron tuyas, como las decisiones de otra persona o la enfermedad de alguien que quieres.',
        'La culpa falsa pesa igual. Pero no hay nada que reparar, porque no lo hiciste, así que lo único que puedes hacer con ella es soltarla.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Toca algo por lo que la gente suele sentir culpa y mira si te toca cargarlo.',
        options: [
          'Las decisiones de otra persona',
          'Que alguien me haya hecho daño',
          'Que un ser querido se enferme',
          'Decir que no',
          'Descansar',
          'Sobrevivir cuando otros no lo lograron',
          'Algo que hice a propósito para lastimar a alguien',
        ],
        replies: [
          'Las decisiones de otras personas les pertenecen a ellas. Quererlas no hace que sus decisiones sean una carga tuya.',
          'Que te lastimen o abusen de ti nunca es culpa de quien lo sufre. La responsabilidad es de quien lo hizo.',
          'Una enfermedad casi siempre tiene muchas causas, la mayoría fuera de tus manos. Puedes cuidar a esa persona y aun así soltar la culpa.',
          'Decir que no es un límite normal y sano. La culpa que sientes es real, y aun así no hay nada que reparar.',
          'Descansar es una necesidad básica. Puedes descansar sin ganártelo primero.',
          'Sobrevivir es algo que te pasó. Date permiso de llorar la pérdida, y habla con un psicólogo o una psicóloga si esta culpa sigue pesando mucho.',
          'Esta sí es culpa real, y te toca asumirla. Deja que te lleve a una disculpa honesta y a una forma de reparar.',
        ],
      },
      mission:
        'En un papelito, escribe una culpa que nunca fue tuya y luego táchala.',
      carry: 'Carga lo que es tuyo. Suelta lo que nunca lo fue.',
    },
    {
      title: 'Tu parte',
      opener:
        '¿Cuánto de lo que salió mal fue de verdad tuyo? Si la voz en tu cabeza dice “todo”, vale la pena revisar esa respuesta. Hoy calculas tu parte real, porción por porción.',
      idea: [
        'Cuando algo sale mal, la vergüenza dice que todo fue tu culpa. El pastel de la responsabilidad lo pone a prueba. Dibuja un círculo y dale una porción a cada causa que se te ocurra, como las decisiones de otros o el mal momento.',
        'Dibuja tu porción al final. Si empiezas por ti, tiendes a quedarte con el pastel entero. Lo que queda suele ser real, y más pequeño de lo que decía la vergüenza.',
      ],
      practice: {
        kind: 'pick',
        kit: 'owned',
        prompt:
          '¿Qué porciones te toca asumir? Toca las que encajen, y sé justo contigo.',
        options: [
          'No planeé lo suficiente',
          'No pedí consejo',
          'Escondí el problema',
          'Prometí demasiado',
          'No hice caso a las advertencias',
          'Rompí la confianza de alguien',
          'Dije algo que lastimó a alguien',
          'Dejé crecer un problema demasiado tiempo',
        ],
      },
      mission:
        'Dibuja tu propio pastel en papel, primero las otras causas, y colorea solo tu porción.',
      carry: 'Asume tu porción completa. Deja las demás donde corresponden.',
    },
    {
      title: 'Reparar',
      opener:
        'Puede que haya unas cuentas que no te animas a sacar, o una conversación con tus papás que sigues dejando para la otra semana. Hoy eliges una forma de empezar a reparar, y le pones fecha.',
      idea: [
        'La culpa que corresponde te está señalando una reparación, es decir, algo que ayude a la persona que lastimaste de una forma que pueda ver. Casi siempre empieza con la verdad y sigue con algo constante, como pagar un poco cada mes.',
        'Un gran gesto impresiona más o menos una semana. La confianza vuelve con lo aburrido hecho a tiempo, y cuando ya estás reparando, la culpa tiene menos que decir.',
      ],
      practice: {
        kind: 'pick',
        kit: 'repairs',
        prompt: '¿Cómo podrías empezar a reparar? Toca lo que encaje.',
        options: [
          'Pedir perdón con claridad',
          'Decir toda la verdad',
          'Pagar poco a poco',
          'Preguntar qué necesitan de mí',
          'Cumplir una promesa esta semana',
          'Arreglar lo que se pueda arreglar',
          'Llegar cuando digo que voy a llegar',
        ],
      },
      mission: 'Elige una reparación y escribe qué día la vas a hacer.',
      carry: 'La culpa sirve cuando te lleva a reparar.',
    },
    {
      title: 'Una disculpa de verdad',
      opener:
        'Casi todos hemos dicho alguna vez un “perdón” que terminaba en “pero estaba bajo mucha presión”, y sonó a excusa. Si le debes una disculpa a alguien, hoy te toca trabajar en decirla bien.',
      idea: [
        'Una disculpa de verdad nombra lo que hiciste, pide perdón sin “pero”, pregunta cómo le afectó a la otra persona y ofrece una forma de reparar. “Perdón, pero tenía mucho estrés” la vuelve una defensa.',
        'Discúlpate solo por lo que es tuyo. Después escucha, aunque cueste oírlo. El perdón puede tardar, o puede no llegar nunca, y esa parte le toca a la otra persona.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige un paso hacia una disculpa de verdad y márcalo cuando lo hagas.',
        options: [
          'Escribir una frase que nombre lo que hice',
          'Pedir perdón sin “pero”',
          'Preguntar cómo le afectó',
          'Ofrecer una forma de reparar',
          'Practicar mi disculpa una vez en voz alta',
        ],
      },
      mission:
        'Si es seguro buscar a esa persona, dale una disculpa clara, sin “pero”, a quien se la debes.',
      carry: 'Una disculpa de verdad no lleva “pero”, y después escuchas.',
    },
    {
      title: 'La vergüenza crece a escondidas',
      opener:
        'Los mensajes de tus amigos pueden quedarse semanas sin respuesta cuando contestar significaría explicar lo que pasó. Hoy piensas con quién podrías hablar con honestidad, aunque todavía no te animes a contárselo a nadie.',
      idea: [
        'En silencio, tu mente escribe la peor versión de lo que la gente piensa de ti, y nadie está ahí para corregirla. Contárselo a una persona que escucha sin juzgar te da una reacción real para comparar, y suele ser más amable que la que imaginabas.',
        'Volver a esconderte después de una buena semana es común. Cuando pase, piensa en una persona que ya haya sido amable contigo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt:
          '¿Con quién podrías hablar con honestidad? Toca todo lo que encaje.',
        options: [
          'Una amistad cercana',
          'Un hermano o una hermana',
          'Mi mamá o mi papá',
          'Mi pareja',
          'Un psicólogo o una psicóloga',
          'Un mentor o un líder en quien confío',
          'Una línea de ayuda gratuita',
        ],
      },
      mission:
        'Decide a quién se lo vas a contar esta semana y escribe su nombre donde lo veas.',
      carry:
        'La vergüenza crece a escondidas y se achica cuando una persona de confianza lo sabe.',
    },
    {
      title: 'Cuéntaselo a una persona',
      opener:
        'Un mensaje para contarle a alguien lo que de verdad pasó muchas veces se escribe y se borra varias veces antes de enviarse. Hoy le escribes uno a alguien de tu confianza, y decides si sale esta noche o se queda un tiempo en borradores.',
      idea: [
        'Que el primer mensaje sea corto. Di qué pasó y qué te gustaría de esa persona, aunque sea solo “¿Me puedes escuchar?”.',
        'Tú decides cuánto contar. Un mensaje de texto está bien para empezar, y lo demás lo puedes decir en persona después.',
      ],
      practice: {
        kind: 'tool',
        tool: 'message',
        prompt:
          'Escribe un mensaje corto y honesto para alguien de confianza. Envíalo ahora o guárdalo para después.',
      },
      mission: 'Envía el mensaje, o dilo en persona, a alguien de confianza.',
      carry:
        'Contárselo a una persona convierte un secreto en algo de lo que se puede hablar.',
    },
    {
      title: 'Palabras amables',
      opener:
        'La voz crítica suele tener una frase lista en cuanto abres una página de empleos o revisas tu saldo en el banco. Hoy eliges lo que te diría alguien que te quiere bien, las palabras que quieres oír en los días difíciles.',
      idea: [
        'La autocompasión es hablarte como le hablarías a un amigo que se equivocó y se siente fatal por eso.',
        'Puede parecer una forma de justificarte. En la práctica, a la gente que no se pasa el día atacándose le cuesta menos admitir lo que hizo y arreglarlo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Toca las palabras que quieres oír en un día difícil.',
        options: [
          'Me equivoqué, y sigo importando.',
          'Puedo asumir esto sin odiarme.',
          'Todo el mundo se equivoca, yo también.',
          'Un error no decide quién soy.',
          'Estoy aprendiendo, y aprender lleva tiempo.',
          'Puedo reparar las cosas paso a paso.',
          '¿Qué le diría a un amigo ahora mismo?',
          'Esto que siento pesa, y va a pasar.',
        ],
      },
      mission:
        'Pega tu frase amable favorita en el espejo donde te lavas los dientes.',
      carry:
        'Di la verdad sobre el error y trata con cariño a quien lo cometió.',
    },
    {
      title: 'Trátate como a alguien que quieres',
      opener:
        'Si te despiertas a las cinco con el pecho apretado y el peor día ya repitiéndose en tu cabeza, lo más probable es que tu mano vaya primero al celular. La práctica de hoy es hacer algo amable por ti en su lugar.',
      idea: [
        'Cuando duele, dilo tal cual, sin hacerlo más grande ni fingir que todo está bien. Luego háblate como le hablarías a un amigo que se despertó a las cinco sintiéndose así.',
        'Tu cuerpo puede ayudar. Una mano en el pecho y una respiración lenta pueden calmar la alarma que dispara la vergüenza. Las primeras veces se siente raro.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige un gesto amable contigo para hoy y márcalo cuando lo hagas.',
        options: [
          'Poner una mano en el pecho un minuto',
          'Decirme: “Esto es difícil, y es humano”',
          'Escribirme una frase amable',
          'Descansar sin ganármelo antes',
          'Comer bien y despacio',
          'Dar una caminata tranquila afuera',
          'Orar por esto',
        ],
      },
      mission:
        'Esta tarde, descansa quince minutos lejos del celular, sin ganártelo primero.',
      carry: 'Trátate hoy como tratarías a un amigo en tu lugar.',
    },
    {
      title: 'Es de humanos',
      opener:
        'Seguramente en tu familia hay alguien a quien le quebró el negocio, o que cargó una deuda por años sin decirle a nadie. Hoy pones a prueba la idea de que eres la única persona que ha fallado así.',
      idea: [
        'La vergüenza dice que eres la única persona que ha fallado tanto. Creerlo te aleja justo de la gente que más probablemente te diría: “A mí también me pasó”.',
        'La mayoría tiene un fracaso del que casi no habla, muchas veces de dinero. Recordarlo puede convertir “¿Qué me pasa?” en “Esto le pasa a la gente”.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Toca un pensamiento para ver una respuesta más amable y más cierta.',
        options: [
          'Nadie más fracasa así',
          'Otros nunca harían algo así',
          'Soy la única persona que se esconde',
          'Todos los demás tienen su vida resuelta',
          'Nadie me entendería',
        ],
        replies: [
          'Todos los días cierran negocios y la gente pierde dinero. Casi nadie lo publica.',
          'La mayoría ha hecho algo de lo que se arrepiente y se lo ha guardado. Puede que la gente cerca de ti entienda más de lo que crees.',
          'Esconderse es de lo más común que hace la gente con la vergüenza. Puedes empezar a salir de nuevo, una comida del domingo a la vez.',
          'Estás comparando tu interior con el exterior de los demás. Nadie publica el mes en que cerró su negocio.',
          'Seguramente alguien cerca de ti ha cargado algo parecido. Solo sabrás quién si se lo cuentas a algunas personas.',
        ],
      },
      mission:
        'Pregúntale a un familiar mayor o a una amistad por una vez que fracasó, y qué le ayudó.',
      carry: 'Mucha gente que respetas ha fallado en algo y no lo ha contado.',
    },
    {
      title: 'Enfrenta una cosa',
      opener:
        '¿Hay algún vecino al que esquivas en la calle, o una comida familiar para la que siempre te inventas una excusa? Hoy eliges una de esas cosas para enfrentarla, algo lo bastante pequeño para lograrlo antes de que termine el día.',
      idea: [
        'La vergüenza te aleja de las personas y los lugares que la despiertan. Evitarlos da más tranquilidad, y también te impide descubrir que puedes con ellos.',
        'Elige algo que hayas estado evitando y que sea lo bastante pequeño para hoy. Antes de ir, decide cuánto tiempo te vas a quedar, y date permiso de irte cuando se cumpla. Después de algunos intentos, deja de sentirse imposible.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige una cosa de la que te ha alejado la vergüenza y márcala cuando la hagas.',
        options: [
          'Sentarme con mi familia en una comida',
          'Contestar un mensaje que ignoré',
          'Revisar las cuentas diez minutos',
          'Responder en el grupo de WhatsApp',
          'Pasar por un lugar que he evitado',
          'Saludar a un vecino que he esquivado',
        ],
      },
      mission:
        'Elige un lugar o una persona de la que te ha alejado la vergüenza, ponte un límite de tiempo y ve.',
      carry: 'La vergüenza se achica un poco cada vez que vas de todos modos.',
    },
    {
      title: 'Quién quieres ser',
      opener:
        'Dentro de diez años, ¿qué quieres que diga tu familia de ti cuando salga tu nombre en la comida del domingo? Hoy eliges las palabras de quién quieres ser, pase lo que haya pasado antes.',
      idea: [
        'La vergüenza te deja la mirada clavada en lo que hiciste mal. Los valores la dirigen hacia quién quieres ser en tus mejores días. A diferencia de las metas, los valores nunca se terminan, y puedes vivirlos hoy, sea cual sea tu pasado.',
        'Elige algunos que te importen. Mañana vas a hacer una cosa que vaya con uno de ellos.',
      ],
      practice: {
        kind: 'pick',
        kit: 'values',
        prompt: '¿Quién quieres ser? Toca lo que más te importa.',
        options: [
          'Honestidad',
          'Cumplir mi palabra',
          'Amabilidad',
          'Valentía',
          'Esfuerzo',
          'Generosidad',
          'Alguien con quien mi familia pueda contar',
          'Ser un buen amigo o una buena amiga',
          'Paciencia conmigo y con los demás',
        ],
      },
      mission:
        'En un papel, escribe tu valor principal y una cosa que haría mañana alguien que vive así.',
      carry:
        'Tu pasado ya está escrito. Quién eres esta tarde todavía depende de ti.',
    },
    {
      title: 'Un paso desde tus valores',
      opener:
        'La honestidad o la responsabilidad pueden verse tan comunes como devolver una llamada cuando dijiste que lo harías, o mandar una solicitud de empleo antes de comer. Hoy eliges un paso así y te aseguras de darlo antes de dormir.',
      idea: [
        'Un valor significa algo cuando lo vives. Pregúntate: “¿Qué haría en la próxima hora alguien de fiar?”. Luego haz esa sola cosa, aunque sea pasar por alguien a la hora acordada.',
        'La vergüenza dice que nada cuenta hasta que toda tu vida esté arreglada. Una solicitud de empleo enviada hoy cuenta hoy, diga lo que diga la vergüenza.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige un paso desde tus valores para hoy y márcalo cuando lo hagas.',
        options: [
          'Cumplir una promesa pequeña',
          'Mandar una solicitud de empleo o un mensaje',
          'Ayudar en casa sin que me lo pidan',
          'Hacer algo que he estado posponiendo',
          'Darle diez minutos a alguien que lo necesita',
          'Agradecerle a alguien que me apoyó',
        ],
      },
      mission:
        'Antes de dormir, anota una cosa que hiciste hoy que vaya con tus valores, aunque sea pequeña.',
      carry: 'Una promesa cumplida dice más de ti que cualquier etiqueta.',
    },
    {
      title: 'Señales de que te estás escondiendo otra vez',
      opener:
        'Después de un rechazo o una semana pesada, lo primero que se va suele ser algo pequeño, como contestar llamadas o comer con la familia. Hoy haces la lista de tus primeras señales para que sea más fácil notarlas.',
      idea: [
        'Esconderse casi siempre vuelve despacio. Te saltas una llamada, luego inventas una excusa para no ir a comer, y una semana después ya estás otra vez en tu cuarto. Los primeros cambios son los más fáciles de revertir.',
        'Escribe tus señales ahora, mientras estás en un buen momento, porque te va a costar más verlas cuando ya hayan empezado. Cuando veas una, escríbele a alguien o abre tu plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'Toca las primeras señales que te gustaría detectar.',
        options: [
          'Ignorar llamadas y mensajes',
          'Desvelarme con el celular',
          'Inventar excusas para no ver a mi familia',
          'Decir “estoy bien” cuando no lo estoy',
          'Trabajar de más para no pensar',
          'Tomar más alcohol de lo normal',
          'Contestarle mal a la gente cercana',
          'Volver a pedir perdón por todo',
          'Saltarme comidas',
        ],
      },
      mission:
        'Cuéntale a una persona tus primeras señales y pídele que te avise si nota alguna.',
      carry:
        'Notar una señal a tiempo ya es ganar. Evita que un mal día se vuelva un mal mes.',
    },
    {
      title: 'Tus próximos pasos',
      opener:
        'La próxima noche difícil probablemente llegue después de una fiesta familiar o de otro rechazo, a eso de las once, cuando empiezan los pensamientos de siempre. Hoy eliges los pasos que van en tu plan para ese momento.',
      idea: [
        'Un plan que puedes revisar funciona mejor que una buena intención. “Ser mejor persona” no se puede revisar. “Un café con una amistad cada jueves”, sí.',
        'Elige los pasos que encajen con tu vida, y asegúrate de que al menos uno sea para las noches difíciles. Mañana van a estar en tu plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt: 'Toca los próximos pasos que vas a dar.',
        options: [
          'Seguir con mi plan para reparar',
          'Hablar cada semana con alguien de confianza',
          'Estar presente en los ratos en familia',
          'Seguir buscando trabajo o estudios',
          'Usar mis palabras amables en días difíciles',
          'Ir con un psicólogo o una psicóloga si pesa mucho',
          'Descansar sin culpa',
          'Volver a este plan cada semana',
        ],
      },
      mission:
        'Agrega un próximo paso al calendario de tu celular, con día y hora.',
      carry: 'Un plan con día y hora vale más que una gran promesa.',
    },
    {
      title: 'Tu plan',
      opener:
        'Todo lo que tocaste en estas semanas, desde lo que quieres recuperar hasta a quién podrías escribirle a medianoche, está ahora reunido en tu plan, en esta página. Léelo una vez ahora y decide cuándo lo vas a abrir otra vez.',
      idea: [
        'El día 1 elegiste lo que querías recuperar. Desde entonces dibujaste tu porción del pastel, y quizá pediste perdón sin un “pero”. Algunas cosas salieron bien y otras no.',
        'La vergüenza va a volver algunas noches, muchas veces después de un rechazo o una reunión familiar. Esas son las noches para abrir este plan y escribirle a la persona de tu lista.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Este es el plan que armaste. Léelo completo una vez ahora, y ábrelo de nuevo la próxima vez que la vergüenza te diga que te quedes en tu cuarto.',
      },
      mission:
        'Léele tu plan a una persona de confianza, o tómale una captura de pantalla para tenerlo a mano en una noche difícil.',
      carry: 'Puedes asumir tu pasado y aun así tener un lugar en la mesa.',
    },
  ],
};
