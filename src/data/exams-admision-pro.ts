import type { ExamSpec } from "../lib/types";

export const EXAMS_ADMISION_PRO: ExamSpec[] = [
  {
    slug: "simulacro-examen-unam-mexico",
    title: "Simulacro Examen de Admisión UNAM México (Licenciatura)",
    shortTitle: "Simulacro UNAM",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "admision",
    authority: "UNAM (Universidad Nacional Autónoma de México)",
    passingScorePercent: 75,
    officialQuestionCount: 120,
    officialDurationMinutes: 180,
    year: 2026,
    summary:
      "Entrena para el examen de selección a Licenciatura de la UNAM: Matemáticas, Español, Historia de México y comprensión de textos con formato oficial.",
    seoTitle: "Simulacro Examen UNAM 2026 Gratis — Guía 120 Preguntas Licenciatura",
    seoDescription:
      "Practica gratis reactivos tipo examen de admisión UNAM 2026. Matemáticas, Español e Historia con explicación paso a paso.",
    officialTips: [
      "El examen oficial de la UNAM consta de 120 reactivos en 3 horas exactas (1.5 minutos por pregunta).",
      "Las respuestas incorrectas no restan aciertos; nunca dejes reactivos sin contestar.",
      "Carreras de alta demanda (Medicina, Aeroespacial, Actuaría) suelen exigir arriba de 105–112 aciertos.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen de admisión a la UNAM?",
        answer:
          "El examen de ingreso a Licenciatura de la UNAM consta de 120 preguntas de opción múltiple a resolver en 3 horas.",
      },
      {
        question: "¿Cuántos aciertos necesito para entrar a la UNAM?",
        answer:
          "Depende de la carrera y facultad: va desde ~45–60 aciertos en carreras de baja demanda hasta 105–114 aciertos en Médico Cirujano o Ingeniería Aeroespacial.",
      },
    ],
    contextualOffer: {
      badge: "Ingreso UNAM",
      title: "Plan de repaso de 120 reactivos por Área (1, 2, 3 y 4)",
      description:
        "Organiza tu estudio según el área de tu carrera con bancos de preguntas tipo UNAM.",
      ctaLabel: "Ver guía UNAM",
      ctaUrl: "#recursos-pro",
      categoryTag: "unam-mx",
    },
    questions: [
      {
        id: "unam-1",
        topic: "Matemáticas UNAM",
        question:
          "¿Cuál es la derivada de la función f(x) = 4x³ - 5x² + 7x - 2?",
        options: [
          "12x² - 10x + 7",
          "12x² - 5x + 7",
          "4x² - 10x + 7",
          "12x³ - 10x² + 7",
        ],
        correctIndex: 0,
        explanation:
          "Aplicando la regla de la potencia d/dx(xⁿ) = n·xⁿ⁻¹: 4(3x²) - 5(2x) + 7(1) - 0 = 12x² - 10x + 7.",
        difficulty: "basica",
      },
      {
        id: "unam-2",
        topic: "Matemáticas UNAM",
        question:
          "¿Cuál es la distancia entre los puntos A(2, 3) y B(5, 7) en el plano cartesiano?",
        options: ["4", "5", "6", "7"],
        correctIndex: 1,
        explanation:
          "d = √[(5-2)² + (7-3)²] = √[3² + 4²] = √[9 + 16] = √25 = 5.",
        difficulty: "basica",
      },
      {
        id: "unam-3",
        topic: "Matemáticas UNAM",
        question:
          "¿Cuál es la ecuación de la circunferencia con centro en el origen (0,0) y radio r = 6?",
        options: [
          "x² + y² = 6",
          "x² + y² = 12",
          "x² + y² = 36",
          "x² - y² = 36",
        ],
        correctIndex: 2,
        explanation:
          "La forma canónica con centro en el origen es x² + y² = r². Con r = 6, r² = 36.",
        difficulty: "trampa",
      },
      {
        id: "unam-4",
        topic: "Español UNAM",
        question:
          "¿Cuál es la función predominante de la lengua en el enunciado: '¡Cierra la puerta ahora mismo!'?",
        options: [
          "Función referencial",
          "Función apelativa (o conativa)",
          "Función fática",
          "Función metalingüística",
        ],
        correctIndex: 1,
        explanation:
          "La función apelativa busca influir en la conducta del receptor mediante órdenes, ruegos o mandatos.",
        difficulty: "basica",
      },
      {
        id: "unam-5",
        topic: "Español UNAM",
        question:
          "Identifica la oración que contiene un sujeto tácito (morfológico):",
        options: [
          "Los estudiantes presentaron su examen temprano.",
          "Llegamos justo antes de que cerraran las puertas.",
          "El auditorio principal estaba completamente lleno.",
          "La profesora explicó el tema con claridad.",
        ],
        correctIndex: 1,
        explanation:
          "En 'Llegamos...' el sujeto ('Nosotros') no aparece escrito explícitamente, pero se identifica por la desinencia verbal.",
        difficulty: "media",
      },
      {
        id: "unam-6",
        topic: "Español UNAM",
        question:
          "¿Cuál de las siguientes palabras es ESDRÚJULA?",
        options: ["Canción", "Árbol", "Brújula", "Reloj"],
        correctIndex: 2,
        explanation:
          "'Brú-ju-la' lleva la sílaba tónica en la antepenúltima sílaba; todas las esdrújulas llevan tilde siempre.",
        difficulty: "basica",
      },
      {
        id: "unam-7",
        topic: "Historia de México",
        question:
          "¿Qué documento promulgó José María Morelos y Pavón en 1813 estableciendo la soberanía popular y la abolición de la esclavitud?",
        options: [
          "Plan de Iguala",
          "Sentimientos de la Nación",
          "Plan de San Luis",
          "Tratados de Córdoba",
        ],
        correctIndex: 1,
        explanation:
          "Morelos leyó 'Sentimientos de la Nación' ante el Congreso de Chilpancingo el 14 de septiembre de 1813.",
        difficulty: "basica",
      },
      {
        id: "unam-8",
        topic: "Historia de México",
        question:
          "¿Qué presidente decretó la Expropiación Petrolera en México el 18 de marzo de 1938?",
        options: [
          "Venustiano Carranza",
          "Álvaro Obregón",
          "Lázaro Cárdenas del Río",
          "Plutarco Elías Calles",
        ],
        correctIndex: 2,
        explanation:
          "Lázaro Cárdenas decretó la expropiación de la industria petrolera en 1938, dando origen a Pemex.",
        difficulty: "basica",
      },
      {
        id: "unam-9",
        topic: "Historia de México",
        question:
          "¿Qué plan político proclamó Francisco I. Madero en 1910 convocando al levantamiento armado contra Porfirio Díaz bajo el lema 'Sufragio efectivo, no reelección'?",
        options: [
          "Plan de Ayala",
          "Plan de San Luis",
          "Plan de Guadalupe",
          "Plan de Agua Prieta",
        ],
        correctIndex: 1,
        explanation:
          "El Plan de San Luis (5 de octubre de 1910) convocó al inicio de la Revolución Mexicana el 20 de noviembre de 1910.",
        difficulty: "trampa",
      },
    ],
  },
  {
    slug: "simulacro-examen-ipn-mexico",
    title: "Simulacro Examen de Admisión IPN México (Nivel Superior)",
    shortTitle: "Simulacro IPN",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "admision",
    authority: "IPN (Instituto Politécnico Nacional)",
    passingScorePercent: 75,
    officialQuestionCount: 140,
    officialDurationMinutes: 180,
    year: 2026,
    summary:
      "Prepárate para el examen de ingreso al IPN: Álgebra, Cálculo, Física, Química e Inglés técnico con reactivos clave explicados.",
    seoTitle: "Simulacro Examen IPN 2026 Gratis — 140 Preguntas Nivel Superior",
    seoDescription:
      "Practica reactivos tipo examen de admisión IPN 2026 gratis. Matemáticas, Física y Química con solución paso a paso.",
    officialTips: [
      "El examen de ingreso al IPN tiene 140 reactivos y dura 3 horas (se realiza en línea con supervisión).",
      "Matemáticas (36 reactivos) y Ciencias Experimentales tienen un peso enorme en Ingenierías y Ciencias Médico-Biológicas.",
      "Domina factorización, leyes de Newton, estequiometría y lectura técnica en inglés.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen de admisión del IPN?",
        answer:
          "El examen de Nivel Superior del IPN cuenta con 140 preguntas de opción múltiple en áreas como Matemáticas, Competencia Escrita, Competencia Lectora, Inglés, Historia y Ciencias Experimentales.",
      },
      {
        question: "¿El examen del IPN se presenta en línea?",
        answer:
          "Sí, el IPN aplica su examen de admisión de forma digital supervisada mediante su navegador seguro institucional.",
      },
    ],
    contextualOffer: {
      badge: "Ingreso IPN",
      title: "Formulario maestro de Matemáticas y Física para el IPN",
      description:
        "Fórmulas clave de álgebra, trigonometría, cinemática y electricidad en una hoja.",
      ctaLabel: "Ver guía IPN",
      ctaUrl: "#recursos-pro",
      categoryTag: "ipn-mx",
    },
    questions: [
      {
        id: "ipn-1",
        topic: "Álgebra y Trigonometría",
        question:
          "¿Cuál es el resultado de factorizar completamente la expresión x² - 9y²?",
        options: [
          "(x - 3y)²",
          "(x - 3y)(x + 3y)",
          "(x - 9y)(x + y)",
          "(x + 3y)²",
        ],
        correctIndex: 1,
        explanation:
          "Es una diferencia de cuadrados a² - b² = (a - b)(a + b), donde a = x y b = 3y.",
        difficulty: "basica",
      },
      {
        id: "ipn-2",
        topic: "Álgebra y Trigonometría",
        question: "¿Cuál es el valor exacto de sen(30°) + cos(60°)?",
        options: ["0.5", "1", "√3 / 2", "1.5"],
        correctIndex: 1,
        explanation:
          "sen(30°) = 1/2 y cos(60°) = 1/2. Su suma es 1/2 + 1/2 = 1.",
        difficulty: "basica",
      },
      {
        id: "ipn-3",
        topic: "Álgebra y Trigonometría",
        question: "Si log₂(x) = 5, ¿cuál es el valor de x?",
        options: ["10", "25", "32", "64"],
        correctIndex: 2,
        explanation:
          "Por definición de logaritmo: log₂(x) = 5 equivale a 2⁵ = x → x = 32.",
        difficulty: "trampa",
      },
      {
        id: "ipn-4",
        topic: "Física IPN",
        question:
          "Un cuerpo de 5 kg recibe una fuerza neta constante de 20 N. ¿Cuál es su aceleración según la Segunda Ley de Newton?",
        options: ["2 m/s²", "4 m/s²", "10 m/s²", "100 m/s²"],
        correctIndex: 1,
        explanation:
          "F = m · a → a = F / m = 20 N / 5 kg = 4 m/s².",
        difficulty: "basica",
      },
      {
        id: "ipn-5",
        topic: "Física IPN",
        question:
          "Dos resistencias de 6 Ω cada una se conectan en PARALELO. ¿Cuál es la resistencia equivalente del circuito?",
        options: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"],
        correctIndex: 2,
        explanation:
          "En paralelo: 1/Req = 1/6 + 1/6 = 2/6 = 1/3 → Req = 3 Ω.",
        difficulty: "trampa",
      },
      {
        id: "ipn-6",
        topic: "Física IPN",
        question:
          "Un automóvil parte del reposo con una aceleración constante de 3 m/s². ¿Qué velocidad alcanza después de 6 segundos?",
        options: ["9 m/s", "12 m/s", "18 m/s", "36 m/s"],
        correctIndex: 2,
        explanation:
          "vf = v0 + a·t = 0 + (3 m/s²)(6 s) = 18 m/s.",
        difficulty: "basica",
      },
      {
        id: "ipn-7",
        topic: "Química IPN",
        question:
          "¿Qué tipo de enlace químico se forma principalmente entre un metal (como el sodio, Na) y un no metal (como el cloro, Cl)?",
        options: [
          "Enlace covalente no polar",
          "Enlace iónico",
          "Enlace metálico",
          "Puente de hidrógeno",
        ],
        correctIndex: 1,
        explanation:
          "La gran diferencia de electronegatividad entre metal y no metal produce transferencia de electrones, formando un enlace iónico (NaCl).",
        difficulty: "basica",
      },
      {
        id: "ipn-8",
        topic: "Química IPN",
        question:
          "En la escala de pH (de 0 a 14), una solución con pH = 3 se clasifica como:",
        options: ["Neutra", "Ácida", "Básica (alcalina)", "Salina neutra"],
        correctIndex: 1,
        explanation:
          "Valores menores a 7 indican acidez; pH = 7 es neutro y mayor a 7 es básico/alcalino.",
        difficulty: "basica",
      },
      {
        id: "ipn-9",
        topic: "Química IPN",
        question:
          "¿Qué partícula subatómica determina el número atómico (Z) e identifica a un elemento químico en la tabla periódica?",
        options: ["Neutrón", "Protón", "Electrón de valencia", "Positrón"],
        correctIndex: 1,
        explanation:
          "El número atómico Z corresponde exactamente al número de protones en el núcleo del átomo.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "simulacro-saber-pro-colombia",
    title: "Simulacro Saber Pro (ECAES) Colombia — Competencias Genéricas",
    shortTitle: "Simulacro Saber Pro",
    countrySlug: "colombia",
    countryName: "Colombia",
    countryFlag: "🇨🇴",
    category: "admision",
    authority: "ICFES Colombia (Educación Superior)",
    passingScorePercent: 70,
    officialQuestionCount: 155,
    officialDurationMinutes: 260,
    year: 2026,
    summary:
      "Practica los módulos genéricos obligatorios de Saber Pro para universitarios en Colombia: Razonamiento Cuantitativo, Lectura Crítica y Competencias Ciudadanas.",
    seoTitle: "Simulacro Saber Pro (ECAES) Colombia 2026 Gratis — Competencias Genéricas",
    seoDescription:
      "Prepara tu examen Saber Pro (ECAES) en Colombia gratis. Practica Razonamiento Cuantitativo, Lectura Crítica y Ciudadanas con explicaciones.",
    officialTips: [
      "Saber Pro es requisito obligatorio de grado universitario en Colombia y evalúa 5 módulos genéricos: Lectura Crítica, Razonamiento Cuantitativo, Competencias Ciudadanas, Comunicación Escrita e Inglés.",
      "El puntaje global va de 0 a 300; superar 180–200 puntos te posiciona en percentiles destacados para becas y posgrados.",
      "Lee las gráficas y tablas con calma antes de hacer cálculos largos: muchas preguntas se resuelven por estimación lógica.",
    ],
    faqs: [
      {
        question: "¿Es obligatorio presentar el examen Saber Pro para graduarse en Colombia?",
        answer:
          "Sí, presentar el examen de Estado de Calidad de la Educación Superior (Saber Pro) es un requisito legal obligatorio para obtener el título profesional universitario en Colombia.",
      },
      {
        question: "¿Cuál es la escala de calificación del Saber Pro?",
        answer:
          "Cada módulo y el puntaje global se califican en una escala de 0 a 300 puntos (promedio nacional alrededor de 145–150).",
      },
    ],
    contextualOffer: {
      badge: "Universitarios Colombia",
      title: "Guía para obtener distinción Andrés Bello y becas de posgrado",
      description:
        "Estrategias por módulo genérico para ubicarte en el top 5% nacional.",
      ctaLabel: "Ver guía Saber Pro",
      ctaUrl: "#recursos-pro",
      categoryTag: "saberpro-co",
    },
    questions: [
      {
        id: "spro-1",
        topic: "Razonamiento Cuantitativo Pro",
        question:
          "Una empresa invierte $50 millones COP y sus ventas crecen 20% el primer año, pero caen 20% el segundo año respecto al primero. Al final del segundo año, el monto frente a los $50 millones iniciales es:",
        options: [
          "Exactamente igual ($50 millones)",
          "Menor ($48 millones)",
          "Mayor ($52 millones)",
          "Menor ($40 millones)",
        ],
        correctIndex: 1,
        explanation:
          "Año 1: 50 × 1.20 = 60M. Año 2: 60 × 0.80 = 48M. Subir un 20% y bajar un 20% siempre resulta en una pérdida neta del 4%.",
        difficulty: "trampa",
      },
      {
        id: "spro-2",
        topic: "Razonamiento Cuantitativo Pro",
        question:
          "Un proyecto requiere 120 horas-hombre. Si 4 desarrolladores trabajan 6 horas diarias al mismo ritmo, ¿en cuántos días completan el proyecto?",
        options: ["4 días", "5 días", "6 días", "8 días"],
        correctIndex: 1,
        explanation:
          "Capacidad diaria del equipo = 4 × 6 = 24 horas/día. Días = 120 / 24 = 5 días.",
        difficulty: "basica",
      },
      {
        id: "spro-3",
        topic: "Razonamiento Cuantitativo Pro",
        question:
          "En una encuesta a 200 usuarios, 130 usan Android, 90 usan iOS y 40 usan ambos sistemas. ¿Cuántos usuarios NO usan ninguno de los dos?",
        options: ["0", "20", "40", "60"],
        correctIndex: 1,
        explanation:
          "Por principio de inclusión-exclusión: |A ∪ I| = 130 + 90 - 40 = 180. Ninguno = 200 - 180 = 20.",
        difficulty: "trampa",
      },
      {
        id: "spro-4",
        topic: "Lectura Crítica Pro",
        question:
          "En un ensayo académico, ¿cuál es la diferencia principal entre una tesis y un argumento?",
        options: [
          "Son sinónimos exactos",
          "La tesis es la postura central que se defiende y los argumentos son las razones o evidencias que la sustentan",
          "La tesis siempre va al final y nunca tiene evidencia",
          "Los argumentos son opiniones sin datos",
        ],
        correctIndex: 1,
        explanation:
          "La tesis expresa la proposición principal del autor; los argumentos aportan el respaldo lógico o empírico.",
        difficulty: "basica",
      },
      {
        id: "spro-5",
        topic: "Lectura Crítica Pro",
        question:
          "Si un texto dice: 'El aumento de ciclorrutas redujo la congestión en un 14%, pero las ventas del comercio local no variaron', ¿qué conclusión es válida?",
        options: [
          "Las ciclorrutas quebraron al comercio local",
          "La medida mejoró la movilidad sin perjudicar los ingresos del comercio local",
          "La congestión aumentó un 14%",
          "Las ventas crecieron un 14%",
        ],
        correctIndex: 1,
        explanation:
          "El texto evidencia reducción de congestión acompañada de estabilidad (sin variación negativa) en las ventas locales.",
        difficulty: "basica",
      },
      {
        id: "spro-6",
        topic: "Lectura Crítica Pro",
        question:
          "Cuando un autor utiliza ironía en una columna de opinión, ¿cómo debe interpretarla el lector?",
        options: [
          "De forma estrictamente literal",
          "Infiriendo la intención contraria o crítica implícita según el contexto",
          "Ignorando el párrafo completo",
          "Asumiendo un error de imprenta",
        ],
        correctIndex: 1,
        explanation:
          "La ironía dice lo contrario de lo que se pretende comunicar para criticar o resaltar una contradicción.",
        difficulty: "basica",
      },
      {
        id: "spro-7",
        topic: "Competencias Ciudadanas Pro",
        question:
          "¿Qué mecanismo de participación ciudadana en Colombia permite a la ciudadanía presentar directamente un proyecto de ley o de ordenanza ante el Congreso o las Asambleas?",
        options: [
          "Revocatoria del mandato",
          "Iniciativa popular legislativa y normativa",
          "Acción de cumplimiento",
          "Consulta popular presidencial",
        ],
        correctIndex: 1,
        explanation:
          "La iniciativa popular legislativa permite a ciudadanos respaldados por firmas radicar proyectos ante corporaciones públicas.",
        difficulty: "media",
      },
      {
        id: "spro-8",
        topic: "Competencias Ciudadanas Pro",
        question:
          "¿Qué entidad en Colombia tiene la función constitucional de vigilar la gestión fiscal de los recursos públicos?",
        options: [
          "La Procuraduría General de la Nación",
          "La Contraloría General de la República",
          "La Defensoría del Pueblo",
          "La Registraduría Nacional",
        ],
        correctIndex: 1,
        explanation:
          "La Contraloría ejerce el control fiscal (dinero público); la Procuraduría ejerce el control disciplinario de servidores públicos.",
        difficulty: "trampa",
      },
      {
        id: "spro-9",
        topic: "Competencias Ciudadanas Pro",
        question:
          "¿Para qué sirve la Acción Popular en el ordenamiento jurídico colombiano?",
        options: [
          "Para proteger derechos e intereses colectivos (como el medio ambiente sano o el espacio público)",
          "Para solicitar una indemnización privada individual por incumplimiento de contrato",
          "Para elegir congresistas",
          "Para apelar una multa de tránsito",
        ],
        correctIndex: 0,
        explanation:
          "El artículo 88 de la Constitución establece las acciones populares para defender derechos colectivos.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "simulacro-admision-unmsm-peru",
    title: "Simulacro Examen de Admisión UNMSM San Marcos Perú (DECO)",
    shortTitle: "Simulacro UNMSM DECO",
    countrySlug: "peru",
    countryName: "Perú",
    countryFlag: "🇵🇪",
    category: "admision",
    authority: "OCA - UNMSM (Universidad Nacional Mayor de San Marcos)",
    passingScorePercent: 70,
    officialQuestionCount: 100,
    officialDurationMinutes: 180,
    year: 2026,
    summary:
      "Practica preguntas formato DECO (Destrezas Cognitivas) de la Universidad Nacional Mayor de San Marcos: Habilidad Lógico-Matemática, Habilidad Verbal y Cultura General.",
    seoTitle: "Simulacro Admisión UNMSM San Marcos 2026 Gratis — Formato DECO",
    seoDescription:
      "Entrena gratis con preguntas estilo DECO de la UNMSM San Marcos Perú. Habilidad Lógico-Matemática, Verbal y Conocimientos explicados.",
    officialTips: [
      "El examen de San Marcos evalúa Destrezas Cognitivas (DECO): 100 preguntas en 3 horas (30 de Habilidades y 70 de Conocimientos).",
      "Recuerda el sistema de puntuación: cada respuesta correcta suma +20 puntos y cada incorrecta resta -1.125 puntos.",
      "Practica lectura crítica de textos continuos y discontinuos (infografías) en Habilidad Verbal.",
    ],
    faqs: [
      {
        question: "¿Qué significa el formato DECO en el examen de San Marcos?",
        answer:
          "DECO significa Destrezas Cognitivas: prioriza el análisis, la comprensión de casos reales y el razonamiento en lugar de la simple memorización de datos.",
      },
      {
        question: "¿Las respuestas incorrectas restan puntos en la UNMSM?",
        answer:
          "Sí, en el examen de admisión de la UNMSM cada respuesta correcta vale 20 puntos, en blanco vale 0 y cada respuesta incorrecta descuenta 1.125 puntos.",
      },
    ],
    contextualOffer: {
      badge: "Admisión Perú",
      title: "Guía de puntajes mínimos por carrera en San Marcos",
      description:
        "Revisa los cortes históricos de Áreas A, B, C, D y E para planificar tu meta.",
      ctaLabel: "Ver guía UNMSM",
      ctaUrl: "#recursos-pro",
      categoryTag: "unmsm-pe",
    },
    questions: [
      {
        id: "unmsm-1",
        topic: "Habilidad Lógico-Matemática",
        question:
          "Si pasado mañana será miércoles, ¿qué día de la semana fue el ayer de anteayer?",
        options: ["Jueves", "Viernes", "Sábado", "Domingo"],
        correctIndex: 1,
        explanation:
          "Si pasado mañana (+2) es miércoles, hoy (0) es lunes. El ayer (-1) de anteayer (-2) es -3 días desde lunes: domingo (-1), sábado (-2), viernes (-3).",
        difficulty: "trampa",
      },
      {
        id: "unmsm-2",
        topic: "Habilidad Lógico-Matemática",
        question:
          "En una urna hay 5 fichas rojas, 4 azules y 3 verdes. ¿Cuántas fichas se deben extraer al azar como MÍNIMO para tener la certeza de haber sacado al menos una ficha de cada color?",
        options: ["3", "9", "10", "12"],
        correctIndex: 2,
        explanation:
          "En el peor caso salen primero todos los colores más abundantes: 5 rojas + 4 azules = 9, y la siguiente ficha (la 10.ª) garantiza obligatoriamente una verde.",
        difficulty: "trampa",
      },
      {
        id: "unmsm-3",
        topic: "Habilidad Lógico-Matemática",
        question:
          "Un reloj da 4 campanadas en 6 segundos. ¿En cuántos segundos dará 10 campanadas al mismo ritmo?",
        options: ["15 segundos", "18 segundos", "20 segundos", "16 segundos"],
        correctIndex: 1,
        explanation:
          "4 campanadas tienen 3 intervalos → cada intervalo dura 6/3 = 2 segundos. 10 campanadas tienen 9 intervalos → 9 × 2 = 18 segundos.",
        difficulty: "trampa",
      },
      {
        id: "unmsm-4",
        topic: "Habilidad Verbal",
        question:
          "Identifica el antónimo contextual de 'PERSPICAZ' en: 'Su análisis perspicaz detectó la falla antes que el resto'.",
        options: ["Agudo", "Torpe / obtuso", "Rápido", "Certero"],
        correctIndex: 1,
        explanation:
          "'Perspicaz' significa agudo o penetrante para comprender; su antónimo es obtuso o torpe.",
        difficulty: "basica",
      },
      {
        id: "unmsm-5",
        topic: "Habilidad Verbal",
        question:
          "Completa la analogía: 'BISTURÍ : CIRUJANO ::'",
        options: [
          "HOSPITAL : ENFERMERO",
          "PINCEL : PINTOR",
          "MADERA : CARPINTERO",
          "LIBRO : BIBLIOTECA",
        ],
        correctIndex: 1,
        explanation:
          "Relación de instrumento principal a profesional que lo utiliza (bisturí es a cirujano como pincel es a pintor).",
        difficulty: "basica",
      },
      {
        id: "unmsm-6",
        topic: "Habilidad Verbal",
        question:
          "¿Cuál es el término excluido del siguiente campo semántico? (A) Altruista, (B) Filántropo, (C) Generoso, (D) Mezquino.",
        options: ["Altruista", "Filántropo", "Generoso", "Mezquino"],
        correctIndex: 3,
        explanation:
          "Altruista, filántropo y generoso son sinónimos de desprendimiento; 'mezquino' es el antónimo y queda excluido.",
        difficulty: "basica",
      },
      {
        id: "unmsm-7",
        topic: "Historia y Economía del Perú",
        question:
          "¿Qué cultura preincaica del Perú destacó por sus acueductos subterráneos (puquios) y gigantescos geoglifos en la costa sur?",
        options: ["Chavín", "Nasca", "Mochica", "Tiahuanaco"],
        correctIndex: 1,
        explanation:
          "La cultura Nasca (Ica) desarrolló avanzados puquios hidráulicos y las célebres Líneas de Nasca.",
        difficulty: "basica",
      },
      {
        id: "unmsm-8",
        topic: "Historia y Economía del Perú",
        question:
          "En Economía, ¿qué organismo constitucional autónomo tiene como finalidad preservar la estabilidad monetaria en el Perú?",
        options: [
          "Ministerio de Economía y Finanzas (MEF)",
          "Banco Central de Reserva del Perú (BCRP)",
          "SUNAT",
          "INDECOPI",
        ],
        correctIndex: 1,
        explanation:
          "El artículo 84 de la Constitución del Perú asigna al BCRP la finalidad de preservar la estabilidad monetaria y controlar la inflación.",
        difficulty: "basica",
      },
      {
        id: "unmsm-9",
        topic: "Historia y Economía del Perú",
        question:
          "¿En qué año se proclamó la Independencia del Perú en Lima por el general José de San Martín?",
        options: ["1810", "1821", "1824", "1826"],
        correctIndex: 1,
        explanation:
          "José de San Martín proclamó la independencia del Perú el 28 de julio de 1821 (consolidada en 1824 en la Batalla de Ayacucho).",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-dele-a2-nacionalidad-espana",
    title: "Simulacro Examen DELE A2 (Nacionalidad Española — Instituto Cervantes)",
    shortTitle: "Examen DELE A2",
    countrySlug: "espana",
    countryName: "España",
    countryFlag: "🇪🇸",
    category: "ciudadania",
    authority: "Instituto Cervantes (DELE A2)",
    passingScorePercent: 60,
    officialQuestionCount: 25,
    officialDurationMinutes: 60,
    year: 2026,
    summary:
      "Practica la comprensión de lectura y estructuras cotidianas del examen oficial DELE A2 exigido para la nacionalidad española a ciudadanos de países no hispanohablantes.",
    seoTitle: "Simulacro Examen DELE A2 Nacionalidad Española 2026 — Gratis",
    seoDescription:
      "Prepara el examen oficial DELE A2 del Instituto Cervantes gratis. Practica comprensión lectora, vocabulario cotidiano y gramática nivel A2.",
    officialTips: [
      "El DELE A2 tiene 4 pruebas agrupadas en 2 bloques: Lectura + Escritura (mínimo 30/50) y Auditiva + Oral (mínimo 30/50).",
      "Si tienes nacionalidad de un país donde el español es lengua oficial, estás exento del DELE A2 (solo presentas el CCSE).",
      "Domina el uso de pretérito perfecto vs indefinido, anuncios cotidianos, horarios y correos informales.",
    ],
    faqs: [
      {
        question: "¿Qué nota se necesita para obtener el APTO en el DELE A2?",
        answer:
          "Debes alcanzar al menos 30 puntos sobre 50 en el Grupo 1 (Lectura y Escritura) y al menos 30 puntos sobre 50 en el Grupo 2 (Auditiva y Oral).",
      },
      {
        question: "¿Quién está obligado a aprobar el DELE A2 para la nacionalidad española?",
        answer:
          "Todas las personas solicitantes de nacionalidad española por residencia cuyo país de origen no tenga el español como idioma oficial.",
      },
    ],
    contextualOffer: {
      badge: "Instituto Cervantes",
      title: "Combina tu preparación DELE A2 + CCSE en 30 días",
      description:
        "Practica ambas pruebas oficiales necesarias para tu expediente de nacionalidad.",
      ctaLabel: "Ir al simulacro CCSE",
      ctaUrl: "/simulacros/nacionalidad-espanola-ccse",
      categoryTag: "dele-es",
    },
    questions: [
      {
        id: "dele-1",
        topic: "Comprensión de Avisos",
        question:
          "Un cartel en una farmacia dice: 'Abierto de lunes a viernes de 9:30 a 20:30 h. Sábados solo mañanas hasta las 14:00 h. Domingos cerrado'. ¿Cuándo puedes comprar medicinas?",
        options: [
          "El sábado a las 17:00 h",
          "El domingo por la mañana",
          "El sábado a las 11:30 h",
          "El lunes a las 21:00 h",
        ],
        correctIndex: 2,
        explanation:
          "Los sábados abre por la mañana hasta las 14:00 h, por lo que a las 11:30 h está abierta.",
        difficulty: "basica",
      },
      {
        id: "dele-2",
        topic: "Comprensión de Avisos",
        question:
          "En un anuncio de piso se lee: 'Se alquila habitación luminosa cerca del metro. 350 €/mes, gastos de agua e internet incluidos. Luz aparte'. ¿Qué gasto NO está incluido en los 350 €?",
        options: ["El agua", "Internet", "La electricidad (luz)", "El alquiler de la habitación"],
        correctIndex: 2,
        explanation:
          "'Luz aparte' indica que el consumo eléctrico se paga de forma adicional a la renta mensual.",
        difficulty: "basica",
      },
      {
        id: "dele-3",
        topic: "Comprensión de Avisos",
        question:
          "Un correo del centro de salud indica: 'Su cita con la doctora Ruiz se ha adelantado del jueves 14 al miércoles 13 a la misma hora'. ¿Qué debe hacer el paciente?",
        options: [
          "Ir el jueves 14",
          "Ir un día antes, el miércoles 13",
          "Cancelar la cita por teléfono",
          "Ir el viernes 15",
        ],
        correctIndex: 1,
        explanation:
          "'Adelantar una cita' significa moverla a una fecha anterior (del jueves 14 al miércoles 13).",
        difficulty: "trampa",
      },
      {
        id: "dele-4",
        topic: "Gramática Cotidiana A2",
        question:
          "Elige la opción correcta: 'El verano pasado nosotros _____ a Valencia en tren'.",
        options: ["vamos", "fuimos", "hemos ido", "íbamos a"],
        correctIndex: 1,
        explanation:
          "'El verano pasado' marca un tiempo pasado cerrado y terminado, por lo que corresponde pretérito indefinido ('fuimos').",
        difficulty: "basica",
      },
      {
        id: "dele-5",
        topic: "Gramática Cotidiana A2",
        question:
          "Completa correctamente: '¿A ti te _____ las películas de comedia?'",
        options: ["gusta", "gustan", "gustas", "gustamos"],
        correctIndex: 1,
        explanation:
          "El verbo 'gustar' concuerda con el sujeto ('las películas', plural), por eso es 'gustan'.",
        difficulty: "trampa",
      },
      {
        id: "dele-6",
        topic: "Gramática Cotidiana A2",
        question:
          "Completa la frase: 'Esta mañana todavía no _____ desayunado'.",
        options: ["he", "fui", "estoy", "hice"],
        correctIndex: 0,
        explanation:
          "'Esta mañana' pertenece a un periodo no terminado (hoy), por lo que en España se usa pretérito perfecto ('he desayunado').",
        difficulty: "media",
      },
      {
        id: "dele-7",
        topic: "Vocabulario y Situaciones",
        question:
          "Estás en un restaurante y quieres pagar con tarjeta. ¿Cuál es la frase más natural y educada?",
        options: [
          "Dame el dinero ahora.",
          "Perdone, ¿me trae la cuenta, por favor? ¿Puedo pagar con tarjeta?",
          "¿Dónde está la cocina del restaurante?",
          "Quiero comprar esta mesa.",
        ],
        correctIndex: 1,
        explanation:
          "Usar 'Perdone', 'por favor' y pedir 'la cuenta' es la fórmula estándar en España.",
        difficulty: "basica",
      },
      {
        id: "dele-8",
        topic: "Vocabulario y Situaciones",
        question:
          "¿Qué significa 'empadronarse' en España?",
        options: [
          "Sacar el carnet de conducir",
          "Inscribir tu domicilio habitual en el registro del Ayuntamiento de tu ciudad",
          "Abrir una cuenta bancaria",
          "Comprar un billete de tren",
        ],
        correctIndex: 1,
        explanation:
          "El padrón municipal acredita el domicilio de residencia ante el Ayuntamiento y es requisito clave para trámites y nacionalidad.",
        difficulty: "basica",
      },
      {
        id: "dele-9",
        topic: "Vocabulario y Situaciones",
        question:
          "Si un compañero dice 'Estoy resfriado y me duele la garganta', ¿qué respuesta es adecuada?",
        options: [
          "¡Enhorabuena por el ascenso!",
          "¡Vaya, qué pena! Descansa y mejórate pronto.",
          "¡Buen viaje!",
          "¡Feliz cumpleaños!",
        ],
        correctIndex: 1,
        explanation:
          "Expresar empatía ('¡Qué pena!') y desear pronta recuperación ('mejórate pronto') corresponde a situaciones de salud.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-naturalizacion-mexicana-sre",
    title: "Simulacro Examen de Historia y Cultura de México (Naturalización SRE)",
    shortTitle: "Naturalización México SRE",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "ciudadania",
    authority: "SRE (Secretaría de Relaciones Exteriores)",
    passingScorePercent: 80,
    officialQuestionCount: 10,
    officialDurationMinutes: 10,
    year: 2026,
    summary:
      "Practica el examen oficial de historia y cultura de México de la SRE para obtener la carta de naturalización mexicana: historia, geografía, gastronomía y cultura.",
    seoTitle: "Examen de Naturalización Mexicana SRE 2026 — Simulacro Gratis",
    seoDescription:
      "Prepárate gratis para el examen de historia y cultura de México de la SRE (10 preguntas, mínimo 8 correctas). Incluye guía de estudio 2026.",
    officialTips: [
      "El examen oficial de la SRE consta de 10 preguntas en 10 minutos y necesitas al menos 8 respuestas correctas (80%).",
      "Se basa en la guía bibliográfica oficial de la SRE ('Nueva historia mínima de México' y cultura general mexicana).",
      "Estudia pueblos prehispánicos, fechas patrias, estados y capitales, literatura y premios Nobel mexicanos.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas hay que acertar en el examen de naturalización mexicana?",
        answer:
          "El examen tiene 10 preguntas de opción múltiple en 10 minutos y necesitas responder correctamente al menos 8 (80%) para aprobar.",
      },
      {
        question: "¿Qué pasa si no apruebo el examen de la SRE en el primer intento?",
        answer:
          "Puedes volver a presentarlo en una segunda oportunidad pasados 10 días hábiles; si repruebas dos veces, debes esperar un año para iniciar nuevamente.",
      },
    ],
    contextualOffer: {
      badge: "Trámite SRE México",
      title: "Guía de documentos para Carta de Naturalización Mexicana",
      description:
        "Requisitos de residencia temporal/permanente, pagos y cita en la SRE.",
      ctaLabel: "Ver guía SRE",
      ctaUrl: "#recursos-pro",
      categoryTag: "sre-mx",
    },
    questions: [
      {
        id: "sre-1",
        topic: "Historia de México SRE",
        question:
          "¿En qué año se promulgó la Constitución Política de los Estados Unidos Mexicanos que rige actualmente?",
        options: ["1824", "1857", "1917", "1929"],
        correctIndex: 2,
        explanation:
          "La Constitución vigente fue promulgada el 5 de febrero de 1917 en Querétaro por Venustiano Carranza.",
        difficulty: "basica",
      },
      {
        id: "sre-2",
        topic: "Historia de México SRE",
        question:
          "¿Qué cultura mesoamericana fundó la gran ciudad de Tenochtitlan en 1325 sobre un islote del lago de Texcoco?",
        options: ["Olmeca", "Maya", "Mexica (azteca)", "Zapoteca"],
        correctIndex: 2,
        explanation:
          "Los mexicas fundaron México-Tenochtitlan en 1325 guiados por la señal del águila devorando una serpiente sobre un nopal.",
        difficulty: "basica",
      },
      {
        id: "sre-3",
        topic: "Historia de México SRE",
        question:
          "¿Qué batalla del 5 de mayo de 1862 enfrentó al ejército mexicano comandado por Ignacio Zaragoza contra el ejército francés?",
        options: [
          "Batalla de Chapultepec",
          "Batalla de Puebla",
          "Batalla de Celaya",
          "Batalla del Monte de las Cruces",
        ],
        correctIndex: 1,
        explanation:
          "El 5 de mayo de 1862 el Ejército de Oriente venció a las tropas francesas en la Batalla de Puebla.",
        difficulty: "basica",
      },
      {
        id: "sre-4",
        topic: "Geografía y Estados",
        question: "¿Cuántas entidades federativas integran la República Mexicana?",
        options: [
          "30 estados",
          "32 entidades federativas (31 estados y la Ciudad de México)",
          "33 estados",
          "28 estados y 2 territorios",
        ],
        correctIndex: 1,
        explanation:
          "México está integrado por 32 entidades federativas: 31 estados libres y soberanos y la Ciudad de México.",
        difficulty: "basica",
      },
      {
        id: "sre-5",
        topic: "Geografía y Estados",
        question: "¿Cuál es la montaña más alta de México?",
        options: [
          "Popocatépetl",
          "Iztaccíhuatl",
          "Pico de Orizaba (Citlaltépetl)",
          "Nevado de Toluca",
        ],
        correctIndex: 2,
        explanation:
          "El Citlaltépetl o Pico de Orizaba (5.636 m s. n. m.), entre Veracruz y Puebla, es la cumbre más alta de México.",
        difficulty: "trampa",
      },
      {
        id: "sre-6",
        topic: "Geografía y Estados",
        question: "¿Cuál es la capital del estado de Yucatán?",
        options: ["Cancún", "Mérida", "Campeche", "Villahermosa"],
        correctIndex: 1,
        explanation:
          "Mérida es la capital de Yucatán (Cancún está en Quintana Roo, cuya capital es Chetumal).",
        difficulty: "trampa",
      },
      {
        id: "sre-7",
        topic: "Cultura y Literatura",
        question:
          "¿Qué escritor mexicano ganó el Premio Nobel de Literatura en 1990, autor de 'El laberinto de la soledad'?",
        options: ["Juan Rulfo", "Carlos Fuentes", "Octavio Paz", "Alfonso Reyes"],
        correctIndex: 2,
        explanation:
          "Octavio Paz recibió el Premio Nobel de Literatura en 1990.",
        difficulty: "basica",
      },
      {
        id: "sre-8",
        topic: "Cultura y Literatura",
        question:
          "¿Quién escribió la novela mexicana 'Pedro Páramo', obra fundamental de la literatura latinoamericana?",
        options: ["Juan Rulfo", "Elena Poniatowska", "Rosario Castellanos", "Mariano Azuela"],
        correctIndex: 0,
        explanation:
          "Juan Rulfo publicó 'Pedro Páramo' en 1955 (y 'El llano en llamas' en 1953).",
        difficulty: "basica",
      },
      {
        id: "sre-9",
        topic: "Cultura y Literatura",
        question:
          "¿Qué científico mexicano recibió el Premio Nobel de Química en 1995 por sus investigaciones sobre la capa de ozono?",
        options: [
          "Guillermo González Camarena",
          "Mario Molina",
          "Rodolfo Neri Vela",
          "Luis Ernesto Miramontes",
        ],
        correctIndex: 1,
        explanation:
          "Mario Molina ganó el Premio Nobel de Química en 1995 por advertir el efecto de los CFC en la capa de ozono.",
        difficulty: "media",
      },
    ],
  },
  {
    slug: "certificacion-scrum-master-psm1",
    title: "Simulacro Certificación Scrum Master (PSM I — Scrum.org) en Español",
    shortTitle: "Scrum Master PSM I",
    countrySlug: "global",
    countryName: "Global / Remoto",
    countryFlag: "🌐",
    category: "certificaciones",
    authority: "Scrum.org (Guía de Scrum Oficial)",
    passingScorePercent: 85,
    officialQuestionCount: 80,
    officialDurationMinutes: 60,
    year: 2026,
    summary:
      "Prepara el examen oficial Professional Scrum Master I (PSM I): roles, eventos (Sprint, Daily, Review, Retrospective), artefactos y compromisos según la Guía de Scrum.",
    seoTitle: "Simulacro Scrum Master PSM I en Español 2026 — Gratis 85% Aprobación",
    seoDescription:
      "Practica preguntas reales estilo PSM I de Scrum.org en español gratis. Domina la Guía oficial de Scrum y alcanza el 85% exigido.",
    officialTips: [
      "El examen oficial PSM I tiene 80 preguntas en 60 minutos y exige un 85% de aciertos (68 correctas).",
      "Básate estrictamente en la Guía de Scrum oficial (no en prácticas personalizadas de tu empresa).",
      "Recuerda los 3 compromisos oficiales: Product Goal (Product Backlog), Sprint Goal (Sprint Backlog) y Definition of Done (Increment).",
    ],
    faqs: [
      {
        question: "¿Con qué porcentaje se aprueba la certificación PSM I de Scrum.org?",
        answer:
          "Necesitas obtener al menos un 85% de respuestas correctas (68 de 80 preguntas) en un tiempo máximo de 60 minutos.",
      },
      {
        question: "¿La certificación PSM I caduca o requiere renovación anual?",
        answer:
          "No, la certificación PSM I de Scrum.org es vitalicia y no requiere pagos anuales de renovación.",
      },
    ],
    contextualOffer: {
      badge: "Agilidad y Producto",
      title: "Resumen en 1 página de la Guía Oficial de Scrum",
      description:
        "Todos los timeboxes, responsabilidades y artefactos listos para repasar antes de tu examen.",
      ctaLabel: "Ver guía PSM I",
      ctaUrl: "#recursos-pro",
      categoryTag: "scrum-psm1",
    },
    questions: [
      {
        id: "psm-1",
        topic: "Roles y Responsabilidades",
        question:
          "Según la Guía de Scrum, ¿quién es el ÚNICO responsable de maximizar el valor del producto y gestionar el Product Backlog?",
        options: [
          "El Scrum Master",
          "El Product Owner",
          "Los Developers en conjunto",
          "El Project Manager",
        ],
        correctIndex: 1,
        explanation:
          "El Product Owner es una sola persona (no un comité) responsable de maximizar el valor y ordenar el Product Backlog.",
        difficulty: "basica",
      },
      {
        id: "psm-2",
        topic: "Roles y Responsabilidades",
        question:
          "¿Quién tiene la autoridad exclusiva para cancelar un Sprint antes de que termine su tiempo límite?",
        options: [
          "El Scrum Master",
          "El Product Owner (si el Objetivo del Sprint queda obsoleto)",
          "El equipo de Developers por votación",
          "Cualquier stakeholder",
        ],
        correctIndex: 1,
        explanation:
          "Solo el Product Owner tiene autoridad para cancelar un Sprint cuando el Sprint Goal deja de tener sentido.",
        difficulty: "trampa",
      },
      {
        id: "psm-3",
        topic: "Roles y Responsabilidades",
        question:
          "¿Cuál es el tamaño recomendado para un Scrum Team según la Guía de Scrum vigente?",
        options: [
          "Entre 15 y 20 personas",
          "10 personas o menos (suficientemente pequeño para ser ágil y grande para completar trabajo significativo)",
          "Exactamente 7 personas",
          "Sin límite máximo",
        ],
        correctIndex: 1,
        explanation:
          "La Guía de Scrum recomienda equipos pequeños de 10 o menos personas (incluyendo Scrum Master, Product Owner y Developers).",
        difficulty: "media",
      },
      {
        id: "psm-4",
        topic: "Eventos de Scrum",
        question:
          "¿Cuál es la duración máxima (timebox) de una Daily Scrum, sin importar la duración del Sprint?",
        options: ["10 minutos", "15 minutos", "30 minutos", "45 minutos"],
        correctIndex: 1,
        explanation:
          "La Daily Scrum es siempre un evento de máximo 15 minutos para los Developers, a la misma hora y lugar cada día laborable.",
        difficulty: "basica",
      },
      {
        id: "psm-5",
        topic: "Eventos de Scrum",
        question:
          "¿Cuál es el timebox máximo de una Sprint Retrospective para un Sprint de un mes?",
        options: ["1 hora", "3 horas", "4 horas", "8 horas"],
        correctIndex: 1,
        explanation:
          "Para un Sprint de 1 mes: Sprint Planning = 8h, Sprint Review = 4h, Sprint Retrospective = 3h.",
        difficulty: "trampa",
      },
      {
        id: "psm-6",
        topic: "Eventos de Scrum",
        question:
          "¿Qué ocurre inmediatamente después de que concluye un Sprint?",
        options: [
          "Se toma una semana de pruebas (Sprint 0 / Hardening Sprint)",
          "Comienza inmediatamente el siguiente Sprint",
          "El equipo espera aprobación del comité por 3 días",
          "Se pausa el desarrollo hasta lanzar a producción",
        ],
        correctIndex: 1,
        explanation:
          "Un nuevo Sprint comienza inmediatamente tras la conclusión del anterior; no existen pausas ni 'sprints de estabilización'.",
        difficulty: "basica",
      },
      {
        id: "psm-7",
        topic: "Artefactos y Compromisos",
        question:
          "¿Cuál es el compromiso asociado al artefacto 'Incremento' (Increment) en la Guía de Scrum?",
        options: [
          "Product Goal",
          "Sprint Goal",
          "Definition of Done (Definición de Terminado)",
          "Velocity Chart",
        ],
        correctIndex: 2,
        explanation:
          "Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done.",
        difficulty: "trampa",
      },
      {
        id: "psm-8",
        topic: "Artefactos y Compromisos",
        question:
          "¿Cuáles son los tres pilares del empirismo sobre los que se apoya Scrum?",
        options: [
          "Velocidad, Calidad y Costo",
          "Transparencia, Inspección y Adaptación",
          "Planificación, Ejecución y Control",
          "Coraje, Foco y Respeto",
        ],
        correctIndex: 1,
        explanation:
          "Los tres pilares empíricos son Transparencia, Inspección y Adaptación (Coraje, Foco, Compromiso, Respeto y Apertura son los 5 valores de Scrum).",
        difficulty: "basica",
      },
      {
        id: "psm-9",
        topic: "Artefactos y Compromisos",
        question:
          "¿Cuántos Incrementos se pueden crear y entregar dentro de un mismo Sprint?",
        options: [
          "Solo uno, al final de la Sprint Review",
          "Múltiples Incrementos utilizables pueden crearse y entregarse antes del fin del Sprint",
          "Ninguno hasta el último Sprint del trimestre",
          "Máximo dos por Sprint",
        ],
        correctIndex: 1,
        explanation:
          "Un Incremento nace en cuanto un elemento del Product Backlog cumple la Definition of Done, y puede liberarse en cualquier momento del Sprint.",
        difficulty: "media",
      },
    ],
  },
  {
    slug: "certificacion-google-analytics-ga4",
    title: "Simulacro Certificación Google Analytics 4 (GA4) en Español",
    shortTitle: "Certificación GA4",
    countrySlug: "global",
    countryName: "Global / Remoto",
    countryFlag: "🌐",
    category: "certificaciones",
    authority: "Google Skillshop (GA4 Certification)",
    passingScorePercent: 80,
    officialQuestionCount: 50,
    officialDurationMinutes: 75,
    year: 2026,
    summary:
      "Prepara el examen oficial de Certificación de Google Analytics 4 en Skillshop: eventos, eventos clave (conversiones), atribución basada en datos, audiencias y BigQuery.",
    seoTitle: "Simulacro Certificación Google Analytics 4 (GA4) Gratis 2026 — Skillshop",
    seoDescription:
      "Practica preguntas reales para aprobar el examen de Google Analytics 4 (GA4) en Skillshop con 80% o más. Explicaciones actualizadas 2026.",
    officialTips: [
      "El examen oficial en Google Skillshop es gratuito, tiene 50 preguntas en 75 minutos y exige al menos 80% de aciertos.",
      "GA4 funciona 100% basado en eventos (a diferencia de las sesiones/pageviews de Universal Analytics).",
      "Domina la diferencia entre flujos de datos (Web/iOS/Android), Medición Mejorada, Eventos Clave y Atribución Basada en Datos.",
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta el examen de certificación de Google Analytics 4?",
        answer:
          "El examen oficial en Google Skillshop es 100% gratuito y la certificación tiene validez de 12 meses.",
      },
      {
        question: "¿Con qué porcentaje se aprueba la certificación GA4?",
        answer:
          "Necesitas obtener un mínimo del 80% de respuestas correctas en 75 minutos.",
      },
    ],
    contextualOffer: {
      badge: "Marketing y Analítica",
      title: "Checklist de implementación GA4 + Google Tag Manager + Search Console",
      description:
        "Configura eventos clave, UTMs y embudos sin errores en tu sitio web o e-commerce.",
      ctaLabel: "Ver guía GA4",
      ctaUrl: "#recursos-pro",
      categoryTag: "ga4-cert",
    },
    questions: [
      {
        id: "ga4-1",
        topic: "Modelo de Eventos GA4",
        question:
          "¿Cuál es la unidad fundamental sobre la que se recopilan y estructuran todos los datos en Google Analytics 4?",
        options: [
          "Hits de tipo página vista exclusivamente",
          "Eventos (events) con parámetros asociados",
          "Cookies de terceros únicamente",
          "Tablas de objetivos fijos",
        ],
        correctIndex: 1,
        explanation:
          "En GA4 toda interacción (vista de página, clic, scroll, compra) se registra como un evento con parámetros personalizables.",
        difficulty: "basica",
      },
      {
        id: "ga4-2",
        topic: "Modelo de Eventos GA4",
        question:
          "¿Qué función de GA4 permite medir automáticamente desplazamientos (scrolls), clics salientes, búsquedas en el sitio y descargas de archivos SIN tocar el código?",
        options: [
          "Measurement Protocol",
          "Medición Mejorada (Enhanced Measurement)",
          "Data Import",
          "BigQuery Export",
        ],
        correctIndex: 1,
        explanation:
          "La Medición Mejorada se activa con un interruptor en el flujo de datos web para capturar eventos comunes automáticamente.",
        difficulty: "basica",
      },
      {
        id: "ga4-3",
        topic: "Modelo de Eventos GA4",
        question:
          "En GA4, ¿qué define una 'sesión con interacción' (engaged session)?",
        options: [
          "Cualquier visita que cargue la página principal",
          "Una sesión que dura más de 10 segundos, tiene un evento clave (conversión) o al menos 2 vistas de página/pantalla",
          "Solo sesiones que terminan en compra",
          "Sesiones que duran más de 5 minutos obligatoriamente",
        ],
        correctIndex: 1,
        explanation:
          "Una sesión con interacción cumple al menos uno de esos tres criterios (>10s, ≥1 evento clave o ≥2 vistas).",
        difficulty: "trampa",
      },
      {
        id: "ga4-4",
        topic: "Atribución y Eventos Clave",
        question:
          "¿Cuál es el modelo de atribución predeterminado para informes en Google Analytics 4?",
        options: [
          "Último clic únicamente",
          "Primer clic",
          "Atribución basada en datos (Data-Driven Attribution)",
          "Lineal",
        ],
        correctIndex: 2,
        explanation:
          "GA4 utiliza Data-Driven Attribution por defecto, repartiendo crédito entre puntos de contacto usando machine learning sobre los datos de tu propiedad.",
        difficulty: "trampa",
      },
      {
        id: "ga4-5",
        topic: "Atribución y Eventos Clave",
        question:
          "¿Qué parámetros UTM debes añadir a una URL de campaña para que GA4 clasifique correctamente el canal y origen del tráfico?",
        options: [
          "utm_id y utm_code únicamente",
          "utm_source, utm_medium y utm_campaign",
          "ga_ref y ga_channel",
          "seo_tag y click_id",
        ],
        correctIndex: 1,
        explanation:
          "utm_source (fuente), utm_medium (medio) y utm_campaign (campaña) son los parámetros estándar que alimentan las dimensiones de adquisición.",
        difficulty: "basica",
      },
      {
        id: "ga4-6",
        topic: "Atribución y Eventos Clave",
        question:
          "¿Cuál es la diferencia entre los informes de 'Adquisición de usuarios' y 'Adquisición de tráfico' en GA4?",
        options: [
          "Son idénticos",
          "'Adquisición de usuarios' muestra el origen de la PRIMERA visita del usuario; 'Adquisición de tráfico' muestra el origen de cada SESIÓN",
          "'Adquisición de tráfico' solo mide anuncios pagos",
          "'Adquisición de usuarios' solo mide apps móviles",
        ],
        correctIndex: 1,
        explanation:
          "User Acquisition usa dimensiones de alcance de usuario (First user source/medium); Traffic Acquisition usa alcance de sesión (Session source/medium).",
        difficulty: "trampa",
      },
      {
        id: "ga4-7",
        topic: "Integraciones y Exploraciones",
        question:
          "¿Qué integración nativa gratuita de GA4 permite exportar todos los eventos sin procesar (raw data) para consultarlos con SQL?",
        options: ["Google Slides", "BigQuery", "Google Forms", "Google Meet"],
        correctIndex: 1,
        explanation:
          "GA4 ofrece exportación nativa y gratuita (dentro de límites de cuota) a Google BigQuery para propiedades estándar.",
        difficulty: "basica",
      },
      {
        id: "ga4-8",
        topic: "Integraciones y Exploraciones",
        question:
          "¿Qué herramienta dentro de GA4 permite crear análisis avanzados de embudos personalizados (Funnel), exploración de rutas (Path) y superposición de segmentos?",
        options: [
          "Informes en Tiempo Real",
          "Explorar (Explorations)",
          "Administrar flujos",
          "Biblioteca de enlaces",
        ],
        correctIndex: 1,
        explanation:
          "La sección Explorar (Explorations) ofrece técnicas avanzadas como Forma libre, Embudo de conversión, Ruta y Cohorte.",
        difficulty: "basica",
      },
      {
        id: "ga4-9",
        topic: "Integraciones y Exploraciones",
        question:
          "Para crear audiencias de remarketing basadas en usuarios de tu web y usarlas en campañas de pago, ¿con qué plataforma debes vincular tu propiedad GA4?",
        options: ["Google Ads", "Google Docs", "Google Maps", "Google Classroom"],
        correctIndex: 0,
        explanation:
          "Al vincular GA4 con Google Ads puedes exportar eventos clave para pujas y compartir audiencias de remarketing.",
        difficulty: "basica",
      },
    ],
  },
];
