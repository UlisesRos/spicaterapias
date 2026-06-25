export interface CursoModulo {
  titulo: string;
  temas: string[];
}

export interface AstrologiaNivel {
  numero: number;
  titulo: string;
  descripcion: string;
  temas: string[];
  duracion: string;
  clases: string;
}

interface CursoBase {
  slug: string;
  nombre: string;
  subtitulo: string;
  badge: string;
  typewriterTexts: string[];
  heroImage: string;
  queEsImage: string;
  queEsImagePosition?: string;
  claseGratuitaUrl?: string;
  porQueLoEnseña: string[];
  paraQuien: string[];
  paraQuienNo: string[];
  comoEsEstudiar: string[];
  datos: { label: string; valor: string }[];
  seo: { title: string; description: string };
}

export interface CursoLineal extends CursoBase {
  tipo: "lineal";
  modulos: CursoModulo[];
}

export interface CursoAstrologia extends CursoBase {
  tipo: "astrologia";
  niveles: AstrologiaNivel[];
}

export type Curso = CursoLineal | CursoAstrologia;

export const CURSOS_DATA: Curso[] = [
  {
    slug: "astrologia",
    tipo: "astrologia",
    nombre: "Formación en Astrología",
    subtitulo: "Un lenguaje para leer el alma — en tres niveles de profundidad.",
    badge: "Formación · 3 niveles",
    typewriterTexts: [
      "Un lenguaje para leer el alma.",
      "El cielo como mapa de lo que sos.",
      "Astrología desde la raíz hasta la práctica clínica.",
    ],
    heroImage: "/images/galeria/astrologia-2.png",
    queEsImage: "/images/galeria/astrologia-1.jpg",
    porQueLoEnseña: [
      "La Astrología fue la primera herramienta que me cambió la perspectiva por completo. No como predicción — sino como lenguaje. Un sistema de símbolos milenario que puede leer el alma humana con una precisión que todavía me asombra después de años de práctica.",
      "La enseño porque creo que es una de las herramientas de autoconocimiento más completas que existen — y porque quiero que más personas tengan acceso a ese lenguaje. No solo para leer cartas ajenas, sino para entender la propia.",
      "La formación tiene tres niveles porque la Astrología no se aprende en un curso de pocas horas. Hay un camino: primero el lenguaje básico, después la variable temporal, finalmente la práctica clínica. Cada nivel abre un piso nuevo.",
    ],
    paraQuien: [
      "Personas sin experiencia previa en Astrología que quieren aprender desde cero",
      "Quienes ya conocen algo y quieren profundizar con estructura y rigor",
      "Terapeutas que quieren incorporar la Astrología a su trabajo clínico",
      "Personas que buscan herramientas de autoconocimiento serias y profundas",
    ],
    paraQuienNo: [
      "Quienes buscan un curso de 'signos del zodiaco' superficial",
      "Personas que esperan predicciones o certezas sobre el futuro",
      "Quienes no están dispuestos a estudiar con profundidad y consistencia",
    ],
    comoEsEstudiar: [
      "Clases en vivo por Zoom con posibilidad de recuperar la grabación si no podés asistir",
      "Material bibliográfico digital para profundizar cada tema",
      "Acceso a carpeta de Drive con material audiovisual complementario",
      "Grupo de WhatsApp activo para consultas entre clases",
      "Certificado de asistencia al finalizar cada nivel",
      "Acompañamiento real de Silvana a lo largo de todo el proceso",
    ],
    datos: [
      { label: "Duración por nivel", valor: "12 clases de 3 horas" },
      { label: "Total por nivel", valor: "36 horas de formación" },
      { label: "Modalidad", valor: "Zoom en vivo (clases grabadas)" },
      { label: "Certificado", valor: "Al finalizar cada nivel" },
    ],
    seo: {
      title: "Formación en Astrología — Niveles 1, 2 y 3",
      description:
        "Formación completa en Astrología con Silvana Fernández. 3 niveles progresivos, 12 clases de 3hs cada uno, Zoom con grabaciones. Rosario.",
    },
    niveles: [
      {
        numero: 1,
        titulo: "Nivel 1 — Leer una Carta Natal",
        descripcion:
          "El primer nivel te da el lenguaje básico de la Astrología. Al terminarlo vas a poder leer una Carta Natal en sentido descriptivo — entendiendo qué muestra cada elemento y cómo se relacionan. Es la base sobre la que todo lo demás se construye.",
        temas: [
          "El Mandala: simbología del Círculo y el Punto Central",
          "La Cruz de la Carta: Ascendente, Descendente, Medio Cielo e Imum Coeli",
          "Hemisferios y cuadrantes",
          "Los 12 Signos Zodiacales — Polaridades, Modalidades y Elementos",
          "El Sol y la Luna — identidad y mundo emocional",
          "Planetas Personales, Sociales y Transpersonales",
          "Las 12 Casas astrológicas",
          "Aspectos Mayores: Conjunción, Oposición, Trígono, Cuadratura y Sextil",
          "Técnicas de Interpretación integradora",
        ],
        duracion: "36 horas",
        clases: "12 clases de 3 horas",
      },
      {
        numero: 2,
        titulo: "Nivel 2 — La variable temporal",
        descripcion:
          "Si el Nivel 1 enseña a leer el mapa natal como punto de partida, el Nivel 2 incorpora el tiempo. Aprendemos cómo va transcurriendo la vida a partir del momento del nacimiento — cómo resignificar hechos y situaciones, y qué técnicas existen para leer el movimiento planetario en relación a la carta natal.",
        temas: [
          "Los Nodos de la Luna — karma y propósito evolutivo",
          "Quirón y Lilith",
          "Planetas Retrógrados",
          "Casas Interceptadas",
          "Tránsitos planetarios",
          "Revoluciones Solar y Lunar",
          "Compatibilidad y Sinastrías",
          "Carta Compuesta",
          "Las Fases de la Luna",
          "Eclipses",
          "Progresiones Secundarias",
          "Asteroides y Partes Arábigas",
          "Casas Derivadas",
        ],
        duracion: "36 horas",
        clases: "12 clases de 3 horas",
      },
      {
        numero: 3,
        titulo: "Nivel 3 — Hacia la práctica clínica",
        descripcion:
          "El Nivel 3 prepara para las consultas astrológicas. Profundizamos los temas de los niveles anteriores e incorporamos técnicas y herramientas de investigación astrológica desde una mirada psicológica y terapéutica. Al terminar, tenés los recursos para comenzar a trabajar con personas.",
        temas: [
          "La Técnica de los paquetes",
          "Técnicas de las Casas Derivadas avanzadas",
          "Técnicas de predicción",
          "Astrogenealogía",
          "Astrología y Vidas Pasadas",
          "La Sombra y sus emplazamientos en la Carta Natal",
          "Integración clínica: cómo usar la Astrología en el trabajo terapéutico",
        ],
        duracion: "36 horas",
        clases: "12 clases de 3 horas",
      },
    ],
  },

  {
    slug: "biodecodificacion",
    tipo: "lineal",
    nombre: "Formación en Biodecodificación Integral",
    subtitulo: "Una mirada que cambia para siempre cómo entendés el sufrimiento.",
    badge: "Formación · 9 módulos",
    typewriterTexts: [
      "¿Por qué enfermamos?",
      "Una mirada que cambia cómo entendés el dolor.",
      "Biodecodificación Integral — formación completa.",
    ],
    heroImage: "/images/galeria/biodecodificacion-1.png",
    queEsImage: "/images/galeria/biodecodificacion-2.png",
    porQueLoEnseña: [
      "La Biodecodificación me dio un marco para entender lo que ninguna otra disciplina me había podido dar: por qué enfermamos. No como castigo, no por mala suerte — sino como respuesta biológica a conflictos no resueltos.",
      "Enseño esta formación porque cambió mi manera de ver el sufrimiento — el propio y el de quienes acompaño. Cuando empezás a ver la lógica detrás de los síntomas, todo cambia. La relación con el cuerpo, con la historia, con la familia.",
      "La formación es teórico-práctica, con 9 módulos que se despliegan progresivamente. Cada clase abre una nueva capa de comprensión — y cada una incluye ejercicios de aplicación práctica.",
    ],
    paraQuien: [
      "Terapeutas de cualquier disciplina que traten sobre el padecimiento humano",
      "Personas que quieran ahondar en sus propios conflictos desde el autoconocimiento",
      "Profesionales de la salud que buscan ampliar su mirada sobre la enfermedad",
      "Quienes trabajan con personas en procesos de transformación personal",
    ],
    paraQuienNo: [
      "Quienes buscan recetas rápidas o protocolos simplificados",
      "Personas que esperan 'curar' enfermedades con una sola técnica",
      "Quienes no quieren comprometerse con un proceso de estudio serio",
    ],
    comoEsEstudiar: [
      "9 módulos de 2 clases cada uno — 18 clases en total",
      "Primera parte de cada clase: desarrollo teórico y entrega de material",
      "Segunda parte: consultas y aplicación práctica de la teoría",
      "Tres ejes permanentes: marco teórico, entrenamiento vivencial, herramientas del método",
      "Acompañamiento de Silvana a lo largo de todo el proceso",
    ],
    datos: [
      { label: "Módulos", valor: "9 módulos" },
      { label: "Clases", valor: "18 clases en total" },
      { label: "Formato", valor: "Teórico-práctico" },
      { label: "Modalidad", valor: "Presencial o Zoom" },
    ],
    seo: {
      title: "Formación en Biodecodificación Integral",
      description:
        "Formación completa en Biodecodificación Integral con Silvana Fernández. 9 módulos, 18 clases. Teórico-práctica. Presencial o Zoom.",
    },
    modulos: [
      {
        titulo: "Módulo 1 — Qué es la Biodecodificación Integral",
        temas: [
          "El síntoma — indagación acerca del mensaje que conlleva",
          "Concepción Salud / Enfermedad",
          "Tipos de luchas o fricciones internas que nos enferman",
          "Aprendizaje a través de la enfermedad",
        ],
      },
      {
        titulo: "Módulo 2 — La Nueva Medicina Germánica",
        temas: [
          "La enfermedad como 'Solución biológica de supervivencia'",
          "Shock Biológico o Bioshock",
          "Las 5 leyes de Hamer",
          "Las fases de la enfermedad",
          "Los marcadores",
        ],
      },
      {
        titulo: "Módulo 3 — El hilo conductor",
        temas: [
          "Proyecto Sentido",
          "Ciclos Biológicos Memorizados",
          "Cómo se teje la historia biológica de una persona",
        ],
      },
      {
        titulo: "Módulo 4 — Análisis Transgeneracional",
        temas: [
          "Los traumas y conflictos heredados",
          "El Genosociograma",
          "La lógica del árbol genealógico",
          "Los ancestros y sus legados",
        ],
      },
      {
        titulo: "Módulo 5 — Mirada sistémica",
        temas: [
          "Principios de la Terapia Gestáltica",
          "Principios de Psicoterapia Narrativa",
          "La Biografía como recurso terapéutico",
        ],
      },
      {
        titulo: "Módulo 6 — Principios de Constelaciones Familiares",
        temas: [
          "Los órdenes del Amor de Bert Hellinger",
          "Cómo se aplican al síntoma físico y emocional",
        ],
      },
      {
        titulo: "Módulo 7 — La lógica Global convergente",
        temas: [
          "La percepción del Conflicto",
          "Cómo múltiples factores convergen en un síntoma",
        ],
      },
      {
        titulo: "Módulo 8 — Otros marcos de lectura",
        temas: [
          "Aportes de la Psicomagia",
          "La Astrología como cartografía del conflicto",
          "El Chamanismo como vía al Inconsciente",
        ],
      },
      {
        titulo: "Módulo 9 — Herramientas y técnicas del Método",
        temas: [
          "Protocolo de indagación",
          "Técnicas de intervención",
          "Integración de los marcos teóricos en la práctica clínica",
        ],
      },
    ],
  },

  {
    slug: "constelaciones-familiares",
    tipo: "lineal",
    nombre: "Formación en Constelaciones Familiares",
    subtitulo: "Aprendé a facilitar — y a constelar lo tuyo — en 4 módulos.",
    badge: "Formación · 4 módulos",
    typewriterTexts: [
      "La herramienta que trabaja donde otras no llegan.",
      "Aprendé a ver el campo. Aprendé a reordenarlo.",
      "Formación en Constelaciones Familiares.",
    ],
    heroImage: "/images/galeria/constelaciones-familiares-1.png",
    queEsImage: "/images/galeria/constelaciones-familiares-2.png",
    queEsImagePosition: "left center",
    porQueLoEnseña: [
      "Las Constelaciones son, en mi experiencia clínica, la herramienta que trabaja donde las demás no llegan: en la lógica sistémica del campo familiar. El campo que heredamos y que a veces ni sabemos que llevamos.",
      "Las enseño porque creo que todo terapeuta debería conocer este método — y porque la experiencia de facilitar una constelación sigue siendo, para mí, algo que no tiene equivalente. Cada constelación me recuerda por qué elegí este trabajo.",
      "La formación incluye cuatro técnicas: Constelaciones Grupales, Individuales, Virtuales y Autoconstelaciones. Todas las que necesitás para empezar a trabajar en distintos contextos.",
    ],
    paraQuien: [
      "Terapeutas de cualquier disciplina que traten sobre el padecimiento humano",
      "Personas con o sin experiencia terapéutica que deseen trabajar con el método",
      "Quienes ya hicieron sesiones como consultantes y quieren aprender a facilitar",
      "Profesionales que buscan ampliar su caja de herramientas con un enfoque sistémico",
    ],
    paraQuienNo: [
      "Quienes buscan aprender a 'curar' personas con una técnica mágica",
      "Personas que no están dispuestas a hacer su propio proceso personal",
      "Quienes esperan un curso teórico sin práctica vivencial",
    ],
    comoEsEstudiar: [
      "4 módulos progresivos: de la teoría a la práctica grupal e individual",
      "Práctica grupal, individual y vivencial desde el primer módulo",
      "Trabajo con los propios sistemas y constelaciones durante la formación",
      "Bibliografía específica de Bert Hellinger y sus seguidores",
      "Acompañamiento de Silvana a lo largo de todo el proceso",
    ],
    datos: [
      { label: "Módulos", valor: "4 módulos" },
      { label: "Técnicas", valor: "Grupal, Individual, Virtual, Autoconstelaciones" },
      { label: "Formato", valor: "Teórico + Práctica vivencial" },
      { label: "Modalidad", valor: "Presencial" },
    ],
    seo: {
      title: "Formación en Constelaciones Familiares",
      description:
        "Formación completa en Constelaciones Familiares con Silvana Fernández. 4 módulos, técnicas grupal, individual, virtual y autoconstelaciones.",
    },
    modulos: [
      {
        titulo: "Módulo 1 — Marco teórico",
        temas: [
          "Sobre Bert Hellinger y el origen del método",
          "¿Qué es un Sistema Humano?",
          "Fundamentos epistemológicos",
          "Los órdenes del Amor: Pertenencia, Jerarquía, Equilibrio entre el dar y el recibir",
          "Las dimensiones del Amor",
          "El Alma y sus movimientos",
          "Los Padres, las Parejas, los Hijos, los Hermanos",
          "Los vivos y los muertos",
          "Dinámicas familiares que desembocan en enfermedades",
          "Incesto, aborto, adopción, homosexualidad y triángulos amorosos",
        ],
      },
      {
        titulo: "Módulo 2 — Autoconstelaciones",
        temas: [
          "Objetivos y encuadre",
          "Apertura y cierre de una autoconstelación",
          "Los representantes y la observación",
          "Sensaciones, movimientos y frases de resolución",
          "Procedimientos, rituales y solución final",
          "Protocolo y ficha de seguimiento",
        ],
      },
      {
        titulo: "Módulo 3 — Constelaciones Individuales",
        temas: [
          "Características y objetivos",
          "Material de trabajo: víncores y representantes simbólicos",
          "El rol del facilitador",
          "Alcance y límites de las Constelaciones Individuales",
          "Metodología paso a paso",
        ],
      },
      {
        titulo: "Módulo 4 — Constelaciones Grupales y Virtuales",
        temas: [
          "La Percepción Fenomenológica",
          "Material auxiliar en el grupo",
          "Contacto con el consultante y los representantes",
          "Los roles: representante, participante, consultante",
          "El rol del Constelador grupal",
          "Observación y lectura de resultados",
          "Metodología para grupos presenciales y virtuales",
          "Las Constelaciones Virtuales: origen y adaptación pandémica",
        ],
      },
    ],
  },
  {
    slug: "tarot-terapeutico",
    tipo: "lineal",
    nombre: "Formación en Tarot Terapéutico",
    subtitulo: "El Tarot como lenguaje simbólico para el autoconocimiento y el acompañamiento personal.",
    badge: "Formación · 4 módulos · Online",
    claseGratuitaUrl: "https://www.youtube.com/watch?v=AXBzDKcgEnc",
    typewriterTexts: [
      "Las cartas no predicen. Revelan.",
      "Una práctica profunda, ética y terapéutica.",
      "Formación en Tarot Terapéutico.",
    ],
    heroImage: "/images/galeria/curso-tarot-1.png",
    queEsImage: "/images/galeria/curso-tarot-2.png",
    porQueLoEnseña: [
      "El Tarot lleva años siendo parte de mi práctica como herramienta de autoconocimiento. No como predicción — sino como espejo. Un lenguaje simbólico que tiene el poder de nombrar lo que todavía no tiene palabras.",
      "Lo enseño porque creo que el Tarot, bien sostenido, puede ser una de las herramientas más honestas y profundas para acompañar procesos personales. Y porque quiero que quienes lo aprendan lo hagan desde un lugar ético, respetuoso y con real comprensión de cada símbolo.",
      "Esta formación es 100% online, a tu propio ritmo, con acceso de por vida. Cuatro módulos que van desde la historia y los fundamentos hasta la práctica profesional — para que puedas usar el Tarot tanto en tu propio proceso como en el acompañamiento de otros.",
    ],
    paraQuien: [
      "Personas que quieren usar el Tarot como herramienta de introspección y diálogo con su mundo interno",
      "Terapeutas y guías que desean integrar el Tarot en sus sesiones profesionales",
      "Principiantes curiosos que quieren aprender desde una base ética y simbólica",
      "Quienes buscan alejarse de la adivinación y acercarse al autoconocimiento genuino",
    ],
    paraQuienNo: [
      "Quienes buscan aprender a 'predecir el futuro' con las cartas",
      "Personas que esperan respuestas mágicas o certezas sobre lo que va a pasar",
      "Quienes no están dispuestos a hacer su propio proceso personal durante la formación",
    ],
    comoEsEstudiar: [
      "4 módulos grabados — estudiás a tu propio ritmo, cuando y donde quieras",
      "Acceso de por vida al contenido, sin fechas límite ni presión de tiempo",
      "PDFs con guías y ejercicios para profundizar cada módulo",
      "Formación 100% online — sin necesidad de coordinar horarios",
      "Acompañamiento de Silvana para consultas durante el proceso",
    ],
    datos: [
      { label: "Modalidad", valor: "100% Online" },
      { label: "Formato", valor: "12 clases grabadas" },
      { label: "Ritmo", valor: "A tu ritmo · Sin fechas" },
      { label: "Acceso", valor: "De por vida" },
    ],
    seo: {
      title: "Formación en Tarot Terapéutico — Online",
      description:
        "Formación en Tarot Terapéutico con Silvana Fernández. 4 módulos, 12 clases grabadas, 100% online. Aprendé el Tarot como herramienta de autoconocimiento.",
    },
    modulos: [
      {
        titulo: "Módulo 1 — Historia y Fundamentos",
        temas: [
          "Origen del Tarot y su evolución a lo largo de la historia",
          "Del juego de cartas a la herramienta de autoexploración simbólica",
          "El Tarot Terapéutico: diferencias con la adivinación",
          "Introducción al lenguaje simbólico de los arcanos",
          "Encuadre ético para la práctica terapéutica",
        ],
      },
      {
        titulo: "Módulo 2 — El Viaje de los Arcanos Mayores",
        temas: [
          "Los 22 Arcanos Mayores como etapas evolutivas del ser humano",
          "El recorrido del Loco al Mundo: un mapa de la consciencia",
          "Simbología, arquetipos y significado profundo de cada arcano",
          "Cómo leer los Arcanos desde una perspectiva psicológica y terapéutica",
          "Ejercicios de autoexploración con los Arcanos Mayores",
        ],
      },
      {
        titulo: "Módulo 3 — Lectura Terapéutica",
        temas: [
          "Técnicas de lectura centradas en el consultante",
          "Formulación de preguntas abiertas y orientadas al proceso",
          "Tiradas terapéuticas: diseño e interpretación",
          "Encuadre y límites en la consulta de Tarot",
          "Integración del relato del consultante en la lectura",
        ],
      },
      {
        titulo: "Módulo 4 — Práctica Profesional",
        temas: [
          "Integración del Tarot en consultas y sesiones terapéuticas",
          "Desarrollo de estilo personal como lectora/lector",
          "Cómo acompañar procesos de transformación con el Tarot",
          "Ética profesional y cuidado del consultante",
          "Práctica integradora y próximos pasos en tu camino con el Tarot",
        ],
      },
    ],
  },
];

export function getCursoBySlug(slug: string): Curso | undefined {
  return CURSOS_DATA.find((c) => c.slug === slug);
}

export const CURSO_SLUGS = CURSOS_DATA.map((c) => c.slug);
