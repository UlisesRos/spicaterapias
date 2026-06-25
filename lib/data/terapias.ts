export interface TerapiaPaso {
  numero: string;
  titulo: string;
  descripcion: string;
}

export interface TerapiaDato {
  label: string;
  valor: string;
}

export interface Terapia {
  slug: string;
  nombre: string;
  subtitulo: string;
  badge: string;
  typewriterTexts: string[];
  heroImage: string;
  queEsImage: string;
  queEsImagePosition?: string;
  duracion: string;
  modalidad: string[];
  queEs: string[];
  comoFunciona: {
    intro: string;
    pasos: TerapiaPaso[];
  };
  paraQuien: string[];
  datos: TerapiaDato[];
  seo: {
    title: string;
    description: string;
  };
}

export const TERAPIAS_DATA: Terapia[] = [
  {
    slug: "constelaciones-individuales",
    nombre: "Constelaciones Familiares Individuales",
    subtitulo: "Detectamos el desorden que produce el malestar — y lo reordenamos.",
    badge: "Sistémica · Transgeneracional",
    typewriterTexts: [
      "¿Qué hay detrás de lo que te pasa?",
      "El sistema que te lleva. La sesión que lo reordena.",
      "A veces el origen está más atrás de lo que imaginás.",
    ],
    heroImage: "/images/galeria/constelaciones-individuales-1.png",
    queEsImage: "/images/galeria/constelaciones-individuales-2.png",
    duracion: "~1h 15 min",
    modalidad: ["Presencial", "Videollamada", "Zoom"],
    queEs: [
      "Cada uno de nosotros nació dentro de un sistema. Una familia, con sus lealtades invisibles, sus exclusiones, sus traumas no resueltos. Cuando algo duele — en el cuerpo, en los vínculos, en el trabajo, en el dinero — a veces el origen no está donde lo buscamos. Está en el sistema.",
      "En una sesión individual trabajo con víncores — pequeñas figuras que representan a los miembros de tu historia familiar. A través de ellos podemos ver cómo está organizado ese campo, qué desorden produce el síntoma, y qué movimiento es necesario para reordenarlo.",
      "Lo que emerge en una constelación no viene del análisis racional. El campo sabe lo que el consultante todavía no puede ver — y eso es exactamente lo que hace que esta herramienta sea tan precisa.",
    ],
    comoFunciona: {
      intro: "La sesión tiene un ritmo propio. Cada momento tiene su función.",
      pasos: [
        {
          numero: "01",
          titulo: "Apertura",
          descripcion:
            "Compartís desde qué síntoma o situación llegás. No hace falta explicar demasiado — el campo capta lo esencial.",
        },
        {
          numero: "02",
          titulo: "Construcción del sistema",
          descripcion:
            "Armamos juntos el sistema con los víncores. Cada figura representa a alguien de tu historia familiar o de tu campo.",
        },
        {
          numero: "03",
          titulo: "El campo habla",
          descripcion:
            "Las figuras muestran el desorden — lealtades ocultas, exclusiones, repeticiones que vienen de generaciones anteriores.",
        },
        {
          numero: "04",
          titulo: "Resolución",
          descripcion:
            "Frases y movimientos de cierre que reordenan el sistema. El cuerpo recibe lo que la mente aún no pudo procesar.",
        },
        {
          numero: "05",
          titulo: "Integración",
          descripcion:
            "Tiempo para conectar con lo que emergió. El proceso sigue trabajando los días posteriores.",
        },
      ],
    },
    paraQuien: [
      "Dolores físicos sin causa orgánica clara",
      "Vínculos que se repiten como patrón en distintas relaciones",
      "Bloqueos persistentes en el dinero o el trabajo",
      "Duelos que no cierran — pérdidas que no logran elaborarse",
      "Dificultad sostenida con padres, hijos o hermanos",
      "Sensación de cargar algo que no te pertenece",
      "Síntomas que aparecieron después de un evento familiar significativo",
    ],
    datos: [
      { label: "Duración", valor: "~1h 15 minutos" },
      { label: "Modalidad", valor: "Presencial · Videollamada · Zoom" },
      { label: "Herramientas", valor: "Víncores o muñecos representativos" },
      { label: "Agenda", valor: "Coordinamos día y horario" },
    ],
    seo: {
      title: "Constelaciones Familiares Individuales",
      description:
        "Sesión individual de Constelaciones Familiares con Silvana Fernández. Presencial, videollamada o Zoom. ~1h 15min. Rosario, Argentina.",
    },
  },

  {
    slug: "constelaciones-grupales",
    nombre: "Constelaciones Familiares Grupales",
    subtitulo: "Todos constelan en el taller — aunque no todos presenten su caso.",
    badge: "Sistémica · Experiencia grupal",
    typewriterTexts: [
      "El grupo no es un accidente.",
      "Cuando el campo habla con todos al mismo tiempo.",
      "Una experiencia que va más allá de tu historia individual.",
    ],
    heroImage: "/images/galeria/constelaciones-grupales-1.png",
    queEsImage: "/images/galeria/constelaciones-grupales-2.png",
    queEsImagePosition: "left center",
    duracion: "~3 horas",
    modalidad: ["Presencial"],
    queEs: [
      "Lo que más sorprende de los talleres grupales es que todos salen movidos — incluso quienes vinieron a 'solo observar'.",
      "El grupo no es casual. Las personas que llegan comparten temas en resonancia aunque no lo sepan. Cuando alguien presenta su caso y los demás representan, algo de ese campo resuena profundamente en cada uno.",
      "Los talleres son de 6 a 15 personas. Se trabajan 3 o 4 casos por encuentro de ~3 horas. Podés llegar como consultante, representante o espectador. Las tres experiencias son internas y transformadoras — cada una a su manera.",
    ],
    comoFunciona: {
      intro: "El taller tiene estructura, pero el campo tiene su propio ritmo.",
      pasos: [
        {
          numero: "01",
          titulo: "Apertura grupal",
          descripcion:
            "Presentación del grupo y encuadre del encuentro. Cada uno llega con algo propio — aunque todavía no lo sepa.",
        },
        {
          numero: "02",
          titulo: "Apertura del caso",
          descripcion:
            "El consultante comparte desde qué síntoma o situación llega. No hace falta explicar todo — el campo hace el resto.",
        },
        {
          numero: "03",
          titulo: "La constelación",
          descripcion:
            "Los representantes ocupan su lugar. Lo que ocurre ahí no viene del análisis — viene de la percepción fenomenológica.",
        },
        {
          numero: "04",
          titulo: "Cierre del caso",
          descripcion:
            "Frases y movimientos de resolución. El sistema se reordena. El consultante recibe lo que el campo le devuelve.",
        },
        {
          numero: "05",
          titulo: "Cierre grupal",
          descripcion:
            "Tiempo colectivo para integrar. El grupo compartió algo que trasciende las historias individuales.",
        },
      ],
    },
    paraQuien: [
      "Querés conocer las Constelaciones antes de una sesión individual",
      "Ya hiciste sesiones individuales y querés profundizar en grupo",
      "Sos terapeuta y querés incorporar el método en tu práctica",
      "Buscás una experiencia de crecimiento grupal genuino",
      "Estás en un proceso de duelo o cambio significativo",
    ],
    datos: [
      { label: "Duración", valor: "~3 horas" },
      { label: "Modalidad", valor: "Presencial · Rosario" },
      { label: "Grupo", valor: "6 a 15 personas" },
      { label: "Casos", valor: "3 o 4 por encuentro" },
    ],
    seo: {
      title: "Constelaciones Familiares Grupales",
      description:
        "Talleres grupales de Constelaciones Familiares con Silvana Fernández en Rosario. Grupos de 6 a 15 personas, ~3 horas.",
    },
  },

  {
    slug: "biodecodificacion",
    nombre: "Biodecodificación",
    subtitulo: "Un proceso de indagación en profundidad — no una solución de sesión única.",
    badge: "Proceso · 4 a 6 sesiones",
    typewriterTexts: [
      "Tu síntoma no apareció de la nada.",
      "Hay una lógica detrás de lo que te duele.",
      "4 a 6 sesiones para leer el código del malestar.",
    ],
    heroImage: "/images/galeria/biodecodificacion-1.png",
    queEsImage: "/images/galeria/biodecodificacion-2.png",
    duracion: "4 a 6 sesiones (una cada 15 días)",
    modalidad: ["Presencial", "Videollamada", "Zoom"],
    queEs: [
      "Cada vez que llegás con un síntoma — una enfermedad, un conflicto que se repite, un dolor emocional — la biodecodificación te invita a hacerte una pregunta diferente: ¿qué intentó resolver este síntoma?",
      "No desde el pensamiento mágico. Desde la comprensión de que el cuerpo y la psique son parte del mismo sistema, que los conflictos no resueltos dejan huella biológica, y que esa huella a veces viene de tres o cuatro generaciones atrás.",
      "El tratamiento es de 4 a 6 sesiones, una cada 15 días. No es una sesión única porque los 'nudos' del síntoma son múltiples — el proceso de indagación requiere tiempo, y los patrones no son lineales.",
    ],
    comoFunciona: {
      intro: "Cada sesión profundiza lo que la anterior dejó abierto.",
      pasos: [
        {
          numero: "01",
          titulo: "El síntoma como punto de entrada",
          descripcion:
            "¿Qué es? ¿Cuándo apareció? ¿Qué estaba pasando en tu vida en ese momento? Las respuestas empiezan a mostrar el camino.",
        },
        {
          numero: "02",
          titulo: "Rastreo biológico",
          descripcion:
            "Miramos el síntoma desde la Nueva Medicina Germánica — qué tipo de conflicto biológico puede estar detrás del órgano o tejido afectado.",
        },
        {
          numero: "03",
          titulo: "Indagación transgeneracional",
          descripcion:
            "¿Hay patrones que se repiten en tu árbol genealógico? Los traumas heredados dejan programas que se expresan en los descendientes.",
        },
        {
          numero: "04",
          titulo: "Integración y resignificación",
          descripcion:
            "Entender el síntoma no lo elimina automáticamente, pero cambia la relación con él. La comprensión es el primer movimiento de sanación.",
        },
        {
          numero: "05",
          titulo: "Seguimiento",
          descripcion:
            "Las sesiones siguientes profundizan lo emergido. El proceso tiene su propio ritmo — respetamos los tiempos del cuerpo.",
        },
      ],
    },
    paraQuien: [
      "Enfermedades crónicas o recurrentes sin explicación médica clara",
      "Síntomas físicos que aparecieron después de un evento específico",
      "Patrones que se repiten en tu familia generación tras generación",
      "Dolores emocionales que no ceden con otros abordajes",
      "Personas en proceso terapéutico que quieren ampliar la mirada",
      "Curiosidad genuina por entender la relación entre cuerpo e historia",
    ],
    datos: [
      { label: "Sesiones", valor: "4 a 6 encuentros" },
      { label: "Frecuencia", valor: "Una cada 15 días" },
      { label: "Modalidad", valor: "Presencial · Videollamada · Zoom" },
      { label: "Importante", valor: "Complementa tratamientos médicos, no los reemplaza" },
    ],
    seo: {
      title: "Biodecodificación",
      description:
        "Tratamiento de Biodecodificación con Silvana Fernández. 4 a 6 sesiones, una cada 15 días. Presencial, videollamada o Zoom.",
    },
  },

  {
    slug: "carta-natal",
    nombre: "Carta Natal y Revolución Solar",
    subtitulo: "El mapa de las energías que te conforman — y el año que viene.",
    badge: "Astrología · Consulta",
    typewriterTexts: [
      "Llegaste al mundo en un momento único.",
      "Tu carta natal es el mapa de tus energías — no tu destino.",
      "2h30 para entender el cielo que tenías al nacer.",
    ],
    heroImage: "/images/galeria/carta-natal-1.png",
    queEsImage: "/images/galeria/carta-natal-2.png",
    duracion: "2h 30min a 3 horas",
    modalidad: ["Presencial", "Zoom"],
    queEs: [
      "En el momento exacto en que naciste, el cielo tenía una configuración única. Eso es tu Carta Natal — no una predicción del futuro, sino un mapa de las energías que te conforman: tus recursos, tus desafíos, tus tendencias más profundas.",
      "La sesión dura entre 2h30 y 3 horas. Se graba en su totalidad y te la entrego para escucharla las veces que quieras — porque hay información que se integra con el tiempo, no de una sola vez.",
      "Si pedís también la Revolución Solar, sumamos el mapa del año que empieza en tu próximo cumpleaños: qué temas vienen, qué ciclos se activan, dónde tiene sentido poner el foco.",
    ],
    comoFunciona: {
      intro: "La sesión recorre tu mapa astral como un territorio por explorar.",
      pasos: [
        {
          numero: "01",
          titulo: "El Sol, la Luna y el Ascendente",
          descripcion:
            "Tu esencia más profunda, tu mundo emocional y la imagen que proyectás al mundo. El trío que te define.",
        },
        {
          numero: "02",
          titulo: "Los planetas personales",
          descripcion:
            "Venus, Marte, Mercurio — tu manera de amar, de actuar y de comunicarte. Cómo te relacionás y por qué.",
        },
        {
          numero: "03",
          titulo: "Las casas astrológicas",
          descripcion:
            "Las doce áreas de vida donde toda esa energía se expresa: trabajo, dinero, vínculos, espiritualidad.",
        },
        {
          numero: "04",
          titulo: "Los aspectos",
          descripcion:
            "Las tensiones y armonías entre tus planetas. Lo que fluye fácil y lo que te genera fricción — y por qué.",
        },
        {
          numero: "05",
          titulo: "Revolución Solar (si aplica)",
          descripcion:
            "El mapa del año que empieza en tu cumpleaños. Qué temas se activan, qué recursos tenés disponibles.",
        },
      ],
    },
    paraQuien: [
      "Momentos de cambio, decisión o incertidumbre importante",
      "Búsqueda de autoconocimiento desde una perspectiva diferente",
      "Temas que se repiten en tu vida y no entendés por qué",
      "Querés entender tu Revolución Solar y el año que viene",
      "Para regalar a alguien especial (necesitás fecha, hora y lugar de nacimiento)",
    ],
    datos: [
      { label: "Duración", valor: "2h 30min a 3 horas" },
      { label: "Modalidad", valor: "Presencial · Zoom" },
      { label: "Entrega", valor: "Sesión grabada para escuchar cuando quieras" },
      { label: "Necesitás", valor: "Fecha, hora y lugar exacto de nacimiento" },
    ],
    seo: {
      title: "Carta Natal y Revolución Solar",
      description:
        "Lectura de Carta Natal y Revolución Solar con Silvana Fernández. 2h30-3hs, sesión grabada. Presencial o Zoom.",
    },
  },

  {
    slug: "tarot",
    nombre: "Lectura de Tarot",
    subtitulo: "Las cartas no predicen. Te muestran el campo de lo que está en movimiento.",
    badge: "Autoconocimiento · Claridad",
    typewriterTexts: [
      "Las cartas no predicen. Te muestran.",
      "Claridad para tus preguntas — herramientas para tu proceso.",
      "Una sesión de 1h15 con lo que el tarot quiere decirte.",
    ],
    heroImage: "/images/terapias/lectura-tarot.jpg",
    queEsImage: "/images/galeria/tarot-1.png",
    duracion: "~1h 15 min",
    modalidad: ["Presencial", "Videollamada"],
    queEs: [
      "El Tarot que uso no te dice 'esto va a pasar'. Te muestra el campo energético de una situación, los recursos que ya tenés disponibles, y lo que está en movimiento — aunque todavía no lo veas.",
      "Es una herramienta de autoconocimiento y de claridad, no de predicción. Las cartas hablan de lo que está activo en este momento de tu vida — y eso ya es mucho.",
      "En la sesión empezamos con una tirada general que recorre tu momento actual. Después abrimos el espacio para tus preguntas: lo que necesitás mirar, lo que te pesa, lo que querés entender.",
    ],
    comoFunciona: {
      intro: "La sesión es un espacio de escucha — tuya y de las cartas.",
      pasos: [
        {
          numero: "01",
          titulo: "Lectura general",
          descripcion:
            "Una tirada panorámica de tu momento actual. Qué energías están presentes, qué está cerrando, qué está abriendo.",
        },
        {
          numero: "02",
          titulo: "Tus preguntas",
          descripcion:
            "El espacio que más esperás. Traé lo que querés mirar — situaciones concretas, decisiones, relaciones.",
        },
        {
          numero: "03",
          titulo: "Síntesis",
          descripcion:
            "Las cartas clave del encuentro y su mensaje. Lo que las cartas piden que mires — aunque incomode.",
        },
      ],
    },
    paraQuien: [
      "Momentos de incertidumbre o cambio en cualquier área de vida",
      "Claridad sobre una situación específica que te pesa",
      "Una primera aproximación antes de iniciar un proceso terapéutico",
      "Explorar el autoconocimiento de otra manera",
      "Tenés preguntas concretas y querés un espacio para mirarlas",
    ],
    datos: [
      { label: "Duración", valor: "~1h 15 minutos" },
      { label: "Modalidad", valor: "Presencial · Videollamada" },
      { label: "Incluye", valor: "Lectura general + preguntas del consultante" },
      { label: "Agenda", valor: "Coordinamos día y horario" },
    ],
    seo: {
      title: "Lectura de Tarot",
      description:
        "Lectura de Tarot con Silvana Fernández. Lectura general + preguntas. ~1h15, presencial o videollamada. Rosario.",
    },
  },

  {
    slug: "reiki",
    nombre: "Sesión de Reiki",
    subtitulo: "50 minutos para alinearte — sin que tengas que hacer nada.",
    badge: "Energético · Corporal",
    typewriterTexts: [
      "Tu cuerpo sabe hacia dónde quiere ir.",
      "50 minutos para alinearte sin analizar.",
      "Un espacio donde solo tenés que recibir.",
    ],
    heroImage: "/images/terapias/reiki-1.jpg",
    queEsImage: "/images/terapias/reiki.jpg",
    duracion: "~50 minutos",
    modalidad: ["Presencial"],
    queEs: [
      "El Reiki es una de las terapias más simples en su forma — y de las más profundas en su efecto. Llegás, te acostás en la camilla, y durante ~50 minutos trabajo con la energía de tu campo a través de la imposición suave de manos.",
      "No tenés que hacer nada. No tenés que analizar, explicar, ni recordar. Tu cuerpo recibe la energía y sabe qué hacer con ella.",
      "El entorno es calmo, seguro, con música suave. Lo que emerge en una sesión de Reiki a veces no tiene palabras — pero siempre se siente. Y eso es suficiente.",
    ],
    comoFunciona: {
      intro: "La sesión respeta el ritmo de tu cuerpo — no hay apuro.",
      pasos: [
        {
          numero: "01",
          titulo: "Encuadre breve",
          descripcion:
            "Compartís cómo llegás y qué querés trabajar, si hay algo en particular. No es obligatorio — el cuerpo sabe.",
        },
        {
          numero: "02",
          titulo: "Trabajo en camilla",
          descripcion:
            "~40-45 minutos de Reiki con música suave. Imposición de manos siguiendo los centros energéticos del cuerpo.",
        },
        {
          numero: "03",
          titulo: "Cierre e integración",
          descripcion:
            "Unos minutos para volver gradualmente. Podemos conversar sobre lo que surgió — o simplemente estar.",
        },
      ],
    },
    paraQuien: [
      "Estrés sostenido o agotamiento que no se va con el descanso",
      "Proceso de enfermedad o recuperación física",
      "Búsqueda de reconexión con el cuerpo y su sabiduría",
      "Necesidad de un espacio de silencio y descanso profundo",
      "Complemento a cualquier proceso terapéutico en curso",
    ],
    datos: [
      { label: "Duración", valor: "~50 minutos" },
      { label: "Modalidad", valor: "Presencial · Rosario" },
      { label: "Entorno", valor: "Camilla · Música suave · Silencio" },
      { label: "Dirección", valor: "Callao 1342, Rosario" },
    ],
    seo: {
      title: "Sesión de Reiki",
      description:
        "Sesión de Reiki con Silvana Fernández en Rosario. ~50 minutos, presencial. Terapia energética de imposición de manos.",
    },
  },

  {
    slug: "barras-de-access",
    nombre: "Barras de Access",
    subtitulo: "32 puntos en la cabeza que destapan lo que funciona en automático.",
    badge: "Energético · Mental",
    typewriterTexts: [
      "¿Y si tu mente pudiera descansar?",
      "32 puntos. Silencio mental que no esperabas.",
      "50 minutos que destavan lo que funciona en automático.",
    ],
    heroImage: "/images/galeria/barra-access-1.png",
    queEsImage: "/images/galeria/barra-access-2.png",
    duracion: "~50 minutos",
    modalidad: ["Presencial"],
    queEs: [
      "Las Barras de Access es la terapia que más sorprende a quienes la prueban por primera vez. Porque lo que más se escucha al salir es: 'salí sin los pensamientos con los que entré'.",
      "En la sesión estimulamos suavemente 32 puntos específicos en la cabeza, cada uno relacionado con un área de vida: dinero, sexualidad, creatividad, control, sanación, entre otras. Al contactar esos puntos, se 'descargan' los circuitos que estaban funcionando en automático — pensamientos repetitivos, bloqueos, patrones.",
      "Los efectos más frecuentes: paz mental, sensación de ligereza, descanso profundo, y nuevas perspectivas que aparecen los días siguientes — sin que hayas 'hecho' nada para que lleguen.",
    ],
    comoFunciona: {
      intro: "La sesión es simple. Los efectos, a veces, no tienen explicación racional.",
      pasos: [
        {
          numero: "01",
          titulo: "Encuadre",
          descripcion:
            "Conversamos brevemente sobre qué áreas de vida querés 'soltar' o qué está pesando en este momento.",
        },
        {
          numero: "02",
          titulo: "Trabajo en camilla",
          descripcion:
            "~40-45 minutos estimulando los 32 puntos en la cabeza. La técnica es suave, no invasiva — solo contacto de dedos.",
        },
        {
          numero: "03",
          titulo: "Integración",
          descripcion:
            "Los efectos suelen seguir desarrollándose en los días posteriores. La sesión abre un proceso que el cuerpo y la mente continúan.",
        },
      ],
    },
    paraQuien: [
      "Mente muy activa, pensamientos repetitivos o ansiedad mental",
      "Sensación de estar 'atascado/a' en ciertos patrones que no podés cambiar",
      "Querés nuevas posibilidades pero no sabés cómo abrirlas",
      "Buscás soltar el control y ver qué pasa cuando lo hacés",
      "Complemento para procesos de coaching o desarrollo personal",
    ],
    datos: [
      { label: "Duración", valor: "~50 minutos" },
      { label: "Modalidad", valor: "Presencial · Rosario" },
      { label: "Técnica", valor: "32 puntos en la cabeza · No invasiva" },
      { label: "Dirección", valor: "Callao 1342, Rosario" },
    ],
    seo: {
      title: "Barras de Access",
      description:
        "Sesión de Barras de Access con Silvana Fernández en Rosario. ~50 minutos presencial. Estimulación energética de 32 puntos en la cabeza.",
    },
  },
];

export function getTerapiaBySlug(slug: string): Terapia | undefined {
  return TERAPIAS_DATA.find((t) => t.slug === slug);
}

export const TERAPIA_SLUGS = TERAPIAS_DATA.map((t) => t.slug);
