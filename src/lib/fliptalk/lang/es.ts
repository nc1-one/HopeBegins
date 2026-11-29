import type { LangPack } from '../words';

/**
 * FlipTalk in neutral Latin American Spanish: tú and ustedes, never vos or
 * vosotros. Same shape as ./en.ts and the same rules
 * (docs/translation-guide.md): no dashes, no emojis, nothing about the
 * reader's gender, Bible passages in our own words with the reference.
 */
export const es: LangPack = {
  ui: {
    title: 'FlipTalk.',
    subtitle:
      'Cartas para hablar de verdad sobre la vida y la fe. Elige un mazo, voltea una carta y marca cómo te hizo sentir.',
    pickDeck: 'Elige un mazo',
    decks: {
      all: { name: 'Con todo', text: 'Amigos, familia y grupos pequeños.' },
      couples: {
        name: 'Tú y yo',
        text: 'Para parejas, de novios o en matrimonio.',
      },
      singles: {
        name: 'Garra y corazón',
        text: 'Para jóvenes profesionales sin pareja.',
      },
      youth: { name: 'Sin filtro', text: 'Para jóvenes y estudiantes.' },
    },
    cardCount: (n) => (n === 1 ? '1 carta' : `${n} cartas`),
    who: '¿Quién juega?',
    group: 'Un grupo',
    solo: 'Solo yo',
    soloHint: 'Piensa en cada carta o háblalo con Dios.',
    forTwo: 'Se juega entre dos',
    resume: (deck, n, total) => `${deck}: seguir en la carta ${n} de ${total}`,
    howTitle: 'Cómo se juega',
    how: [
      'Elige un mazo. Lee la carta en voz alta y responde.',
      'Toca una carita para decir cómo te hizo sentir la carta. Puedes pasar cuando quieras, sin dar explicaciones.',
      'Al final, mira cómo te fue con el mazo, carta por carta.',
    ],
    rounds: {
      1: 'Rompiendo el hielo',
      2: 'Hablando en serio',
      3: 'De corazón a corazón',
    },
    kinds: {
      quick: 'Elige una',
      do: 'Reto',
      word: 'De la Biblia',
      pray: 'Oración',
    },
    couplesTip: 'Léanse la carta en voz alta, por turnos.',
    feelAsk: '¿Cómo te hizo sentir esta carta?',
    feelings: {
      1: 'Pesada',
      2: 'Incómoda',
      3: 'Normal',
      4: 'Buena',
      5: 'Me encantó',
    },
    pass: 'Pasar',
    back: 'Carta anterior',
    progress: (i, n) => `${i} de ${n}`,
    roundDone: (name) => `Ronda terminada: ${name}`,
    upNext: (name) => `Ahora sigue: ${name}`,
    keepGoing: 'Seguir jugando',
    endNow: 'Terminar aquí y ver tu resumen',
    change: 'Elegir otro mazo',
    note: 'Puedes pasar cuando quieras, sin dar explicaciones. Si sale algo pesado, primero escucha.',
    soloNote:
      'Puedes saltarte cualquier carta. Si sale algo pesado, habla hoy con alguien.',
    youthNote:
      'Puedes pasar cuando quieras. Si alguien comparte algo que te preocupa, cuéntaselo a tu líder de jóvenes o a una persona adulta de confianza.',
    help: 'Buscar ayuda gratuita',
    shareTitle: '¿Juegan por videollamada?',
    shareText:
      'Envía este enlace. Todos tendrán las mismas cartas en el mismo orden.',
    share: 'Compartir este mazo',
    copied: 'Enlace copiado',
    sharedNote:
      'El mismo mazo para todo el grupo. Pasen a la siguiente carta al mismo tiempo.',
    recapTitle: 'Cómo te fue con el mazo',
    recapCount: (felt, passed) => {
      const cards = felt === 1 ? '1 carta' : `${felt} cartas`;
      return passed
        ? `Marcaste una carita en ${cards} y pasaste ${passed}.`
        : `Marcaste una carita en ${cards}.`;
    },
    private: 'Solo tú puedes verlo. Se queda guardado en este celular.',
    chartTitle: 'Carta por carta',
    chartHint: 'Mientras más arriba, mejor te hizo sentir la carta.',
    chartPoint: (n, feeling) => `Carta ${n}: ${feeling}`,
    everyCard: 'Todas las cartas',
    mostLabel: 'Lo más frecuente',
    bestLabel: 'La que más te gustó',
    hardestLabel: 'La que más pesó',
    roundsTitle: 'Por ronda',
    noneFelt:
      'Esta vez pasaste todas las cartas. Vuelve a jugar cuando quieras.',
    readings: {
      bright: {
        title: 'Eso estuvo muy bien.',
        text: 'Las conversaciones de verdad acercan. Sigue así: planea tu próxima ronda antes de que se te olvide.',
      },
      rising: {
        title: 'Fue mejorando carta tras carta.',
        text: 'Las cartas más personales te hicieron sentir mejor que las primeras. Las personas se abren cuando sienten que alguien las escucha.',
      },
      mixed: {
        title: 'Algunas fáciles, otras difíciles.',
        text: 'Así se siente hablar con honestidad. Muchas veces, las cartas difíciles son las que más nos acercan.',
      },
      heavy: {
        title: 'Algunas cartas pesaron.',
        text: 'Trátate con cariño. El Salmo 34 dice que el Señor está cerca de quienes tienen el corazón roto. Si algo te sigue pesando, habla hoy con alguien.',
      },
    },
    closeTitle: 'Antes de irte',
    invite: 'Jesús recibe a cualquiera, cualquier día de la semana.',
    inviteText:
      'Si quieres empezar con Él, o volver a Él, puedes orar así, en voz alta o en silencio:',
    prayer:
      'Jesús, gracias por amarme. Quiero conocerte y seguirte. Perdóname y guía mi vida, hoy y cada día. Amén.',
    askPrayer: 'Pedir oración',
    askPrayerText: 'Un Hope Carrier orará por ti.',
    again: 'Volver a jugar este mazo',
    otherDeck: 'Elegir otro mazo',
    save: 'Guardar o imprimir',
  },

  cards: {
    // Con todo (All In), round 1: warm up.
    'a1-home-food':
      '¿Qué comida te sabe a casa? ¿Quién la prepara mejor que nadie?',
    'a1-weather': 'Si tu semana fuera un pronóstico del clima, ¿qué diría?',
    'a1-entrance-song':
      '¿Qué canción debería sonar cada vez que entras a un lugar?',
    'a1-smile': '¿Qué detalle pequeño te sacó una sonrisa esta semana?',
    'a1-kid-dream':
      'En tu infancia, ¿qué querías ser de grande? ¿Qué tan cerca llegaste?',
    'a1-bible-dinner':
      '¿Con qué personaje de la Biblia te gustaría cenar? ¿Qué le preguntarías?',
    'a1-surprise-skill': '¿Qué talento tienes que sorprendería a este grupo?',
    'a1-best-today': '¿Qué fue lo mejor de tu día hoy?',
    'a1-tradition': '¿A qué tradición de tu familia nunca renunciarías?',
    'a1-replay-day':
      'Si pudieras volver a vivir un día de tu vida, ¿cuál elegirías?',
    'a1-look-forward': '¿Qué esperas con ganas este mes?',
    'a1-sunrise':
      '¿Qué prefieres: el amanecer en la playa o las luces de la ciudad de noche?',
    'a1-roadtrip':
      '¿Qué prefieres: una escapada por carretera con amigos o un fin de semana tranquilo en casa?',
    'a1-car-worship':
      '¿Qué prefieres: cantar alabanzas a todo volumen en el auto o bajito en tu cuarto?',
    'a1-future-past':
      '¿Qué prefieres: conocer tu futuro o cambiar tu pasado? Explica por qué.',
    'a1-appreciate':
      'Hagan una ronda: cada quien dice algo que valora de la persona a su izquierda.',
    // Con todo, round 2: go deeper.
    'a2-faith-shaper': '¿Quién ha marcado más tu fe? ¿Qué hizo?',
    'a2-hard-lesson': '¿Qué lección aprendiste por las malas?',
    'a2-yourself': '¿Cuándo te sientes más tú?',
    'a2-wrong-about': '¿Qué es lo que la gente suele malinterpretar de ti?',
    'a2-answered':
      '¿Cuándo respondió Dios una oración de una forma que no esperabas?',
    'a2-outgrown-fear': '¿Qué miedo dejaste atrás? ¿Cómo lo lograste?',
    'a2-more-time': '¿Para qué te gustaría tener más tiempo?',
    'a2-rested':
      '¿Cuándo fue la última vez que descansaste de verdad? ¿Qué lo hizo posible?',
    'a2-stuck':
      '¿En qué parte de tu vida sientes que no avanzas en este momento?',
    'a2-wonder':
      '¿Qué pregunta sobre Dios o la fe todavía te da vueltas en la cabeza?',
    'a2-2am':
      '¿A quién llamarías a las 2 de la mañana? ¿Qué hace que sea esa persona?',
    'a2-quiet-pride':
      '¿Qué te llena de orgullo aunque casi nunca hablas de eso?',
    'a2-good-friend': '¿Cómo es para ti una buena amistad?',
    'a2-word-rest':
      'En Mateo 11:28, Jesús invita a toda persona cansada y agobiada a acercarse a Él para encontrar descanso. ¿Qué te ha estado pesando últimamente?',
    'a2-word-iron':
      'Proverbios 27:17 dice que una buena amistad te afila, como el hierro afila al hierro. ¿Quién te afila a ti?',
    'a2-difference':
      'Cuéntale a alguien de aquí sobre una vez que marcó la diferencia en tu vida, aunque haya sido algo pequeño.',
    'a2-thankful':
      'Que cada quien diga algo por lo que da gracias hoy. Sin repetir.',
    'a2-see-god':
      'Elige a alguien de aquí y termina esta frase para esa persona: “Veo a Dios en ti cuando…”',
    // Con todo, round 3: heart to heart.
    'a3-carrying':
      '¿Qué estás cargando que casi nadie sabe? Comparte solo lo que quieras.',
    'a3-close-god':
      '¿Cuándo te has sentido más cerca de Dios? ¿Qué estaba pasando?',
    'a3-far-god':
      '¿Cuándo te has sentido lejos de Dios? ¿Qué te ayudó a volver?',
    'a3-not-in-room':
      '¿Qué te gustaría que la gente dijera de ti cuando no estás?',
    'a3-accept':
      '¿Qué parte de tu historia todavía estás aprendiendo a aceptar?',
    'a3-cannot-fail': '¿Qué intentarías si supieras que no puedes fallar?',
    'a3-forgive':
      '¿Hay alguien a quien necesites perdonar, o a quien necesites pedirle perdón? No hace falta decir nombres.',
    'a3-grow': '¿En qué quieres crecer este año?',
    'a3-hope': '¿Qué significa para ti tener esperanza en este momento?',
    'a3-support': '¿Cómo te puede apoyar este grupo este mes?',
    'a3-word-love':
      'Romanos 8:38-39 dice que nada puede separarnos del amor de Dios. ¿En qué parte de tu vida necesitas escuchar eso hoy?',
    'a3-word-mercy':
      'Lamentaciones 3:22-23 dice que la misericordia de Dios se renueva cada mañana. ¿Cómo sería para ti un nuevo comienzo?',
    'a3-strengths':
      'Hagan una ronda y digan una fortaleza que ven en cada persona.',
    'a3-remember':
      'Que cada quien comparta algo de esta noche que quiera recordar.',
    'a3-pray-right':
      'Oren por la persona a su derecha. Antes, pregúntenle cuál es su petición de oración.',
    'a3-pray-close':
      'Cierren en oración: una persona le da gracias a Dios por cada quien, por su nombre.',

    // Tú y yo (Just Us), round 1: warm up.
    'c1-first-impression':
      '¿Qué fue lo primero que pensaste de mí? Di la verdad.',
    'c1-fav-memory': '¿Cuál es tu recuerdo favorito de lo nuestro hasta ahora?',
    'c1-little-habit': '¿Qué manía mía te encanta en secreto?',
    'c1-dream-date':
      'Si el dinero no fuera problema, ¿a dónde me llevarías en una cita perfecta?',
    'c1-our-song': '¿Qué canción sientes que es “nuestra canción”?',
    'c1-try-together': '¿Qué siempre has querido probar conmigo?',
    'c1-laugh': '¿Cuándo fue la vez que más nos reímos?',
    'c1-lazy-day':
      '¿Cuál es tu forma favorita de pasar un día tranquilo conmigo, sin hacer nada?',
    'c1-knew': '¿Cuándo te diste cuenta de que yo te gustaba?',
    'c1-cook': '¿Qué deberíamos cocinar tú y yo, y quién manda en la cocina?',
    'c1-book-title':
      'Si alguien escribiera un libro sobre nuestra historia, ¿cómo se llamaría?',
    'c1-dinner-out':
      '¿Qué prefieres: una cena tranquila para dos o salir de noche con un montón de amigos?',
    'c1-plan-trip':
      '¿Qué prefieres: planear cada detalle de las vacaciones o improvisar al llegar?',
    'c1-notes-gifts':
      '¿Qué prefieres: una notita de amor o un regalo sorpresa? ¿Cuál te llega más?',
    'c1-talk-cool':
      '¿Qué prefieres: hablar las cosas en el momento o tomarte un tiempo para calmarte primero?',
    'c1-eyes':
      'Mírense a los ojos durante 30 segundos sin hablar. Luego cuéntense qué sintieron.',
    // Tú y yo, round 2: go deeper.
    'c2-loved': '¿En qué momentos sientes más que te amo?',
    'c2-safe': '¿Qué hago que te da seguridad a mi lado?',
    'c2-family-keep':
      '¿Qué cosas de la familia en la que creciste quieres que conservemos? ¿Qué quieres que hagamos diferente?',
    'c2-hidden-stress': '¿Qué te estresa que tal vez yo no alcanzo a notar?',
    'c2-hard-day': '¿Cómo puedo apoyarte mejor en un día difícil?',
    'c2-dream': '¿Qué sueño casi no me has contado?',
    'c2-heard':
      'Cuando no estamos de acuerdo, ¿qué te ayuda a sentir que te escucho?',
    'c2-learned-love': '¿Qué has aprendido del amor gracias a mí?',
    'c2-god-working': '¿Dónde ves a Dios obrando en nuestra relación?',
    'c2-good-week': '¿Cómo sería para ti una buena semana en pareja?',
    'c2-unsaid': '¿Hay algo que hayas querido decirme y no sabías cómo?',
    'c2-excited': '¿Qué es lo que más te emociona de nuestro futuro?',
    'c2-pray-more': '¿Qué nos ayudaría a orar en pareja más seguido?',
    'c2-word-patient':
      '1 Corintios 13 dice que el amor es paciente y bondadoso. ¿En qué parte de ese amor te gustaría crecer?',
    'c2-word-cord':
      'Eclesiastés 4:12 dice que una cuerda de tres hilos no se rompe fácilmente. ¿Cómo sería mantener a Dios en el centro de nuestra relación este mes?',
    'c2-three-things':
      'Por turnos, díganse tres cosas que valoraron de su pareja esta semana.',
    'c2-thank-god':
      'Tómense de la mano y, por turnos, denle gracias a Dios por algo de su pareja.',
    'c2-feel-close':
      'Por turnos, terminen esta frase: “Me siento cerca de ti cuando…”',
    // Tú y yo, round 3: heart to heart.
    'c3-future-fear':
      '¿Qué miedo tienes sobre nuestro futuro? Te voy a escuchar sin tratar de arreglarlo.',
    'c3-hurt':
      '¿Hay algo entre tú y yo que todavía te duele? Cuéntame solo lo que quieras por ahora.',
    'c3-helped-grow': '¿Cómo te he ayudado a crecer?',
    'c3-love-better': '¿Cómo puedo amarte mejor este mes?',
    'c3-alone':
      '¿Cuándo has sentido soledad en nuestra relación? ¿Qué te habría ayudado?',
    'c3-home-feel':
      '¿Qué te gustaría que sintiera la gente al visitar nuestra casa?',
    'c3-see-jesus': '¿Qué te gustaría que la gente viera de Jesús al mirarnos?',
    'c3-promise': '¿Qué promesa te gustaría hacerme hoy?',
    'c3-grace': '¿En qué necesitas gracia de mi parte en este momento?',
    'c3-understand': '¿Qué parte de tu historia quieres que entienda mejor?',
    'c3-word-gentle':
      'Efesios 4:2 nos pide ser humildes, amables y pacientes, soportándonos con amor. ¿En qué necesitamos tenernos más paciencia?',
    'c3-word-forgive':
      'Colosenses 3:13 nos pide perdonarnos así como el Señor nos perdonó. ¿Hay algo que tú y yo necesitemos soltar?',
    'c3-sorry-thanks':
      'Por turnos: pídanse perdón por algo pequeño y luego dense las gracias por algo grande.',
    'c3-remember': 'Comparte algo de estas cartas que quieras que recordemos.',
    'c3-pray-each':
      'Oren en voz alta, cada quien por su pareja. Que sea breve y de corazón.',
    'c3-pray-close':
      'Para cerrar: tómense de la mano y denle gracias a Dios por su pareja, una frase cada quien.',

    // Garra y corazón (Hustle & Heart), round 1: warm up.
    's1-monday': '¿Cómo es tu típico lunes por la mañana?',
    's1-first-job': '¿Cuál fue tu primer trabajo, y qué te enseñó?',
    's1-comfort-food':
      '¿Qué comida te levanta el ánimo después de un día largo?',
    's1-best-advice':
      '¿Cuál es el mejor consejo que te ha dado un jefe o un mentor?',
    's1-friday': '¿Cómo te desconectas un viernes por la noche?',
    's1-adult-skill':
      '¿Qué aprendiste a hacer ya en tu vida adulta que te da orgullo?',
    's1-weird-job':
      '¿Cuál es el trabajo más raro que has tenido o del que has oído?',
    's1-any-job':
      'Si pudieras tener cualquier trabajo por un día, ¿cuál sería?',
    's1-small-win': '¿Qué pequeño logro tuviste esta semana?',
    's1-live-abroad': '¿En qué ciudad te encantaría vivir por un año?',
    's1-bucket': '¿Qué te gustaría vivir o lograr sí o sí este año?',
    's1-home-cafe': '¿Qué prefieres: trabajar desde casa o desde un café?',
    's1-bird-owl':
      '¿Qué prefieres: madrugar o desvelarte? ¿Tu trabajo opina lo mismo?',
    's1-promotion':
      '¿Qué prefieres: un gran ascenso en otra ciudad o el mismo trabajo cerca de la gente que amas?',
    's1-travel': '¿Qué prefieres: viajar por tu cuenta o con un grupo?',
    's1-compliment':
      'Hagan una ronda: cada quien le hace un cumplido a la persona a su izquierda sobre algo que no sea su trabajo.',
    // Garra y corazón, round 2: go deeper.
    's2-worth': 'En un mal día de trabajo, ¿dónde encuentras tu valor?',
    's2-success': '¿Qué es el éxito para ti, aparte del dinero?',
    's2-single':
      '¿Qué es lo más difícil de la soltería en esta etapa? ¿Y lo mejor?',
    's2-lonely': '¿Qué haces cuando llega la soledad?',
    's2-pressure':
      '¿Qué presión sientes de tu familia o tus amigos por las decisiones que tomas en la vida?',
    's2-burnout':
      '¿Cuándo fue la última vez que el trabajo te dejó sin energía? ¿Qué te ayudó a recuperarte?',
    's2-god-work': '¿Dónde ves a Dios en tu trabajo de todos los días?',
    's2-rest': 'La verdad, ¿cómo es el descanso en tu semana?',
    's2-advice':
      '¿A quién acudes cuando tienes que tomar una decisión importante?',
    's2-no-money': '¿Qué harías con tu vida si el dinero no importara?',
    's2-friendships': '¿Cómo quieres crecer en tus amistades este año?',
    's2-hope-relationship':
      '¿Qué esperas de una relación de pareja en el futuro, si es que quieres una?',
    's2-habit': '¿Qué hábito estás tratando de crear o de dejar?',
    's2-word-work':
      'Colosenses 3:23 dice que hagamos todo de corazón, como si trabajáramos para el Señor. ¿Cómo podría eso cambiar un día normal de trabajo?',
    's2-word-plans':
      'Jeremías 29:11 dice que Dios tiene planes para darle a su pueblo esperanza y un futuro. ¿Qué parte de tu futuro necesitas confiarle a Él?',
    's2-helps':
      'Que cada quien comparta una forma en que su trabajo ayuda a alguien más.',
    's2-proud':
      'Por turnos, compartan algo de este año que les dé orgullo. El grupo aplaude cada vez.',
    's2-great-friend':
      'Elige a alguien de aquí y dile una razón por la que su amistad vale oro.',
    // Garra y corazón, round 3: heart to heart.
    's3-on-hold':
      '¿Qué sueño dejaste en pausa? ¿Qué haría falta para retomarlo?',
    's3-title':
      '¿Dónde sientes la tentación de buscar tu identidad en tu puesto de trabajo?',
    's3-season':
      '¿Qué te gustaría que la gente entendiera de la etapa de vida en la que estás?',
    's3-peace': '¿Cuándo sientes más paz con Dios?',
    's3-give-fear': '¿Qué miedo sobre el futuro te gustaría entregarle a Dios?',
    's3-family-far':
      '¿Quién ha sido como familia para ti cuando estabas lejos de la tuya?',
    's3-say-no':
      '¿A qué necesitas decirle que no, para poder decirle que sí a lo que importa?',
    's3-serve': '¿Cómo podrías servir a alguien más en esta etapa?',
    's3-full-life':
      '¿Cómo es para ti una vida plena, en el matrimonio o en la soltería?',
    's3-keep-going': '¿Cómo podemos darnos ánimo este mes?',
    's3-word-name':
      'Isaías 43:1 dice que Dios te llamó por tu nombre y que le perteneces. ¿Qué te dice eso hoy?',
    's3-word-first':
      'Mateo 6:33 dice que busquemos primero el reino de Dios, y Él nos dará lo que necesitamos. ¿Cómo sería buscarlo primero a Él esta semana?',
    's3-rest-plan':
      'Que cada quien comparta una manera en que va a descansar esta semana. Alguien del grupo le preguntará después cómo le fue.',
    's3-god-doing':
      'Por turnos, díganle a cada persona algo que ven que Dios está haciendo en su vida.',
    's3-pray-work':
      'Oren por el trabajo y las relaciones de cada quien. Con palabras sencillas.',
    's3-pray-close':
      'Cierren en oración: denle gracias a Dios porque cada persona aquí es amada, sin importar su etapa de vida.',

    // Sin filtro (No Filter), round 1: warm up.
    'y1-random-phone':
      '¿Qué es lo más random que tienes en el celular ahora mismo?',
    'y1-rewatch': '¿Qué serie o película podrías ver una y otra vez?',
    'y1-emoji': '¿Qué emoji usas más, y qué dice de ti?',
    'y1-superpower': 'Si tuvieras un superpoder por un día, ¿cuál sería?',
    'y1-best-food': '¿Qué es lo más rico que comiste esta semana?',
    'y1-repeat-song': '¿Qué canción tienes en loop estos días?',
    'y1-weird-good': '¿Qué cosa rara te sale sorprendentemente bien?',
    'y1-school-funny':
      '¿Qué es lo más gracioso que te ha pasado en la escuela?',
    'y1-text': '¿Con quién te encanta chatear, y por qué?',
    'y1-weekend': '¿Cómo sería tu fin de semana soñado?',
    'y1-app': '¿Qué app nunca podrías borrar?',
    'y1-phone-music':
      '¿Qué prefieres: una semana sin celular o un mes sin música?',
    'y1-famous':
      '¿Qué prefieres: tener fama o tener un talento increíble que nadie ve?',
    'y1-time-travel': '¿Qué prefieres: viajar al pasado o al futuro?',
    'y1-worship-game':
      '¿Qué prefieres: noche de alabanza o noche de juegos? Solo una.',
    'y1-two-truths':
      'Dos verdades y una mentira: comparte tres cosas sobre ti. El grupo adivina cuál es la mentira.',
    // Sin filtro, round 2: go deeper.
    'y2-assume': '¿Qué cree la gente de ti que no es verdad?',
    'y2-pressure':
      '¿Dónde sientes más presión ahora mismo: en la escuela, en tu familia, con tus amigos o en redes sociales?',
    'y2-trust': '¿Qué hace que puedas confiar en una amistad?',
    'y2-left-out': '¿Qué haces cuando sientes que te dejan de lado?',
    'y2-social':
      'Si pudieras cambiar una cosa de las redes sociales, ¿qué sería?',
    'y2-never-asked':
      '¿Qué pregunta sobre Dios nunca te has atrevido a hacer en voz alta?',
    'y2-look-up': '¿A quién admiras, y por qué?',
    'y2-fail': '¿En qué te da miedo fallar?',
    'y2-break': '¿Cómo te das cuenta de que necesitas un descanso?',
    'y2-adults':
      '¿Qué te gustaría que los adultos entendieran de tu generación?',
    'y2-god-real': '¿Cuándo sentiste que Dios era real?',
    'y2-for-god': '¿Qué te encantaría hacer por Dios algún día?',
    'y2-mistake': '¿Qué error te enseñó algo importante?',
    'y2-word-young':
      '1 Timoteo 4:12 dice que no dejes que nadie te menosprecie por ser joven. ¿Dónde puedes dar el ejemplo ahora mismo?',
    'y2-word-made':
      'El Salmo 139 dice que Dios te hizo con cuidado y te conoce por completo. ¿Qué parte de ti te cuesta creer que Dios hizo a propósito?',
    'y2-compliment':
      'Hazle un cumplido sincero a la persona a tu derecha sobre su forma de ser.',
    'y2-prayer-need':
      'Que cada quien comparta una petición de oración para esta semana. Alguien las va anotando.',
    'y2-seen-god':
      'Comparte una forma en que has visto a Dios obrar en alguien de aquí.',
    // Sin filtro, round 3: heart to heart.
    'y3-heavy':
      '¿Qué cosa pesada has estado cargando últimamente? Comparte solo lo que te nazca.',
    'y3-lonely': '¿Cuándo sientes soledad, aunque haya gente a tu alrededor?',
    'y3-life-about': '¿De qué quieres que se trate tu vida?',
    'y3-lie':
      '¿Qué mentira sobre ti te crees a veces? ¿Y qué dice Dios en realidad?',
    'y3-make-right': '¿Hay alguien con quien necesites arreglar las cosas?',
    'y3-follow': '¿Qué significa seguir a Jesús en un martes cualquiera?',
    'y3-younger': '¿Qué le dirías a tu yo más joven?',
    'y3-trust':
      '¿Qué te ayuda a confiar en Dios cuando la vida no tiene sentido?',
    'y3-step': '¿Qué paso de fe quieres dar este mes?',
    'y3-back': '¿Cómo podemos apoyarte esta semana?',
    'y3-word-friend':
      'En Juan 15:15, Jesús llama amigos a quienes lo siguen. ¿Qué significa para ti que Jesús te ofrezca su amistad?',
    'y3-word-worry':
      'Filipenses 4:6-7 dice que le lleves a Dios cada preocupación en oración, y que su paz cuidará tu corazón. ¿Qué preocupación quieres entregarle?',
    'y3-differently':
      'Que cada quien comparta algo que va a hacer diferente esta semana gracias a esta noche.',
    'y3-blessing':
      'Declara una bendición sobre la persona a tu izquierda: “Creo que Dios te va a usar para…”',
    'y3-pray-pairs':
      'Pónganse en parejas y oren un minuto, cada quien por la otra persona.',
    'y3-pray-close':
      'Cierren en oración: una persona ora por todo el grupo, nombre por nombre.',
  },

  solo: {
    'a1-appreciate':
      'Mándale un mensaje hoy a alguien y dile algo que valoras de esa persona.',
    'a2-difference':
      'Piensa en alguien que te ayudó más de lo que imagina. Dale gracias a Dios por esa persona, por su nombre.',
    'a2-thankful':
      'Nombra cinco cosas por las que das gracias hoy, en voz alta o por escrito.',
    'a2-see-god':
      'Termina esta frase pensando en alguien que quieres: “Veo a Dios en ti cuando…” Luego díselo.',
    'a3-strengths':
      'Escribe tres fortalezas que Dios te ha dado. Dale gracias por cada una.',
    'a3-remember': 'Escribe algo de estas cartas que quieras recordar.',
    'a3-pray-right':
      'Dile a Dios lo que hay en tu corazón ahora mismo, con tus propias palabras.',
    'a3-pray-close':
      'Cierra en oración: dale gracias a Dios por las personas de tu vida, por su nombre.',
    's1-compliment':
      'Escribe algo que te gusta de ti y que no tenga nada que ver con tu trabajo.',
    's2-helps':
      'Escribe los nombres de tres personas a las que ayuda tu trabajo, aunque sea en cosas pequeñas. Dale gracias a Dios por ellas.',
    's2-proud':
      'Escribe algo de este año que te dé orgullo, y dale gracias a Dios por eso.',
    's2-great-friend':
      'Mándale un mensaje a un amigo o amiga con algo que admiras de esa persona.',
    's3-rest-plan':
      'Aparta en tu agenda una hora de descanso de verdad esta semana, y no dejes que nada te la quite.',
    's3-god-doing':
      'Escribe algo que ves que Dios está haciendo en tu vida últimamente.',
    's3-pray-work': 'Ora por tu trabajo y tu futuro, con tus propias palabras.',
    's3-pray-close':
      'Cierra en oración: dale gracias a Dios porque te ama, sin importar la etapa en la que estés.',
    'y1-two-truths':
      'Busca en tu celular una foto de un buen día. Dale gracias a Dios por ese día.',
    'y2-compliment': 'Escribe algo que te guste de tu forma de ser.',
    'y2-prayer-need': 'Escribe algo por lo que quieras orar esta semana.',
    'y2-seen-god':
      'Piensa en algo que has visto hacer a Dios en la vida de un amigo o amiga. Cuéntaselo esta semana.',
    'y3-differently':
      'Elige una cosa que vas a hacer diferente esta semana. Escríbela donde la puedas ver.',
    'y3-blessing':
      'Termina esta frase y guárdala: “Creo que Dios me va a usar para…”',
    'y3-pray-pairs':
      'Pasa un minuto contándole a Dios cómo te fue esta semana, lo bueno y lo difícil.',
    'y3-pray-close':
      'Cierra en oración: pídele a Dios que te ayude a poner en práctica algo de esta noche.',
  },
};
