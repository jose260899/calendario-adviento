// Tipos de contenido:
// 'photo' -> Foto estilo polaroid con dedicatoria (solo para los días que tengáis fotos buenas o graciosas)
// 'coupon' -> Vale interactivo canjeable (con botón de canjear)
// 'mission' -> Reto o misión fit de pareja para el día
// 'recipe' -> Receta fit coquette
// 'music' -> Canción o playlist para entrenar o romancear
// 'clue' -> Pista para encontrar un regalito físico sorpresa escondido
// 'letter' -> Carta de amor sincera con estética coquette

export const CALENDAR_DAYS = [
  {
    day: 1,
    type: 'letter',
    title: '¡Bienvenida a Diciembre, mi malvadita! 🎀✨',
    badge: 'Comienza el chow ',
    icon: 'Sparkles',
    themeColor: 'from-pink-100 to-rose-100',
    content: {
      subtitle: 'Tu temporada favorita empieza hoy',
      imageUrl: './fotos/dia-1.jpg',
      imageCaption: '¡Empieza el chow! 🎀✨',
      imagePosition: 'object-[55%_65%]',
      text: 'Este calendario lo he creado pensando en nosotros: en lo mucho que me gusta verte sonreír, en nuestras rutinas, en compartir kilómetros y momentos con el petito, y en verte siempre tan bonita incluso cuando somos mala llets.\n\nCada día de aquí al 24 de diciembre tendrás una sorpresa: a veces un detalle, a veces un vale, a veces una foto o una misión. ¡Prepárate para el mes más molón del año!',
      quote: 'Mi camba HYROX🩰💕'
    }
  },
  {
    day: 2,
    type: 'coupon',
    title: 'Vale por: Masaje/Cosquillitas',
    badge: 'Vale Canjeable #1',
    icon: 'HeartHandshake',
    themeColor: 'from-rose-50 to-pink-100',
    content: {
      subtitle: 'Válido para espalda, cuello, pies o donde tú quieras',
      description: 'Canjeable hoy o el día de la semana que más cargada estés. Incluye besitos y cero quejas del masajista (o sea, yo).',
      terms: '• Duración: 5 minutos de puro relax\n• Nivel de presión: el que tú me ordenes\n• Sin fecha de caducidad',
      buttonText: 'Canjear Masaje Ahora 🎀'
    }
  },
  {
    day: 3,
    type: 'music',
    title: 'Nuestras Primeras Citas 🐾🎶',
    badge: 'Recuerdo & Música',
    icon: 'Music',
    themeColor: 'from-pink-50 to-purple-100',
    content: {
      imageUrl: './fotos/foto_dia_3.png',
      imageTag: '🐾 El testigo de todo',
      imageCaption: 'Donde empezó todo...',
      polaroidDate: 'Nuestras Primeras Citas',
      artist: 'Melendi',
      songTitle: 'Curiosa la cara de tu padre',
      dedication: 'Esta canción y este malvadito siempre me van a los inicios. ¡Qué bien empezó nuestra historia con el mejor compañero que tenemos!',
      audioUrl: './audio/videoplayback.m4a'
    }
  },
  {
    day: 4,
    type: 'coupon',
    title: 'Vale por: Sesión de Peli en Pareja 🎬🍿',
    badge: 'Vale Canjeable #2',
    icon: 'Tv',
    themeColor: 'from-rose-50 to-pink-100',
    content: {
      subtitle: 'Tú eliges el plan de cine de hoy',
      description: 'Mantita, sofá, algo rico para picar y la peli que tú mandes. ¿Nos vamos al suspense o a un clásico con el que nunca se falla?',
      optionsTitle: 'Elige la peli que quieres ver 🎬',
      options: [
        {
          label: 'La Asistenta',
          emoji: '🕯️',
          subtitle: 'Suspense y enganche'
        },
        {
          label: 'Toy Story',
          emoji: '🤠',
          subtitle: 'Clásico top garantizado'
        }
      ],
      terms: '• Incluye sofá, mantita y cero quejas con tu elección\n• Prohibido dormirse antes de la mitad de la peli\n• Válido para hoy o cuando te apetezca',
      buttonText: 'Canjear Sesión de Peli 🎬'
    }
  },
  {
    day: 5,
    type: 'mission',
    title: 'Misión: ¡Por fin entrenamos juntos! 🏃‍♀️🚲',
    badge: 'Reencuentro Fit',
    icon: 'Flame',
    themeColor: 'from-pink-50 to-rose-100',
    content: {
      difficulty: 'Team HYROX de vuelta 💕',
      objective: 'Hace como 2 meses que no entrenamos juntos desde que no voy al box, ¡y hoy toca romper la racha! A ti te toca salir a correr y yo te acompaño sí o sí: corriendo a tu lado o escoltándote en bici (según cómo se porte mi garganta hoy).',
      checklist: [
        'Ponerse las zapatillas y salir a por tu entreno de running 🏃‍♀️',
        'Jose de liebre corriendo o de coche escoba en bici 🚲',
        'Animarte en cada kilómetro',
        'Celebrar con un desayuno rico y saludable después del entreno 🥞'
      ]
    }
  },
  {
    day: 6,
    type: 'coupon',
    title: 'Vale por: Mañana de Rocódromo & Cámara Oficial 🧗‍♀️📸',
    badge: 'Modo RECHULONA',
    icon: 'Camera',
    themeColor: 'from-amber-50 to-pink-100',
    content: {
      subtitle: 'A por todas las naranjas (y a petar Insta)',
      description: 'Mañana entera en el rocódromo contigo mientras me pongo en modo cámara oficial para grabar TODAS las naranjas que te hagas y que puedas subirlas a tu Insta y ser bien RECHULONA.',
      terms: '• Incluye cámara oficial sin quejas y en el mejor ángulo\n• Repetición de tomas garantizada hasta que salga perfecta\n• Ánimos desde abajo y mucho magnesio 🧡✨',
      buttonText: 'Activar Modo RECHULONA 🧗‍♀️🧡'
    }
  },
  {
    day: 7,
    type: 'wheel',
    title: 'La Ruleta Coquette de la Suerte 🎡🎀',
    badge: 'Ruleta Sorpresa',
    icon: 'Sparkles',
    themeColor: 'from-pink-100 to-rose-100',
    content: {
      subtitle: '¡Solo tienes 1 giro! Toca el botón y deja que la suerte decida tu premio de hoy ✨',
      buttonText: '¡Girar la Ruleta! 🎡🎀',
      prizes: [
        {
          emoji: '🧦',
          shortLabel: 'Calcetines',
          label: 'Calcetines chulos de correr',
          description: 'Un par de calcetines molones para tus entrenos elegidos por ti. ¡A presumir de zapas!'
        },
        {
          emoji: '🥞',
          shortLabel: 'Merienda',
          label: 'Merienda rica (crep + zumo)',
          description: 'Un crep bien rico con su zumito donde tú quieras. ¡Invito yo!'
        },
        {
          emoji: '💆‍♀️',
          shortLabel: 'Masajito',
          label: 'Masajito de 5 minutos',
          description: '5 minutos de masaje donde tú mandes (espalda, hombros...) sin una sola queja.'
        },
        {
          emoji: '🍫',
          shortLabel: 'Antojo',
          label: 'Antojo dulce',
          description: 'El dulce, chocolate, chuches o helado que más se te antoje. ¡Pide por esa boquita!'
        },
        {
          emoji: '🎀',
          shortLabel: 'Coquette',
          label: 'Capricho coquette',
          description: 'Una pinza mona, esponja de maquillaje o el detallito coquette que te apetezca.'
        }
      ]
    }
  },
  {
    day: 8,
    type: 'scratch',
    title: 'Rasca y Gana: Masaje Pre-Running 🏃‍♀️🎀',
    badge: 'Rasca & Gana',
    icon: 'Sparkles',
    themeColor: 'from-rose-100 to-pink-200',
    content: {
      subtitle: 'Hoy toca salir a correr juntos… ¡rasca la tarjeta antes de calzarte las zapatillas! ✨',
      reward: {
        emoji: '💆‍♀️🦵',
        title: 'Masaje de Activación Pre-Running',
        description: 'Antes de salir a correr tienes 5 minutitos de masaje activador en gemelos y piernas para salir con las pilas cargadas y cero pereza.',
        footer: '¡Canjeable ahora mismo antes del rodaje! 💕'
      }
    }
  },
  {
    day: 9,
    type: 'envelopes',
    title: 'Elige tu Sobre Misterioso 💌🎀',
    badge: '3 Sobres Sorpresa',
    icon: 'Gift',
    themeColor: 'from-pink-50 to-rose-100',
    content: {
      subtitle: 'Hay 3 sobres cerrados con un plan distinto en cada uno. Toca el que más te llame… ¡solo puedes abrir uno! ✨',
      envelopes: [
        {
          emoji: '💆‍♀️✨',
          title: 'Masaje de 8 minutos donde tú quieras',
          description: 'Espalda, cuello, piernas, pies… tú eliges la zona y yo te doy 8 minutazos de masaje relax sin ninguna queja.',
          footer: '¡Canjeable hoy o cuando más cargada estés! 💖'
        },
        {
          emoji: '🌮😋',
          title: 'Noche de Fajitas Ricas',
          description: 'Preparamos unas fajitas bien cargadas y riquísimas para cenar juntos (yo me encargo de cocinar contigo y dejarlas de 10 o me puedes ayudar si quieres).',
          footer: '¡Planazo de cena top! 🔥'
        },
        {
          emoji: '🍪🎀',
          title: 'Tarde de Crumbl Cookies Caseras',
          description: 'Nos ponemos en modo pasteleros y hacemos unas Crumbl Cookies bien gorditas, tiernas y dulces para darnos un caprichazo.',
          footer: '¡Manos a la masa y a disfrutar! 🥛✨'
        }
      ]
    }
  },
  {
    day: 10,
    type: 'memory_trap',
    title: '¿Te acuerdas de este día? 🕵️‍♀️📸',
    badge: 'Examen de Memoria',
    icon: 'Camera',
    themeColor: 'from-pink-50 to-pink-100',
    content: {
      subtitle: 'He encontrado estas dos reliquias de nuestros inicios… a ver cómo tienes la memoria 👀',
      photos: [
        {
          imageUrl: './fotos/dia-11-1.jpg',
          caption: 'Modo motera desde los inicios 🏍️✨'
        },
        {
          imageUrl: './fotos/dia-11-2.jpg',
          caption: '¡De ruta y con cascos puestos! 💕'
        }
      ],
      question: '¿Te acuerdas de qué día fue esta foto y qué estábamos haciendo?',
      options: [
        {
          emoji: '🧠',
          label: '¡Obvio! Me acuerdo perfectamente',
          trapResponse: '¡A ver, a ver… cuéntame qué hicimos ese día entonces! 😏💕'
        },
        {
          emoji: '🤔',
          label: 'Me suena… pero dudo',
          trapResponse: '¡Te pillé! 😂 Lo importante no es la fecha exacta, sino que desde los inicios ya hacíamos el mejor equipo 💕'
        },
        {
          emoji: '🙈',
          label: 'Ni idea jajaja',
          trapResponse: '¡Tranquila, es una trampa! 😂 Yo tampoco tengo ni idea de qué día fue esto… ¡pero oye, qué bien empezamos! 💕'
        }
      ],
      footerReward: '🎁 Premio por hacer memoria: ¡5 besitos! 😘'
    }
    
  },
  {
    day: 11,
    type: 'anniversary',
    title: '¡Felices 2 Años Juntos, Mi Amor! 💖🥂',
    badge: '2º Aniversario',
    icon: 'Heart',
    themeColor: 'from-rose-100 to-amber-100',
    content: {
      lockBadge: '11 de Diciembre • ¡2 Años Juntos!',
      lockPrompt: 'Hoy hacemos 2 años juntos… mantén pulsado el corazón para abrir este recuerdo tan nuestro 💕',
      anniversaryTag: '¡2 Años de Nosotros!',
      imageUrl: './fotos/dia-11-aniversario.jpg',
      imageCaption: '2 años contigo y los que nos quedan… 💕',
      polaroidDate: '11 de Diciembre • 2º Aniversario',
      phrase: 'Dos años de risas, viajes (aunque seguimos esperando nuestro viajecito solos y sin ponernos malitos), rutas, entrenos y de ser equipo en todo. Gracias por hacer que cada día a tu lado sea el mejor de todos, mi malvadita.',
      quote: 'Te quiero muchísimo hoy y siempre. 🎀🥂✨'
    }
  },
  {
    day: 12,
    type: 'mood_booster',
    title: 'Botón de Emergencia: Anti-Mala Llets de Jose 🚨🎀',
    badge: 'Prohibido Enfadarse',
    icon: 'Sparkles',
    themeColor: 'from-pink-100 to-rose-100',
    content: {
      subtitle: 'Úsalo cada vez que a Jose le entre el modo mala llets. ¡Al pulsarlo queda oficialmente prohibido que me enfade! ✨',
      buttonText: 'Desactivar Mala Llets',
      messages: [
        {
          emoji: '🏳️',
          text: '¡ORDEN OFICIAL! Queda terminantemente prohibido que Jose se enfade. Tienes que darme un abrazo ahora mismo.'
        },
        {
          emoji: '😘',
          text: 'Alarma desactivada: Jose debe respirar hondo, sonreír y dar 3 besitos obligatorios a su chica.'
        },
        {
          emoji: '👑',
          text: 'Comodín de hoy: en esta mini-discusión, tú tienes razón automáticamente y yo me callo con una sonrisa.'
        },
        {
          emoji: '🐾',
          text: 'El petito y tu malvadita han votado por unanimidad: se acabó el mala llets de Jose por hoy.'
        },
        {
          emoji: '😂',
          text: 'Modo gruñón bloqueado durante las próximas 24 horas. Penalización por reírse poco: cosquillitas o masaje.'
        },
        {
          emoji: '🧸',
          text: 'Nivel de mala llets reducido al 0%. Diagnóstico: a Jose le falta un abrazo apretado de 20 segundos.'
        },
        {
          emoji: '🎀',
          text: 'Este botón tiene poder legal en casa: si lo pulsas, me toca pedir perdón aunque sea por hacer el tonto.'
        },
        {
          emoji: '🍫',
          text: 'Tregua oficial: dejamos las tonterías a un lado y hoy mandas tú en el plan de sofá o paseo.'
        },
        {
          emoji: '💖',
          text: 'Aunque a veces me salga el mala llets, te quiero muchísimo y eres lo mejor que tengo. ¡Fin del enfado!'
        }
      ]
    }
  },
  {
    day: 13,
    type: 'coupon',
    title: 'Vale por: 24h Libre de Fregadero 🍽️🫧',
    badge: 'Día Sin Platos',
    icon: 'Sparkles',
    themeColor: 'from-blue-50 to-pink-100',
    content: {
      subtitle: 'Inmunidad total contra el estropajo',
      description: 'Hoy (o el día que tú elijas) tus manitas coquette no tocan ni un plato, ni un vaso, ni una sartén. Desayuno, comida y cena: todo lo friego y lo recojo yo sin rechistar.',
      terms: '• Incluye platos, cubiertos, sartenes y hasta el túper rebelde\n• Prohibido que Jose ponga cara de sufrimiento al fregar\n• Válido durante 24 horas completas desde que lo canjees',
      buttonText: 'Soltar el Estropajo Ahora 👑🫧'
    }
  },
  {
    day: 14,
    type: 'wheel',
    title: '¡Segunda Ruleta Coquette! 🎡💄',
    badge: 'Ruleta Sorpresa #2',
    icon: 'Sparkles',
    themeColor: 'from-rose-50 to-pink-100',
    content: {
      subtitle: 'Como la primera te gustó tanto… ¡aquí va otra oportunidad! Solo 1 giro ✨',
      buttonText: '¡Girar la Ruleta! 🎡💄',
      prizes: [
        {
          emoji: '👁️',
          shortLabel: 'Rímel',
          label: 'Un rímel nuevo',
          description: 'El rímel que tú elijas para lucir unas pestañazas increíbles. ¡Capricho beauty desbloqueado! 🎀'
        },
        {
          emoji: '🧁',
          shortLabel: 'Merienda',
          label: 'Merienda dulce a tu gusto',
          description: 'Chocolate caliente, gofre, tortitas o el capricho dulce que te apetezca esta tarde. ☕'
        },
        {
          emoji: '🦶',
          shortLabel: 'Masaje pies',
          label: 'Masaje de pies (5 min)',
          description: '5  minutazos de masaje en los pies en la cama mientras tú solo te preocupas de descansar. 🛋️'
        },
        {
          emoji: '👨‍🍳',
          shortLabel: 'Sin cocinar',
          label: 'Comodín: Hoy cocina Jose',
          description: 'Hoy no mueves un dedo en la cocina: preparo la cena de principio a fin y la dejo recogida. 💕'
        },
        {
          emoji: '💆‍♂️',
          shortLabel: 'Masaje Jose',
          label: 'Rascar Jose (5 min)',
          description: '¡Se giraron las tornas! Hoy le debes 5 minutos de rascar a Jose sin poner cara de mala llets. 😜'
        }
      ]
    }
  },
  {
    day: 15,
    type: 'coupon',
    title: 'Vale por: 1 Hora de Tiendas sin Resoplar 🛍️🎀',
    badge: 'Modo Paciencia VIP',
    icon: 'Gift',
    themeColor: 'from-pink-100 to-rose-200',
    content: {
      subtitle: 'Acompañante oficial con sonrisa garantizada',
      description: 'Te acompaño de tiendas (Ropa o donde tú mandes) con cero enfados, cero prisas y cero resoplidos… ¡solamente durante 1 hora exacta!',
      terms: '• Duración máxima: 1 hora de reloj (al minuto 61 no garantizo nada 😂)\n• Incluye sujetarte el bolso y opinar con cariño\n• Prohibido mirar el reloj ni poner cara de mala llets',
      buttonText: 'Activar Hora de Tiendas 🛍️✨'
    }
  },
  {
    day: 16,
    type: 'letter',
    title: 'Tratado de Paz Oficial 🕊️💖',
    badge: 'Tregua & Mimos',
    icon: 'Heart',
    themeColor: 'from-rose-50 to-pink-100',
    content: {
      subtitle: 'Porque nosotros siempre somos más fuertes que cualquier tontería',
      text: 'A veces nos picamos, somos cabezotas o nos sale el carácter… pero cuando se pasa el calentón, lo único que tengo claro es que no quiero estar enfadado contigo ni un minuto más.\n\nNo importa quién tuviera razón: tú eres mi persona favorita, mi compañera de equipo y con quien quiero estar bien siempre. Hoy te debo un abrazo bien largo de esos que lo reinician todo.',
      quote: 'Borremos las tonterías de ayer. Te quiero muchísimo, mi malvadita. 🎀💕'
    }
  },
  {
    day: 17,
    type: 'quiz',
    title: 'Mini-Quiz de Pareja: ¿Quién de los dos...? ❓🎀',
    badge: 'Quiz & Premio',
    icon: 'Sparkle',
    themeColor: 'from-pink-50 to-amber-50',
    content: {
      subtitle: '4 preguntas rápidas sobre nosotros. Responde con sinceridad para desbloquear tu premio ✨',
      questions: [
        {
          question: '1. ¿Quién es más mala llet?',
          options: [
            { emoji: '👧', label: 'Yo (mi malvadita)' },
            { emoji: '👦', label: 'Jose' },
            { emoji: '🤝', label: 'Los dos por igual 😂' }
          ]
        },
        {
          question: '2. ¿Quién es más constante?',
          options: [
            { emoji: '👧', label: 'Yo' },
            { emoji: '👦', label: 'Jose' },
            { emoji: '💪', label: 'Empate técnico' }
          ]
        },
        {
          question: '3. ¿Quién es más molón / molona?',
          options: [
            { emoji: '👧', label: 'Yo, obvio 💅' },
            { emoji: '👦', label: 'Jose 😎' },
            { emoji: '✨', label: 'Los dos somos unos rechulones' }
          ]
        },
        {
          question: '4. ¿Quién no va a saltarse ni un entrenamiento hasta el DEKA?',
          options: [
            { emoji: '🏃‍♀️', label: '¡Yo, a tope!' },
            { emoji: '🔥', label: 'Jose' },
            { emoji: '🏆', label: '¡Ninguno de los dos! A reventar el DEKA juntos' }
          ]
        }
      ],
      reward: {
        emoji: '😘🎀',
        title: '¡5 besitos coquettes o 3 min de cosquillitas!',
        description: 'Respondas lo que respondas, ¡te has ganado el premio! Tú eliges si quieres 5 besitos coquettes o 3 minutos de cosquillitas.',
        footer: '¡Válido hoy mismo y a darlo todo hasta el DEKA! 💪💕'
      }
    }
  },
  {
    day: 18,
    type: 'photo',
    title: 'Mis dos amores en una sola foto 🐾💖',
    badge: 'Foto & Recuerdo',
    icon: 'Camera',
    themeColor: 'from-pink-50 to-rose-50',
    content: {
      imageUrl: './fotos/dia-18.jpg',
      imageAspect: 'aspect-[3/4]',
      imageTag: '🐾 Mis favoritos',
      caption: 'Con la pelotita y la mejor mami del mundo.',
      note: 'Esta foto lo tiene todo: tú preciosísima, el petito feliz con su pelota y esa sonrisa que me alegra el día cada vez que veo la foto. Qué suerte tengo de teneros a los dos.',
      polaroidDate: 'Mis Personas Favoritas'
    }
  },
  {
    day: 19,
    type: 'mission',
    title: 'Misión: Rodaje Sábado en Pareja 🏃‍♀️💕',
    badge: 'Sumando para el DEKA',
    icon: 'Flame',
    themeColor: 'from-pink-50 to-rose-100',
    content: {
      difficulty: 'Team DEKA 💪🎀',
      objective: 'Hoy salimos a correr juntos para sumar kilómetros y disfrutar de la mañana sin prisas. Yo me encargo de animarte en cada metro (y de llevar el ritmo que tú mandes).',
      penalty: 'Quien se queje primero del frío o del cansancio le debe 5 besitos al otro al terminar 😘',
      checklist: [
        'Calzarse las zapatillas y vencer la pereza del sábado 👟',
        'Disfrutar del rodaje juntos (charlando o sufriendo en equipo) 💬',
        'Chocar esos cinco al cruzar nuestra meta imaginaria 🖐️',
        'Recompensa gratis al llegar a casa: ducha calentita + abrazo apretado 💕'
      ]
    }
  },
  {
    day: 20,
    type: 'coupon',
    title: 'Vale VIP de Domingo: Tú Mandas 🐾🛋️',
    badge: 'Tú Eliges Hoy',
    icon: 'Sparkles',
    themeColor: 'from-blue-50 to-pink-100',
    content: {
      subtitle: 'Hoy decides si sales a los recados o te quedas en casa',
      description: 'Bajar a comprar, pasear al petito o cualquier recado que surja hoy: tú decides si te apetece venir o prefieres quedarte tranquila en casa.',
      optionsTitle: '¿Qué te apetece hacer hoy? 🎀',
      options: [
        {
          emoji: '🛍️',
          label: 'Te acompaño',
          subtitle: 'Vamos juntos a los recados'
        },
        {
          emoji: '🛋️',
          label: 'Me quedo en casa',
          subtitle: 'Calentita y sin mover un dedo'
        }
      ],
      terms: '• Si te quedas en casa, yo me encargo de comprar, paseos y recados\n• Si te apetece venir, vamos juntos sin prisas\n• Cero presiones elijas lo que elijas 💕',
      buttonText: 'Confirmar mi Plan de Domingo 🎀'
    }
  },
  {
    day: 21,
    type: 'video',
    title: '¡Archivo Clasificado! Pillada en Cámara 🎥😂',
    badge: 'Prueba Irrefutable',
    icon: 'Camera',
    themeColor: 'from-red-50 to-pink-100',
    content: {
      videoUrl: './fotos/dia-21.mp4',
      videoTag: '🎥 Prueba #1',
      caption: 'Mucho decir que eres súper roja pero… 👀😂',
      polaroidDate: 'Material Confidencial',
      note: 'Estás condenada a ser fascista para toda la vida... Marsellese moros de mierda. ¡Te pillé en cámara! 😂💕',
      footer: '¡No te preocupes, que no lo va a ver nadie! 😜'
    }
  },
  {
    day: 22,
    type: 'wheel',
    title: '¡Tercera Ruleta Coquette! 🎡🎀',
    badge: 'Ruleta Sorpresa #3',
    icon: 'Sparkles',
    themeColor: 'from-rose-100 to-pink-200',
    content: {
      subtitle: '¡Solo tienes 1 giro! Toca el botón y deja que la suerte decida tu premio de hoy ✨',
      buttonText: '¡Girar la Ruleta! 🎡🎀',
      prizes: [
        {
          emoji: '👁️',
          shortLabel: 'Rímel',
          label: 'Un rímel nuevo',
          description: 'El rímel que tú elijas para lucir unas pestañazas increíbles. ¡Capricho beauty desbloqueado! 💄🎀'
        },
        {
          emoji: '🧁',
          shortLabel: 'Merienda',
          label: 'Una merienda rica',
          description: 'La merienda que más te apetezca hoy donde tú elijas. ¡Invito yo! ☕🥐'
        },
        {
          emoji: '🧦',
          shortLabel: 'Calcetines',
          label: 'Unos calcetines runners',
          description: 'Un par de calcetines chulos de running elegidos por ti para tus próximos entrenos. 🏃‍♀️✨'
        }
      ]
    }
  },
  {
    day: 23,
    type: 'mission',
    title: 'Misión: Nuestra Nochebuena Adelantada 🎁✨',
    badge: 'Noche Especial Juntos',
    icon: 'Gift',
    themeColor: 'from-red-50 to-pink-100',
    content: {
      difficulty: 'Nivel Amor 100/100 💖',
      objective: 'Como Navidad toca pasarla cada uno con su familia, esta noche es NUESTRA Nochebuena oficial: dormimos juntos, abrimos los regalos de Navidad y amanecemos abrazados el 24.',
      checklist: [
        'Reencuentro con un abrazo bien largo de esos que reinician todo 💕',
        'Cenar rico juntos y disfrutar de la noche sin prisas 🍽️',
        '¡Intercambio oficial de regalos de Navidad! 🎁✨',
        'Dormir en cucharita para amanecer juntos mañana día 24 🧸🎄'
      ]
    }
  },
  {
    day: 24,
    type: 'letter',
    title: 'Día 24: Feliz Nochebuena, Mi Amor 💖🎄🎀',
    badge: 'El Gran Día',
    icon: 'Crown',
    themeColor: 'from-pink-100 to-rose-200',
    content: {
      subtitle: 'El mejor regalo de este año eres tú',
      imageUrl: './fotos/dia-24.jpg',
      imageCaption: 'Tu mayor fan y tu mejor compañero de equipo 😂💖',
      imagePosition: 'object-[50%_25%]',
      text: 'Hemos llegado al día 24. Espero que este calendario te haya sacado tantas sonrisas como a mí haciéndolo para ti.\n\nCompartir mi vida, mis metas, mis entrenos y mis días contigo es lo más bonito que me ha pasado. Eres fuerte, eres preciosa, eres dulce y eres la compañera con la que quiero cruzar todas las metas que nos propongamos.\n\nHoy no hay solo una dedicatoria: ¡tienes tu regalo esperándote en persona! Te amo con todo mi corazón.',
      quote: '"Para siempre tu mayor fan y tu mejor compañero de equipo." 🎀🥂✨'
    }
  }
];
