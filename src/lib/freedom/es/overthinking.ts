import type { FreedomPathContent } from '../types';

export const OVERTHINKING_ES: FreedomPathContent = {
  slug: 'overthinking',
  metaTitle: 'Cómo dejar de pensar de más en 21 días | HopeBegins',
  metaDescription:
    'Un programa gratis de 21 días para dejar de pensar de más. Unos minutos al día: una idea corta, una práctica que haces tocando y una misión pequeña para el día.',
  keywords: [
    'cómo dejar de pensar de más',
    'cómo dejar de sobrepensar',
    'pensar demasiado',
    'cómo dejar de pensar de más en la noche',
    'cómo dejar de preocuparme',
    'rumiación',
    'no puedo dejar de pensar',
    'sobrepensar todo',
  ],
  intro: [
    'Este programa es para ti si tu mente no suelta las cosas, ya sea una conversación que repites de regreso a casa o los “¿y si…?” sobre mañana que empiezan cuando se apaga la luz. Pensar de más se siente como resolver el problema, aunque casi siempre solo te quita el sueño. En 21 días aprendes a atrapar un bucle a tiempo y salir de él, y terminas con un plan hecho con tus propias respuestas.',
    'Cada día toma unos cinco minutos. Empieza con una línea sobre tu propio día, y luego te da una idea corta de la terapia cognitivo conductual, una práctica que haces tocando la pantalla y una misión para más tarde. Un chequeo diario cuenta los días en que sales de un bucle, y ese total nunca baja. Un día que faltes o una noche en que gane el bucle no reinician nada, y tus respuestas se quedan en tu celular.',
  ],
  marker: {
    ask: '¿Saliste hoy de un bucle?',
    yes: 'Hoy salí de un bucle',
    hard: 'Hoy ganó el bucle',
    yesReply:
      'Bien hecho. Cada vez que sales de uno, el siguiente bucle es un poco más fácil de ver.',
    hardReply:
      'Hay días en que gana el bucle. Anota a qué hora te atrapó, y mañana a esa hora ten algo preparado. Por ahora, ponle delante “Estoy teniendo el pensamiento de que” y da un paso atrás. Tu total sigue igual.',
    count: {
      one: '{n} día fuera del bucle',
      many: '{n} días fuera del bucle',
    },
  },
  sos: {
    label: '¿Le estás dando vueltas a algo?',
    note: 'Toma distancia del pensamiento en dos minutos',
    tool: 'unhook',
  },
  wins: {
    one: '{n} bucle del que saliste',
    many: '{n} bucles de los que saliste',
  },
  kit: {
    reasons: 'Por qué hago esto',
    loops: 'A qué le da vueltas mi mente',
    times: 'Cuándo empiezan los bucles',
    signs: 'Señales tempranas de que estoy en un bucle',
    swaps: 'Lo que me saca del bucle',
    words: 'Lo que me digo',
    setup: 'Cómo preparo mi celular y mis noches',
    people: 'Con quién puedo hablar',
  },
  help: {
    title: 'Cuándo buscar más ayuda',
    text: [
      'Habla con un médico o con un profesional de salud mental si pensar de más viene con ánimo bajo casi todos los días durante dos semanas o más, o si llevas semanas durmiendo mal. Busca ayuda también si tus pensamientos te asustan o no se detienen, o si no te dejan funcionar en el trabajo, la escuela o el día a día.',
      'La terapia funciona bien para pensar de más. La terapia cognitivo conductual con un profesional te enseña el mismo tipo de herramientas que este programa, con alguien a tu lado que las adapta a tu vida.',
      'Si tienes pensamientos de quitarte la vida, llama ahora a la línea de crisis de tu país o ve a la sala de urgencias más cercana. El número está en esta página, y hay alguien listo para escucharte.',
    ],
  },
  days: [
    {
      title: 'El bucle',
      opener:
        '¿En qué está tu mente cuando se apagan las luces y por fin dejas el celular boca abajo? A algunas personas les vuelve una conversación de esa tarde, y a otras una cuenta que vence antes de que te paguen. Hoy nombras los temas a los que vuelve la tuya.',
      idea: [
        'Pensar de más se siente como resolver algo, como si la respuesta estuviera a una vuelta más. Casi siempre la hora termina donde empezó, y con más cansancio.',
        'Viene en dos formas. La rumiación repite el pasado, como lo que dijiste o lo que debiste hacer. La preocupación ensaya el futuro y todo lo que podría salir mal. Las dos dan vueltas sin llegar a ningún lado. Para salir, ayuda saber a qué temas vuelve tu mente.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿A qué le da más vueltas tu mente? Toca todas las que encajen.',
        kit: 'loops',
        options: [
          'Cosas que dije o hice',
          'Mis errores',
          'Lo que la gente piensa de mí',
          'El futuro',
          'El dinero',
          'Las relaciones',
          'Las decisiones',
          'Mi salud',
          'El trabajo o la escuela',
        ],
      },
      mission:
        'En cualquier papelito, escribe lo que tu mente repitió más hoy. Bastan unas palabras.',
      carry:
        'Hoy atrapa a tu mente dando vueltas. Ese es todo el trabajo del día uno.',
    },
    {
      title: 'Cuándo empieza',
      opener:
        'La repetición puede empezar justo después de mandar un mensaje, o cuando la casa por fin se queda en silencio y solo se oye el ventilador. Hoy estás pendiente del momento en que empiezan tus bucles, y lo anotas.',
      idea: [
        'Los bucles suelen tener horario. Para mucha gente es en la cama con la luz apagada. Para otras personas, justo después de una conversación, o de regreso a casa.',
        'Si conoces tus horas, puedes tener algo listo antes de que llegue el bucle. Los próximos días te dan cosas para tener a la mano.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Cuándo suelen empezar tus bucles? Toca todas las que encajen.',
        kit: 'times',
        options: [
          'En la cama, antes de dormir',
          'Después de hablar con alguien',
          'Después de mandar un mensaje',
          'Cuando no hay nadie conmigo',
          'Mientras veo redes',
          'En la ducha',
          'En el trayecto',
          'Después de un error',
          'Cuando me gana el cansancio',
        ],
      },
      mission:
        'Cada vez que empiece un bucle hoy, anota la hora y dónde estás.',
      carry:
        'Cuando empiece un bucle hoy, mira el reloj. Tus bucles probablemente tienen horario.',
    },
    {
      title: 'Ponle nombre',
      opener:
        'Cuando tu dedo sube a releer el chat de ayer antes de que lo decidas, el bucle ya empezó. Hoy practicas atrapar ese momento y ponerle nombre.',
      idea: [
        'Nombrar un bucle suena demasiado simple para funcionar. Decir por dentro “ahí está el bucle otra vez” te pone un paso fuera del pensamiento. Hablas de él en vez de estar dentro de él.',
        'El pensamiento casi nunca se va enseguida. Lo que ganas es un segundo o dos para elegir qué hacer, y hay días en que eso basta para soltar el celular.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una forma de nombrar un bucle hoy.',
        options: [
          'Decir por dentro “ahí está el bucle”',
          'Ponerle un apodo a mi bucle de siempre',
          'Nombrar el tema en tres palabras',
          'Exhalar despacio después de nombrarlo',
        ],
      },
      mission:
        'Lleva hoy en un papel la cuenta de los bucles que nombras, y revisa el número en la noche.',
      carry:
        'Ahí está el bucle otra vez. Nómbralo y vuelve a lo que estabas haciendo.',
    },
    {
      title: '¿Puedo hacer algo ahora?',
      opener:
        'Algunas preocupaciones te acompañan toda la semana, del trayecto de la mañana a la mesa de la cena. ¿Hay algo que de verdad puedas hacer hoy con las tuyas? Las vas a ordenar según esa respuesta, y actúas en las que tengan un sí.',
      idea: [
        'Algo de preocupación sirve. Si tienes un examen el viernes, te puede empujar a estudiar esta noche. Otras preocupaciones no te dan nada que hacer, como qué quiso decir alguien con una respuesta cortante.',
        'Así que ordénalas. Si hay algo que hacer, la preocupación se vuelve una tarea, y haces la tarea. Si no lo hay, déjala a un lado y sigue con tu día.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Piensa en una preocupación. ¿Qué opción le queda mejor?',
        options: [
          'Puedo hacer algo hoy',
          'Puedo hacer algo más adelante',
          'No está en mis manos',
          'Todavía no lo sé',
        ],
        replies: [
          'Entonces se puede volver una tarea. Busca la parte que podrías hacer en diez minutos, y haz esa parte hoy.',
          'Ponla en tu calendario con día y hora. Hasta entonces, puede esperar.',
          'Esta es la más difícil de soltar. Déjala a un lado, y usa esa energía en algo que puedas cambiar hoy.',
          'Averigua cuándo vas a saber más, como una fecha de respuesta, y deja la preocupación a un lado hasta ese día.',
        ],
      },
      mission:
        'Elige la preocupación en la que sí puedes actuar, y haz la primera parte antes de la cena.',
      carry:
        'Pregúntate una vez: ¿puedo hacer algo con esto ahora? Si sí, hazlo. Si no, suéltalo.',
    },
    {
      title: 'Toma distancia de un pensamiento',
      opener:
        'Un pensamiento como “lo arruiné” puede seguirte del desayuno al almuerzo, repitiéndose mientras haces todo lo demás. Hoy pruebas una frase corta que te deja oírlo sin que te arrastre.',
      idea: [
        'Algunos pensamientos te enganchan como un anzuelo: “Hice el ridículo”. “Están enojados conmigo”. Cuanto más discutes con ellos, más fuerte se agarran.',
        'En vez de discutir, ponle delante “Estoy teniendo el pensamiento de que”. Son las mismas palabras, y ahora es algo que ves pasar, como un bus que no vas a tomar. Puede que siga volviendo. Igual sigues con tu día.',
      ],
      practice: {
        kind: 'tool',
        tool: 'unhook',
        prompt:
          'Elige un pensamiento que no te suelta, y toma distancia de él.',
      },
      mission:
        'Escribe en papel el pensamiento más pegajoso de hoy, empezando con “Estoy teniendo el pensamiento de que”, y luego dóblalo y guárdalo.',
      carry:
        'Cuando un pensamiento te atrape hoy, ponle delante “Estoy teniendo el pensamiento de que”.',
    },
    {
      title: 'La preocupación tiene cita',
      opener:
        'Las preocupaciones no preguntan si es buen momento. Llegan a mitad de tu clase, o mientras cuentas el cambio en la tiendita. Hoy les das un tiempo solo para ellas, y practicas decirles que esperen.',
      idea: [
        'Decirte que dejes de preocuparte casi nunca funciona. Darle una cita a la preocupación funciona mejor: 15 minutos a la misma hora cada día, después de cenar y bastante antes de dormir.',
        'Durante el día, cuando salte una preocupación, escribe una palabra que la resuma y dile: “Después”. En tu tiempo para preocuparte, revisa la lista. Cuando suene el temporizador, para, aunque no hayas terminado.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Guarda lo que traes en la mente para tu tiempo para preocuparte, o empieza ese tiempo ahora.',
      },
      mission:
        'Pon hoy un temporizador de 15 minutos para tu tiempo para preocuparte, y para cuando suene, aunque vayas a media preocupación.',
      carry:
        'Cuando llegue una preocupación hoy, dile: después, en mi tiempo para preocuparme.',
    },
    {
      title: 'Sal de tu cabeza',
      opener:
        '¿Cuánto de una espera larga pasas de verdad donde estás? En la fila de la clínica o en el tráfico, casi todos estamos en otro lado, repitiendo o ensayando. Hoy usas tus sentidos para volver al lugar donde estás.',
      idea: [
        'Pensar de más pasa en el pasado o en el futuro. Tus ojos y tus oídos solo pueden informar sobre el ahora. Si te obligas a nombrar lo que tienes enfrente, queda menos espacio para la repetición.',
        'Probablemente a la mitad vuelvas al bucle. Cuando pase, empieza otra vez desde lo último que nombraste.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt: 'Usa tus cinco sentidos para volver a donde estás.',
      },
      mission:
        'En tu próximo trayecto o en la próxima fila de hoy, nombra tres cosas que veas y dos que oigas.',
      carry:
        'Cuando tu cabeza no te suelte, mira a tu alrededor y nombra tres cosas que puedas ver.',
    },
    {
      title: '¿Es verdad?',
      opener:
        '“Siempre lo arruino todo.” “Nunca voy a tener mi vida en orden.” En la noche, pensamientos así pueden sonar a hechos. Hoy revisas el que más fuerte te suena contra lo que de verdad sabes.',
      idea: [
        'Los bucles muchas veces funcionan con pensamientos que se sienten ciertos y nadie revisa: “Arruiné todo”, “Les caigo mal”. Son trampas de pensamiento, como sacar conclusiones apresuradas o esperar lo peor.',
        'Para revisar uno, haz la lista de lo que lo apoya y lo que no, como si una persona querida lo hubiera dicho de sí misma. Luego escribe una versión que encaje con las dos listas. Busca una que puedas creer aunque sea un poco.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Elige el pensamiento más fuerte de hoy y revisa qué tan cierto es.',
      },
      mission:
        'Hoy en el almuerzo, escribe un hecho que no encaje con tu pensamiento más fuerte.',
      carry:
        'Un pensamiento que se siente cierto igual merece una revisión. Pregúntate: ¿qué le diría a alguien que quiero?',
    },
    {
      title: 'Actúa en vez de analizar',
      opener:
        'Reescribir una línea durante una hora te puede dejar con un sexto borrador muy parecido al segundo. Cuando lo notes hoy, cierra la laptop y dale a tus manos un trabajo de diez minutos.',
      idea: [
        'Pensar más casi nunca te saca de un bucle. Lavar los platos o mandar ese correo puede que sí, porque tu atención tiene que irse a tus manos un rato.',
        'Elige algo que puedas terminar en unos diez minutos. Las tareas que temes muchas veces resultan más pequeñas cuando empiezas, y aunque no sea así, los platos quedan lavados.',
      ],
      practice: {
        kind: 'tool',
        tool: 'one-thing',
        prompt: 'Elige una cosa pequeña y hazla, en vez de pensar en ella.',
      },
      mission:
        'Antes de la cena, arregla o termina en casa una cosa pequeña que has estado posponiendo.',
      carry:
        'Cuando te descubras analizando, haz una cosa pequeña con las manos.',
    },
    {
      title: 'Decisiones suficientemente buenas',
      opener:
        'Frente al menú del día, con la fila creciendo detrás de ti, cada plato puede parecer una decisión de la que te vas a arrepentir. Hoy les pones un límite de tiempo a las decisiones pequeñas, y te quedas con lo que elijas.',
      idea: [
        'Pensar de más puede convertir elegir el almuerzo en un trabajo de media hora. Comparar cada opción se siente responsable. En las decisiones pequeñas las opciones suelen ser muy parecidas, así que comparar de más solo suma estrés.',
        'Ponle un límite a las decisiones pequeñas, como dos minutos o contar hasta diez, y deja de revisar cuando ya elegiste. A veces vas a elegir la peor. En el almuerzo, eso te cuesta un almuerzo regular.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una decisión pequeña para tomar rápido hoy.',
        options: [
          'Contestar un mensaje sin reescribirlo',
          'Elegir qué ponerme en un minuto',
          'Elegir una serie y quedarme con ella',
          'Comprar la cosa o dejarla ir',
          'Decir sí o no a un plan',
        ],
      },
      mission:
        'En tu próxima comida, elige qué comer antes de contar hasta diez.',
      carry:
        'Para decisiones pequeñas, dos minutos bastan. Elige, y déjalo así.',
    },
    {
      title: 'El reflector alumbra menos',
      opener:
        'Si en la comida del domingo tu tío te pregunta si ya encontraste trabajo y te ríes un poco demasiado fuerte, ese momento se puede repetir toda la tarde. Hoy descubres cuánta atención te pone la gente en realidad.',
      idea: [
        'Después de algo incómodo, puede parecer que todos lo vieron y todos lo van a recordar. En psicología se le llama efecto reflector. Casi todo el mundo anda ocupado con sus propias preocupaciones y nos pone mucha menos atención de lo que creemos.',
        'El momento que sigues repitiendo probablemente ya se borró para la otra persona, aunque para ti no.',
      ],
      practice: {
        kind: 'pick',
        prompt: '¿Cuál se te ha estado repitiendo? Tócalo.',
        options: [
          'Algo incómodo que dije',
          'Un mensaje que no me han contestado',
          'Un error en el trabajo o la escuela',
          'Cómo me veía',
          'Alguien parecía molesto',
        ],
        replies: [
          'Una frase incómoda casi siempre se les borra de la cabeza con el siguiente tema. Quien la sigue repitiendo eres tú.',
          'Visto y sin respuesta casi siempre es falta de tiempo o de datos. Si importa, mañana puedes mandar un solo mensaje más.',
          'Quien vio el error seguramente ha visto muchos otros. Tú vas a recordar este más tiempo que esa persona.',
          'Casi todo el mundo anda revisando cómo se ve, así que lo que te molestó de tu aspecto probablemente ni lo notaron.',
          'Su humor probablemente venía de su propio día. Si todavía te molesta, pregúntale directamente.',
        ],
      },
      mission:
        'En tu próxima comida con otras personas, cuenta cuántas veces la conversación gira hacia ti.',
      carry:
        'La gente piensa en ti mucho menos de lo que temes. Suelta la repetición cuando la atrapes.',
    },
    {
      title: 'Pantallas que alimentan el bucle',
      opener:
        'Un mensaje en visto puede convertirse en una docena de relecturas del chat antes de medianoche, más algunas respuestas que escribes y borras. Hoy preparas tu celular para que eso cueste más.',
      idea: [
        'El celular hace muy fácil alimentar un bucle. Relees un chat viejo para revisar tu tono, o buscas un síntoma a medianoche. Parece que eso va a calmar la preocupación, y casi siempre la aumenta.',
        'Cambiar cómo tienes configurado el celular funciona mejor que depender de la fuerza de voluntad a la una de la mañana. Elige uno o dos cambios que de verdad mantendrías esta semana.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Elige los cambios que vas a probar esta semana.',
        kit: 'setup',
        options: [
          'El celular se carga fuera de mi cuarto',
          'No releer chats viejos',
          'No revisar si alguien está en línea',
          'Silenciar un grupo con muchos mensajes',
          'Noticias una vez al día',
          'No buscar síntomas',
          'Una hora sin pantallas antes de dormir',
          'Notificaciones apagadas en la noche',
        ],
      },
      mission:
        'Busca un enchufe fuera de tu cuarto, o al otro lado del cuarto, y deja ahí tu celular esta noche.',
      carry:
        'Antes de releer o buscar, haz una pausa y pregúntate: ¿esto lo calma, o lo alimenta?',
    },
    {
      title: 'Vacía tu cabeza antes de dormir',
      opener:
        'Si te quedas en la oscuridad repasando el día de mañana una y otra vez para que no se te olvide nada, tu cabeza está haciendo el trabajo de una libreta. Esta noche le pasas ese trabajo a una nota.',
      idea: [
        'Los bucles suben de volumen en la noche. La casa está en silencio, y un cerebro con sueño hace que cada preocupación se vea más grande de lo que se verá en el desayuno.',
        'Un minuto antes de dormir, pon cada preocupación en una o dos palabras, aunque sea con un toque. Ya escrita, hay menos razón para seguir repasándola en la oscuridad para no olvidarla.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-note',
        prompt:
          'Esta noche, nombra lo que traes en la mente para que pueda esperar hasta mañana.',
      },
      mission:
        'Deja un lápiz y un papel junto a tu cama. Si llega una preocupación en la noche, escribe una palabra y vuelve a acostarte.',
      carry:
        'En la noche las preocupaciones se ven más grandes. Escribe la palabra y atiéndela en la mañana.',
    },
    {
      title: 'Lo que te atrapa por completo',
      opener:
        '¿Hay algo que podrías hacer durante horas sin revisar el celular ni una vez, como tocar la guitarra o jugar un partido en la cancha del barrio? Haz una lista de lo que te atrapa así, para tenerla lista cuando empiece un bucle.',
      idea: [
        'Un bucle necesita tu atención para seguir. Las cosas que se la llevan toda, como cocinar o arreglar algo, le dejan menos con qué funcionar. Las mejores usan las manos.',
        'Piensa en la última vez que perdiste la noción del tiempo de una buena manera. Lo que estabas haciendo va a tu lista para la próxima vez que empiece un bucle.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué te atrapa tanto que el bucle se calla? Toca todas las que encajen.',
        kit: 'swaps',
        options: [
          'Cocinar',
          'Tocar un instrumento o cantar',
          'Dibujar o escribir',
          'Un juego',
          'Hacer deporte',
          'Arreglar algo',
          'Cuidar plantas',
          'Leer',
          'Caminar con alguien',
        ],
      },
      mission:
        'Pasa hoy 20 minutos en algo que te atrape, con el celular en otro cuarto.',
      carry:
        'Cuando empiece un bucle, busca algo que te ocupe las manos o la mente.',
    },
    {
      title: 'Una voz más amable',
      opener:
        '¿Cómo te hablas después de un correo de rechazo, o de un error en el trabajo? Para mucha gente, la voz en su cabeza se vuelve dura muy rápido. Hoy eliges las frases que te gustaría oír en su lugar.',
      idea: [
        '“¿Por qué no puedo dejar de pensar en esto?” suena a pregunta. Dentro de un bucle funciona como una segunda preocupación encima de la primera. Ayuda más una frase tranquila, de las que usaría alguien que te quiere para calmarte.',
        'Elige frases que de verdad dirías. Las cortas son más fáciles de recordar cuando tu mente está ocupada.',
      ],
      practice: {
        kind: 'pick',
        prompt: 'Elige las frases que te gustaría oír cuando empieza un bucle.',
        kit: 'words',
        options: [
          'Darle otra vuelta no lo va a arreglar',
          'Esto puede esperar a mi tiempo para preocuparme',
          'Suficientemente bueno es suficiente',
          'Todavía no puedo saberlo, y está bien',
          'Los pensamientos no son hechos',
          'De vuelta a lo que tengo enfrente',
          'Ya he salido de cosas difíciles antes',
        ],
      },
      mission:
        'Escribe hoy tu frase favorita en un papelito y guárdala en tu billetera.',
      carry: 'Cuando empiece un bucle hoy, dite una de tus frases, despacio.',
    },
    {
      title: 'Tal vez sí, tal vez no',
      opener:
        'Después de una entrevista o un estudio médico, la espera te puede llenar toda una noche de “¿y si…?”. Hoy practicas una respuesta corta que no intenta resolver nada.',
      idea: [
        'Mucho de pensar de más es buscar certeza: que el examen salió bien, que nadie está molesto contigo. Casi nada en la vida se puede saber con certeza, así que la búsqueda nunca termina.',
        'Contestar un “¿y si…?” con “tal vez sí, tal vez no” deja la pregunta abierta a propósito. Se va a sentir sin terminar. Las ganas de resolverlo son lo que mantiene el bucle andando, así que acostumbrarte a esa sensación es la práctica.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una forma de practicar hoy vivir sin saber.',
        options: [
          'Contestar un “¿y si…?” con “tal vez sí, tal vez no”',
          'Dejar hoy una pregunta sin respuesta',
          'Saltarme una búsqueda de respuestas',
          'Hacer un plan sin plan B',
          'Confiar en una decisión que ya tomé',
        ],
      },
      mission:
        'Deja cerrados el correo y los chats una hora esta tarde, y haz algo con las manos.',
      carry:
        'Cuando llegue un “¿y si…?”, contesta: tal vez sí, tal vez no. Y vuelve a tu día.',
    },
    {
      title: 'Háblalo, una vez',
      opener:
        '“¿Pero de verdad te parece bien?” Si ya le preguntaste eso tres veces a tu hermana mayor o a tu mejor amigo sobre una sola decisión, hoy ves con quién hablar, y practicas preguntar una sola vez.',
      idea: [
        'Decir una preocupación en voz alta a alguien de confianza puede achicarla. Oírla con tu propia voz, y oír lo que piensa la otra persona, la regresa a su tamaño real.',
        'El problema es hacer la misma pregunta una y otra vez. Cada respuesta trae unos minutos de alivio, luego vuelve la duda y preguntas otra vez. Dilo una vez, y deja que su respuesta se quede.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Con quién podrías hablar cuando una preocupación pesa? Toca a quien se te venga a la mente.',
        kit: 'people',
        options: [
          'Un amigo o una amiga',
          'Alguien de mi familia',
          'Mi pareja',
          'Un mentor o líder de confianza',
          'Un psicólogo o una psicóloga',
          'Una línea de ayuda gratuita',
        ],
      },
      mission:
        'Cuéntale hoy una preocupación a una persona de confianza, y haz tu pregunta una sola vez.',
      carry: 'Pregunta una vez, y deja que su respuesta baste.',
    },
    {
      title: 'Puedes equivocarte',
      opener:
        'Leer un mensaje cuatro veces antes de mandarlo, y una más después para buscar errores, se come buena parte de tu día. Hoy practicas dar por terminada una cosa pequeña antes de que quede perfecta.',
      idea: [
        'El perfeccionismo y pensar de más van juntos. Si cada mensaje y cada decisión tienen que ser perfectos, tu mente los va a revisar una y otra vez. La vara está tan alta que nada se siente terminado.',
        'Practica dejando ir cosas pequeñas imperfectas a propósito, y mira qué pasa. Casi siempre, nada. Después de unas cuantas veces, revisar una vez empieza a sentirse suficiente.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una cosa pequeña e imperfecta para hacer hoy.',
        options: [
          'Subir una foto sin volver a tomarla',
          'Dejar sin hacer algo pequeño a propósito',
          'Hacer una pregunta en el trabajo o en clase',
          'Compartir una idea antes de que esté perfecta',
          'Reírme de un error pequeño',
        ],
      },
      mission:
        'Manda hoy un mensaje o un correo después de leerlo una sola vez, y no lo vuelvas a abrir.',
      carry: 'Deja ir hoy una cosa después de leerla una sola vez.',
    },
    {
      title: '¿Qué harías con ese tiempo?',
      opener:
        'Pensar de más te quita más que el sueño. Te puede quitar toda una comida del domingo en casa de tu abuela, con la mitad de tu mente en otro lado. Hoy nombras para qué quieres recuperar ese tiempo.',
      idea: [
        'Prueba sumar las horas que los bucles te quitaron esta semana, en vela o releyendo chats. ¿Qué harías si recuperaras aunque sea la mitad?',
        'Escribe tu respuesta. En una mala noche, “quiero dormir” es más fácil de poner en práctica que “debería dejar de pensar de más”.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Por qué quieres salir de los bucles? Toca todas las que encajen.',
        kit: 'reasons',
        options: [
          'Para dormir mejor',
          'Para estar presente con la gente que quiero',
          'Para sacar las cosas adelante',
          'Para disfrutar mi tiempo libre',
          'Para sentir menos carga encima',
          'Para decidir más rápido',
          'Para tratarme con más amabilidad',
        ],
      },
      mission:
        'Pon tu razón principal en una tarjeta junto a donde cargas el celular en la noche.',
      carry:
        'Cuando un bucle te arrastre hoy, recuerda para qué quieres recuperar ese tiempo.',
    },
    {
      title: 'Señales tempranas',
      opener:
        'Antes de que un bucle tome el control, puede que se te apriete la mandíbula, o que tu dedo abra el mismo correo por tercera vez. Hoy encuentras las señales que suelen aparecer primero en ti.',
      idea: [
        'Los bucles van creciendo. Puede empezar con releer un mensaje, y una hora después estás repasando toda la semana. Salir es mucho más fácil en los primeros minutos.',
        'Algunas señales tempranas son cosas que haces, como volver a revisar. Otras están en tu cuerpo, como la mandíbula apretada. Elige las que suelen aparecer primero en ti.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué te avisa que está empezando un bucle? Toca todas las que encajen.',
        kit: 'signs',
        options: [
          'Releer mensajes',
          'Repasar una conversación en mi cabeza',
          'No poder dormir',
          'Hacer la misma pregunta otra vez',
          'Revisar las cosas una y otra vez',
          'Posponer decisiones',
          'Mandíbula u hombros tensos',
          'Pasar el dedo por las redes sin ver nada',
        ],
      },
      mission:
        'Hoy en el almuerzo y en la cena, detente diez segundos y busca tus señales tempranas.',
      carry:
        'Cuando notes una señal temprana hoy, sal en ese momento, mientras el bucle todavía es pequeño.',
    },
    {
      title: 'Tu plan',
      opener:
        'Una noche de cansancio o de espera por noticias, un bucle todavía puede empezar a las 2 de la mañana. Durante 20 días fuiste eligiendo lo que te ayuda a salir. Hoy esas elecciones se vuelven un solo plan que puedes abrir cuando pase.',
      idea: [
        'Probablemente vas a seguir pensando de más a veces, y algunas noches va a ganar el bucle. Lo que tienes ahora son algunas cosas para probar cuando empiece, como nombrar el bucle o guardarlo para tu tiempo para preocuparte.',
        'Tu plan de abajo está hecho con lo que elegiste. Cuando vuelva un bucle, ábrelo y prueba lo primero que encaje. Si olvidaste cómo funciona una herramienta, puedes volver a abrir cualquiera de los 21 días.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Aquí está el plan que armaste con lo que elegiste en estos 21 días.',
      },
      mission:
        'Copia las líneas de tu plan que necesitarías a las 2 de la mañana, y pégalas cerca de tu cama.',
      carry:
        'Cuando empiece el próximo bucle, abre tu plan y prueba lo primero que tenga.',
    },
  ],
};
