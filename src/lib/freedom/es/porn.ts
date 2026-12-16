import type { FreedomPathContent } from '../types';

export const PORN_ES: FreedomPathContent = {
  slug: 'porn',
  metaTitle: 'Cómo dejar de ver porno: programa de 21 días | HopeBegins',
  metaDescription:
    'Un programa gratuito y privado de 21 días para dejar el hábito del porno, unos minutos al día. Conoce tus detonantes, surfea las ganas y arma tu plan.',
  keywords: [
    'cómo dejar de ver porno',
    'cómo dejar el porno',
    'adicción al porno',
    'cómo controlar las ganas de ver porno',
    'ayuda para dejar la pornografía',
    'cómo dejar de ver porno en la noche',
    'dejar la pornografía',
    'hábito de ver porno',
  ],
  intro: [
    'Esto es para ti si el porno te quita más tiempo del que quieres, ya sea que quieras reducirlo o que ya sientas que se te salió de control. En 21 días descubres cuándo y por qué aparecen tus ganas, y con tus propias respuestas armas un plan para esos momentos exactos.',
    'Cada día toma unos cinco minutos. Empieza con unas líneas sobre tu propio día, luego una idea, una práctica que haces tocando la pantalla y una misión para más tarde. Un chequeo rápido te pregunta si hoy estuviste sin porno, y cada sí se suma a un total que nunca baja. Un día que faltas o un tropiezo no reinicia nada, y tus respuestas se quedan en tu celular.',
  ],
  marker: {
    ask: '¿Hoy sin porno?',
    yes: 'Hoy no vi porno',
    hard: 'Hoy fue difícil',
    yesReply: 'Hoy quedó marcado, y se queda en tu total para siempre.',
    hardReply:
      'Gracias por hacer tu chequeo. ¿Qué vino justo antes: la hora, el lugar, lo que sentías? Abre ahora tu plan o tu lista de alternativas. Tu total se queda donde está, y mañana tiene su propia marca.',
    count: { one: '{n} día sin porno', many: '{n} días sin porno' },
  },
  sos: {
    label: '¿Te llegaron las ganas?',
    note: 'Surfea la ola durante tres minutos',
    tool: 'urge',
  },
  wins: {
    one: '{n} vez que superaste las ganas',
    many: '{n} veces que superaste las ganas',
  },
  kit: {
    reasons: 'Por qué hago esto',
    triggers: 'Mis momentos de más riesgo',
    feelings: 'Lo que siento antes',
    signs: 'Señales de alerta temprana',
    setup: 'Cómo tengo el celular y el cuarto',
    plans: 'Mis planes “si…, entonces…”',
    swaps: 'Lo que hago en su lugar',
    words: 'Lo que me digo después de un día difícil',
    people: 'A quién puedo buscar',
  },
  help: {
    title: 'Cuándo buscar más ayuda',
    text: [
      'A veces un hábito necesita más ayuda de la que puede dar un celular. Habla con un psicólogo, una psicóloga o un médico si sientes que se te sale de control, si te quita horas del día, si afecta tus relaciones, tu trabajo o tu sueño, o si sigue aunque quieras parar.',
      'Esto es más común de lo que la gente cree, y mejora con ayuda. La terapia, como la terapia cognitivo-conductual, ayuda a mucha gente a cambiar hábitos como este, y un buen psicólogo escucha sin juzgar.',
      'Si vienen con esto el ánimo bajo o pensamientos de quitarte la vida, llama ahora a la línea de crisis de tu país. Hablar con alguien de inmediato puede ayudarte a pasar la próxima hora.',
    ],
  },
  days: [
    {
      title: 'Por qué estás aquí',
      opener:
        'Si llegas aquí después de otra noche que se alargó más de lo que querías, con tu celular todavía en la almohada, empieza por el porqué. Hoy eliges las razones que de verdad son tuyas.',
      idea: [
        'Este hábito se hizo más fuerte cada vez que lo repetiste, y se debilita de la misma forma, cada vez que llega el detonante y haces otra cosa. Eso toma unas semanas.',
        'Hoy se trata de por qué quieres cambiar. Una razón que elegiste tú aguanta mejor contra las ganas que una regla que te impuso alguien. Si solo una de las opciones de abajo es cierta para ti, toca solo esa.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: '¿Por qué quieres cambiar? Toca todo lo que te importe.',
        options: [
          'Estar presente con la gente que quiero',
          'Dormir mejor',
          'Concentrarme en el trabajo o el estudio',
          'Respetarme',
          'Tener más tiempo',
          'Tener una relación real y sana',
          'Vivir según lo que creo',
          'Volver a sentir que tengo el control',
        ],
      },
      mission:
        'Copia tu razón principal en un papelito y mételo dentro de la funda de tu celular.',
      carry:
        'Trae tu razón a la mente una vez hoy, mejor si es cuando ya tienes el celular en la mano.',
    },
    {
      title: 'El círculo del hábito',
      opener:
        'Para mucha gente todo empieza al acostarse con el celular “solo para ver un rato”, y pasan veinte minutos sin que se den cuenta. Hoy miras cuándo y dónde suele empezar para ti.',
      idea: [
        'Un hábito funciona como un círculo: detonante, ganas, rutina y luego un rato corto de alivio. El alivio es lo que mantiene el círculo, porque hace que la rutina parezca valer la pena.',
        'Empieza por los detonantes, porque se repiten y son lo más fácil de detectar. Para la mayoría son una hora y un lugar, como estar en la cama con el celular después de un turno largo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'triggers',
        prompt: '¿Cuándo suelen aparecer las ganas? Toca todo lo que encaje.',
        options: [
          'Tarde en la noche',
          'A solas en mi cuarto',
          'En la cama con el celular',
          'Cuando me aburro',
          'Después de un día o un turno pesado',
          'Mientras veo redes sociales',
          'Después de tomar alcohol',
          'Los fines de semana o días libres',
          'Cuando no puedo dormir',
        ],
      },
      mission: 'Anota la hora y dónde estás cuando hoy aparezcan las ganas.',
      carry: 'Detecta un detonante hoy, aunque lo detectes tarde.',
    },
    {
      title: 'Lo que hay debajo',
      opener:
        'Cuando te saltas una comida y llegas a casa sin energía, ¿las ganas aparecen puntuales? Hoy aprendes una revisión rápida de lo que puede haber debajo.',
      idea: [
        'Las ganas casi nunca salen de la nada. Casi siempre primero viene un sentimiento o una necesidad, y el hábito se volvió la forma más rápida de taparlo. Una revisión rápida: ¿tengo hambre, enojo, soledad o cansancio?',
        'Si la respuesta es hambre, come. Si es cansancio, duerme. El hábito tapa el sentimiento un rato y deja la necesidad donde estaba.',
      ],
      practice: {
        kind: 'pick',
        kit: 'feelings',
        prompt:
          '¿Qué sientes muchas veces antes de las ganas? Toca todo lo que encaje.',
        options: [
          'Aburrimiento',
          'Estrés',
          'Soledad',
          'Tristeza',
          'Ansiedad',
          'Enojo',
          'Cansancio',
          'Rechazo',
          'Inquietud',
        ],
      },
      mission:
        'En tu hora de más riesgo, revisa si tienes hambre, enojo, soledad o cansancio, y atiende eso primero, aunque sea comiendo algo.',
      carry:
        'Si hoy llegan las ganas, pregúntate primero si comiste y si dormiste.',
    },
    {
      title: 'Hazlo más lento',
      opener:
        'Si tu celular se carga al alcance de tu cama, el hábito está a un toque cada noche. Hoy cambias unas cuantas cosas de lugar para que llegar ahí tome más pasos.',
      idea: [
        'Cuando algo está a un toque, las ganas llegan antes de que tengas oportunidad de pensar. Poner fricción significa meter pasos entre tú y el hábito.',
        'Un cargador al otro lado del cuarto o un filtro que tendrías que desactivar agrega tal vez medio minuto. Muchas veces eso basta para que las ganas bajen. Déjalo listo ahora, antes de que te gane el cansancio.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'Toca los cambios que vas a hacer. Empieza hoy con uno.',
        options: [
          'Mi celular se carga fuera de mi cuarto',
          'Tengo filtros o límites de pantalla activados',
          'Borré las apps que me llevan ahí',
          'Dejé de seguir cuentas que me disparan las ganas',
          'Uso mis dispositivos en espacios compartidos',
          'Guardo el celular a una hora fija',
        ],
      },
      mission:
        'Busca un enchufe que no alcances desde la cama y carga ahí tu celular cuando te acuestes.',
      carry: 'Hoy pon un paso más entre tú y el celular.',
    },
    {
      title: 'Las ganas son olas',
      opener:
        'Unas ganas a la una de la mañana pueden sentirse como si solo fueran a crecer hasta que cedas. Hoy practicas “Surfea la ola” en calma, así te sabes los pasos cuando lleguen unas ganas de verdad.',
      idea: [
        'Las ganas se sienten como si fueran a seguir subiendo hasta que hagas lo que piden. Si las dejas en paz, casi siempre suben, llegan a su punto más alto y bajan en unos minutos.',
        'Surfear las ganas significa no pelear con ellas ni obedecerlas. Ubicas dónde están en tu cuerpo, muchas veces en el pecho o las manos, y respiras despacio mientras siguen su curso. Las primeras veces se sienten raras y largas.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Prueba “Surfea la ola” ahora, aunque no tengas ganas, para que te resulte familiar después.',
      },
      mission:
        'La próxima vez que lleguen las ganas, abre “Surfea la ola” y sigue respirando hasta que bajen.',
      carry:
        'Si hoy llegan las ganas, mide cuánto duran. Casi siempre duran menos de lo que parece.',
    },
    {
      title: 'Un tropiezo no te regresa al inicio',
      opener:
        '¿Qué te sueles decir la mañana después de un tropiezo? Casi todos buscan algo duro, y casi nunca les ayuda a parar. Hoy eliges las palabras que preferirías oír en ese momento.',
      idea: [
        'Lo más riesgoso de un tropiezo es la hora siguiente, cuando aparece el pensamiento “ya lo arruiné todo, para qué parar ahora”. Creerlo es lo que casi siempre convierte un tropiezo en varios.',
        'Así que en vez de dictar sentencia, mira qué pasó. ¿Cuál fue el detonante y qué sentías? Luego haz una cosa de tu plan, como volver a poner el celular en el cargador al otro lado del cuarto. Tus días sin porno siguen contando.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Toca las palabras que quieres oír después de un día difícil.',
        options: [
          'Un tropiezo no borra mi avance.',
          '¿Qué me llevó a esto? Puedo aprender de eso.',
          'Hoy vuelvo a mi plan.',
          'Mis días sin porno siguen contando.',
          'Soy más que este hábito.',
          'La culpa me orienta. La vergüenza no tiene la última palabra.',
        ],
      },
      mission:
        'Pega las palabras que elegiste junto al cargador del celular, donde las veas cuando vayas por él.',
      carry:
        'Después de un tropiezo, busca el detonante y haz lo siguiente de tu plan.',
    },
    {
      title: 'Tu lista de alternativas',
      opener:
        'A las dos de la mañana, con las ganas encima, poca gente puede pensar en otra cosa que hacer. Hoy, con la cabeza clara, eliges qué van a hacer tus manos en su lugar y guardas la lista donde la encuentres.',
      idea: [
        'Las ganas te empujan a hacer algo, así que dales otra cosa que hacer. Las alternativas que mejor funcionan cambian tu cuerpo o lo que te rodea, como agua fría en la cara o salir del cuarto.',
        'Elígelas ahora, mientras puedes pensar. En medio de las ganas cuesta decidir, y leer una lista que ya hiciste es mucho más fácil.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'Toca las alternativas que de verdad harías.',
        options: [
          'Salir a caminar',
          'Echarme agua fría en la cara',
          'Escribirle o llamar a alguien',
          'Bañarme',
          'Hacer flexiones o sentadillas',
          'Salir del cuarto',
          'Prepararme un té o algo de comer',
          'Escuchar música',
          'Orar',
        ],
      },
      mission:
        'Haz hoy tu primera alternativa una vez, sin ganas de por medio, para ver cuánto tarda de verdad.',
      carry: 'Cuando lleguen las ganas, lee la lista. Ya decidiste antes.',
    },
    {
      title: 'Planea tus noches',
      opener:
        'Los días libres y los fines de semana largos sin planes suelen terminar igual, en la cama con el celular. Hoy le pones a tu noche un plan sencillo.',
      idea: [
        'El tiempo libre sin plan es donde pasan muchos tropiezos. Las horas vacías se llenan con lo que está más cerca, y en casa eso casi siempre es el celular.',
        'El plan puede ser sencillo. Cocina algo, o acuerda verte con alguien a las cinco, para que haya una hora en la que tengas que estar en algún lado. Si trabajas de noche, tu noche es cuando termina tu turno.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una cosa para esta noche y márcala cuando la hagas.',
        options: [
          'Planear algo bueno para esta noche',
          'Escribirle a alguien para vernos',
          'Dedicar 10 minutos a un pasatiempo',
          'Poner una hora para dormir y una alarma',
          'Llamar a alguien de mi familia',
          'Elegir una cena sencilla para cocinar',
        ],
      },
      mission:
        'Hoy sal de tu cuarto media hora de tu tiempo libre, a algún lugar donde haya más gente.',
      carry: 'Decide para qué son tus horas libres antes de que empiecen.',
    },
    {
      title: 'Los pensamientos que abren la puerta',
      opener:
        'Algunos pensamientos aparecen justo antes de un tropiezo y suenan de lo más razonables, muchas veces en el bus de regreso después de un día agotador. ¿Cuáles usa tu cabeza? Hoy escuchas algunos y ves cómo responderles.',
      idea: [
        '“Solo esta vez”. “Me lo merezco”. Pensamientos así suelen aparecer justo antes de un tropiezo, sobre todo cuando te gana el cansancio o andas con el ánimo bajo, y en ese momento suenan razonables.',
        'Llamarlo pensamiento de permiso, aunque sea en silencio, pone un poco de distancia entre tú y él. Luego respóndele como le responderías a un amigo que te lo dijera, con honestidad y sin sermones.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          'Toca un pensamiento que hayas oído en tu cabeza para ver una respuesta tranquila.',
        options: [
          'Solo esta vez',
          'Me lo merezco después de hoy',
          'Nadie se va a enterar',
          'Ya tropecé, ¿qué más da?',
          'Mirar no es para tanto',
          'Total, no puedo dormir',
        ],
        replies: [
          'Dale primero diez minutos a este. Pon el celular en otro cuarto y mira dónde están las ganas después.',
          'Sí te mereces algo después de hoy. Elige un gusto que mañana te siga alegrando, como comida de verdad o un baño largo.',
          'Puede que nadie se entere. Empezaste esto por razones tuyas, y siguen contando cuando nadie está mirando.',
          'Parar aquí lo deja en un solo tropiezo, y de uno es mucho más fácil volver que de tres.',
          'Mirar suele ser donde empieza el círculo. Cerrar la app ahora mismo toma un toque.',
          'Quedarte en la cama con el celular casi siempre te desvela más. Levántate, ve a otro cuarto y lee hasta que te pese el sueño.',
        ],
      },
      mission:
        'Guarda en las notas de tu celular el pensamiento de permiso que más oyes, junto con tu respuesta.',
      carry:
        'Ponle nombre al pensamiento de permiso cuando lo oigas, y respóndele como lo haría un amigo.',
    },
    {
      title: 'Conexión en vez de aislamiento',
      opener:
        '¿Con cuántas personas hablaste de verdad esta semana, fuera del trabajo y del grupo de WhatsApp de tu familia? Si la cuenta honesta es corta, hoy anotas a quién podrías buscar.',
      idea: [
        'Muchas veces, el porno está ocupando el lugar de la gente. Cuando pasas mucho tiempo a solas, se van días enteros sin una conversación de verdad, y el celular siempre está ahí.',
        'Empieza por hacer la lista de a quién podrías buscar, y luego habla con una de esas personas de lo que sea, un partido o lo que comiste. Hablar seguido ayuda más que hablar de cosas serias, al menos al principio.',
      ],
      practice: {
        kind: 'pick',
        kit: 'people',
        prompt: '¿A quién podrías buscar? Toca todo lo que encaje.',
        options: [
          'Una amistad cercana',
          'Un hermano o una hermana',
          'Mi mamá, mi papá o un familiar',
          'Mi pareja',
          'Un mentor o un líder en quien confío',
          'Un grupo de apoyo',
          'Un psicólogo o una psicóloga',
          'Una línea de ayuda gratuita',
        ],
      },
      mission:
        'Hoy escríbele a una persona de tu lista sobre cualquier cosa menos el trabajo.',
      carry:
        'El porno ha ocupado el lugar de la gente. Dale hoy un poco de ese tiempo a una persona real.',
    },
    {
      title: 'Cuéntaselo a una persona',
      opener:
        'Contarle a una persona que estás trabajando en esto puede sentirse más difícil que el hábito mismo. Hoy decides quién podría ser y cómo sonaría tu primera frase, aunque la digas más adelante.',
      idea: [
        'Guardarlo en secreto es cargarlo a solas, y eso suele mantener vivo el hábito. Contárselo a una persona de confianza hace más fácil sostener el cambio.',
        'Tú decides cuánto decir. “Estoy tratando de dejar un hábito, ¿me preguntas cómo voy?” es suficiente. Un mensaje cada semana de alguien que lo sabe ayuda más en los días en que te dan ganas de rendirte.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una para hacer ahora y márcala cuando la hagas.',
        options: [
          'Elegir a la persona a quien se lo voy a contar',
          'Escribir la primera frase que voy a decir',
          'Pedirle a alguien que me pregunte cada semana',
          'Compartir mi plan con alguien de confianza',
          'Llamar a una línea de ayuda gratuita',
          'Buscar un grupo de apoyo',
        ],
      },
      mission:
        'Elige a una persona de confianza y cuéntale que estás trabajando en un hábito. Cuánto le dices lo decides tú.',
      carry:
        'Un hábito cuesta más sostenerlo cuando una persona de confianza lo sabe.',
    },
    {
      title: 'Las noches son lo más difícil',
      opener:
        '¿Dónde pasa la noche tu celular? Si está en la cama contigo, es lo último que ves antes de dormir y lo primero que buscas. Hoy eliges hábitos de sueño que lo mantengan fuera de la cama.',
      idea: [
        'Para mucha gente, el rato más riesgoso es la media hora antes de dormir, sea a medianoche o a las ocho de la mañana. Hay cansancio, y el celular está ahí mismo. Con cansancio, a cualquiera le cuesta más decir que no.',
        'Así que la rutina antes de dormir hace doble trabajo. Te ayuda a dormir y mantiene el celular fuera de la cama. Cárgalo lejos de tu alcance y usa otra cosa como alarma.',
      ],
      practice: {
        kind: 'pick',
        kit: 'setup',
        prompt: 'Toca los hábitos de sueño que vas a probar.',
        options: [
          'Apagar la luz a una hora fija',
          'Un despertador de verdad en vez del celular',
          'Un libro de papel en vez de una pantalla',
          'Nada de pantallas en la cama',
          'Un cuarto oscuro y silencioso, aunque sea de día',
          'Una rutina tranquila antes de dormir',
          'Me levanto si no puedo dormir',
        ],
      },
      mission:
        'Media hora antes de dormir, pon el celular a cargar y haz cualquier cosa que no sea una pantalla.',
      carry: 'Tu celular tiene su propio lugar para dormir, lejos de la cama.',
    },
    {
      title: 'Saca el estrés del cuerpo',
      opener:
        'Cuando te suben las metas en el trabajo o se te juntan los parciales, lo sientes en el cuello y los hombros al llegar la noche. Hoy eliges una forma de moverte que funcione donde sea que estés.',
      idea: [
        'El estrés se queda en el cuerpo como tensión, y el hábito ha sido una forma de sacarlo. Moverte también hace ese trabajo, y después no te sientes peor. Una caminata de diez minutos puede bajarle intensidad a las ganas, aunque no siempre las quite.',
        'Usa lo que tengas cerca, como sentadillas junto a la cama o las escaleras del trabajo.',
      ],
      practice: {
        kind: 'try',
        prompt: 'Elige una forma de moverte en la próxima hora y márcala.',
        options: [
          'Caminar 10 minutos',
          'Hacer 20 sentadillas',
          'Hacer 10 flexiones',
          'Estirarme cinco minutos',
          'Jugar un rato de básquet o de fútbol',
          'Bailar dos canciones',
          'Subir por las escaleras en vez del elevador',
        ],
      },
      mission:
        'Hoy, después del trabajo o de clases, muévete 15 minutos antes de sentarte en casa.',
      carry:
        'Cuando hoy se te suban los hombros, muévete primero y decide después.',
    },
    {
      title: 'Surfea la ola otra vez',
      opener:
        'Las primeras veces, surfear las ganas suele sentirse largo y raro. Hoy lo haces otra vez, ahora o cuando lleguen las próximas ganas, y te fijas cuánto dura lo más fuerte.',
      idea: [
        'Algunas ganas pegan más fuerte que otras, casi siempre cuando algo duele, como una foto de tu ex o un mal día en el trabajo. La ola funciona igual con esas, aunque puede quedarse arriba más tiempo.',
        'Cada vez que superas unas ganas, el hábito pierde un poco de fuerza. Con las semanas, mucha gente nota que las ganas llegan menos seguido y pasan antes, con días malos de por medio.',
      ],
      practice: {
        kind: 'tool',
        tool: 'urge',
        prompt:
          'Surfea la ola una vez más, ahora o la próxima vez que lleguen las ganas.',
      },
      mission:
        'En las próximas ganas, mira el reloj cuando se sientan más fuertes y otra vez cuando bajen.',
      carry:
        'Unas ganas fuertes pueden quedarse arriba un rato y aun así bajar.',
    },
    {
      title: 'Lo que necesita la cercanía real',
      opener:
        '¿Qué quieres de verdad, una pareja algún día o amistades que te conozcan a fondo? Hoy nombras lo que te gustaría tener más con la gente que te rodea.',
      idea: [
        'El porno puede moldear lo que esperas de la gente sin que te des cuenta. En una pantalla, la cercanía es instantánea y va en un solo sentido. Con una persona real toma meses, y esa persona tiene sus propios humores y opiniones.',
        'Ayuda saber qué quieres con la gente, para que dejarlo tenga algo del otro lado.',
      ],
      practice: {
        kind: 'pick',
        kit: 'reasons',
        prompt: '¿Qué te gustaría tener más con la gente de tu vida?',
        options: [
          'Más conversaciones de verdad',
          'Cercanía que vaya en los dos sentidos',
          'Confianza con la gente que quiero',
          'Seguridad para estar con gente',
          'Respeto que se da y se recibe',
          'Paciencia con los demás y conmigo',
          'Más diversión con mis amistades',
        ],
      },
      mission:
        'Hazle hoy a alguien una pregunta de verdad y deja que termine antes de decir algo.',
      carry: 'Conocer a una persona real toma tiempo, y eso es normal.',
    },
    {
      title: 'Culpa y vergüenza',
      opener:
        'Después de un tropiezo muchas veces aparece una voz que te dice que nunca vas a cambiar, y puede seguir fuerte todo el día. Hoy aprendes la diferencia entre la culpa y la vergüenza, y cuál vale la pena escuchar.',
      idea: [
        'La culpa dice “hice algo mal”, y puede mostrarte qué hacer distinto. La vergüenza dice “hay algo malo en mí”, y casi siempre hace que la gente se esconda, lo que mantiene el hábito.',
        'La gente que se trata con suavidad después de un tropiezo suele retomar el rumbo antes. Háblate como le hablarías a un amigo que te contara lo mismo.',
      ],
      practice: {
        kind: 'pick',
        kit: 'words',
        prompt: 'Toca las palabras amables que quieres guardar.',
        options: [
          'Puedo tratarme con cariño y aun así cambiar.',
          'Estoy aprendiendo, y aprender lleva tiempo.',
          'Me voy a tratar como trataría a un amigo.',
          'Una mala decisión no me hace una mala persona.',
          'Lo que valgo no está en discusión.',
          'Hoy cuenta, sin importar cómo fue ayer.',
        ],
      },
      mission:
        'Antes de dormir, lee en voz alta una de las frases que elegiste, aunque se sienta raro.',
      carry:
        'Usa contigo la voz que usarías con un amigo que tuvo un tropiezo.',
    },
    {
      title: 'Momentos de riesgo',
      opener:
        'A estas alturas seguramente conoces tus momentos de más riesgo, quizá las cervezas del día de pago con el equipo o la casa vacía en un fin de semana largo. Hoy escribes un plan “si…, entonces…” para ellos mientras tienes calma.',
      idea: [
        'Un plan “si…, entonces…” une un momento de riesgo a una acción que elegiste antes: “Si hoy en la noche estoy a solas, llamo a alguien”. Suena demasiado simple, y aun así le funciona a mucha gente, porque la decisión se tomó antes, con calma.',
        'Empieza por los momentos que tocaste el día 2, y escribe un plan para cada uno.',
      ],
      practice: {
        kind: 'pick',
        kit: 'plans',
        prompt: 'Toca los planes “si…, entonces…” que encajan con tu vida.',
        options: [
          'Si esta noche estoy a solas, llamo a alguien.',
          'Si no puedo dormir, me levanto a leer.',
          'Si tengo estrés, primero salgo a caminar.',
          'Si algo en redes me dispara las ganas, cierro la app.',
          'Si es hora de dormir, el celular se queda afuera.',
          'Si tomé alcohol, el celular duerme afuera.',
          'Si me aburro, elijo algo de mi lista de alternativas.',
        ],
      },
      mission:
        'Párate donde suele pasar tu momento de más riesgo y di ahí una vez tu plan principal.',
      carry:
        'Cuando llegue el momento, sigue el plan en vez de discutir con las ganas.',
    },
    {
      title: 'Llena el espacio',
      opener:
        'Las noches largas y los días libres suelen ser donde el celular se lleva más horas. Hoy eliges qué podría ocupar parte de ese tiempo, algo que te pida un poco de esfuerzo.',
      idea: [
        'Dejar el porno libera tiempo, muchas veces más del que la gente espera. Si ese tiempo se queda vacío, el aburrimiento suele traer de vuelta el hábito viejo.',
        'Llénalo a propósito con algo que cueste un poco, como un deporte o un curso, y ponlo en tu calendario para que de verdad pase.',
      ],
      practice: {
        kind: 'pick',
        kit: 'swaps',
        prompt: 'Toca aquello para lo que te gustaría hacer espacio.',
        options: [
          'Aprender algo nuevo',
          'Entrar a un deporte o una clase',
          'Hacer voluntariado',
          'Empezar un proyecto creativo',
          'Pasar tiempo con mis amistades',
          'Leer más',
          'Avanzar hacia una meta',
        ],
      },
      mission:
        'Aparta hoy veinte minutos en tu calendario para algo que elegiste, y cumple la cita.',
      carry: 'Dale parte del tiempo que recuperas a algo que te importa.',
    },
    {
      title: 'Lo que está cambiando',
      opener:
        'Casi a las tres semanas, ¿qué dirías si una amistad te preguntara cómo vas? Hoy miras con honestidad lo que ha cambiado, aunque sea poquito, y lo que todavía no se ha movido.',
      idea: [
        'Cuando estás en medio de un cambio, cuesta verlo. Los días difíciles se quedan en la memoria, y los días buenos normales se mezclan.',
        'Así que revisa a propósito. Compara una mañana normal de ahora con una de la primera semana, o cuenta las veces que superaste las ganas. Algunas cosas van a estar mejor y otras todavía no se habrán movido.',
      ],
      practice: {
        kind: 'pick',
        prompt:
          '¿Qué ha cambiado hasta ahora? Toca lo que sea, aunque sea pequeño.',
        options: [
          'Duermo mejor',
          'Más concentración',
          'Menos culpa',
          'Más tiempo',
          'Más cerca de la gente',
          'Más energía',
          'Más seguridad en mí',
          'Las ganas pasan más rápido',
          'Es muy pronto para saberlo, y está bien',
        ],
      },
      mission:
        'En papel, anota lo que sea distinto desde el día 1, aunque sea una línea.',
      carry: 'Busca hoy una cosa que sea más fácil que hace tres semanas.',
    },
    {
      title: 'Señales de alerta temprana',
      opener:
        'Un nuevo horario de turnos o una semana pesada pueden ir torciendo tu rutina antes de que aparezcan las ganas. Hoy nombras las primeras señales de tu propia semana, para que alguien de confianza también pueda estar atento.',
      idea: [
        'La mayoría de los tropiezos empiezan días antes, con cambios que parecen inofensivos, como desvelarte más o poner excusas para no ir a cosas. Son señales de alerta temprana, y las tuyas son solo tuyas.',
        'Son mucho más fáciles de manejar que unas ganas en su punto más fuerte. Cuando veas una, abre tu plan y haz lo primero que diga.',
      ],
      practice: {
        kind: 'pick',
        kit: 'signs',
        prompt: 'Toca las señales que te gustaría detectar a tiempo.',
        options: [
          'Desvelarme con el celular',
          'Esconder lo que hago',
          'Navegar “solo para ver”',
          'Alejarme de la gente',
          'Dormir poco',
          'Sentir inquietud',
          'Decirme que no pasa nada',
          'Dejar lo que me ayuda',
        ],
      },
      mission:
        'Cuéntale a alguien de confianza una de tus señales de alerta, para que sepa qué preguntarte.',
      carry:
        'Una señal de alerta que ves a tiempo es la señal para abrir tu plan.',
    },
    {
      title: 'Tu plan',
      opener:
        'Tus respuestas de estas tres semanas ahora son un solo plan. Hoy lo lees completo con calma, para que sepas dónde está cada cosa la noche que lo necesites.',
      idea: [
        'El plan de abajo es todo lo que tocaste en tres semanas, desde tus razones hasta las personas a las que puedes escribir. Funciona mejor si también lo lees en días normales, antes de necesitarlo.',
        'Las ganas van a seguir llegando un tiempo, sobre todo después de días malos y noches largas. Si tienes un tropiezo, abre el plan y busca el momento que no cubría. Tus días sin porno siguen contando, y nada se reinicia.',
      ],
      practice: {
        kind: 'plan',
        prompt:
          'Este es el plan que armaste. Léelo una vez ahora, de principio a fin.',
      },
      mission:
        'Toma una captura de pantalla de tu plan, o copia tus alternativas en una tarjetita que quepa en la billetera.',
      carry:
        'En una noche difícil, abre el plan antes de abrir cualquier otra cosa.',
    },
  ],
};
