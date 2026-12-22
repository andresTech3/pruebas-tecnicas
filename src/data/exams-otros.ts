import type { ExamSpec } from "../lib/types";

export const EXAMS_OTROS: ExamSpec[] = [
  {
    slug: "nacionalidad-espanola-ccse",
    title: "Simulacro Examen Nacionalidad Española CCSE (Instituto Cervantes)",
    shortTitle: "Test Nacionalidad CCSE",
    countrySlug: "espana",
    countryName: "España",
    countryFlag: "🇪🇸",
    category: "ciudadania",
    authority: "Instituto Cervantes",
    passingScorePercent: 60,
    officialQuestionCount: 25,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Practica gratis el examen CCSE de Conocimientos Constitucionales y Socioculturales de España: Gobierno y Constitución, geografía, cultura y sociedad.",
    seoTitle: "Simulacro Examen CCSE Nacionalidad Española 2026 Gratis — 25 Preguntas",
    seoDescription:
      "Prepara el examen oficial CCSE del Instituto Cervantes gratis. Practica Constitución española, organización territorial y cultura para obtener tu APTO.",
    officialTips: [
      "El examen CCSE oficial tiene 25 preguntas y necesitas al menos 15 aciertos (60%) en 45 minutos para obtener la calificación de APTO.",
      "El 60% de las preguntas son de Gobierno, legislación y participación ciudadana, y el 40% de Cultura, historia y sociedad.",
      "Cada año el Instituto Cervantes renueva el 25% del banco de 300 preguntas.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas hay que acertar para aprobar el examen CCSE?",
        answer:
          "Necesitas responder correctamente al menos 15 de las 25 preguntas (60%). Las respuestas incorrectas no restan puntos.",
      },
      {
        question: "¿Cuántas oportunidades incluye el pago de la inscripción al CCSE?",
        answer:
          "El pago de la tasa oficial del Instituto Cervantes da derecho a presentarse en hasta 2 convocatorias en un plazo de 18 meses si no apruebas en la primera.",
      },
    ],
    contextualOffer: {
      badge: "Extranjería España",
      title: "Checklist completo de documentos para solicitar la nacionalidad",
      description:
        "Revisa requisitos de residencia, antecedentes penales, DELE y presentación telemática.",
      ctaLabel: "Ver guía nacionalidad",
      ctaUrl: "#recursos-pro",
      categoryTag: "extranjeria-es",
    },
    questions: [
      {
        id: "ccse-1",
        topic: "Gobierno y Constitución",
        question:
          "¿Cuál es la forma política del Estado español según el artículo 1.3 de la Constitución Española?",
        options: [
          "República parlamentaria",
          "Monarquía parlamentaria",
          "Monarquía federal",
          "Estado confederal",
        ],
        correctIndex: 1,
        explanation:
          "El artículo 1.3 de la Constitución de 1978 establece expresamente que la forma política del Estado español es la Monarquía parlamentaria.",
        difficulty: "basica",
      },
      {
        id: "ccse-2",
        topic: "Gobierno y Constitución",
        question:
          "¿Qué institución ejerce la potestad legislativa del Estado en España?",
        options: [
          "El Tribunal Supremo",
          "El Consejo de Ministros",
          "Las Cortes Generales (Congreso de los Diputados y Senado)",
          "El Tribunal Constitucional",
        ],
        correctIndex: 2,
        explanation:
          "Las Cortes Generales representan al pueblo español, están formadas por el Congreso y el Senado, y ejercen la potestad legislativa.",
        difficulty: "basica",
      },
      {
        id: "ccse-3",
        topic: "Gobierno y Constitución",
        question:
          "¿Cuántas Comunidades Autónomas y Ciudades Autónomas integran la organización territorial de España?",
        options: [
          "15 Comunidades Autónomas y 2 Ciudades Autónomas",
          "17 Comunidades Autónomas y 2 Ciudades Autónomas (Ceuta y Melilla)",
          "19 Comunidades Autónomas",
          "17 Comunidades Autónomas y 3 Ciudades Autónomas",
        ],
        correctIndex: 1,
        explanation:
          "España se organiza territorialmente en 17 Comunidades Autónomas y 2 Ciudades Autónomas: Ceuta y Melilla.",
        difficulty: "basica",
      },
      {
        id: "ccse-4",
        topic: "Geografía de España",
        question:
          "¿Cuál es el pico más alto de toda España?",
        options: ["Mulhacén", "Aneto", "Teide (Tenerife)", "Torre Cerredo"],
        correctIndex: 2,
        explanation:
          "El volcán Teide, en la isla de Tenerife (Canarias), es el pico más alto de España con 3.715 metros (el Mulhacén es el más alto de la Península Ibérica).",
        difficulty: "trampa",
      },
      {
        id: "ccse-5",
        topic: "Geografía de España",
        question:
          "¿Cuál es el río más largo de la Península Ibérica?",
        options: ["Ebro", "Tajo", "Duero", "Guadalquivir"],
        correctIndex: 1,
        explanation:
          "El río Tajo es el más largo de la Península Ibérica (el Ebro es el más caudaloso y el más largo que discurre íntegramente por España).",
        difficulty: "trampa",
      },
      {
        id: "ccse-6",
        topic: "Geografía de España",
        question:
          "¿Cuál de las siguientes islas pertenece al archipiélago de las Islas Baleares?",
        options: ["Lanzarote", "Menorca", "La Palma", "Fuerteventura"],
        correctIndex: 1,
        explanation:
          "Menorca forma parte de las Islas Baleares (junto con Mallorca, Ibiza, Formentera y Cabrera), en el mar Mediterráneo.",
        difficulty: "basica",
      },
      {
        id: "ccse-7",
        topic: "Cultura y Sociedad",
        question:
          "¿Quién escribió 'Don Quijote de la Mancha', considerada la obra cumbre de la literatura española?",
        options: [
          "Lope de Vega",
          "Miguel de Cervantes",
          "Francisco de Quevedo",
          "Federico García Lorca",
        ],
        correctIndex: 1,
        explanation:
          "Miguel de Cervantes Saavedra publicó la primera parte en 1605 y la segunda en 1615.",
        difficulty: "basica",
      },
      {
        id: "ccse-8",
        topic: "Cultura y Sociedad",
        question:
          "¿En qué fecha se celebra el Día de la Constitución Española?",
        options: [
          "12 de octubre",
          "6 de diciembre",
          "1 de mayo",
          "15 de agosto",
        ],
        correctIndex: 1,
        explanation:
          "El 6 de diciembre conmemora el referéndum de 1978 en el que el pueblo español ratificó la Constitución vigente.",
        difficulty: "media",
      },
      {
        id: "ccse-9",
        topic: "Cultura y Sociedad",
        question:
          "¿Cuál es el número de teléfono único y gratuito de emergencias en España y toda la Unión Europea?",
        options: ["911", "112", "091", "061"],
        correctIndex: 1,
        explanation:
          "El 112 es el teléfono gratuito de emergencias válido en toda España y el resto de la Unión Europea.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "ciudadania-americana-uscis-espanol",
    title: "Simulacro Examen de Ciudadanía Americana USCIS en Español (100 Preguntas)",
    shortTitle: "Ciudadanía USCIS",
    countrySlug: "estados-unidos",
    countryName: "Estados Unidos",
    countryFlag: "🇺🇸",
    category: "ciudadania",
    authority: "USCIS (U.S. Citizenship and Immigration Services)",
    passingScorePercent: 60,
    officialQuestionCount: 10,
    officialDurationMinutes: 20,
    year: 2026,
    summary:
      "Practica las preguntas oficiales de educación cívica del examen de naturalización de EE. UU. (Formulario N-400): Constitución, ramas del gobierno e historia.",
    seoTitle: "Examen de Ciudadanía Americana en Español 2026 — Simulacro USCIS Gratis",
    seoDescription:
      "Estudia las preguntas oficiales de educación cívica de USCIS en español con nuestro simulacro interactivo gratis. Aprueba tu entrevista N-400.",
    officialTips: [
      "En la entrevista de naturalización estándar el oficial te hace hasta 10 preguntas orales y necesitas responder bien 6 (60%).",
      "Quienes califican para la exención 50/20 o 55/15 pueden presentar el examen cívico en español con intérprete.",
      "Verifica siempre los nombres actuales del Presidente, Vicepresidente, Gobernador y Senadores de tu estado antes de tu cita.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas necesito acertar en el examen de ciudadanía americana?",
        answer:
          "El oficial de USCIS te hará hasta 10 preguntas del banco oficial de educación cívica y debes contestar correctamente al menos 6 para aprobar.",
      },
      {
        question: "¿Quién puede hacer el examen de ciudadanía de EE. UU. en español?",
        answer:
          "Pueden tomarlo en español los residentes permanentes mayores de 50 años con al menos 20 años de residencia (regla 50/20) o mayores de 55 años con al menos 15 años de residencia (regla 55/15).",
      },
    ],
    contextualOffer: {
      badge: "Naturalización EE. UU.",
      title: "Guía de preparación para la entrevista N-400",
      description:
        "Lista de documentos oficiales y frases clave en inglés y español para el día de tu cita.",
      ctaLabel: "Ver guía N-400",
      ctaUrl: "#recursos-pro",
      categoryTag: "uscis-us",
    },
    questions: [
      {
        id: "uscis-1",
        topic: "Constitución y Derechos",
        question: "¿Cuál es la ley suprema de los Estados Unidos?",
        options: [
          "La Declaración de Independencia",
          "La Constitución",
          "La Carta de Derechos Humanos",
          "El Código Federal",
        ],
        correctIndex: 1,
        explanation:
          "La Constitución de los Estados Unidos (redactada en 1787) es la ley suprema del país.",
        difficulty: "basica",
      },
      {
        id: "uscis-2",
        topic: "Constitución y Derechos",
        question:
          "¿Cómo se llaman las primeras diez enmiendas a la Constitución de los Estados Unidos?",
        options: [
          "Los Artículos de la Confederación",
          "La Carta de Derechos (The Bill of Rights)",
          "Las Enmiendas Civiles",
          "La Proclamación de Emancipación",
        ],
        correctIndex: 1,
        explanation:
          "Las primeras 10 enmiendas conforman la Carta de Derechos (Bill of Rights), que protege libertades fundamentales como expresión y religión.",
        difficulty: "basica",
      },
      {
        id: "uscis-3",
        topic: "Constitución y Derechos",
        question: "¿Cuántas enmiendas tiene la Constitución de los Estados Unidos?",
        options: ["10", "21", "27", "50"],
        correctIndex: 2,
        explanation:
          "La Constitución de los Estados Unidos cuenta con 27 enmiendas ratificadas hasta la fecha.",
        difficulty: "media",
      },
      {
        id: "uscis-4",
        topic: "Sistema de Gobierno",
        question:
          "¿Cuántos miembros con derecho a voto tiene la Cámara de Representantes de los Estados Unidos?",
        options: ["100", "435", "538", "250"],
        correctIndex: 1,
        explanation:
          "La Cámara de Representantes tiene 435 miembros con derecho a voto (elegidos por 2 años); el Senado tiene 100 senadores (2 por estado, elegidos por 6 años).",
        difficulty: "trampa",
      },
      {
        id: "uscis-5",
        topic: "Sistema de Gobierno",
        question:
          "Si tanto el Presidente como el Vicepresidente ya no pueden desempeñar su cargo, ¿quién se convierte en Presidente?",
        options: [
          "El Secretario de Estado",
          "El Presidente de la Cámara de Representantes (Speaker of the House)",
          "El Presidente de la Corte Suprema",
          "El Secretario de Defensa",
        ],
        correctIndex: 1,
        explanation:
          "Según la Ley de Sucesión Presidencial, el Presidente de la Cámara de Representantes es el siguiente en la línea después del Vicepresidente.",
        difficulty: "media",
      },
      {
        id: "uscis-6",
        topic: "Sistema de Gobierno",
        question:
          "¿Cuál es el tribunal más alto de los Estados Unidos?",
        options: [
          "El Tribunal de Apelaciones",
          "La Corte Suprema (Supreme Court)",
          "El Congreso Federal",
          "El Departamento de Justicia",
        ],
        correctIndex: 1,
        explanation:
          "La Corte Suprema es el máximo tribunal de la rama judicial y está integrada por 9 jueces (justices).",
        difficulty: "basica",
      },
      {
        id: "uscis-7",
        topic: "Historia Americana",
        question: "¿En qué fecha se adoptó la Declaración de Independencia?",
        options: [
          "4 de julio de 1776",
          "17 de septiembre de 1787",
          "12 de octubre de 1492",
          "4 de julio de 1789",
        ],
        correctIndex: 0,
        explanation:
          "La Declaración de Independencia (redactada principalmente por Thomas Jefferson) se adoptó el 4 de julio de 1776.",
        difficulty: "basica",
      },
      {
        id: "uscis-8",
        topic: "Historia Americana",
        question: "¿Qué hizo la Proclamación de Emancipación firmada por Abraham Lincoln?",
        options: [
          "Otorgó el voto a las mujeres",
          "Liberó a los esclavos en los estados de la Confederación",
          "Puso fin a la Primera Guerra Mundial",
          "Compró el territorio de Luisiana a Francia",
        ],
        correctIndex: 1,
        explanation:
          "Emitida en 1863 durante la Guerra Civil, la Proclamación de Emancipación declaró libres a los esclavos en los estados confederados.",
        difficulty: "media",
      },
      {
        id: "uscis-9",
        topic: "Historia Americana",
        question: "¿Por qué la bandera de los Estados Unidos tiene 13 franjas?",
        options: [
          "Por los 13 primeros presidentes",
          "Porque representan las 13 colonias originales",
          "Por las 13 enmiendas originales",
          "Por los 13 ríos principales del país",
        ],
        correctIndex: 1,
        explanation:
          "Las 13 franjas representan las 13 colonias originales y las 50 estrellas representan los 50 estados actuales.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "simulacro-icfes-saber-11-colombia",
    title: "Simulacro ICFES Saber 11 Colombia (Lectura, Matemáticas y Ciudadanas)",
    shortTitle: "Simulacro ICFES Saber 11",
    countrySlug: "colombia",
    countryName: "Colombia",
    countryFlag: "🇨🇴",
    category: "admision",
    authority: "ICFES (Instituto Colombiano para la Evaluación de la Educación)",
    passingScorePercent: 70,
    officialQuestionCount: 278,
    officialDurationMinutes: 270,
    year: 2026,
    summary:
      "Entrena para el examen ICFES Saber 11 con preguntas estilo evaluación por competencias: Lectura Crítica, Razonamiento Cuantitativo y Competencias Ciudadanas.",
    seoTitle: "Simulacro ICFES Saber 11 Gratis 2026 — Practica por Competencias",
    seoDescription:
      "Haz un simulacro tipo ICFES Saber 11 gratis con retroalimentación detallada en Lectura Crítica, Matemáticas y Competencias Ciudadanas.",
    officialTips: [
      "El ICFES no evalúa memoria pura, sino lectura cuidadosa del enunciado e interpretación de datos y argumentos.",
      "El puntaje global va de 0 a 500; superar 350+ abre puertas a becas universitarias y programas de excelencia.",
      "En Lectura Crítica descarta opciones que exageren ('siempre', 'todos') o agreguen información que no está en el texto.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen ICFES Saber 11?",
        answer:
          "El examen Saber 11 se divide en dos sesiones (mañana y tarde) con un total de 278 preguntas de selección múltiple en 5 áreas: Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés.",
      },
      {
        question: "¿Cuál es un buen puntaje en el ICFES Saber 11?",
        answer:
          "El promedio nacional ronda los 255–260 puntos sobre 500. Un puntaje superior a 320 es competitivo y por encima de 370 te ubica entre los mejores percentiles del país.",
      },
    ],
    contextualOffer: {
      badge: "Pre-ICFES Colombia",
      title: "Plan de estudio de 30 días para subir +60 puntos en el Saber 11",
      description:
        "Organiza tus repasos semanales por competencia con bancos de preguntas tipo ICFES.",
      ctaLabel: "Ver plan Pre-ICFES",
      ctaUrl: "#recursos-pro",
      categoryTag: "preicfes-co",
    },
    questions: [
      {
        id: "icfes-1",
        topic: "Razonamiento Cuantitativo",
        question:
          "Una tienda ofrece un 20% de descuento sobre una chaqueta de $200.000 COP. Al pagar en efectivo aplican un 10% adicional sobre el precio ya rebajado. ¿Cuánto paga finalmente el cliente?",
        options: ["$140.000 COP", "$144.000 COP", "$150.000 COP", "$160.000 COP"],
        correctIndex: 1,
        explanation:
          "Primero: 20% de descuento sobre $200.000 deja $160.000. Segundo: 10% de descuento sobre $160.000 son $16.000, quedando $144.000 (descuentos sucesivos no se suman linealmente).",
        difficulty: "trampa",
      },
      {
        id: "icfes-2",
        topic: "Razonamiento Cuantitativo",
        question:
          "En un salón hay 18 mujeres y 12 hombres. Si se elige un estudiante al azar para representar al curso, ¿cuál es la probabilidad de que sea hombre?",
        options: ["20%", "30%", "40%", "60%"],
        correctIndex: 2,
        explanation:
          "Total de estudiantes = 18 + 12 = 30. Probabilidad = 12 / 30 = 2/5 = 0.40 = 40%.",
        difficulty: "basica",
      },
      {
        id: "icfes-3",
        topic: "Razonamiento Cuantitativo",
        question:
          "Un tanque se llena con una llave en 4 horas y con otra llave en 6 horas. Si ambas llaves se abren al mismo tiempo, ¿en cuánto tiempo se llena el tanque?",
        options: ["5 horas", "2.4 horas", "3 horas", "2 horas"],
        correctIndex: 1,
        explanation:
          "Tasas por hora: 1/4 + 1/6 = 5/12 del tanque por hora. Tiempo total = 12/5 = 2.4 horas (2 horas y 24 minutos).",
        difficulty: "media",
      },
      {
        id: "icfes-4",
        topic: "Lectura Crítica",
        question:
          "Si un autor afirma: 'Aunque la automatización elimina tareas repetitivas, históricamente ha creado empleos más especializados', ¿qué función cumple el conector 'Aunque'?",
        options: [
          "Indicar causa y consecuencia directa",
          "Introducir una concesión u objeción parcial antes de presentar la tesis principal",
          "Enumerar ejemplos equivalentes",
          "Negar que la automatización elimine tareas repetitivas",
        ],
        correctIndex: 1,
        explanation:
          "'Aunque' es un conector concesivo: reconoce un hecho (se eliminan tareas) sin que ello invalide la idea principal del autor.",
        difficulty: "basica",
      },
      {
        id: "icfes-5",
        topic: "Lectura Crítica",
        question:
          "En un debate sobre energías limpias, alguien dice: 'No escuchen la propuesta del ingeniero porque conduce una camioneta vieja'. ¿Qué falacia argumentativa comete?",
        options: [
          "Falacia de autoridad",
          "Falacia ad hominem (ataque personal en lugar de refutar el argumento)",
          "Falsa analogía",
          "Generalización apresurada",
        ],
        correctIndex: 1,
        explanation:
          "La falacia ad hominem descalifica a la persona que emite el argumento en vez de evaluar la validez lógica de su propuesta.",
        difficulty: "media",
      },
      {
        id: "icfes-6",
        topic: "Lectura Crítica",
        question:
          "Un titular dice: 'El 90% de los estudiantes encuestados prefiere estudiar de noche'. ¿Qué información es indispensable verificar antes de generalizar esto a todo el país?",
        options: [
          "El color de la portada del informe",
          "El tamaño y representatividad de la muestra encuestada",
          "El nombre del diseñador de la gráfica",
          "La hora exacta en que se publicó la noticia",
        ],
        correctIndex: 1,
        explanation:
          "Sin conocer cuántos estudiantes fueron encuestados y si representan a distintas regiones/edades, el porcentaje puede estar sesgado.",
        difficulty: "basica",
      },
      {
        id: "icfes-7",
        topic: "Competencias Ciudadanas",
        question:
          "En Colombia, ¿qué mecanismo constitucional puede interponer cualquier persona para proteger de manera inmediata un derecho fundamental vulnerado (como la salud o la vida)?",
        options: [
          "Referendo derogatorio",
          "Acción de tutela",
          "Plebiscito",
          "Cabildo abierto",
        ],
        correctIndex: 1,
        explanation:
          "El artículo 86 de la Constitución de 1991 consagra la acción de tutela para la protección inmediata de derechos fundamentales, con fallo en máximo 10 días hábiles.",
        difficulty: "basica",
      },
      {
        id: "icfes-8",
        topic: "Competencias Ciudadanas",
        question:
          "¿Cuál es el principio fundamental de la separación de poderes en un Estado Social de Derecho?",
        options: [
          "Que el presidente controle los tribunales",
          "Distribuir las funciones Legislativa, Ejecutiva y Judicial para evitar la concentración de poder y garantizar pesos y contrapesos",
          "Eliminar la participación ciudadana entre elecciones",
          "Que el Congreso elija directamente a todos los alcaldes",
        ],
        correctIndex: 1,
        explanation:
          "La división de ramas permite el control mutuo (pesos y contrapesos) y protege los derechos de los ciudadanos frente a abusos de autoridad.",
        difficulty: "basica",
      },
      {
        id: "icfes-9",
        topic: "Competencias Ciudadanas",
        question:
          "Un colegio prohíbe a un estudiante asistir a clase por llevar el cabello largo argumentando su manual de convivencia. Según la jurisprudencia de la Corte Constitucional de Colombia, ¿qué prevalece?",
        options: [
          "El manual de convivencia siempre está por encima de la Constitución",
          "El derecho fundamental al libre desarrollo de la personalidad, siempre que no afecte derechos de terceros",
          "La decisión del consejo de padres sin límite",
          "La prohibición únicamente si el colegio es privado",
        ],
        correctIndex: 1,
        explanation:
          "La Corte Constitucional ha reiterado que los manuales de convivencia no pueden vulnerar el derecho fundamental al libre desarrollo de la personalidad (Art. 16).",
        difficulty: "trampa",
      },
    ],
  },
  {
    slug: "simulacro-exani-ii-mexico",
    title: "Simulacro EXANI-II CENEVAL México (Admisión Universitaria)",
    shortTitle: "Simulacro EXANI-II",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "admision",
    authority: "CENEVAL (Centro Nacional de Evaluación)",
    passingScorePercent: 75,
    officialQuestionCount: 168,
    officialDurationMinutes: 270,
    year: 2026,
    summary:
      "Practica las áreas transversales obligatorias del Nuevo EXANI-II: Pensamiento Matemático, Comprensión Lectora y Redacción Indirecta.",
    seoTitle: "Simulacro EXANI-II Gratis 2026 — Guía CENEVAL Admisión Universidad",
    seoDescription:
      "Resuelve preguntas tipo Nuevo EXANI-II CENEVAL gratis. Entrena Pensamiento Matemático, Comprensión Lectora y Redacción Indirecta con explicaciones.",
    officialTips: [
      "El Nuevo EXANI-II evalúa 3 áreas transversales (Comprensión Lectora, Redacción Indirecta y Pensamiento Matemático) más 2 módulos específicos según tu carrera.",
      "El examen dura 4 horas y 30 minutos; administra tu tiempo en bloques de ~1.5 minutos por reactivo.",
      "En Redacción Indirecta domina signos de puntuación, concordancia gramatical y conectores lógicos.",
    ],
    faqs: [
      {
        question: "¿Qué áreas obligatorias incluye el EXANI-II de CENEVAL?",
        answer:
          "Incluye Comprensión Lectora (30 reactivos), Redacción Indirecta (30 reactivos) y Pensamiento Matemático (30 reactivos), además de dos módulos disciplinares y diagnóstico de inglés.",
      },
      {
        question: "¿Las respuestas incorrectas restan puntos en el EXANI-II?",
        answer:
          "No, en el EXANI-II las respuestas incorrectas no penalizan ni restan puntos, por lo que conviene no dejar reactivos en blanco.",
      },
    ],
    contextualOffer: {
      badge: "Admisión México",
      title: "Guía de módulos específicos EXANI-II por carrera",
      description:
        "Consulta qué dos módulos disciplinares exige tu universidad (UNAM/UANL/UADY/UV/UABC).",
      ctaLabel: "Ver guía EXANI-II",
      ctaUrl: "#recursos-pro",
      categoryTag: "exani-mx",
    },
    questions: [
      {
        id: "exani-1",
        topic: "Pensamiento Matemático",
        question:
          "Si 3x - 7 = 2x + 5, ¿cuál es el valor de x² - 10?",
        options: ["12", "134", "144", "114"],
        correctIndex: 1,
        explanation:
          "Despejando: 3x - 2x = 5 + 7 → x = 12. Luego sustituimos: 12² - 10 = 144 - 10 = 134.",
        difficulty: "trampa",
      },
      {
        id: "exani-2",
        topic: "Pensamiento Matemático",
        question:
          "La media aritmética de 5 calificaciones es 8.4. Si cuatro de ellas son 8, 9, 7 y 10, ¿cuál es la quinta calificación?",
        options: ["7", "8", "8.5", "9"],
        correctIndex: 1,
        explanation:
          "Suma total = 8.4 × 5 = 42. Suma de las cuatro = 8 + 9 + 7 + 10 = 34. Quinta calificación = 42 - 34 = 8.",
        difficulty: "basica",
      },
      {
        id: "exani-3",
        topic: "Pensamiento Matemático",
        question:
          "Un rectángulo tiene un perímetro de 36 cm y su largo mide el doble de su ancho. ¿Cuál es su área?",
        options: ["72 cm²", "64 cm²", "48 cm²", "108 cm²"],
        correctIndex: 0,
        explanation:
          "2(a + 2a) = 36 → 6a = 36 → a = 6 cm, largo = 12 cm. Área = 6 × 12 = 72 cm².",
        difficulty: "media",
      },
      {
        id: "exani-4",
        topic: "Redacción Indirecta",
        question:
          "Elige la oración redactada de manera ortográfica y gramaticalmente CORRECTA:",
        options: [
          "Habían demasiadas personas esperando en la fila del auditorio.",
          "Hubieron varios problemas técnicos durante la transmisión.",
          "Había demasiadas personas esperando en la fila del auditorio.",
          "Hacen tres años que terminé la preparatoria.",
        ],
        correctIndex: 2,
        explanation:
          "Cuando 'haber' se usa como verbo impersonal para indicar existencia, se conjuga siempre en tercera persona del singular ('había', 'hubo').",
        difficulty: "trampa",
      },
      {
        id: "exani-5",
        topic: "Redacción Indirecta",
        question:
          "¿En cuál de las siguientes oraciones se utiliza correctamente la palabra 'sino'?",
        options: [
          "Sino estudias hoy, te costará más mañana.",
          "No buscaba fama, sino estabilidad para su familia.",
          "Avísame sino puedes llegar a tiempo.",
          "Sino llueve, saldremos al parque.",
        ],
        correctIndex: 1,
        explanation:
          "'Sino' (junto) es conjunción adversativa para contraponer una idea a otra negativa; 'si no' (separado) introduce una condición negativa.",
        difficulty: "media",
      },
      {
        id: "exani-6",
        topic: "Redacción Indirecta",
        question:
          "Identifica la palabra que lleva tilde diacrítica correctamente según el contexto:",
        options: [
          "Aún no llegan los resultados del laboratorio.",
          "Te dije que el libro es para tí.",
          "Solo quiero saber si tu vienes conmigo.",
          "Dé mi parte no habrá ningún inconveniente.",
        ],
        correctIndex: 0,
        explanation:
          "'Aún' lleva tilde cuando equivale a 'todavía'. ('Ti' nunca lleva tilde; 'tú' pronombre sí lleva; 'de' preposición no lleva).",
        difficulty: "media",
      },
      {
        id: "exani-7",
        topic: "Comprensión Lectora",
        question:
          "Un artículo científico concluye: 'Los resultados sugieren una correlación entre horas de sueño y memoria a corto plazo, pero no prueban causalidad directa'. ¿Qué afirmación es fiel al texto?",
        options: [
          "Dormir poco causa inevitablemente pérdida permanente de memoria.",
          "Existe una relación estadística entre sueño y memoria, aunque otros factores podrían influir.",
          "El estudio demostró que el sueño no tiene vínculo con la memoria.",
          "Dormir más de 10 horas garantiza calificaciones perfectas.",
        ],
        correctIndex: 1,
        explanation:
          "Correlación indica asociación estadística entre dos variables, no necesariamente que una cause directamente a la otra.",
        difficulty: "basica",
      },
      {
        id: "exani-8",
        topic: "Comprensión Lectora",
        question:
          "¿Cuál es el propósito comunicativo principal de un texto expositivo?",
        options: [
          "Convencer al lector de votar por una postura política",
          "Informar y explicar un tema de manera clara, ordenada y objetiva",
          "Narrar una historia ficticia con personajes y desenlace",
          "Expresar emociones íntimas mediante metáforas poéticas",
        ],
        correctIndex: 1,
        explanation:
          "El texto expositivo busca transmitir conocimiento o explicar fenómenos con objetividad y estructura lógica.",
        difficulty: "basica",
      },
      {
        id: "exani-9",
        topic: "Comprensión Lectora",
        question:
          "En el enunciado: 'El proyecto resultó ser un éxito efímero', ¿qué significa 'efímero'?",
        options: [
          "Duradero y sólido",
          "Pasajero o de muy corta duración",
          "Inesperado y costoso",
          "Reconocido internacionalmente",
        ],
        correctIndex: 1,
        explanation:
          "'Efímero' designa aquello que dura muy poco tiempo.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "simulacro-paes-chile",
    title: "Simulacro PAES Chile (Competencia Lectora y Matemática M1)",
    shortTitle: "Simulacro PAES Chile",
    countrySlug: "chile",
    countryName: "Chile",
    countryFlag: "🇨🇱",
    category: "admision",
    authority: "DEMRE (Universidad de Chile)",
    passingScorePercent: 75,
    officialQuestionCount: 65,
    officialDurationMinutes: 140,
    year: 2026,
    summary:
      "Practica preguntas estilo PAES del DEMRE para el ingreso universitario en Chile: Competencia Matemática M1, Competencia Lectora y resolución de problemas.",
    seoTitle: "Simulacro PAES Chile 2026 Gratis — Ensayo M1 y Competencia Lectora",
    seoDescription:
      "Haz un ensayo PAES gratuito estilo DEMRE Chile. Practica Competencia Matemática M1 y Competencia Lectora con corrección al instante.",
    officialTips: [
      "La PAES se califica en escala de 100 a 1.000 puntos y no descuenta por respuestas incorrectas.",
      "En Matemática M1 concéntrate en porcentajes, proporciones, funciones lineales/cuadráticas, geometría básica y probabilidad.",
      "Puedes rendir la PAES de Invierno y la Regular, y el sistema conserva tu mejor puntaje por prueba.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene la PAES de Competencia Matemática M1?",
        answer:
          "La prueba M1 consta de 65 preguntas (60 consideradas para el puntaje y 5 experimentales) con una duración de 2 horas y 20 minutos.",
      },
      {
        question: "¿Las respuestas malas descuentan puntaje en la PAES?",
        answer:
          "No, en ninguna prueba PAES del DEMRE se descuenta puntaje por respuestas erróneas.",
      },
    ],
    contextualOffer: {
      badge: "Admisión Chile",
      title: "Plan de ensayos PAES para subir tu puntaje ponderado",
      description:
        "Refuerza tus habilidades M1 y Competencia Lectora con práctica diaria.",
      ctaLabel: "Ver recursos PAES",
      ctaUrl: "#recursos-pro",
      categoryTag: "paes-cl",
    },
    questions: [
      {
        id: "paes-1",
        topic: "Números y Porcentajes",
        question:
          "El precio de un producto subió un 25% y quedó en $15.000 CLP. ¿Cuál era su precio original antes del aumento?",
        options: ["$11.250 CLP", "$12.000 CLP", "$12.500 CLP", "$13.000 CLP"],
        correctIndex: 1,
        explanation:
          "Si P × 1.25 = 15.000, entonces P = 15.000 / 1.25 = $12.000 CLP (un error clásico es restar el 25% de 15.000).",
        difficulty: "trampa",
      },
      {
        id: "paes-2",
        topic: "Números y Porcentajes",
        question:
          "¿Cuál es el valor de (2³ × 2⁴) / 2⁵?",
        options: ["2", "4", "8", "16"],
        correctIndex: 1,
        explanation:
          "Por propiedades de potencias: 2^(3+4-5) = 2² = 4.",
        difficulty: "basica",
      },
      {
        id: "paes-3",
        topic: "Números y Porcentajes",
        question:
          "Si 4 máquinas producen 240 piezas en 3 horas, ¿cuántas piezas producirán 6 máquinas iguales en 2 horas?",
        options: ["180", "240", "300", "360"],
        correctIndex: 1,
        explanation:
          "Cada máquina produce 240 / (4 × 3) = 20 piezas/hora. Con 6 máquinas en 2 horas: 6 × 2 × 20 = 240 piezas.",
        difficulty: "media",
      },
      {
        id: "paes-4",
        topic: "Álgebra y Funciones",
        question:
          "Una empresa de despacho cobra $2.500 CLP fijos más $400 CLP por cada kilómetro recorrido (x). ¿Qué función modela el costo total C(x)?",
        options: [
          "C(x) = 2500x + 400",
          "C(x) = 400x + 2500",
          "C(x) = 2900x",
          "C(x) = 400x - 2500",
        ],
        correctIndex: 1,
        explanation:
          "El cargo variable ($400) multiplica a los kilómetros x, y el cargo fijo ($2.500) es el coeficiente de posición.",
        difficulty: "basica",
      },
      {
        id: "paes-5",
        topic: "Álgebra y Funciones",
        question:
          "¿Cuáles son las soluciones de la ecuación cuadrática x² - 5x + 6 = 0?",
        options: ["x = -2 y x = -3", "x = 2 y x = 3", "x = 1 y x = 6", "x = -1 y x = 6"],
        correctIndex: 1,
        explanation:
          "Factorizando: (x - 2)(x - 3) = 0, por lo que las raíces son x = 2 y x = 3.",
        difficulty: "basica",
      },
      {
        id: "paes-6",
        topic: "Álgebra y Funciones",
        question:
          "Si f(x) = 3x - 4, ¿cuál es el valor de f(5) - f(2)?",
        options: ["6", "9", "11", "15"],
        correctIndex: 1,
        explanation:
          "f(5) = 15 - 4 = 11; f(2) = 6 - 4 = 2. Por tanto, 11 - 2 = 9 (también equivale a 3 × (5 - 2) = 9).",
        difficulty: "basica",
      },
      {
        id: "paes-7",
        topic: "Probabilidad y Datos",
        question:
          "Al lanzar un dado común de 6 caras, ¿cuál es la probabilidad de obtener un número primo?",
        options: ["1/6", "1/3", "1/2", "2/3"],
        correctIndex: 2,
        explanation:
          "Los números primos entre 1 y 6 son {2, 3, 5} (el 1 NO es primo). Son 3 de 6 casos = 1/2.",
        difficulty: "trampa",
      },
      {
        id: "paes-8",
        topic: "Probabilidad y Datos",
        question:
          "¿Cuál es la mediana del conjunto de datos {12, 4, 9, 15, 7}?",
        options: ["7", "9", "9.4", "12"],
        correctIndex: 1,
        explanation:
          "Ordenando los datos de menor a mayor: {4, 7, 9, 12, 15}. El valor central es 9.",
        difficulty: "basica",
      },
      {
        id: "paes-9",
        topic: "Probabilidad y Datos",
        question:
          "En una caja hay 3 bolas rojas, 5 azules y 2 verdes. Si se saca una al azar, ¿cuál es la probabilidad de NO sacar una bola azul?",
        options: ["30%", "50%", "20%", "70%"],
        correctIndex: 1,
        explanation:
          "Total = 10 bolas. No azules = 3 rojas + 2 verdes = 5. Probabilidad = 5/10 = 50%.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "simulacro-ebau-espana",
    title: "Simulacro Selectividad / PAU (EBAU) España — Bloque Troncal",
    shortTitle: "Simulacro PAU / EBAU",
    countrySlug: "espana",
    countryName: "España",
    countryFlag: "🇪🇸",
    category: "admision",
    authority: "Universidades Públicas Españolas (PAU / EBAU)",
    passingScorePercent: 60,
    officialQuestionCount: 30,
    officialDurationMinutes: 90,
    year: 2026,
    summary:
      "Repasa los conceptos clave de las materias troncales de Selectividad / PAU en España: Historia de España, Lengua Castellana e Inglés.",
    seoTitle: "Simulacro Selectividad PAU / EBAU España 2026 Gratis — Test Troncal",
    seoDescription:
      "Practica gratis con preguntas clave de Selectividad / PAU (EBAU) en España: Historia de España, Lengua y Literatura e Inglés.",
    officialTips: [
      "La fase de acceso (obligatoria) pondera un 40% junto al 60% de la nota media de Bachillerato.",
      "Las materias de fase de admisión (ponderación 0,2) son las que te permiten subir la nota hasta 14 puntos.",
      "En Historia de España domina las fechas clave de los siglos XIX y XX y las constituciones españolas.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula la nota de acceso a la universidad en España?",
        answer:
          "La nota de acceso (hasta 10) es 0,6 × Nota media de Bachillerato + 0,4 × Nota de la fase obligatoria PAU. Sumando hasta dos asignaturas específicas ponderadas (0,1 o 0,2) puedes alcanzar 14 puntos.",
      },
      {
        question: "¿Qué nota mínima se necesita en la fase obligatoria de la PAU?",
        answer:
          "Necesitas obtener al menos un 4 sobre 10 en la fase obligatoria y que la media ponderada con Bachillerato sea igual o superior a 5.",
      },
    ],
    contextualOffer: {
      badge: "Selectividad España",
      title: "Guía de notas de corte y ponderaciones por universidad",
      description:
        "Consulta las ponderaciones de fase específica para elegir tus optativas con estrategia.",
      ctaLabel: "Ver guía PAU 2026",
      ctaUrl: "#recursos-pro",
      categoryTag: "ebau-es",
    },
    questions: [
      {
        id: "ebau-1",
        topic: "Historia de España",
        question:
          "¿En qué año y ciudad se promulgó la primera Constitución liberal española, conocida popularmente como 'La Pepa'?",
        options: [
          "1808 en Madrid",
          "1812 en Cádiz",
          "1837 en Sevilla",
          "1869 en Barcelona",
        ],
        correctIndex: 1,
        explanation:
          "La Constitución de 1812 fue promulgada el 19 de marzo (festividad de San José) por las Cortes de Cádiz durante la Guerra de la Independencia.",
        difficulty: "basica",
      },
      {
        id: "ebau-2",
        topic: "Historia de España",
        question:
          "¿Qué tratado puso fin a la guerra hispano-estadounidense de 1898, suponiendo la pérdida de Cuba, Puerto Rico y Filipinas?",
        options: [
          "Tratado de Utrecht",
          "Tratado de París",
          "Paz de Zanjón",
          "Tratado de Fontainebleau",
        ],
        correctIndex: 1,
        explanation:
          "El Tratado de París (diciembre de 1898) certificó el fin del imperio ultramarino español y dio origen a la crisis del 98.",
        difficulty: "media",
      },
      {
        id: "ebau-3",
        topic: "Historia de España",
        question:
          "¿Quién fue el primer presidente del Gobierno elegido democráticamente en las elecciones generales españolas de junio de 1977?",
        options: [
          "Felipe González",
          "Adolfo Suárez",
          "Leopoldo Calvo-Sotelo",
          "Manuel Fraga",
        ],
        correctIndex: 1,
        explanation:
          "Adolfo Suárez (UCD) ganó las elecciones de 1977 y lideró la Transición hacia la Constitución de 1978.",
        difficulty: "basica",
      },
      {
        id: "ebau-4",
        topic: "Lengua y Literatura",
        question:
          "En la oración 'A María le regalaron un libro', ¿qué función sintáctica desempeña 'un libro'?",
        options: [
          "Sujeto paciente",
          "Complemento Directo (CD)",
          "Complemento Indirecto (CI)",
          "Atributo",
        ],
        correctIndex: 1,
        explanation:
          "Se puede sustituir por 'lo' ('Se lo regalaron') y pasa a sujeto en pasiva ('Un libro le fue regalado'), por lo que es Complemento Directo.",
        difficulty: "basica",
      },
      {
        id: "ebau-5",
        topic: "Lengua y Literatura",
        question:
          "¿A qué generación literaria pertenecieron Federico García Lorca, Rafael Alberti y Luis Cernuda?",
        options: [
          "Generación del 98",
          "Generación del 27",
          "Novecentismo (Generación del 14)",
          "Realismo del siglo XIX",
        ],
        correctIndex: 1,
        explanation:
          "Formaron la Generación del 27, homenajeando el tricentenario de Luis de Góngora en 1927.",
        difficulty: "basica",
      },
      {
        id: "ebau-6",
        topic: "Lengua y Literatura",
        question:
          "¿Qué figura retórica aparece en el verso 'Sus cabellos son de oro'?",
        options: ["Hipérbaton", "Metáfora", "Onomatopeya", "Anáfora"],
        correctIndex: 1,
        explanation:
          "Identifica un término real (cabellos rubios) con uno imaginario (oro) por relación de semejanza sin nexo comparativo.",
        difficulty: "basica",
      },
      {
        id: "ebau-7",
        topic: "Inglés PAU",
        question:
          "Complete the sentence correctly: 'If I _____ you, I would start reviewing earlier.'",
        options: ["was", "were", "am", "would be"],
        correctIndex: 1,
        explanation:
          "En el segundo condicional formal en inglés (Second Conditional) se usa 'If I were you' para consejos o situaciones hipotéticas.",
        difficulty: "basica",
      },
      {
        id: "ebau-8",
        topic: "Inglés PAU",
        question:
          "Choose the correct passive voice for: 'Scientists discovered a new exoplanet last week.'",
        options: [
          "A new exoplanet is discovered by scientists last week.",
          "A new exoplanet was discovered by scientists last week.",
          "A new exoplanet has been discovered by scientists last week.",
          "A new exoplanet were discovered by scientists last week.",
        ],
        correctIndex: 1,
        explanation:
          "Al estar en Past Simple ('discovered' + 'last week'), la pasiva requiere 'was + participio' ('was discovered').",
        difficulty: "basica",
      },
      {
        id: "ebau-9",
        topic: "Inglés PAU",
        question:
          "Which connector correctly completes the sentence: '_____ the heavy rain, the concert continued as planned.'",
        options: ["Although", "Despite", "However", "Even though"],
        correctIndex: 1,
        explanation:
          "'Despite' (o 'In spite of') va seguido de un sintagma nominal ('the heavy rain'), mientras que 'Although' y 'Even though' requieren sujeto + verbo.",
        difficulty: "trampa",
      },
    ],
  },
  {
    slug: "certificacion-aws-cloud-practitioner",
    title: "Simulacro AWS Certified Cloud Practitioner (CLF-C02) en Español",
    shortTitle: "AWS Cloud Practitioner",
    countrySlug: "global",
    countryName: "Global / Remoto",
    countryFlag: "🌐",
    category: "certificaciones",
    authority: "Amazon Web Services (AWS Training & Certification)",
    passingScorePercent: 70,
    officialQuestionCount: 65,
    officialDurationMinutes: 90,
    year: 2026,
    summary:
      "Prepara el examen oficial AWS CLF-C02 en español: Modelo de Responsabilidad Compartida, servicios core (EC2, S3, IAM, RDS), facturación y arquitectura cloud.",
    seoTitle: "Simulacro AWS Cloud Practitioner CLF-C02 en Español 2026 — Gratis",
    seoDescription:
      "Practica preguntas reales estilo AWS Certified Cloud Practitioner (CLF-C02) en español. Domina seguridad, IAM, precios y servicios AWS gratis.",
    officialTips: [
      "El examen oficial CLF-C02 tiene 65 preguntas en 90 minutos y necesitas 700/1000 puntos (aprox. 70%) para aprobar.",
      "El Modelo de Responsabilidad Compartida (Security OF the cloud vs Security IN the cloud) aparece en múltiples preguntas.",
      "Distingue bien cuándo usar S3, EBS, EFS, RDS, DynamoDB y Lambda.",
    ],
    faqs: [
      {
        question: "¿Se puede presentar el examen AWS Cloud Practitioner (CLF-C02) en español?",
        answer:
          "Sí, AWS ofrece el examen CLF-C02 oficialmente en español (Latinoamérica y España), tanto online supervisado (Pearson VUE) como presencial.",
      },
      {
        question: "¿Cuánto cuesta la certificación AWS CLF-C02?",
        answer:
          "La tasa oficial del examen AWS Certified Cloud Practitioner es de $100 USD (y al aprobar AWS otorga un cupón del 50% de descuento para tu siguiente certificación).",
      },
    ],
    contextualOffer: {
      badge: "Carrera Cloud IT",
      title: "Ruta completa para pasar de CLF-C02 a Solutions Architect",
      description:
        "Laboratorios prácticos y guías de estudio para acelerar tu perfil técnico en la nube.",
      ctaLabel: "Ver ruta AWS",
      ctaUrl: "#recursos-pro",
      categoryTag: "aws-cert",
    },
    questions: [
      {
        id: "aws-1",
        topic: "Seguridad y Responsabilidad",
        question:
          "Según el Modelo de Responsabilidad Compartida de AWS, ¿cuál de las siguientes tareas es responsabilidad exclusiva del CLIENTE?",
        options: [
          "Seguridad física de los centros de datos de AWS",
          "Mantenimiento del hardware y virtualización del hipervisor",
          "Cifrado de datos del cliente, gestión de usuarios IAM y reglas del sistema operativo en EC2",
          "Reemplazo de discos físicos dañados en los racks de AWS",
        ],
        correctIndex: 2,
        explanation:
          "AWS es responsable de la seguridad DE la nube (hardware, red física, hipervisor); el cliente es responsable de la seguridad EN la nube (datos, IAM, OS de EC2, grupos de seguridad).",
        difficulty: "basica",
      },
      {
        id: "aws-2",
        topic: "Seguridad y Responsabilidad",
        question:
          "¿Cuál es la mejor práctica recomendada por AWS respecto al usuario raíz (Root User) de una cuenta?",
        options: [
          "Compartir las claves de acceso del Root User con todo el equipo de desarrollo",
          "Activar MFA en el Root User y no usarlo para tareas diarias, creando usuarios/roles IAM con privilegios mínimos",
          "Eliminar el correo del Root User",
          "Desactivar la contraseña del Root User",
        ],
        correctIndex: 1,
        explanation:
          "El Root User debe protegerse con MFA, no tener access keys activas y reservarse solo para tareas administrativas excepcionales.",
        difficulty: "basica",
      },
      {
        id: "aws-3",
        topic: "Seguridad y Responsabilidad",
        question:
          "¿Qué servicio de AWS protege las aplicaciones web contra ataques DDoS de capa 3 y 4 de forma automática sin costo adicional en su nivel Standard?",
        options: ["AWS GuardDuty", "AWS Shield Standard", "AWS Inspector", "AWS Artifact"],
        correctIndex: 1,
        explanation:
          "AWS Shield Standard viene habilitado sin costo adicional para todos los clientes de AWS y mitiga ataques DDoS comunes.",
        difficulty: "media",
      },
      {
        id: "aws-4",
        topic: "Servicios Core AWS",
        question:
          "¿Qué servicio de AWS permite ejecutar código en respuesta a eventos sin aprovisionar ni administrar servidores (Serverless)?",
        options: ["Amazon EC2", "AWS Lambda", "Amazon Lightsail", "Amazon EBS"],
        correctIndex: 1,
        explanation:
          "AWS Lambda es el servicio de cómputo serverless que escala automáticamente y cobra solo por el tiempo de ejecución.",
        difficulty: "basica",
      },
      {
        id: "aws-5",
        topic: "Servicios Core AWS",
        question:
          "Una empresa necesita almacenar archivos estáticos (imágenes, videos y backups) con 99.999999999% (11 nueves) de durabilidad. ¿Qué servicio debe usar?",
        options: ["Amazon EBS", "Amazon S3", "Amazon RDS", "Amazon ElastiCache"],
        correctIndex: 1,
        explanation:
          "Amazon S3 (Simple Storage Service) es almacenamiento de objetos diseñado para 11 nueves de durabilidad y alta disponibilidad.",
        difficulty: "basica",
      },
      {
        id: "aws-6",
        topic: "Servicios Core AWS",
        question:
          "¿Qué servicio de red de distribución de contenido (CDN) de AWS entrega archivos con baja latencia usando ubicaciones de borde (Edge Locations) en todo el mundo?",
        options: ["Amazon Route 53", "Amazon CloudFront", "AWS Direct Connect", "Amazon VPC"],
        correctIndex: 1,
        explanation:
          "Amazon CloudFront cachea contenido en Edge Locations globales para acelerar la entrega a usuarios finales.",
        difficulty: "basica",
      },
      {
        id: "aws-7",
        topic: "Precios y Facturación",
        question:
          "¿Qué modelo de compra de Amazon EC2 ofrece hasta un 90% de descuento frente a On-Demand, ideal para cargas tolerantes a interrupciones?",
        options: [
          "Dedicated Hosts",
          "Spot Instances",
          "On-Demand Instances",
          "Reserved Instances Standard",
        ],
        correctIndex: 1,
        explanation:
          "Las Spot Instances aprovechan capacidad ociosa de AWS con descuentos de hasta el 90%, pero AWS puede reclamarlas con un aviso de 2 minutos.",
        difficulty: "trampa",
      },
      {
        id: "aws-8",
        topic: "Precios y Facturación",
        question:
          "¿Qué herramienta de AWS te permite estimar el costo mensual de una arquitectura ANTES de desplegar los recursos?",
        options: [
          "AWS Cost Explorer",
          "AWS Pricing Calculator",
          "AWS Budgets",
          "AWS CloudTrail",
        ],
        correctIndex: 1,
        explanation:
          "AWS Pricing Calculator sirve para estimar costos previos; Cost Explorer analiza gastos históricos y actuales; AWS Budgets configura alertas.",
        difficulty: "trampa",
      },
      {
        id: "aws-9",
        topic: "Precios y Facturación",
        question:
          "¿Qué plan de AWS Support es el MÁS económico que incluye acceso a un Technical Account Manager (TAM) dedicado?",
        options: ["Basic", "Developer", "Business", "Enterprise"],
        correctIndex: 3,
        explanation:
          "El Technical Account Manager (TAM) dedicado solo se incluye a partir del plan Enterprise (Enterprise On-Ramp ofrece pool de TAMs; Enterprise ofrece TAM designado).",
        difficulty: "trampa",
      },
    ],
  },
  {
    slug: "simulacro-ingles-b2-certificacion",
    title: "Simulacro Certificación Inglés B2 (Cambridge First / TOEFL / IELTS)",
    shortTitle: "Test Inglés B2",
    countrySlug: "global",
    countryName: "Global / Remoto",
    countryFlag: "🌐",
    category: "certificaciones",
    authority: "Marco Común Europeo (MCER B2)",
    passingScorePercent: 75,
    officialQuestionCount: 40,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Evalúa tu nivel real de inglés B2 (Upper-Intermediate): Use of English, phrasal verbs, tiempos verbales avanzados y vocabulario profesional.",
    seoTitle: "Test de Inglés B2 Gratis 2026 — Simulacro Cambridge First y TOEFL",
    seoDescription:
      "Comprueba si estás listo para tu certificación de inglés B2 gratis. Practica Use of English, phrasal verbs y gramática avanzada con explicación.",
    officialTips: [
      "El nivel B2 exige dominar condicionales mixtos, voz pasiva, reported speech, phrasal verbs y colocaciones naturales.",
      "Presta atención a los 'false friends' entre español e inglés (ej. 'actually' significa 'en realidad', no 'actualmente').",
      "En Use of English lee la frase completa antes de elegir el conector o la preposición.",
    ],
    faqs: [
      {
        question: "¿Qué puntaje equivale a un nivel B2 en Cambridge, TOEFL e IELTS?",
        answer:
          "En Cambridge First (FCE) corresponde a 160–179 puntos; en IELTS a una banda entre 5.5 y 6.5; y en TOEFL iBT aproximadamente entre 72 y 94 puntos.",
      },
      {
        question: "¿Por qué exigen nivel B2 en universidades y trabajos remotos?",
        answer:
          "El nivel B2 certifica independencia comunicativa: puedes entender textos técnicos, participar en reuniones profesionales y argumentar con fluidez.",
      },
    ],
    contextualOffer: {
      badge: "Certificación B2",
      title: "Checklist de speaking y writing para aprobar Cambridge B2",
      description:
        "Conectores C1/B2 y estructuras de ensayo que elevan tu puntuación automáticamente.",
      ctaLabel: "Ver guía B2",
      ctaUrl: "#recursos-pro",
      categoryTag: "ingles-b2",
    },
    questions: [
      {
        id: "b2-1",
        topic: "Gramática Avanzada",
        question:
          "Choose the correct option: 'By the time we arrived at the station, the train _____.'",
        options: [
          "already left",
          "had already left",
          "has already left",
          "was already leaving",
        ],
        correctIndex: 1,
        explanation:
          "Se usa Past Perfect ('had already left') para expresar una acción ocurrida antes de otro momento del pasado ('arrived').",
        difficulty: "basica",
      },
      {
        id: "b2-2",
        topic: "Gramática Avanzada",
        question:
          "Select the grammatically correct sentence using 'wish':",
        options: [
          "I wish I would have studied harder last year.",
          "I wish I had studied harder last year.",
          "I wish I studied harder last year.",
          "I wish I have studied harder last year.",
        ],
        correctIndex: 1,
        explanation:
          "Para expresar arrepentimiento sobre el pasado se utiliza 'wish + Past Perfect' ('had studied').",
        difficulty: "trampa",
      },
      {
        id: "b2-3",
        topic: "Gramática Avanzada",
        question:
          "Complete the sentence: 'She is used _____ early because of her hospital shifts.'",
        options: ["to wake up", "to waking up", "wake up", "waking up"],
        correctIndex: 1,
        explanation:
          "'Be used to' (estar acostumbrado a) siempre va seguido de sustantivo o verbo en -ing ('to waking up').",
        difficulty: "trampa",
      },
      {
        id: "b2-4",
        topic: "Phrasal Verbs",
        question:
          "What does the phrasal verb 'put off' mean in: 'They decided to put off the meeting until Friday'?",
        options: ["Cancel permanently", "Postpone", "Start early", "Attend remotely"],
        correctIndex: 1,
        explanation:
          "'Put off' significa posponer o aplazar un evento ('call off' significa cancelar).",
        difficulty: "basica",
      },
      {
        id: "b2-5",
        topic: "Phrasal Verbs",
        question:
          "Choose the right phrasal verb: 'We need to _____ a creative solution before the deadline.'",
        options: ["come up with", "run out of", "look down on", "get rid of"],
        correctIndex: 0,
        explanation:
          "'Come up with' significa idear o proponer una solución o idea.",
        difficulty: "basica",
      },
      {
        id: "b2-6",
        topic: "Phrasal Verbs",
        question:
          "Complete the sentence: 'I can't _____ this noise any longer; I'm calling the manager.'",
        options: ["put up with", "catch up with", "make up for", "keep up with"],
        correctIndex: 0,
        explanation:
          "'Put up with' significa tolerar o soportar una situación molesta.",
        difficulty: "media",
      },
      {
        id: "b2-7",
        topic: "Use of English",
        question:
          "Choose the word that best fits: 'The new software will _____ us to automate customer support.'",
        options: ["make", "enable", "let", "provide"],
        correctIndex: 1,
        explanation:
          "'Enable someone to do something' lleva infinitivo con 'to' ('make' y 'let' van sin 'to').",
        difficulty: "trampa",
      },
      {
        id: "b2-8",
        topic: "Use of English",
        question:
          "Which sentence uses a 'false friend' INCORRECTLY if the speaker means 'actualmente'?",
        options: [
          "I am currently working in Madrid.",
          "At present, the company employs 50 people.",
          "I am actually living in Madrid right now.",
          "Nowadays, remote work is very common.",
        ],
        correctIndex: 2,
        explanation:
          "'Actually' significa 'en realidad / de hecho', no 'actualmente' (que se traduce como 'currently' o 'nowadays').",
        difficulty: "trampa",
      },
      {
        id: "b2-9",
        topic: "Use of English",
        question:
          "Complete the collocation: 'Before launching the app, the team had to _____ extensive market research.'",
        options: ["make", "conduct", "invent", "create"],
        correctIndex: 1,
        explanation:
          "Las colocaciones naturales con 'research' en inglés son 'do research', 'conduct research' o 'carry out research' (nunca 'make research').",
        difficulty: "media",
      },
    ],
  },
];
