import type { FreedomPathContent } from '../types';

export const ANXIETY_ES: FreedomPathContent = {
  slug: 'anxiety',
  metaTitle: 'Libre de la ansiedad: un programa de 21 días | HopeBegins',
  metaDescription:
    'Un programa gratis de 21 días para la ansiedad. Unos minutos al día: respiración lenta, revisar pensamientos ansiosos y enfrentar lo que evitas, paso a paso.',
  keywords: [
    'cómo controlar la ansiedad',
    'cómo calmar la ansiedad',
    'cómo quitar la ansiedad',
    'ejercicios para la ansiedad',
    'terapia cognitivo conductual para la ansiedad',
    'qué hacer cuando tienes ansiedad',
    'qué hacer en un ataque de pánico',
  ],
  intro: [
    'Este programa es para ti si la ansiedad se mete en tu día, desde el pecho apretado antes del trabajo hasta las invitaciones que sigues rechazando. En 21 días aprendes cómo funciona la ansiedad en tu cuerpo y en tus pensamientos, y practicas lo que le baja el volumen: empiezas con la respiración lenta y terminas enfrentando lo que evitas, de lo más fácil a lo más difícil.',
    'Cada día toma unos minutos. Empieza con una línea sobre tu propio día, y luego te da una idea, una práctica que haces tocando la pantalla y una misión para más tarde, lejos del celular. Un chequeo diario te pregunta si hiciste algo valiente, como dar un paso hacia algo que la ansiedad te dice que evites, o usar una herramienta en vez de escapar. Cada sí se suma a un total que nunca baja. Si faltas un día o la ansiedad te gana uno, nada se reinicia, y tus respuestas se quedan en tu celular.',
  ],
  marker: {
    ask: '¿Hiciste algo valiente hoy?',
    yes: 'Hoy hice algo valiente',
    hard: 'Hoy ganó la ansiedad',
    yesReply:
      'Eso cuenta. Cada cosa valiente, aunque sea pequeña, le enseña a tu alarma que puedes con esto. Bien hecho hoy.',
    hardReply:
      'Gracias por decir la verdad. Piensa en qué momento te ganó hoy la ansiedad, y mañana intenta un pedazo más pequeño de eso. Ahora mismo, dos minutos de respiración lenta te van a ayudar. Tus días valientes siguen ahí.',
    count: { one: '{n} día valiente', many: '{n} días valientes' },
  },
  sos: {
    label: '¿Con ansiedad ahora mismo?',
    note: 'Dos minutos de respiración lenta',
    tool: 'breathe',
  },
  wins: { one: '{n} ola calmada', many: '{n} olas calmadas' },
  kit: {
    reasons: 'Por qué hago esto',
    signs: 'Cómo se nota la ansiedad en mi cuerpo',
    triggers: 'Cuándo suele aparecer',
    tools: 'Lo que más rápido me calma',
    words: 'Lo que me digo',
    habits: 'Hábitos diarios que me ayudan',
    steps: 'Pasos hacia lo que evito',
    people: 'A quién puedo buscar',
  },
  help: {
    title: 'Cuándo buscar más ayuda',
    text: [
      'Habla con un médico o con un profesional de salud mental si desde hace varias semanas la ansiedad te impide trabajar, estudiar, dormir o ver gente, o si tienes ataques de pánico. Si notas síntomas nuevos en el cuerpo, como dolor en el pecho o dificultad para respirar, ve primero al médico para descartar una causa física.',
      'La terapia funciona bien para la ansiedad. La terapia cognitivo conductual, el enfoque detrás de este programa, es uno de los tratamientos más estudiados, y un psicólogo o una psicóloga puede adaptarla a tu vida. Si llevas tiempo posponiendo pedir una cita, ese puede ser uno de los pasos que des en este programa.',
      'Si estás pensando en quitarte la vida, llama ahora a la línea de crisis de tu país. Hablar con alguien de inmediato puede ayudarte a pasar la próxima hora.',
    ],
  },
  days: [
    {
      title: 'Tu sistema de alarma',
      opener:
        'Cuando el corazón te late fuerte antes de una reunión, o se te aprieta el pecho en un bus atrapado en el tráfico, puede parecer que algo anda mal contigo. Hoy aprendes qué está haciendo tu cuerpo en realidad, y tocas dónde lo sientes.',
      idea: [
        'La ansiedad es la alarma de tu cuerpo. Cuando tu cerebro detecta peligro, acelera tu corazón y tu respiración para que puedas huir o pelear. Eso sirve cuando el peligro es real.',
        'El problema es que la tuya también suena a las 2 de la mañana, o cuando tu jefe dice tu nombre. No hay nada roto en ti. La alarma está demasiado sensible, y los próximos 20 días son para bajarle el volumen.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt:
          '¿Cómo se nota la ansiedad en tu cuerpo? Toca todas las que encajen.',
        options: [
          'Corazón acelerado',
          'Pecho apretado',
          'Respiración corta y rápida',
          'Estómago revuelto',
          'Manos temblorosas',
          'Hombros tensos',
          'Sudor',
          'Me cuesta quedarme en un lugar',
          'Pensamientos acelerados',
        ],
      },
      mission:
        'Cada vez que se te apriete el pecho hoy, di en voz baja: esto es mi alarma.',
      carry: 'Una alarma fuerte no siempre significa que hay fuego.',
    },
    {
      title: 'Exhala más largo',
      opener:
        'En un vagón de metro lleno y detenido entre estaciones, o en una sala de espera antes de que digan tu nombre, tu respiración se puede volver corta y rápida sin que te des cuenta. Hoy aprendes una forma de calmarla que nadie a tu alrededor va a notar.',
      idea: [
        'Cuando suena la alarma, tu respiración se vuelve rápida y superficial. Una exhalación lenta y larga le manda a tu cuerpo el mensaje de que estás a salvo, y tu corazón empieza a bajar el ritmo.',
        'La respiración es la única parte de la alarma que puedes controlar a propósito. Inhala contando hasta cuatro y exhala contando hasta seis. Dos minutos así suelen bajar un poco la alarma, en el metro o en tu escritorio.',
      ],
      practice: {
        kind: 'tool',
        tool: 'breathe',
        prompt:
          'Prueba ahora dos minutos de respiración lenta, con cada exhalación más larga que la inhalación.',
      },
      mission:
        'Hoy, de camino al trabajo o a clases, inhala contando hasta 4 y exhala hasta 6, cinco veces.',
      carry:
        'Antes de un momento difícil hoy, respira lento tres veces, con una exhalación larga.',
    },
    {
      title: 'Cuándo aparece',
      opener:
        '¿El nudo en el estómago llega el domingo en la noche, ya en la cama después de la comida larga en casa de tu abuela, con el lunes cada vez más cerca? Toca los momentos en que suele llegar, y se guardan para el plan que armas el día 21.',
      idea: [
        'La ansiedad muchas veces tiene horario. A mucha gente le sube el domingo en la noche o el día que llega un recibo, y empeora con el cansancio o el hambre.',
        'Cuando conoces tus horas, puedes planear alrededor de ellas: respirar antes de la reunión, cargar el celular fuera del cuarto. Si la tuya parece salir de la nada, toca esa opción también, y vuelve a mirar en una semana.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt:
          '¿Cuándo suele aparecer tu ansiedad? Toca todas las que encajen.',
        options: [
          'El trabajo o la escuela',
          'El dinero',
          'Mi salud',
          'Lo que la gente piensa de mí',
          'La familia',
          'Pensar en el futuro',
          'En la noche',
          'Noticias y redes sociales',
          'De la nada',
        ],
      },
      mission:
        'Antes de dormir, escribe una línea sobre cuándo apareció hoy la ansiedad y qué pasó justo antes.',
      carry:
        'Si la ansiedad sube hoy, fíjate en la hora y en lo que hacías justo antes.',
    },
    {
      title: 'De vuelta al ahora',
      opener:
        'Un comentario duro de un cliente o de tu jefe puede mandar tu mente directo a la queja y al correo con tu nombre, mientras tu cuerpo sigue en tu escritorio. Hoy practicas cómo traer tu atención de vuelta al lugar donde estás.',
      idea: [
        'La ansiedad casi siempre habla del futuro. Pregunta una y otra vez qué pasaría si te equivocas, o si alguien se enoja. Tu cuerpo reacciona como si ese momento ya hubiera llegado.',
        'Tus sentidos solo pueden informar sobre el ahora. Nombrar lo que ves y lo que tienes bajo las manos trae tu atención de vuelta al lugar donde estás, y la alarma tiene menos con qué trabajar.',
      ],
      practice: {
        kind: 'tool',
        tool: 'ground',
        prompt:
          'Usa tus cinco sentidos para volver al ahora. Tómate tu tiempo.',
      },
      mission:
        'Hoy en el almuerzo, nombra cinco cosas que puedas ver antes de agarrar el celular.',
      carry:
        'Cuando tu mente se adelante hoy, nombra una cosa que veas y una que oigas.',
    },
    {
      title: 'Sube y baja',
      opener:
        'Si un número desconocido en la pantalla te revuelve el estómago, ¿qué sueles hacer después? ¿Lo dejas sonar y luego buscas el número en internet? La práctica de abajo te muestra qué le hacen esos arreglos rápidos a la sensación.',
      idea: [
        'La ansiedad llega en olas. Sube, llega a su punto más alto y baja, casi siempre en unos minutos, si la dejas pasar. Pelear contra ella o huir suele hacer que la ola dure más.',
        'Los hábitos de alivio rápido, como revisar o irte, ayudan un momento. También le dicen a tu alarma que la sensación era peligrosa, y la próxima vez suena antes. Toca lo que sueles hacer.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué sueles hacer cuando sube la ola? Toca una para ver qué provoca.',
        options: [
          'Irme o evitar la situación',
          'Revisar el celular',
          'Preguntarle a alguien si todo está bien',
          'Darle vueltas una y otra vez',
          'Tragarme lo que siento',
          'Ver redes sin parar para olvidarlo',
          'Llenarme de pendientes',
        ],
        replies: [
          'Irte funciona rápido, y hace más difícil la próxima vez. Intenta quedarte un minuto más de lo que quisieras, y mira qué hace la ola.',
          'El celular te distrae un momento, y la preocupación te espera cuando levantas la vista. Antes de agarrarlo, respira lento tres veces.',
          'Preguntar te calma hasta que llega la siguiente duda, y entonces necesitas volver a preguntar. Espera diez minutos primero, y mira si la sensación baja sola.',
          'Darle vueltas se siente como resolver el problema, pero casi siempre solo mantiene sonando la alarma. Escribe la preocupación y mírala más tarde, a una hora fija.',
          'Lo que te tragas suele regresar. Mejor nómbralo, en voz alta si puedes: esto es ansiedad, y va a pasar.',
          'Las redes lo adormecen un rato y muchas veces te dan cosas nuevas de qué preocuparte. Mejor prueba una caminata de dos minutos o un vaso de agua.',
          'Llenarte de pendientes funciona hasta que paras, y entonces la preocupación te espera en el silencio. Haz una pausa de un minuto a propósito y deja que la sensación suba y baje.',
        ],
      },
      mission:
        'Cuando suba una ola hoy, pon un temporizador de tres minutos y no hagas nada hasta que suene.',
      carry: 'Si hoy llega una ola, deja que suba y mira cómo baja sola.',
    },
    {
      title: 'Atrapa los “¿y si…?”',
      opener:
        'Un mensaje de tu jefe que solo dice “¿Podemos hablar después del trabajo?” puede llenar toda una tarde de “¿y si…?”. Hoy eliges el más fuerte y lo revisas.',
      idea: [
        'Tus pensamientos y tu alarma se alimentan entre sí. Un pensamiento como “¿Y si lo arruino?” te acelera el corazón, y un corazón acelerado hace que el pensamiento parezca más cierto.',
        'Un pensamiento ansioso es una suposición, y una suposición se puede revisar. ¿Qué tan probable es, de verdad? ¿Qué le dirías a alguien que quieres si tuviera el mismo pensamiento? Hazte las dos preguntas antes de creerle.',
      ],
      practice: {
        kind: 'tool',
        tool: 'thought-check',
        prompt:
          'Elige el pensamiento ansioso más fuerte de hoy y revísalo, un toque a la vez.',
      },
      mission:
        'Escribe hoy un “¿y si…?”, y al lado, lo que es más probable que pase.',
      carry:
        'Cuando aparezca un “¿y si…?” hoy, pregúntate: ¿qué es más probable que pase?',
    },
    {
      title: 'Trampas de pensamiento',
      opener:
        'Si una hora sin respuesta en el grupo de WhatsApp de tus amigos se convierte en “ya se cansaron de mí”, acabas de conocer una de las trampas de pensamiento. Hoy ves en cuáles caes más, y cómo atraparlas.',
      idea: [
        'Una mente ansiosa cae siempre en las mismas pocas trampas, como esperar lo peor o adivinar lo que piensan los demás. Aparecen más cuando te falta descanso.',
        'Cuando puedes decir “eso es leer la mente”, el pensamiento suena más a una vieja costumbre tuya. Cada trampa tiene una pregunta que la atrapa. Toca una abajo para verla.',
      ],
      practice: {
        kind: 'pick',
        prompt: '¿Qué trampas te suenan? Toca una para ver cómo atraparla.',
        options: [
          'Esperar lo peor',
          'Adivinar el futuro',
          'Leer la mente',
          'Todo o nada',
          'Los “debería”',
          'Tomarlo todo personal',
        ],
        replies: [
          'Un error en el trabajo se convierte en perder tu empleo. Pregúntate: ¿qué es lo más probable, y podría con ello si pasara lo peor?',
          'Sientes la certeza de que algo va a salir mal antes de que pase. Cuenta cuántas veces tus suposiciones ansiosas se han cumplido de verdad.',
          'Decides que sabes lo que la gente piensa de ti, y casi siempre es lo peor. ¿Qué sabes de verdad, y qué estás adivinando?',
          'Es éxito total o fracaso total, sin nada en medio. ¿Cómo se vería aquí un seis de diez?',
          'Reglas como “nunca debo equivocarme” mandan en tu día. ¿Le pedirías eso a alguien que quieres?',
          'El mal humor de alguien cercano se vuelve tu culpa, aunque podría tener muchas causas. Piensa en otras dos cosas que podrían explicarlo.',
        ],
      },
      mission:
        'Esta noche, en papel, escribe un pensamiento ansioso de hoy y el nombre de su trampa.',
      carry: 'Atrapa hoy una trampa de pensamiento y llámala por su nombre.',
    },
    {
      title: 'Dale un horario a la preocupación',
      opener:
        'Las preocupaciones por el recibo de la luz o por la presión de tu mamá no esperan un buen momento. Aparecen en tu escritorio y te siguen hasta la ducha. Hoy les das un tiempo solo para ellas.',
      idea: [
        'Intentar dejar de preocuparte casi nunca funciona. El tiempo para preocuparte es otra forma de hacerlo: guardas tus preocupaciones para unos 15 minutos, a la misma hora cada día.',
        'Cuando aparezca una preocupación, escríbela y dile: “Después”. En tu tiempo para preocuparte, pregúntate por cada una si puedes hacer algo. Si puedes, elige lo primero que vas a hacer. Si no, táchala por hoy.',
      ],
      practice: {
        kind: 'tool',
        tool: 'worry-time',
        prompt:
          'Guarda las preocupaciones de hoy para después, y luego siéntate con ellas en tu tiempo para preocuparte.',
      },
      mission:
        'Hoy, en tu tiempo para preocuparte, siéntate a una mesa, lejos de tu cama, y revisa tu lista.',
      carry:
        'A cada preocupación que llegue hoy, dile: después, en mi tiempo para preocuparme.',
    },
    {
      title: 'Lo básico de tu cuerpo',
      opener:
        '¿Tu desayuno es un café grande de camino al trabajo, y luego otro café a media tarde? Parte de ese corazón acelerado a las diez de la mañana podría ser la cafeína. Elige un cambio pequeño para probar esta semana.',
      idea: [
        'El café y las bebidas energéticas aceleran el corazón, y un corazón acelerado se siente muy parecido a la ansiedad. Lo mismo pasa con el temblor de saltarte una comida. Dormir mal hace que la alarma suene con más facilidad.',
        'El alcohol calma a algunas personas por una noche y empeora el día siguiente. Estas cosas casi nunca son la causa de la ansiedad, pero sí le suben el volumen, y son más fáciles de cambiar que casi todo lo demás.',
      ],
      practice: {
        kind: 'pick',
        kit: 'habits',
        prompt:
          '¿Qué cambios pequeños podrías probar esta semana? Toca los que encajen.',
        options: [
          'Menos café después del almuerzo',
          'Una hora fija para dormir',
          'Comidas completas, con desayuno',
          'Una caminata corta cada día',
          'Menos alcohol',
          'Dejar el celular una hora antes de dormir',
          'Más agua durante el día',
        ],
      },
      mission:
        'Deja listo esta noche el desayuno de mañana, para que comas antes de salir de casa.',
      carry:
        'Elige hoy algo básico para tu cuerpo, como un buen almuerzo o dormir más temprano.',
    },
    {
      title: 'Muévete',
      opener:
        'Los días en que tu pie golpea el piso bajo el escritorio desde la mañana hasta la salida, muchas veces tu cuerpo no se calma, ni siquiera cuando por fin te acuestas a ver el celular. Elige una forma de moverte hoy, y hazla antes de que termine el día.',
      idea: [
        'La ansiedad llena tu cuerpo de energía para huir o pelear. Si te quedas sin moverte, esa energía no tiene a dónde ir, y da vueltas como tensión y pensamientos inquietos.',
        'Moverte gasta parte de esa energía, y después te calmas con más facilidad. Basta con algo simple: una caminata rápida cuenta, y bailar una canción en tu cuarto también.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una forma de moverte hoy, y márcala cuando la hagas.',
        options: [
          'Caminar 10 minutos',
          'Estirarme 5 minutos',
          'Bailar una canción',
          'Subir por las escaleras',
          'Hacer saltos de tijera un minuto',
          'Limpiar un cuarto, rápido',
        ],
      },
      mission:
        'Hoy, al salir del trabajo o de clases, camina diez minutos antes de sentarte o abrir el celular.',
      carry:
        'Cuando la ansiedad zumbe en tu cuerpo hoy, muévete. Hasta una caminata corta ayuda.',
    },
    {
      title: 'Lo que has estado evitando',
      opener:
        'Cuando mandas “perdón, no me siento bien” una hora antes de una fiesta, el alivio llega rápido. Más tarde, viendo las historias de todos, muchas veces ese alivio te pesa. Hoy miras con honestidad lo que has estado esquivando.',
      idea: [
        'Evitar funciona al instante. Te saltas la llamada o pospones al médico, y el alivio parece la prueba de que hiciste bien.',
        'Pero como nunca vas, nunca descubres que podías con eso. El miedo se queda del mismo tamaño, y la lista de cosas que evitas crece. Hoy es solo para ver la lista.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué has estado evitando últimamente? Toca todas las que encajen, y déjalas ahí por hoy.',
        options: [
          'Una llamada o un mensaje',
          'Un lugar',
          'Una conversación',
          'Una tarea o una fecha de entrega',
          'Ir al médico',
          'Salir con gente',
          'Reuniones familiares',
          'Decir lo que pienso',
        ],
      },
      mission:
        'Anota hoy cada cosa que quieras evitar, en el momento en que pase.',
      carry:
        'Lo que evites hoy va a la lista. Mañana empiezas por lo de abajo.',
    },
    {
      title: 'Arma tu escalera',
      opener:
        'Ver una lista larga de cosas que evitas puede agotarte antes de hacer cualquiera de ellas. Hoy las pones en orden, la más fácil abajo, y encuentras tu primer paso, uno tan pequeño que de verdad lo puedas dar.',
      idea: [
        'Sales de la evitación enfrentando las cosas en orden, de la más fácil a la más difícil. Un buen primer escalón te da un poco de nervios y aun así se puede hacer. Si te asusta mucho, divídelo en algo más pequeño.',
        'Quédate en cada paso hasta que baje la ansiedad, y repítelo varias veces antes de subir. La segunda vez suele ser más fácil que la primera, y eso te dice que ya toca subir.',
      ],
      practice: {
        kind: 'pick',
        kit: 'steps',
        prompt:
          '¿Qué pasos podrías dar? Toca los que se sientan difíciles pero posibles.',
        options: [
          'Contestar una llamada de un número desconocido',
          'Mandar el mensaje que he estado posponiendo',
          'Hacer una llamada de dos minutos',
          'Caminar hasta el lugar y volver',
          'Empezar la tarea durante cinco minutos',
          'Decir algo en un grupo o una reunión',
          'Pedir la cita que he estado posponiendo',
          'Decir que sí a un plan pequeño con amigos',
          'Quedarme con la sensación dos minutos',
        ],
      },
      mission:
        'Escribe tu escalera en papel, la más fácil abajo, y encierra en un círculo el primer escalón.',
      carry: 'Empieza por el escalón de abajo, aunque parezca demasiado fácil.',
    },
    {
      title: 'Da un paso',
      opener:
        '¿Qué hay en el escalón de abajo de tu escalera? Puede ser contestar una llamada de un número desconocido, o mandar el mensaje que llevas una semana guardando. Hoy lo das, o das uno más pequeño si todavía se siente demasiado grande.',
      idea: [
        'Hoy das el primer paso de tu escalera. Cuenta con que la ansiedad suba al empezar. Eso significa que la práctica está funcionando.',
        'Quédate hasta que empiece a bajar, que muchas veces es antes de lo que crees. Califícala del uno al diez al empezar y otra vez al final. Si se vuelve demasiado, para, respira lento y elige un paso más pequeño la próxima vez.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige cómo vas a dar tu paso hoy, y márcalo cuando lo hagas.',
        options: [
          'Hacer el paso más pequeño de mi lista',
          'Hacerlo solo dos minutos',
          'Hacerlo con alguien a mi lado',
          'Hacerlo y calificar mi ansiedad del 1 al 10',
        ],
      },
      mission:
        'Da hoy el primer paso de tu escalera antes del almuerzo, para que la preocupación tenga menos tiempo de crecer.',
      carry:
        'Si la ansiedad sube durante tu paso, estás practicando. Quédate, y deja que baje.',
    },
    {
      title: 'Suelta un hábito de seguridad',
      opener:
        '¿Cuántas veces relees un mensaje antes de mandarlo, y cada cuánto revisas si ya lo vieron? Prueba hoy a dejar uno de esos hábitos, solo un poco, y fíjate qué te pasa.',
      idea: [
        'Los hábitos de seguridad son cosas que haces para sentir menos ansiedad, como pedir que te tranquilicen o releer un mensaje antes de mandarlo. Ayudan un momento.',
        'Con el tiempo, tu alarma decide que el hábito es lo que te protegió, y se queda en alto. Suelta uno, aunque sea un poco, y ves que te fue bien sin él. Si revisar o preguntar te ocupa horas del día, un psicólogo o una psicóloga te puede guiar en esto.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige un hábito de seguridad para soltar hoy, solo un poco.',
        options: [
          'Pedir que me tranquilicen una vez menos',
          'Revisar una vez, y parar',
          'Mandar un mensaje sin releerlo',
          'Quedarme cinco minutos más antes de irme',
          'Dejar sin hacer la preparación de más',
        ],
      },
      mission:
        'La próxima vez que quieras revisar o volver a preguntar, espera diez minutos.',
      carry: 'Sáltate hoy una revisión y mira cómo te va sin ella.',
    },
    {
      title: 'Háblate como a alguien que quieres',
      opener:
        'Cuando te tiembla la voz en una reunión, muchas veces te espera una segunda voz en el pasillo, la que dice que todos lo notaron. Hoy decides qué contestarle.',
      idea: [
        'Los momentos de ansiedad suelen venir con una voz interior dura: “¿Qué te pasa? Contrólate”. Esa voz le suma miedo al miedo y hace que la alarma suene más fuerte.',
        'Prueba contestarle como lo haría alguien que te quiere. Elige las palabras con tiempo, porque en el momento cuesta encontrarlas. Escoge frases que creas, aunque se sientan raras las primeras veces.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt:
          '¿Qué palabras te ayudarían en un momento de ansiedad? Toca las que se sientan ciertas.',
        options: [
          'Esto es ansiedad. Va a pasar.',
          'Ya he pasado por esto antes.',
          'Puedo sentir esto y aun así hacer lo importante.',
          'Una cosa a la vez.',
          'Mi cuerpo está intentando protegerme.',
          'Puedo aguantar no saber todavía.',
          'Puedo respirar lento una vez más.',
        ],
      },
      mission:
        'Copia una de tus frases amables en un papelito y guárdalo en tu billetera.',
      carry:
        'Si la voz dura empieza hoy, contéstale con una de tus frases amables.',
    },
    {
      title: 'Vivir sin saber',
      opener:
        'Querer saber con certeza quién va a ir a la reunión de exalumnos, o qué va a decir un resultado de laboratorio, te puede tener preguntando y revisando todo el día. La práctica de hoy es dejar algo pequeño sin respuesta, a propósito.',
      idea: [
        'Mucha ansiedad es hambre de certeza. Buscas y preguntas hasta sentir que ya sabes, y esa sensación nunca dura, porque con la gente y con el futuro nunca hay garantías.',
        'Aguantar no saber se vuelve más fácil con práctica. Empieza donde cuesta poco, como esperar una hora antes de revisar si te contestaron. Después, lo que no sabes de las cosas grandes se vuelve un poco más llevadero.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una forma pequeña de practicar hoy el no saber.',
        options: [
          'Decidir algo pequeño sin investigarlo',
          'Mandar un mensaje y guardar el celular',
          'Dejar un plan sin cerrar',
          'Esperar una hora antes de revisar',
          'Contestar un “¿y si…?” con un “tal vez”',
        ],
      },
      mission:
        'Elige hoy tu almuerzo o tu ruta a casa sin preguntarle a nadie ni buscar antes.',
      carry:
        'Contesta hoy un “¿y si…?” con un tal vez, y sigue con lo que estabas haciendo.',
    },
    {
      title: 'Un minuto de ahora',
      opener:
        'Tu mente puede pasarse todo el trayecto al trabajo en algo que pasa el sábado, mientras se enfría el café que tienes en la mano. Hoy practicas traerla de vuelta a la taza, cada vez que se vaya.',
      idea: [
        'La atención plena es traer tu atención a lo que estás haciendo ahora, cada vez que la ansiedad la arrastra al futuro. Se te va a escapar rápido otra vez. Traerla de vuelta es el ejercicio.',
        'Funciona mejor en momentos comunes, como el primer sorbo de café o la caminata a la parada del bus. Un minuto de atención completa le da a tu mente un pequeño descanso de los “¿y si…?”.',
      ],
      practice: {
        kind: 'try',
        prompt:
          'Elige un momento cotidiano para vivirlo hoy despacio, con toda tu atención.',
        options: [
          'Tomar algo despacio',
          'Escuchar cinco sonidos',
          'Comer un bocado despacio',
          'Sentir mis pies al caminar',
          'Lavarme las manos despacio',
        ],
      },
      mission:
        'Come despacio los primeros tres bocados de tu próxima comida, y pon atención al sabor.',
      carry:
        'Dale hoy toda tu atención a un minuto común. Cuando tu mente se vaya, tráela de vuelta.',
    },
    {
      title: 'Deja entrar a alguien',
      opener:
        '“Estoy bien” es la respuesta fácil cuando tu hermana o una amistad te pregunta por qué hablas tan poco últimamente. Hoy eliges a alguien que podría escuchar la verdad, aunque sea en una frase corta.',
      idea: [
        'La ansiedad te deja en silencio. Te preocupa ser una carga, o que la gente no lo entienda, y guardada adentro suele sentirse más grande de lo que es.',
        'Contárselo a una persona de confianza casi siempre trae algo de alivio, y así alguien puede estar al pendiente de ti en los días difíciles. La primera frase puede ser corta: “Últimamente he tenido mucha ansiedad”.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: '¿A quién podrías buscar? Toca a quien se te venga a la mente.',
        options: [
          'Un amigo o una amiga',
          'Alguien de mi familia',
          'Mi pareja',
          'Alguien del trabajo o de clase',
          'Un mentor o líder de confianza',
          'Un psicólogo o una psicóloga',
          'Una línea de ayuda gratuita',
        ],
      },
      mission:
        'Esta noche, dile o escríbele a una persona de confianza: “Últimamente he tenido mucha ansiedad”.',
      carry: 'Cuéntaselo a una persona. Después decides cuánto más decir.',
    },
    {
      title: 'Lo que la ansiedad te ha costado',
      opener:
        'Este año, ¿a cuántos cumpleaños y salidas con tus amigos te ha hecho faltar la ansiedad? Hoy cuentas lo que te ha costado y decides qué quieres recuperar primero.',
      idea: [
        'La ansiedad te quita cosas tan despacio que dejas de contarlas: una fiesta que te saltaste aquí, una noche de sueño perdida en “¿y si…?” allá.',
        'Saber qué quieres recuperar te da una razón para dar los pasos difíciles de este programa. Cuando un paso te dé miedo, recordar por qué lo haces te ayuda a seguir adelante.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt:
          '¿Qué quieres recuperar de lo que la ansiedad te quitó? Toca todo lo que te importe.',
        options: [
          'Tiempo con la gente que quiero',
          'Dormir mejor',
          'Que me vaya bien en el trabajo o la escuela',
          'Probar cosas nuevas',
          'Disfrutar el momento',
          'Mi salud',
          'Volver a sentirme yo',
        ],
      },
      mission:
        'Pon tu razón principal en un papelito junto a la puerta, donde la veas mañana.',
      carry: 'En un momento difícil de hoy, piensa primero en tu razón.',
    },
    {
      title: 'Lo que te funciona',
      opener:
        'De todo lo que probaste aquí, ¿qué herramienta usaste de verdad cuando se puso feo, en tu escritorio o de regreso a casa? Las que elijas entran mañana en tu plan.',
      idea: [
        'En tres semanas probaste muchas herramientas, y probablemente unas pocas hicieron casi todo el trabajo. No van a ser las mismas para todo el mundo.',
        'Elige las tuyas ahora, con calma, para no andar buscándolas con el corazón acelerado. Una herramienta que te ayudó aunque sea un poco merece estar en la lista. Mañana entran en tu plan.',
      ],
      practice: {
        kind: 'pick',
        kit: 'tools',
        prompt:
          '¿Qué herramientas te ayudaron más? Toca las que quieras en tu plan.',
        options: [
          'Respiración lenta',
          'El ejercicio 5-4-3-2-1',
          'Tiempo para preocuparme',
          'Revisar mis pensamientos',
          'Nombrar la trampa de pensamiento',
          'Una caminata',
          'Hablar con alguien',
          'Mis frases amables',
          'Un minuto de atención completa',
        ],
      },
      mission:
        'Hoy, en el camino o en un descanso, usa tu mejor herramienta dos minutos mientras sientes calma.',
      carry:
        'Practicar en los días de calma hace más fáciles los días difíciles.',
    },
    {
      title: 'Tu plan',
      opener:
        'Todo lo que tocaste estos días se junta ahora en una sola página, tu plan, el que puedes abrir a las 2 de la mañana o camino a una conversación difícil. Hoy lo lees completo una vez, con calma.',
      idea: [
        'La ansiedad puede sentirse como un corazón acelerado sin explicación. A estas alturas sabes que es una alarma que suena con demasiada facilidad, y tienes formas de bajarle el volumen.',
        'Va a volver a sonar, tal vez un domingo en la noche o antes de algo nuevo. Cuando pase, abre el plan de abajo. Está hecho con lo que tú elegiste, y ahí está el siguiente escalón de tu escalera.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Aquí está tu plan, hecho con lo que elegiste. Ábrelo cuando suene la alarma.',
      },
      mission:
        'Elige tu siguiente escalón, ponle fecha y cuéntale a una persona cuál es.',
      carry:
        'Cuando la alarma vuelva a sonar, abre tu plan y usa una herramienta de ahí.',
    },
  ],
};
