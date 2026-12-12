import type { GuideCopy } from './types';

export const es: GuideCopy = {
  ui: {
    title: 'Hope',
    subtitle: 'Tu coach de IA en HopeBegins',
    disclosure:
      'Hope es un coach de IA, no una persona ni un terapeuta. Si estás en peligro, llama a la línea de crisis de tu país.',
    reviewed:
      'Sus respuestas parten de la versión en inglés revisada por Hope Alegata, RPm, psicometrista con licencia en Filipinas y cofundadora de HopeBegins.',
    close: 'Cerrar',
    restart: 'Empezar de nuevo',
    inputLabel: 'Escríbele unas palabras a Hope',
    placeholder: 'O cuéntamelo en pocas palabras',
    send: 'Enviar',
    typing: 'Hope está escribiendo',
    you: 'Tú',
    hope: 'Hope',
    stays: 'Lo que escribes se queda en este dispositivo.',
    handoffButton: 'Hablarlo con Hope AI',
    handoffNote:
      'Hope AI es nuestro chat de escucha en Bonfire, un servicio aparte. Puede conversar contigo a cualquier hora, pero no puede darte terapia ni ayudarte en una emergencia.',
    personButton: 'Ver líneas gratuitas en tu país',
    personNote: 'Personas reales que te escuchan, donde vives.',
    crisisTitle: 'Líneas gratuitas a las que puedes llamar ahora',
    bible: 'Reina-Valera (1909)',
    prayerTitle: 'Una oración corta',
    prayer:
      'Dios, tú sabes lo que cargo hoy. Dame tu paz y muéstrame un pequeño paso a seguir. Gracias porque siempre estás cerca de mí. En el nombre de Jesús, amén.',
    stepsTitle: 'Tus siguientes pasos en HopeBegins',
    storyLabel: 'Una historia real',
    before: 'Antes',
    now: 'Ahora',
    afterFelt: '¿Cómo te sientes ahora?',
    done: 'Listo',
    notNow: 'Ahora no',
    stop: 'Detener',
  },
  ratings: {
    light: 'Un poco',
    heavy: 'Bastante pesado',
    veryHeavy: 'Muy pesado',
    tooMuch: 'Más de lo que puedo soportar',
  },
  felt: { calmer: 'Con más calma', same: 'Más o menos igual', worse: 'Peor' },
  rated: {
    light:
      'Qué bueno que lo notaste a tiempo. Los sentimientos pequeños son más fáciles de cuidar antes de que crezcan.',
    heavy:
      'Es mucho para cargar. Primero hagamos que pese un poco menos, y después armamos un plan.',
    veryHeavy:
      'Gracias por contármelo. Vamos a bajar el ritmo, tú y yo. Si quieres que una persona real también te acompañe, está a un toque.',
  },
  invite: {
    breathe:
      'Respira conmigo unos 40 segundos: inhala contando hasta 4 y exhala contando hasta 6. Exhalar por más tiempo le dice a tu cuerpo que puede calmarse.',
    ground:
      'Vamos a usar tus cinco sentidos. Así tu mente vuelve al aquí y al ahora. Toma más o menos un minuto.',
    oneThing:
      'Cuando todo pesa, una cosa pequeña puede ayudarte a ponerte en marcha otra vez. Elige algo que puedas hacer en los próximos 10 minutos.',
    message:
      'Vamos a escribirle a una persona. Te doy un mensaje que puedes copiar y enviar.',
  },
  start: {
    breathe: 'Respira conmigo',
    ground: 'Ayúdame a volver al presente',
    oneThing: 'Elegir una cosa pequeña',
    message: 'Ayúdame a escribirle a alguien',
  },
  reaction: {
    better: [
      'Eso es un avance real, y lo lograste por tu cuenta.',
      'Recuerda esto: cuando vuelva a pesar, puedes regresar a este paso.',
    ],
    steady: [
      'Qué bien, se mantiene ligero. Los pequeños hábitos ayudan a que siga así.',
    ],
    same: [
      'Algunas cargas tardan más en aliviarse, y es normal. Igual hiciste algo bueno por ti.',
    ],
    worse: [
      'Gracias por tu honestidad. Este puede ser un buen momento para hablar con una persona real:',
    ],
  },
  breathe: {
    in: 'Inhala',
    out: 'Exhala',
    round: (round, rounds) => `Respiración ${round} de ${rounds}`,
    finished:
      'Muy bien. Fíjate en tus hombros y en tu mandíbula, y deja que se relajen.',
  },
  ground: [
    'Mira a tu alrededor. Nombra 5 cosas que puedes ver.',
    'Fíjate en 4 cosas que puedes sentir, como tus pies en el piso o tu ropa sobre la piel.',
    'Escucha 3 cosas que puedes oír.',
    'Encuentra 2 cosas que puedes oler, o piensa en 2 olores que te gusten.',
    'Nombra 1 cosa que puedes saborear, o 1 cosa buena de hoy.',
  ],
  groundFinished: 'Muy bien. Trajiste tu mente de vuelta al presente.',
  oneThing: {
    options: [
      'Tomar un vaso de agua',
      'Lavarme la cara',
      'Salir afuera 5 minutos',
      'Comer algo pequeño',
      'Ordenar un rincón pequeño',
      'Bañarme',
      'Estirarme 2 minutos',
      'Abrir una ventana para que entre aire fresco',
    ],
    go: 'Buena elección. Ve a hacerlo ahora, aquí te espero. Toca abajo cuando regreses.',
    didIt: 'Ya lo hice',
  },
  message: {
    templates: [
      'Hola, últimamente la he pasado mal. ¿Podemos hablar en algún momento esta semana?',
      'Hoy no me siento bien. ¿Me podrías escribir más tarde para ver cómo estoy?',
      'Te extraño. ¿Te puedo llamar esta noche?',
    ],
    copy: 'Copiar',
    copied: 'Copiado',
    sent: 'Ya lo envié',
  },
  nodes: {
    hello: [
      'Hola, soy Hope, tu coach de IA en HopeBegins.',
      'Vamos a ponerle nombre a lo que sientes, dar un pequeño paso ahora mismo y encontrar lo que te ayuda aquí. ¿Cómo te sientes hoy?',
    ],
    helloNight: [
      'Hola, soy Hope, tu coach de IA. Ya es tarde, y me alegra que me escribas.',
      'Si tu mente no quiere descansar esta noche, podemos calmarla poco a poco. ¿Cómo te sientes en este momento?',
    ],
    greet: ['Hola. Qué bueno que pasaste por aquí.', '¿Cómo te sientes hoy?'],
    feelings: ['¿Cómo te sientes en este momento?'],
    moreFeelings: [
      'Aquí hay algunas más. Elige la que se parezca más a lo que sientes, o pregunta por una preocupación común.',
    ],
    checkBack: ['Qué bueno verte de nuevo. ¿Cómo te sientes ahora?'],
    better: [
      'Me alegra. Los pasos pequeños se van sumando, y tú diste uno.',
      'Así puedes seguir avanzando:',
    ],
    anxious: [
      'La ansiedad muchas veces se siente como un pecho apretado, el corazón acelerado y pensamientos de “¿y si pasa algo malo?” que no paran. Es tu cuerpo tratando de protegerte, aunque no haya ningún peligro frente a ti.',
      '¿Qué tan pesado se siente ahora?',
    ],
    low: [
      'Sentirte sin ánimo puede volver todo gris, hasta las cosas que antes disfrutabas. Aun así llegaste hasta aquí, y eso cuenta.',
      '¿Qué tan pesado se siente ahora?',
    ],
    tired: [
      'Cansarte de todo es más que falta de sueño. Viene de cargar mucho por mucho tiempo: el trabajo, la familia, las cuentas, las expectativas.',
      '¿Qué tan pesado se siente ahora?',
    ],
    alone: [
      'La soledad se puede sentir aun en una casa llena o en una oficina con mucha gente. Desear a alguien cerca es parte de cómo Dios nos creó.',
      '¿Qué tan pesado se siente ahora?',
    ],
    sleep: [
      'Pasar la noche en vela mientras tu mente repasa todo es agotador. Los pensamientos se oyen más fuerte de noche porque todo lo demás está en silencio.',
      '¿Qué tan pesado se siente ahora?',
    ],
    stressed: [
      'Las entregas, las cuentas, lo que necesita tu familia y las horas en el tráfico se pueden acumular rápido. El estrés es tu cuerpo diciéndote que la carga pesa mucho en este momento.',
      '¿Qué tan pesado se siente ahora?',
    ],
    lost: [
      'No saber qué hacer con tu vida es muy común, sobre todo después de un cambio grande o cuando parece que todos los demás ya lo tienen resuelto.',
      '¿Qué tan pesado se siente ahora?',
    ],
    angry: [
      'El enojo suele aparecer cuando algo te importa o te parece injusto. Sentirlo está bien. Lo que cuenta es lo que haces después.',
      '¿Qué tan pesado se siente ahora?',
    ],
    unsure: [
      'A veces cuesta ponerle nombre a lo que sientes. El chequeo diario te ayuda a encontrar la palabra en 20 segundos.',
      'O elige la que más se parezca:',
    ],
    okay: [
      'Me alegra mucho escuchar eso.',
      'Los días buenos son un gran momento para formar hábitos que te sostengan en los días más difíciles. Así puedes hacerlo:',
    ],
    quickStep: [],
    doBreathe: [
      'Sigue el círculo. Inhala por la nariz y exhala despacio por la boca.',
    ],
    doGround: [
      'Tómate tu tiempo con cada una. Toca Listo cuando quieras pasar a la siguiente.',
    ],
    doOneThing: ['¿Cuál puedes hacer en los próximos 10 minutos?'],
    doMessage: [
      'Elige un mensaje, cópialo y envíaselo a alguien de confianza. Un mensaje corto es suficiente.',
    ],
    afterRate: ['Qué bien que lo hiciste.', '¿Qué tan pesado se siente ahora?'],
    compare: [],
    plan: [
      'Aquí tienes un plan al que puedes volver cuando quieras en HopeBegins:',
    ],
    hopeless: [
      'De verdad me alegra que me lo digas. Cuando la esperanza parece perdida, nadie debería cargar eso sin compañía.',
      '¿Puedo preguntarte algo directamente? ¿Estás pensando en quitarte la vida?',
    ],
    burden: [
      'Sentir que eres una carga es un pensamiento doloroso, y mucha gente lo tiene cuando está pasando por un momento difícil. Puede sentirse verdadero, y aun así no es toda la verdad sobre ti. Las personas que te quieren desean saber cuando estás sufriendo.',
      '¿Puedo preguntarte algo directamente? ¿Estás pensando en quitarte la vida?',
    ],
    hopelessSafe: [
      'Me alegra que estés a salvo en este momento.',
      'Cuando todo pesa, un pequeño paso es suficiente por hoy. Aquí tienes un plan para los próximos días:',
    ],
    crisis: {
      say: [
        'Gracias por decírmelo. De verdad me alegra que lo hayas hecho.',
        'Por favor, busca a alguien ahora mismo. Estas líneas son gratuitas, y las personas que atienden saben cómo ayudar:',
      ],
      then: ['Estos pensamientos pueden aliviarse con la ayuda adecuada.'],
    },
    helpNow: [
      'Aquí tienes líneas gratuitas a las que puedes llamar ahora mismo, a cualquier hora:',
    ],
    danger: [
      'Siento mucho que te esté pasando esto. Nadie tiene derecho a hacerte daño.',
      'Si estás en peligro ahora, llama al número de emergencias. Estas líneas también pueden ayudarte:',
    ],
    why: ['¿Qué es lo que más te pesa?'],
    school: [
      'Los exámenes, las entregas y las calificaciones pueden hacerte sentir que todo tu futuro está en juego. Eres más que un resultado.',
      'Así puedes enfrentarlo una parte a la vez:',
    ],
    work: [
      'Las jornadas largas, un jefe difícil o un trabajo que no puedes dejar pueden desgastarte. Tu valor no se mide por cuánto puedes cargar.',
      'Estos pasos pueden ayudarte a recuperarte:',
    ],
    family: [
      'La familia puede darnos el mayor amor y también las heridas más grandes. La presión de mantener a los tuyos, los conflictos en casa o un papá o una mamá que no te entiende son cosas que vale la pena hablar con alguien.',
      'Esto puede ayudarte:',
    ],
    heart: [
      'Un corazón roto puede doler en todo el cuerpo. Date tiempo para llorar lo que esperabas.',
      'Otras personas también pasaron por esto. Esto puede ayudarte:',
    ],
    money: [
      'Las preocupaciones de dinero pueden quitarte el sueño, sobre todo cuando otras personas dependen de ti. Anotar lo que debes y un siguiente paso puede hacerlo menos pesado.',
      'Prueba esto:',
    ],
    health: [
      'Las preocupaciones por tu salud son reales y pesadas. Para todo lo que tenga que ver con tu cuerpo, un médico o un centro de salud es el lugar indicado para preguntar.',
      'Para la preocupación en sí, esto puede ayudarte:',
    ],
    grief: [
      'Siento mucho tu pérdida. El duelo no tiene horario, y extrañar a alguien muestra cuánto lo amas.',
      'Puedes pedir que alguien ore por ti, y leer cómo otras personas lo vivieron:',
    ],
    faith: [
      'Las preguntas y las dudas también pueden ser parte de la fe. Muchas personas en la Biblia se las llevaron directamente a Dios.',
      'Esto puede ayudarte a dar el siguiente paso:',
    ],
    verse: ['Aquí tienes un versículo. Léelo despacio, quizá dos veces.'],
    prayNow: {
      say: [
        'Aquí tienes una oración corta. Dila despacio, en voz alta o en tu corazón.',
      ],
      then: ['Un Hope Carrier también puede seguir orando por ti:'],
    },
    handoff: [
      'Hablarlo puede ayudar. Soy un coach para pasos rápidos, así que para una conversación más larga te paso con Hope AI.',
      'Hope AI es nuestro chat de escucha. Puede conversar contigo a cualquier hora:',
    ],
    sharing: [
      'Gracias por contarme esto. Parece que cargas con mucho.',
      'Lo mío son los pasos rápidos, así que para una conversación más larga te paso con Hope AI. Puede escucharte y hablarlo contigo, a cualquier hora:',
    ],
    person: [
      'En las líneas gratuitas de tu país hay personas reales que te escuchan. Aquí puedes encontrarlas:',
    ],
    concerns: [
      'Estas son preocupaciones que mucha gente carga. Elige una y la vemos paso a paso.',
    ],
    concernsMore: ['Aquí hay más:'],
    cNormal: [
      'Sí. Sentir ansiedad, tristeza o cansancio es parte de ser humano, sobre todo en temporadas difíciles. No significa que algo esté mal contigo.',
      'Lo importante es cuánto dura y cuánto te afecta. Si está ahí casi todos los días durante dos semanas o más, o te cuesta dormir, comer, estudiar o trabajar, habla con un médico o un terapeuta. Mientras tanto, esto ayuda:',
    ],
    cDepressed: [
      'La tristeza suele ir y venir, y aun así puedes disfrutar algunas cosas. La depresión se queda la mayor parte del día, casi todos los días, durante dos semanas o más. Puede quitarte el interés, el sueño, el apetito y la energía.',
      'Solo un médico o un profesional de salud mental puede decirlo con certeza. Si esto se parece a lo que vives, pedir ayuda es un gran primer paso:',
    ],
    cHelp: {
      say: [
        'Habla con un médico o un profesional de salud mental si lo que sientes dura dos semanas o más, si te cuesta dormir, comer, trabajar o estudiar, o si estás usando alcohol u otras cosas para sobrellevarlo.',
        'Si tienes pensamientos de hacerte daño o de quitarte la vida, busca ayuda hoy:',
      ],
      then: ['Así puedes empezar:'],
    },
    cOverthinking: [
      'Pensar demasiado es tu mente tratando de resolverlo todo a la vez para protegerte. Casi siempre hace que las cosas se vean más grandes de lo que son.',
      'Dos cosas ayudan mucho: darles a tus preocupaciones un horario fijo, y revisar si un pensamiento es un hecho o un miedo. Empieza por calmar tu cuerpo:',
    ],
    cCalm: [
      'La forma más rápida de calmar tu cuerpo es la respiración. Exhalar por más tiempo del que inhalas le dice a tu corazón que vaya más despacio.',
      'Pruébalo conmigo ahora, y guarda esto para después:',
    ],
    cPanic: [
      'Un ataque de pánico da mucho miedo, y pasa. Tu cuerpo hace sonar una alarma aunque no estés en peligro.',
      'Usar tus sentidos trae tu mente de vuelta a donde estás. Si tienes dolor en el pecho, dificultad para respirar que no se alivia, o tienes dudas de que sea pánico, busca atención médica de inmediato.',
    ],
    cFaith: [
      'No. La ansiedad y la depresión no son señal de poca fe ni de pecado. Muchas personas fieles en la Biblia sintieron una tristeza enorme: David la derramó en los Salmos, Elías se sentó bajo un árbol agotado y con miedo, y Jesús sintió una tristeza abrumadora en Getsemaní.',
      'Dios te encuentra ahí. Buscar ayuda de médicos y terapeutas es parte de cuidar la vida que Él te dio. Esto puede ayudarte:',
    ],
    cTell: [
      'Empieza con una persona de confianza, en un momento tranquilo. Unas palabras sencillas son suficientes: “Últimamente la he pasado mal. ¿Podemos hablar?”',
      'Si decirlo en voz alta te cuesta, un mensaje también sirve. Te ayudo con uno ahora:',
    ],
    cBadDay: [
      'En un día malo, piensa en pequeño. La meta es atravesar el día de hoy, con calma.',
      'Esta es una forma sencilla de hacerlo, un paso a la vez:',
    ],
    cSleep: [
      'Tu mente se calma cuando tu cuerpo se siente a salvo. Una rutina tranquila antes de dormir ayuda: la misma hora para irte a la cama, las pantallas lejos y tus preocupaciones por escrito antes de acostarte.',
      'Aquí tienes un plan para la hora de dormir:',
    ],
    cMotivation: [
      'Cuando no tienes ganas de nada, esperar a que lleguen casi nunca funciona. Hacer primero una cosa pequeña muchas veces trae de vuelta un poco de energía.',
      'Empecemos con algo muy pequeño:',
    ],
    cCompare: [
      'Las redes sociales muestran los mejores momentos de otras personas y ninguno de sus días difíciles. Comparar tu vida diaria con sus mejores momentos siempre se va a sentir injusto.',
      'Así puedes tomar distancia:',
    ],
    cFar: [
      'Estar lejos de tu familia trae mucha soledad, aunque lo hagas por las personas que amas. Extrañarlas muestra cuánto significan para ti.',
      'Mantenerte en contacto ayuda, aunque sea con cosas pequeñas:',
    ],
    cFailure: [
      'No pasar un examen o perder un trabajo duele, y eso no dice nada definitivo sobre quién eres. Mucha gente vuelve a empezar después de un tropiezo así.',
      'Así puedes dar el primer paso para levantarte:',
    ],
    faq: ['Claro. ¿Qué te gustaría saber?'],
    faqMore: ['Aquí hay más preguntas que la gente hace:'],
    faqWhat: [
      'HopeBegins es apoyo gratuito desde la fe para cualquier persona con ansiedad, tristeza, cansancio o soledad. Empezó en Filipinas y ahora habla seis idiomas.',
      'Aquí encuentras herramientas para calmarte, un plan gratuito, oración, Hope AI y las líneas de ayuda gratuitas de tu país.',
    ],
    faqFree: [
      'Sí. Todo aquí es gratis: las herramientas, el plan, el chequeo, la oración, Hope AI y los correos.',
      'HopeBegins funciona gracias a donaciones de personas que quieren ayudar, por si algún día quieres dar.',
    ],
    faqPrivate: [
      'Tu plan, tus chequeos y tus notas en las herramientas se quedan en el navegador de tu dispositivo. No nos llegan.',
      'Lo que me escribes también se queda en tu dispositivo. Contamos las visitas y los toques en enlaces, nunca lo que escribes. Hope AI funciona con Bonfire, un servicio aparte que procesa tus mensajes.',
    ],
    faqAccount: [
      'No. Puedes usar las herramientas, el plan, el chequeo, los juegos y Hope AI sin registrarte.',
      'Solo las peticiones de oración y Daily Hope piden tu correo, para poder responderte.',
    ],
    faqAi: [
      'Soy Hope, tu coach de IA. Te ayudo a ponerle nombre a lo que sientes, a dar un pequeño paso enseguida y a encontrar lo que te ayuda en HopeBegins.',
      'Hope AI es nuestro chat de escucha para conversaciones más largas, a cualquier hora. Ni Hope AI ni yo podemos darte terapia ni ayudarte en una emergencia. Para hablar con una persona real están las líneas gratuitas de tu país.',
    ],
    faqPray: [
      'Sí. Envía una petición de oración y un Hope Carrier, uno de nuestros voluntarios, orará por ti. Nuestros Hope Carriers oran en inglés y en filipino.',
      'También puedes orar ahora mismo con una oración corta.',
    ],
    faqFaith: [
      'HopeBegins se basa en la fe cristiana. Oramos a Dios por medio de Jesús, y los versículos de la Biblia van junto a pasos prácticos.',
      'Todos son bienvenidos, creas lo que creas. La fe va de la mano con la buena atención de médicos y terapeutas, nunca en su lugar.',
    ],
    faqTherapy: [
      'HopeBegins da apoyo gratuito: herramientas basadas en la TCC, oración y personas que escuchan.',
      'Para terapia, un diagnóstico o medicamentos, un médico o terapeuta es la persona indicada. En una emergencia, llama a una línea de crisis.',
    ],
    friend: {
      say: [
        'Gracias por cuidar a esa persona. Escuchar sin apurarte a resolverlo todo ayuda mucho.',
        'Si habla de quitarse la vida, quédate a su lado y llamen juntos a una línea de crisis:',
      ],
      then: ['Esto puede ayudarte a saber qué decir:'],
    },
    faqGive: [
      'Gracias por querer ayudar. Puedes hacer una donación, o dar tu tiempo como Hope Carrier que ora por otras personas.',
    ],
    faqDailyHope: [
      'Daily Hope es un correo corto de ánimo cada día durante 21 días. Es gratis y solo necesita tu nombre y tu correo.',
    ],
    faqPlan: [
      'Responde 9 preguntas rápidas y recibe un plan gratuito y personal, con herramientas para calmarte y pasos pequeños para cada día.',
      'Tus respuestas se quedan en tu celular.',
    ],
    faqCheckIn: [
      'El chequeo diario toma unos 20 segundos. Toca cómo te sientes, recibe una pequeña cosa para probar, y tu flor crece cada vez que vuelves.',
      'Todo se queda en tu celular.',
    ],
    faqTour: ['Esto es lo que también encuentras en HopeBegins:'],
    faqLanguages: [
      'HopeBegins habla inglés, taglish, francés, alemán, español y coreano.',
      'Toca el globo en la parte de arriba de la página para cambiar.',
    ],
    thanks: ['Con gusto. Aquí estoy cuando me necesites.'],
    fallback: [
      'Soy un coach de IA para pasos rápidos y no entendí bien eso.',
      'Puedes elegir cómo te sientes, escoger una preocupación común, hacer una pregunta o hablarlo con Hope AI.',
    ],
  },
  choices: {
    feelings: 'Otra cosa',
    'feelings:tell': 'Contarle a Hope cómo me siento',
    'feelings:same': 'Más o menos igual',
    moreFeelings: 'Otra cosa',
    better: 'Un poco mejor',
    anxious: 'Tengo ansiedad',
    low: 'Me siento sin ánimo',
    tired: 'Ya me cansé de todo',
    alone: 'Siento que no tengo a nadie',
    sleep: 'No puedo dormir de tanto pensar',
    stressed: 'Tengo mucho estrés',
    lost: 'No sé qué hacer con mi vida',
    angry: 'Siento enojo o frustración',
    unsure: 'No sé bien qué siento',
    okay: 'Estoy bien',
    'plan:skip': 'Ir directo a mi plan',
    hopeless: 'Ya no tengo esperanza',
    burden: 'Siento que soy una carga',
    hopelessSafe: 'No, pero todo pesa mucho',
    'hopelessSafe:safe': 'Por ahora estoy a salvo',
    'crisis:yes': 'Sí',
    helpNow: 'Necesito ayuda ahora',
    'helpNow:skip': 'Prefiero no decirlo',
    danger: 'Alguien me está haciendo daño',
    why: 'Contarle a Hope qué hay detrás',
    school: 'Los estudios o los exámenes',
    work: 'El trabajo o mi empleo',
    family: 'La familia',
    heart: 'Una relación o una ruptura',
    money: 'El dinero',
    health: 'Mi salud',
    grief: 'Alguien que perdí',
    faith: 'La fe, o siento a Dios lejos',
    verse: 'Un versículo para esto',
    prayNow: 'Ora conmigo',
    handoff: 'Quiero hablarlo',
    'handoff:else': 'Otra cosa',
    person: 'Hablar con una persona real',
    concerns: 'Una preocupación común',
    concernsMore: 'Más preocupaciones',
    cNormal: '¿Es normal sentirme así?',
    cDepressed: '¿Tengo depresión o solo tristeza?',
    cHelp: '¿Cuándo debo buscar ayuda profesional?',
    cOverthinking: '¿Cómo dejo de pensar demasiado?',
    cCalm: '¿Cómo me calmo rápido?',
    cPanic: '¿Qué hago en un ataque de pánico?',
    cFaith: '¿La ansiedad es falta de fe?',
    cTell: '¿Cómo le digo a alguien que estoy pasando un mal momento?',
    cBadDay: '¿Cómo sobrellevo un día malo?',
    cSleep: '¿Cómo puedo dormir mejor?',
    cMotivation: 'No tengo ganas de nada',
    cCompare: 'Me comparo todo el tiempo con los demás',
    cFar: 'Estoy lejos de mi familia',
    cFailure: 'No pasé un examen o perdí mi trabajo',
    faq: 'Una pregunta sobre HopeBegins',
    faqMore: 'Más preguntas',
    faqWhat: '¿Qué es HopeBegins?',
    faqFree: '¿Es gratis?',
    faqPrivate: '¿Lo que comparto es privado?',
    faqAccount: '¿Necesito una cuenta?',
    faqAi: '¿Qué es Hope AI?',
    faqPray: '¿Alguien puede orar por mí?',
    faqFaith: '¿HopeBegins es cristiano?',
    faqTherapy: '¿Esto es terapia?',
    friend: 'Alguien cercano está mal',
    faqGive: '¿Cómo puedo ayudar o donar?',
    faqDailyHope: '¿Qué es Daily Hope?',
    faqPlan: '¿Qué es el plan gratuito?',
    faqCheckIn: '¿Qué es el chequeo diario?',
    faqTour: '¿Qué más hay aquí?',
    faqLanguages: '¿Qué idiomas?',
  },
  cards: {
    anxietyPage: {
      title: 'Cómo calmar la ansiedad',
      note: 'Respiración lenta, 5-4-3-2-1 y un juego rápido',
    },
    panicPage: {
      title: '¿Un ataque de pánico?',
      note: 'Qué hacer ahora, paso a paso',
    },
    anxietyVerses: {
      title: 'Versículos para la ansiedad',
      note: 'Palabras para sostenerte cuando te preocupas',
    },
    depressedPage: {
      title: 'Creo que tengo depresión',
      note: 'Un paso pequeño, alguien a quien escribir y cuándo pedir ayuda',
    },
    downVerses: {
      title: 'Versículos para cuando estás triste',
      note: 'Consuelo de la Biblia para los días pesados',
    },
    tiredPage: {
      title: 'Me cansé de todo',
      note: 'Una pequeña cosa y respiración lenta',
    },
    alonePage: {
      title: 'No tengo con quién hablar',
      note: 'Un mensaje que puedes enviarle hoy a alguien',
    },
    sleepPage: {
      title: 'No puedo dormir por pensar mucho',
      note: 'Una nota para tus preocupaciones y respiración lenta antes de dormir',
    },
    burnoutPage: {
      title: 'Burnout laboral',
      note: 'Las señales, respiración lenta y un paso pequeño',
    },
    lostPage: {
      title: 'No sé qué hacer con mi vida',
      note: 'Un paso pequeño y alguien a quien escribir',
    },
    getStarted: {
      title: 'Empieza aquí',
      note: 'Una palabra para ti, una oración guiada y los siguientes pasos',
    },
    tools: {
      title: 'Herramientas para calmarte',
      note: 'Respiración, 5-4-3-2-1, revisar pensamientos, tiempo para preocuparte y más',
    },
    plan: {
      title: 'Tu plan gratuito',
      note: '9 preguntas rápidas y luego pasos pequeños cada día',
    },
    checkIn: {
      title: 'Chequeo diario',
      note: '20 segundos al día para notar cómo te sientes',
    },
    prayers: {
      title: 'Enviar una petición de oración',
      note: 'Un Hope Carrier orará por ti',
    },
    dailyHope: {
      title: 'Daily Hope',
      note: 'Un correo corto de ánimo cada día durante 21 días',
    },
    hopecasts: {
      title: 'HopeCasts',
      note: 'Mensajes cortos de esperanza para escuchar, en inglés',
    },
    devotions: { title: 'Devotions', note: 'Un poco de Biblia cada día' },
    stories: {
      title: 'Historias de esperanza',
      note: 'Historias reales de temporadas difíciles',
    },
    games: {
      title: 'Juegos',
      note: 'Juegos cortos para darle un descanso a tu mente',
    },
    fliptalk: {
      title: 'FlipTalk',
      note: 'Tarjetas cristianas para conversaciones más profundas',
    },
    friendGuide: {
      title: 'Qué decirle a alguien con depresión',
      note: 'Palabras que ayudan y palabras que conviene evitar',
    },
    give: {
      title: 'Hacer una donación',
      note: 'Ayuda a que HopeBegins siga siendo gratis',
    },
    volunteer: {
      title: 'Ser Hope Carrier',
      note: 'Da tu tiempo para orar por otras personas',
    },
    approach: {
      title: 'Nuestro enfoque',
      note: 'Por qué existe HopeBegins y cómo ayuda',
    },
    privacy: {
      title: 'Privacidad',
      note: 'Lo que guardamos y lo que se queda en tu celular',
    },
    help: {
      title: 'Líneas de ayuda gratuitas',
      note: 'Líneas de crisis y de escucha en tu país',
    },
    safetyPlan: {
      title: 'Haz tu plan de seguridad',
      note: 'Seis pasos para los momentos difíciles, guardados en tu celular',
    },
  },
  steps: {
    calm: {
      when: 'Ahora mismo',
      text: 'Calma tu cuerpo con respiración lenta o con el 5-4-3-2-1',
    },
    panicGuide: {
      when: 'Si llega el pánico',
      text: 'Sigue la guía para el pánico, paso a paso',
    },
    thoughtCheck: {
      when: 'Cuando un pensamiento no te suelta',
      text: 'Prueba Revisar un pensamiento en Herramientas',
    },
    worryTime: {
      when: 'Cada tarde',
      text: 'Dales 15 minutos a tus preocupaciones en Tiempo para preocuparte y luego déjalas a un lado',
    },
    worryNote: {
      when: 'Antes de dormir',
      text: 'Escribe una nota de preocupaciones para que tu mente descanse',
    },
    oneThing: {
      when: 'Hoy',
      text: 'Elige una cosa pequeña que puedas terminar en 10 minutos',
    },
    breatheTired: {
      when: 'Cuando te quedes sin energía',
      text: 'Dos minutos de respiración lenta y luego una cosa pequeña',
    },
    messageOne: {
      when: 'Hoy',
      text: 'Envíale un mensaje a alguien de confianza',
    },
    plan: {
      when: 'Esta semana',
      text: 'Haz tu plan gratuito: 9 preguntas rápidas y luego pasos pequeños cada día',
    },
    checkIn: {
      when: 'Cada día',
      text: 'Un chequeo de 20 segundos para notar cómo te sientes',
    },
    dailyHope: {
      when: 'Cada mañana',
      text: 'Un correo corto de esperanza, cada día durante 21 días',
    },
    anxietyVerses: {
      when: 'Cuando necesites palabras',
      text: 'Versículos para los momentos de ansiedad',
    },
    downVerses: {
      when: 'Cuando necesites consuelo',
      text: 'Versículos para los días pesados',
    },
    prayer: {
      when: 'En cualquier momento',
      text: 'Pídele a un Hope Carrier que ore por ti',
    },
    person: {
      when: 'Cuando pese mucho',
      text: 'Llama a una línea gratuita en tu país y habla con una persona real',
    },
    hopecasts: {
      when: 'Cuando leer sea demasiado',
      text: 'Escucha un mensaje corto de esperanza, en inglés',
    },
    devotions: {
      when: 'Cada día',
      text: 'Lee un devocional corto de la Biblia',
    },
    burnout: {
      when: 'Esta semana',
      text: 'Conoce las señales del burnout y cómo recuperarte',
    },
    lostPage: { when: 'Hoy', text: 'Encuentra tu siguiente paso' },
    depressedPage: {
      when: 'Hoy',
      text: 'Conoce las señales de la depresión y cuándo pedir ayuda',
    },
    games: {
      when: 'Cuando tu mente necesite un respiro',
      text: 'Juega un juego de 2 minutos',
    },
    getStarted: {
      when: 'Ahora mismo',
      text: 'Una palabra para ti, una oración guiada y los siguientes pasos',
    },
    helplines: {
      when: 'Hoy',
      text: 'Guarda las líneas de ayuda gratuitas de tu país',
    },
    fliptalk: {
      when: 'Esta semana',
      text: 'Ábrete con alguien usando las tarjetas de conversación FlipTalk',
    },
    friendGuide: {
      when: 'Para esa persona',
      text: 'Qué decirle a alguien que está pasando un mal momento',
    },
  },
  stories: {
    overthinking: 'Pensar demasiado en la noche, y lo que ayudó',
    panic: 'Un primer ataque de pánico, y lo que ayudó',
    farFromHome: 'Trabajar lejos de casa y extrañar a la familia',
    newCity: 'Soledad en una ciudad nueva',
    failedExam: 'No pasar un examen importante y volver a empezar',
    thesis: 'El estrés de la tesis y el agotamiento en la universidad',
    lostJob: 'Quedarte sin trabajo y encontrar el siguiente paso',
    nightShift: 'El desgaste de un trabajo en turno de noche',
    breadwinner: 'El hijo mayor que mantiene a la familia',
    breakup: 'Superar una ruptura',
    grief: 'El duelo por una abuela',
    noMotivation: 'Cuando no tienes ganas de nada',
    comparing: 'Compararte con los demás en redes sociales',
    debt: 'Deudas, estrés y noches sin dormir',
    godFar: 'Cuando Dios se siente lejos',
    prayWords: 'Orar cuando no encuentras las palabras',
    givingUp: 'Cuando sientes que ya no puedes más',
    startOver: 'Empezar de nuevo en la vida',
    socialAnxiety: 'La ansiedad social, un pequeño paso a la vez',
  },
};
