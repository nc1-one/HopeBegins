import type { FaithSet } from '../faith';
import type { FreedomSlug } from '../types';

/**
 * Una palabra de esperanza al cierre de cada semana (días 7, 14 y 21), en
 * español. El versículo llega por clave desde src/lib/blog/verses.ts
 * (Reina-Valera 1909); aquí la Escritura solo se parafrasea.
 */
export const FAITH_ES: Record<FreedomSlug, FaithSet> = {
  anxiety: {
    7: {
      title: 'Una mente llena',
      body: [
        'Cuando tu mente llena un silencio con la peor suposición, el Salmo 94 conoce esa sensación. Quien lo escribió tenía la cabeza llena de pensamientos inquietos, y cuenta que el consuelo de Dios lo alcanzó justo en medio de ellos y le alegró el alma.',
        'Puedes orar con los pensamientos todavía revueltos. Dios te recibe antes de que los ordenes.',
      ],
      verse: 'psa-94-19',
      prayer:
        'Dios, mis pensamientos siempre se me adelantan. Ayúdame a distinguir una suposición de lo que es verdad. Amén.',
    },
    14: {
      title: 'Con miedo y confiando',
      body: [
        'Esta semana hiciste cosas que la ansiedad te decía que evitaras, probablemente con el estómago revuelto. El Salmo 56 lo escribió alguien que también tenía miedo. El día que temía, eligió confiar en Dios, con el miedo todavía ahí.',
        'En un día difícil, la fe muchas veces se ve así. Das el paso con miedo, y le pides a Dios que se quede cerca.',
      ],
      verse: 'psa-56-3',
      prayer:
        'Señor, me da miedo este paso. Lo voy a dar de todos modos. Quédate cerca de mí. Amén.',
    },
    21: {
      title: 'Vengan a mí',
      body: [
        'Una vez Jesús miró a una multitud de gente cansada y cargada, y la invitó a acercarse a él para encontrar descanso. No le pidió que primero se calmara.',
        'Los cristianos creen que lo dijo en serio. Murió en la cruz y resucitó para que cualquier persona pueda acercarse a Dios tal como está, con ansiedad o sin ella. Ese descanso es un regalo, y va de la mano con tu plan y con cualquier ayuda que recibas.',
      ],
      verse: 'mat-11-28-30',
      prayer:
        'Jesús, ya me cansé de cargar con esto. Vengo a ti tal como estoy. Dame tu descanso. Amén.',
    },
  },
  overthinking: {
    7: {
      title: 'Solo por hoy',
      body: [
        'Traer tu mente de vuelta a lo que tienes enfrente es una idea antigua. Jesús también llevaba a la gente al presente. Les pidió que miraran las aves y las flores del campo, y les dijo que cada día ya trae suficientes problemas propios.',
        'El mañana está en las manos de Dios. El hoy es el que puedes vivir.',
      ],
      verse: 'mat-6-34',
      prayer:
        'Dios, mi mente se la pasa corriendo hacia mañana. Tráeme de vuelta a hoy. Amén.',
    },
    14: {
      title: 'Entrégaselo',
      body: [
        'Tener las manos ocupadas te puede dar una hora lejos de un bucle. Pedro propone otro lugar dónde poner una preocupación: sobre Dios.',
        'Dice que la eches sobre él, como quien suelta una carga que ya no puede llevar. Su razón es corta. Dios cuida de ti, también de las preocupaciones de las 2 de la mañana.',
      ],
      verse: '1pe-5-7',
      prayer:
        'Señor, aquí está el bucle al que le sigo dando vueltas. Te lo entrego. Amén.',
    },
    21: {
      title: 'Una paz que cuida',
      body: [
        'Pablo le escribió a la iglesia de Filipos desde la cárcel. Les dijo que llevaran cada preocupación a Dios en oración, con gratitud, y que la paz de Dios guardaría su corazón y su mente, como los soldados cuidan una ciudad.',
        'Esa paz viene por medio de Jesús, que murió y resucitó para traer a las personas de vuelta a Dios. Puedes pedirla esta noche, y otra vez mañana en la noche.',
      ],
      verse: 'php-4-6-7',
      prayer:
        'Jesús, cuida mi mente esta noche cuando empiecen los bucles. Gracias por traerme de vuelta a Dios. Amén.',
    },
  },
  'guilt-and-shame': {
    7: {
      title: 'Qué hacer con la culpa real',
      body: [
        'Parte de lo que cargas nunca fue tuyo. Otra parte sí. Para la parte que de verdad es tuya, Juan da un camino sencillo: decirle a Dios la verdad sobre eso. Promete que Dios te va a perdonar y a limpiar, porque es fiel.',
        'La culpa falsa se maneja de otra forma. Ponle nombre y suéltala. Dios nunca te la dio a cargar.',
      ],
      verse: '1jn-1-9',
      prayer:
        'Dios, esta parte es mía. Lo siento. Gracias por perdonarme. Ayúdame a soltar lo que nunca fue mío. Amén.',
    },
    14: {
      title: 'Nuevas cada mañana',
      body: [
        'Ser amable contigo puede sentirse raro, hasta inmerecido. Lamentaciones se escribió después de que Jerusalén ardió, y en medio de ese dolor el autor dice que las misericordias de Dios se renuevan cada mañana.',
        'Si Dios te recibe con misericordia cada mañana, puedes probar un poco de ella contigo. Una mano en el pecho y las palabras que le dirías a alguien que quieres son un buen comienzo.',
      ],
      verse: 'lam-3-22-23',
      prayer:
        'Dios, me trato con mucha dureza. Gracias porque tu misericordia es nueva esta mañana. Enséñame a hablarme como tú me hablas. Amén.',
    },
    21: {
      title: 'Un lugar en la mesa',
      body: [
        'Jesús contó la historia de un hijo que gastó su parte de la herencia y volvió a casa con vergüenza, ensayando una disculpa. Su padre lo vio de lejos, corrió hacia él, lo abrazó e hizo una fiesta. El hijo recuperó su lugar en la mesa.',
        'Jesús estaba describiendo a Dios. Murió y resucitó para que cualquier persona pueda volver a casa así, sin importar lo que haya gastado. Con él, lo viejo queda atrás y empieza algo nuevo.',
      ],
      verse: '2co-5-17',
      prayer:
        'Padre, volví a casa. Gracias por correr a mi encuentro. Ayúdame a tomar mi lugar en tu mesa. Amén.',
    },
  },
  unforgiveness: {
    7: {
      title: 'Cerca del corazón roto',
      body: [
        'Decir en voz alta lo que más te dolió cuesta. Los Salmos están llenos de personas que le dicen justo eso a Dios: quién las traicionó, qué amigo se volvió en su contra. Nada de eso es demasiado crudo para él.',
        'Él está cerca de quien tiene el corazón roto, y puedes contarle exactamente lo que pasó, con tus propias palabras.',
      ],
      verse: 'psa-34-18',
      prayer:
        'Dios, esto fue lo que más me dolió. Tú viste cuando pasó. Quédate cerca mientras sana. Amén.',
    },
    14: {
      title: 'En lo que dependa de ti',
      body: [
        'Cuando alguien remueve una herida vieja, elegir tus palabras cuesta trabajo de verdad. Pablo escribió sobre la paz con una condición: si es posible, y en lo que dependa de ti.',
        'Una parte de la paz depende de ti y otra parte no. Puedes hacer tu parte, cuidar tus límites y dejarle el resto a Dios. Elegir la paz nunca significa dejar que alguien te siga lastimando.',
      ],
      verse: 'rom-12-18',
      prayer:
        'Señor, volvió el enojo de antes. Ayúdame a hacer mi parte y a dejarte el resto. Protégeme. Amén.',
    },
    21: {
      title: 'El perdón llega primero',
      body: [
        'En la Biblia, perdonar a otros empieza por recibir perdón. Los cristianos creen que Jesús cargó en la cruz el costo de todo mal, también el nuestro, y resucitó, para que el perdón pudiera ser un regalo.',
        'Mucha gente encuentra ahí, poco a poco, la fuerza para perdonar. Puede pasar desde una distancia segura, y nunca te pide fingir que el daño fue pequeño.',
      ],
      verse: 'eph-4-32',
      prayer:
        'Jesús, gracias por perdonarme. Ayúdame a perdonar, aunque sea despacio. Sana lo que todavía duele. Amén.',
    },
  },
  porn: {
    7: {
      title: 'Una salida',
      body: [
        'Tener a la mano algo que hacer en lugar de mirar puede funcionar más rápido de lo que esperas. Pablo escribió que las tentaciones que enfrentamos son comunes a todos, y que con cada una Dios da una salida.',
        'A veces la salida es agua fría en la cara o una caminata a la tiendita. Tomarla cuenta, y puedes darle gracias a Dios por ella.',
      ],
      verse: '1co-10-13',
      prayer:
        'Dios, cuando lleguen las ganas, muéstrame la salida y ayúdame a tomarla. Amén.',
    },
    14: {
      title: 'Ayuda a las 2 de la mañana',
      body: [
        'Aguantar las ganas a las dos de la mañana puede sentirse muy solitario. Hebreos dice que Jesús fue tentado en todo igual que nosotros, así que conoce ese momento desde adentro.',
        'Por eso puedes orar en medio de las ganas y pedir ayuda en ese mismo momento, sin esperar a sentirte mejor.',
      ],
      verse: 'heb-4-15-16',
      prayer: 'Jesús, tú sabes lo que es esto. Ayúdame ahora mismo. Amén.',
    },
    21: {
      title: 'Libre de verdad',
      body: [
        'Tu plan está listo. Guárdalo donde lo veas, como una tarjeta en tu billetera. En Juan 8, Jesús habla de una libertad que llega más hondo que los hábitos: recibir perdón y ser parte de la familia de Dios.',
        'Murió y resucitó para hacerlo posible, y es un regalo. Nunca dependió de un historial perfecto, y un tropiezo no lo cancela.',
      ],
      verse: 'jhn-8-36',
      prayer:
        'Jesús, quiero la libertad que tú das. Gracias porque tu amor no se reinicia cuando tropiezo. Amén.',
    },
  },
};
