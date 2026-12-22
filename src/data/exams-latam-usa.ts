import type { ExamSpec } from "../lib/types";

export const EXAMS_LATAM_USA: ExamSpec[] = [
  {
    slug: "examen-manejo-dmv-texas-espanol",
    title: "Simulacro Examen de Manejo DPS Texas en Español (Licencia Clase C)",
    shortTitle: "Examen DPS Texas",
    countrySlug: "estados-unidos",
    countryName: "Estados Unidos",
    countryFlag: "🇺🇸",
    category: "conducir",
    authority: "Texas DPS (Department of Public Safety)",
    passingScorePercent: 70,
    officialQuestionCount: 30,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Practica el examen escrito del DPS de Texas en español: límites en zonas urbanas y autopistas, ley Move Over/Slow Down, distancias de estacionamiento y señales.",
    seoTitle: "Examen de Manejo Texas DPS en Español 2026 — Simulacro Gratis",
    seoDescription:
      "Prepárate gratis para el examen teórico de manejo en Texas (DPS Clase C) en español. 30 preguntas oficiales, explicación detallada y modo examen.",
    officialTips: [
      "El examen oficial del DPS de Texas tiene 30 preguntas y necesitas al menos 21 correctas (70%) para aprobar.",
      "Los mayores de 18 a 24 años deben completar el curso obligatorio de educación vial para adultos de 6 horas (ADE) y el programa Impact Texas Adult Drivers (ITAD).",
      "Repasa los límites de velocidad en zonas urbanas (30 mph), callejones (15 mph) y la ley Move Over.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen escrito de manejo en Texas?",
        answer:
          "El examen teórico del DPS de Texas consta de 30 preguntas de opción múltiple y requieres acertar al menos 21 (70%) para aprobar.",
      },
      {
        question: "¿Puedo tomar el examen de manejo en Texas en español?",
        answer:
          "Sí, el Departamento de Seguridad Pública de Texas (DPS) ofrece el examen de conocimientos escritos y el manual oficial completamente en español.",
      },
    ],
    contextualOffer: {
      badge: "Texas en Español",
      title: "Requisitos DPS Texas: curso 6 horas ADE + seguro mínimo",
      description:
        "Checklist actualizado para sacar tu licencia Clase C en Houston, Dallas, Austin o San Antonio.",
      ctaLabel: "Ver guía Texas",
      ctaUrl: "#recursos-pro",
      categoryTag: "seguros-us-tx",
    },
    questions: [
      {
        id: "tx-1",
        topic: "Límites y Autopistas",
        question:
          "En Texas, ¿cuál es el límite máximo de velocidad en un distrito urbano si no hay señal que indique otro límite?",
        options: ["20 mph", "25 mph", "30 mph", "35 mph"],
        correctIndex: 2,
        explanation:
          "Según el Manual del Conductor de Texas, el límite estándar en distritos urbanos es de 30 mph (y 15 mph en callejones).",
        difficulty: "basica",
      },
      {
        id: "tx-2",
        topic: "Límites y Autopistas",
        question:
          "Según la ley 'Move Over/Slow Down' de Texas, si no puedes cambiar de carril al pasar un vehículo de emergencia detenido, ¿cuánto debes reducir tu velocidad?",
        options: [
          "10 mph por debajo del límite",
          "20 mph por debajo del límite publicado",
          "Reducir solo 5 mph",
          "Detenerte por completo en el carril izquierdo",
        ],
        correctIndex: 1,
        explanation:
          "Si no es seguro cambiar al carril adyacente, debes reducir la velocidad a 20 mph por debajo del límite (o a 5 mph si el límite es 25 mph o menos).",
        difficulty: "trampa",
      },
      {
        id: "tx-3",
        topic: "Límites y Autopistas",
        question:
          "¿A qué distancia mínima antes de girar debes activar la señal direccional en Texas?",
        options: ["50 pies", "100 pies", "200 pies", "300 pies"],
        correctIndex: 1,
        explanation:
          "La ley de Texas exige señalizar al menos 100 pies antes de realizar un giro o cambio de dirección.",
        difficulty: "basica",
      },
      {
        id: "tx-4",
        topic: "Estacionamiento y Distancias",
        question:
          "¿A qué distancia máxima del borde de la acera (curb) debes estacionar en paralelo en Texas?",
        options: ["6 pulgadas", "12 pulgadas", "18 pulgadas", "24 pulgadas"],
        correctIndex: 2,
        explanation:
          "En Texas las ruedas derechas del vehículo deben quedar a no más de 18 pulgadas del borde de la acera.",
        difficulty: "trampa",
      },
      {
        id: "tx-5",
        topic: "Estacionamiento y Distancias",
        question:
          "¿A qué distancia mínima de una boca de incendios (fire hydrant) debes estacionar en Texas?",
        options: ["10 pies", "15 pies", "20 pies", "30 pies"],
        correctIndex: 1,
        explanation:
          "Está prohibido estacionar a menos de 15 pies de una boca de incendios y a menos de 20 pies de un paso peatonal en una intersección.",
        difficulty: "basica",
      },
      {
        id: "tx-6",
        topic: "Estacionamiento y Distancias",
        question:
          "¿Cuál es la distancia mínima que debes mantener detrás de un camión de bomberos que acude a una emergencia en Texas?",
        options: ["200 pies", "300 pies", "500 pies", "100 pies"],
        correctIndex: 2,
        explanation:
          "Debes mantenerte al menos a 500 pies detrás de cualquier vehículo de bomberos con sirena o luces de emergencia.",
        difficulty: "media",
      },
      {
        id: "tx-7",
        topic: "Seguridad y Alcohol",
        question:
          "Si te niegas a realizar una prueba de aliento o sangre solicitada por un oficial bajo sospecha de DWI en Texas (Ley de Consentimiento Implícito), ¿cuánto tiempo suspenden tu licencia la primera vez?",
        options: ["30 días", "90 días", "180 días", "2 años"],
        correctIndex: 2,
        explanation:
          "Rechazar la prueba química por primera vez en Texas conlleva una suspensión automática de la licencia por 180 días.",
        difficulty: "trampa",
      },
      {
        id: "tx-8",
        topic: "Seguridad y Alcohol",
        question:
          "¿Cuándo es obligatorio usar el cinturón de seguridad en un auto particular en Texas?",
        options: [
          "Solo el conductor",
          "Solo en los asientos delanteros",
          "El conductor y todos los pasajeros en asientos delanteros y traseros",
          "Solo menores de 18 años",
        ],
        correctIndex: 2,
        explanation:
          "La ley de Texas obliga a que todos los ocupantes del vehículo lleven cinturón de seguridad, sin importar si viajan adelante o atrás.",
        difficulty: "basica",
      },
      {
        id: "tx-9",
        topic: "Seguridad y Alcohol",
        question:
          "¿Hasta qué edad (o estatura) debe viajar un niño en asiento de seguridad o booster en Texas?",
        options: [
          "Menores de 5 años",
          "Menores de 8 años, a menos que midan más de 4 pies y 9 pulgadas (1.45 m)",
          "Menores de 6 años",
          "Menores de 10 años",
        ],
        correctIndex: 1,
        explanation:
          "En Texas todo niño menor de 8 años debe usar sistema de retención infantil adecuado, salvo que supere 4'9\" de estatura.",
        difficulty: "media",
      },
    ],
  },
  {
    slug: "examen-manejo-dmv-nueva-york-espanol",
    title: "Simulacro Examen de Manejo DMV Nueva York en Español (Permiso Clase D)",
    shortTitle: "Examen DMV Nueva York",
    countrySlug: "estados-unidos",
    countryName: "Estados Unidos",
    countryFlag: "🇺🇸",
    category: "conducir",
    authority: "NYSDMV (New York State DMV)",
    passingScorePercent: 70,
    officialQuestionCount: 20,
    officialDurationMinutes: 30,
    year: 2026,
    summary:
      "Practica el examen de permiso de aprendiz del DMV de Nueva York en español: señales obligatorias, giros en NYC, límites de velocidad y regla de puntos.",
    seoTitle: "Examen DMV Nueva York en Español 2026 — Simulacro Permiso Clase D Gratis",
    seoDescription:
      "Practica gratis el examen escrito del DMV de Nueva York en español (20 preguntas). Incluye preguntas sobre señales obligatorias y reglas de NYC.",
    officialTips: [
      "El examen oficial de Nueva York tiene 20 preguntas: debes acertar al menos 14 en total (70%) Y al menos 2 de las 4 preguntas de señales de tránsito.",
      "Recuerda que en la ciudad de Nueva York (NYC) está prohibido girar a la derecha con luz roja salvo señal expresa que lo permita.",
      "El límite general en la ciudad de Nueva York es 25 mph salvo señal contraria.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas necesito acertar en el examen del DMV de Nueva York?",
        answer:
          "Debes responder correctamente al menos 14 de las 20 preguntas totales (70%) e incluir obligatoriamente al menos 2 aciertos en las 4 preguntas sobre señales viales.",
      },
      {
        question: "¿Se puede girar a la derecha en rojo en la ciudad de Nueva York (NYC)?",
        answer:
          "No. A diferencia del resto del estado de Nueva York, en los cinco condados de NYC el giro a la derecha en luz roja está prohibido salvo que una señal lo autorice expresamente.",
      },
    ],
    contextualOffer: {
      badge: "Nueva York en Español",
      title: "Guía del curso de 5 horas pre-licencia en Nueva York",
      description:
        "Pasos exactos desde tu Learner Permit hasta tu examen práctico (Road Test) en NY.",
      ctaLabel: "Ver guía NY DMV",
      ctaUrl: "#recursos-pro",
      categoryTag: "cursos-us-ny",
    },
    questions: [
      {
        id: "ny-1",
        topic: "Reglas de NYC y Velocidades",
        question:
          "En la ciudad de Nueva York (NYC), ¿está permitido girar a la derecha con semáforo en rojo después de hacer alto total?",
        options: [
          "Sí, en cualquier intersección",
          "No, está prohibido en NYC a menos que exista una señal que lo permita expresamente",
          "Sí, únicamente entre medianoche y 6 a.m.",
          "Sí, si no hay peatones cruzando",
        ],
        correctIndex: 1,
        explanation:
          "En los cinco distritos de NYC está prohibido girar a la derecha en rojo salvo señal expresa (en el resto del estado sí se permite tras alto total si no hay señal que lo prohíba).",
        difficulty: "trampa",
      },
      {
        id: "ny-2",
        topic: "Reglas de NYC y Velocidades",
        question:
          "¿Cuál es el límite de velocidad predeterminado dentro de la ciudad de Nueva York (NYC) cuando no hay señal publicada?",
        options: ["20 mph", "25 mph", "30 mph", "35 mph"],
        correctIndex: 1,
        explanation:
          "El límite de velocidad estándar en las calles de la ciudad de Nueva York es de 25 mph (55 mph en carreteras estatales sin señal).",
        difficulty: "basica",
      },
      {
        id: "ny-3",
        topic: "Reglas de NYC y Velocidades",
        question:
          "Si un autobús escolar se detiene con sus luces rojas parpadeando en una autopista DIVIDIDA en el estado de Nueva York, ¿debes detenerte aunque vayas en sentido contrario?",
        options: [
          "No, solo si vas en el mismo sentido",
          "Sí, en Nueva York debes detenerte en AMBOS sentidos incluso en carreteras divididas",
          "Solo si hay niños visibles",
          "Solo reducir a 15 mph",
        ],
        correctIndex: 1,
        explanation:
          "A diferencia de otros estados, la ley de Nueva York exige detenerse ante un autobús escolar con luces rojas desde cualquier dirección, incluso en vías divididas.",
        difficulty: "trampa",
      },
      {
        id: "ny-4",
        topic: "Señales de Tránsito",
        question:
          "¿Qué indica una señal triangular roja y blanca apuntando hacia abajo?",
        options: ["Alto (STOP)", "Ceda el paso (YIELD)", "Zona de obras", "No entrar"],
        correctIndex: 1,
        explanation:
          "El triángulo invertido rojo y blanco es exclusivo para la señal de CEDA EL PASO (YIELD).",
        difficulty: "basica",
      },
      {
        id: "ny-5",
        topic: "Señales de Tránsito",
        question:
          "¿De qué color son las señales de advertencia en zonas de construcción o mantenimiento vial en Nueva York?",
        options: ["Amarillo", "Naranja con letras o símbolos negros", "Azul", "Verde"],
        correctIndex: 1,
        explanation:
          "El color naranja identifica siempre zonas de trabajo, obras o desvíos temporales.",
        difficulty: "basica",
      },
      {
        id: "ny-6",
        topic: "Señales de Tránsito",
        question:
          "¿Qué indica una señal circular amarilla con una gran 'X' negra y las letras 'R R'?",
        options: [
          "Estación de descanso más adelante",
          "Cruce de ferrocarril más adelante",
          "Carretera sin salida",
          "Cruce de animales",
        ],
        correctIndex: 1,
        explanation:
          "La señal circular amarilla con 'X' y 'RR' advierte con anticipación la proximidad de un cruce ferroviario.",
        difficulty: "basica",
      },
      {
        id: "ny-7",
        topic: "Alcohol y Puntos",
        question:
          "En el estado de Nueva York, ¿con cuántos puntos acumulados en 18 meses se puede suspender tu licencia de conducir?",
        options: ["6 puntos", "8 puntos", "11 puntos", "15 puntos"],
        correctIndex: 2,
        explanation:
          "Acumular 11 puntos en un periodo de 18 meses conlleva la suspensión de la licencia en el estado de Nueva York.",
        difficulty: "media",
      },
      {
        id: "ny-8",
        topic: "Alcohol y Puntos",
        question:
          "¿A partir de qué nivel de BAC se considera DWI (Driving While Intoxicated) para un conductor de 21 años o más en Nueva York?",
        options: ["0.05%", "0.08%", "0.10%", "0.02%"],
        correctIndex: 1,
        explanation:
          "0.08% BAC o superior es DWI; entre 0.05% y 0.07% ya constituye DWAI (Driving While Ability Impaired).",
        difficulty: "media",
      },
      {
        id: "ny-9",
        topic: "Alcohol y Puntos",
        question:
          "¿Qué distancia mínima antes de un giro debes activar la direccional en Nueva York?",
        options: ["50 pies", "100 pies", "150 pies", "250 pies"],
        correctIndex: 1,
        explanation:
          "Debes señalizar al menos 100 pies antes de girar o cambiar de carril.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-manejo-dmv-illinois-espanol",
    title: "Simulacro Examen de Manejo Illinois (Secretaría de Estado) en Español",
    shortTitle: "Examen DMV Illinois",
    countrySlug: "estados-unidos",
    countryName: "Estados Unidos",
    countryFlag: "🇺🇸",
    category: "conducir",
    authority: "Illinois Secretary of State (Rules of the Road)",
    passingScorePercent: 80,
    officialQuestionCount: 35,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Practica el examen de reglas de tránsito de Illinois en español (Chicago y todo el estado): señales, zonas escolares, derecho de paso y clima invernal.",
    seoTitle: "Examen de Manejo Illinois en Español 2026 — Simulacro Gratis",
    seoDescription:
      "Practica las preguntas oficiales del manual Rules of the Road de Illinois en español gratis. Prepárate para tu licencia en Chicago y todo Illinois.",
    officialTips: [
      "El examen escrito de Illinois incluye 15 preguntas de identificación de señales y 20 preguntas de opción múltiple/verdadero-falso (necesitas 80% para aprobar).",
      "En zonas escolares el límite es 20 mph en días escolares cuando hay niños presentes.",
      "Recuerda la Ley de Scott (Move Over) para vehículos de emergencia y vehículos averiados.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen de manejo en Illinois?",
        answer:
          "El examen teórico estándar consta de 35 preguntas (15 de señales y 20 de reglas de circulación) y necesitas al menos 28 aciertos (80%).",
      },
      {
        question: "¿Cuál es el límite de velocidad en zonas escolares en Illinois?",
        answer:
          "El límite en zonas escolares es de 20 mph en días de clases cuando hay niños presentes y las señales están activas.",
      },
    ],
    contextualOffer: {
      badge: "Illinois en Español",
      title: "Requisitos para licencia estándar en Illinois (Chicago)",
      description:
        "Documentación, citas en oficinas del Secretario de Estado y seguro obligatorio.",
      ctaLabel: "Ver guía Illinois",
      ctaUrl: "#recursos-pro",
      categoryTag: "tramites-us-il",
    },
    questions: [
      {
        id: "il-1",
        topic: "Velocidades y Zonas Escolares",
        question:
          "En Illinois, ¿cuál es el límite de velocidad en zonas escolares en días de clase cuando hay niños presentes?",
        options: ["15 mph", "20 mph", "25 mph", "30 mph"],
        correctIndex: 1,
        explanation:
          "En Illinois el límite máximo en zonas escolares es de 20 mph durante horarios escolares con presencia de estudiantes.",
        difficulty: "basica",
      },
      {
        id: "il-2",
        topic: "Velocidades y Zonas Escolares",
        question:
          "¿Cuál es el límite máximo de velocidad estándar en áreas urbanas de Illinois si no hay señal diferente?",
        options: ["25 mph", "30 mph", "35 mph", "40 mph"],
        correctIndex: 1,
        explanation:
          "En áreas urbanas de Illinois el límite general es de 30 mph y en callejones de 15 mph.",
        difficulty: "basica",
      },
      {
        id: "il-3",
        topic: "Velocidades y Zonas Escolares",
        question:
          "¿Cuándo debes encender obligatoriamente los faros delanteros además de la noche en Illinois?",
        options: [
          "Solo si hay nieve",
          "Siempre que las condiciones climáticas obliguen a usar los limpiaparabrisas",
          "Solo en autopistas de peaje",
          "Solo cuando la temperatura baje de 0 °C",
        ],
        correctIndex: 1,
        explanation:
          "La ley de Illinois exige encender las luces delanteras cada vez que debas usar los limpiaparabrisas por lluvia, nieve o niebla.",
        difficulty: "trampa",
      },
      {
        id: "il-4",
        topic: "Derecho de Paso",
        question:
          "En un cruce de cuatro altos (4-way stop) en Illinois, si dos vehículos llegan exactamente al mismo tiempo, ¿quién pasa primero?",
        options: [
          "El vehículo de la izquierda",
          "El vehículo de la derecha",
          "El vehículo más pesado",
          "El que gira a la izquierda",
        ],
        correctIndex: 1,
        explanation:
          "Cuando dos autos llegan simultáneamente a una intersección de 4 altos, el conductor de la izquierda debe ceder el paso al de la derecha.",
        difficulty: "basica",
      },
      {
        id: "il-5",
        topic: "Derecho de Paso",
        question:
          "¿Qué exige la Ley de Scott (Scott's Law) en Illinois al aproximarse a un vehículo de emergencia detenido con luces intermitentes?",
        options: [
          "Mantener velocidad y tocar claxon",
          "Reducir velocidad, cambiar de carril si es seguro y pasar con extrema precaución",
          "Acelerar para despejar la zona rápido",
          "Solo aplica a ambulancias",
        ],
        correctIndex: 1,
        explanation:
          "La Ley de Scott protege a policías, bomberos, grúas y vehículos estacionados con luces de emergencia, exigiendo cambiar de carril y reducir velocidad.",
        difficulty: "media",
      },
      {
        id: "il-6",
        topic: "Derecho de Paso",
        question:
          "¿A qué distancia mínima antes de girar debes activar la señal direccional en un distrito comercial o residencial de Illinois?",
        options: ["50 pies", "100 pies", "200 pies", "300 pies"],
        correctIndex: 1,
        explanation:
          "En zonas urbanas/residenciales se exige señalizar al menos 100 pies antes; en zonas rurales o carreteras abiertas, al menos 200 pies antes.",
        difficulty: "trampa",
      },
      {
        id: "il-7",
        topic: "Seguridad y Clima",
        question:
          "Si tu vehículo comienza a patinar (derrapar) sobre hielo o pavimento mojado, ¿qué debes hacer primero?",
        options: [
          "Pisar el freno a fondo inmediatamente",
          "Soltar el acelerador y girar suavemente el volante en la dirección hacia donde quieres que vaya la parte delantera",
          "Acelerar para recuperar tracción",
          "Apagar el motor",
        ],
        correctIndex: 1,
        explanation:
          "Nunca frenes bruscamente al derrapar; suelta el acelerador y dirige el volante suavemente hacia la dirección deseada.",
        difficulty: "media",
      },
      {
        id: "il-8",
        topic: "Seguridad y Clima",
        question:
          "¿Qué distancia mínima debes dejar al pasar a un ciclista en Illinois?",
        options: ["1 pie", "2 pies", "3 pies", "6 pies"],
        correctIndex: 2,
        explanation:
          "La ley de Illinois establece un espacio lateral mínimo de 3 pies al rebasar ciclistas.",
        difficulty: "basica",
      },
      {
        id: "il-9",
        topic: "Seguridad y Clima",
        question:
          "¿Está permitido usar el teléfono celular sosteniéndolo con la mano mientras conduces en Illinois?",
        options: [
          "Sí, si solo lees mensajes en semáforos",
          "No, Illinois prohíbe el uso manual del celular al conducir (solo manos libres para mayores de 19 años)",
          "Sí, fuera de Chicago",
          "Sí, a menos de 30 mph",
        ],
        correctIndex: 1,
        explanation:
          "En todo Illinois está prohibido sostener el celular o enviar textos mientras conduces.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conducir-ecuador-ant",
    title: "Simulacro Examen Teórico ANT Ecuador (Licencia Tipo B)",
    shortTitle: "Examen ANT Ecuador",
    countrySlug: "ecuador",
    countryName: "Ecuador",
    countryFlag: "🇪🇨",
    category: "conducir",
    authority: "ANT (Agencia Nacional de Tránsito)",
    passingScorePercent: 80,
    officialQuestionCount: 20,
    officialDurationMinutes: 30,
    year: 2026,
    summary:
      "Practica el banco oficial de preguntas de la ANT Ecuador para licencia no profesional Tipo B: límites de velocidad, COIP, puntos y señales.",
    seoTitle: "Simulacro Examen ANT Ecuador 2026 — Licencia Tipo B Gratis",
    seoDescription:
      "Estudia el simulador oficial de preguntas de la ANT Ecuador Tipo B gratis. Consigue mínimo 16/20 aciertos con explicaciones del reglamento.",
    officialTips: [
      "El examen oficial de la ANT consta de 20 preguntas y necesitas mínimo 16 puntos sobre 20 (80%) para aprobar.",
      "Domina los límites máximos y rangos moderados en zona urbana (50 km/h), perimetral (90 km/h) y rectas en carretera (100 km/h) para livianos.",
      "Repasa el sistema de 30 puntos de la licencia y las sanciones por alcohol del COIP.",
    ],
    faqs: [
      {
        question: "¿Con cuántos puntos se aprueba el examen teórico de la ANT en Ecuador?",
        answer:
          "El examen consta de 20 preguntas y se aprueba obteniendo al menos 16 puntos sobre 20 (80%).",
      },
      {
        question: "¿Cuántos puntos iniciales tiene una licencia de conducir en Ecuador?",
        answer:
          "Toda licencia de conducir en Ecuador se otorga inicialmente con 30 puntos y tiene una vigencia de 5 años.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado Ecuador",
      title: "Guía de turnos ANT y renovación de licencia Tipo B",
      description:
        "Requisitos actualizados de examen psicosensométrico y pago de especie en Ecuador.",
      ctaLabel: "Ver guía ANT",
      ctaUrl: "#recursos-pro",
      categoryTag: "ant-ec",
    },
    questions: [
      {
        id: "ec-1",
        topic: "Velocidades ANT",
        question:
          "En Ecuador, ¿cuál es el límite máximo de velocidad para vehículos livianos en zonas URBANAS?",
        options: ["40 km/h", "50 km/h", "60 km/h", "70 km/h"],
        correctIndex: 1,
        explanation:
          "El Reglamento a la Ley de Tránsito fija 50 km/h en zona urbana (rango moderado: 50 a 60 km/h) para vehículos livianos.",
        difficulty: "basica",
      },
      {
        id: "ec-2",
        topic: "Velocidades ANT",
        question:
          "¿Cuál es el límite máximo de velocidad para vehículos livianos en vías PERIMETRALES en Ecuador?",
        options: ["70 km/h", "80 km/h", "90 km/h", "100 km/h"],
        correctIndex: 2,
        explanation:
          "En vías perimetrales el límite máximo para autos livianos es de 90 km/h (y 100 km/h en rectas de carretera).",
        difficulty: "media",
      },
      {
        id: "ec-3",
        topic: "Velocidades ANT",
        question:
          "¿Cuál es el límite máximo de velocidad para vehículos livianos en CURVAS de carretera en Ecuador?",
        options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
        correctIndex: 1,
        explanation:
          "En curvas de carretera el límite máximo reglamentario para vehículos livianos es de 60 km/h.",
        difficulty: "trampa",
      },
      {
        id: "ec-4",
        topic: "Puntos y COIP",
        question:
          "¿Con cuántos puntos iniciales se otorga una licencia de conducir en Ecuador?",
        options: ["20 puntos", "25 puntos", "30 puntos", "50 puntos"],
        correctIndex: 2,
        explanation:
          "Las licencias en Ecuador se emiten con 30 puntos y una vigencia de 5 años.",
        difficulty: "basica",
      },
      {
        id: "ec-5",
        topic: "Puntos y COIP",
        question:
          "En Ecuador, ¿a partir de qué nivel de alcohol por litro de sangre se sanciona a un conductor de vehículo particular (licencia Tipo B)?",
        options: ["0.1 g/l", "0.3 g/l", "0.5 g/l", "0.8 g/l"],
        correctIndex: 1,
        explanation:
          "El COIP sanciona a conductores particulares desde 0.3 gramos de alcohol por litro de sangre (para profesionales el límite es 0.1 g/l).",
        difficulty: "trampa",
      },
      {
        id: "ec-6",
        topic: "Puntos y COIP",
        question:
          "¿Qué ocurre si un conductor pierde todos los 30 puntos de su licencia por primera vez en Ecuador?",
        options: [
          "Se suspende por 60 días y debe realizar un curso de recuperación de puntos",
          "Pierde la licencia de por vida inmediatamente",
          "Solo paga una multa sin suspensión",
          "Se renueva automáticamente al año",
        ],
        correctIndex: 0,
        explanation:
          "La primera pérdida total de puntos conlleva suspensión por 60 días y curso obligatorio en una escuela autorizada para recuperar 15 puntos.",
        difficulty: "media",
      },
      {
        id: "ec-7",
        topic: "Señalización Vial",
        question:
          "¿Qué indican las líneas amarillas continuas pintadas en el centro de la calzada en Ecuador?",
        options: [
          "Separación de carriles del mismo sentido",
          "Separación de sentidos opuestos con prohibición de adelantar",
          "Zona de estacionamiento permitido",
          "Carril exclusivo de buses",
        ],
        correctIndex: 1,
        explanation:
          "Las líneas amarillas separan flujos de tráfico en sentidos contrarios; cuando son continuas prohíben rebasar.",
        difficulty: "basica",
      },
      {
        id: "ec-8",
        topic: "Señalización Vial",
        question:
          "¿Quién tiene prioridad de paso en un redondel (rotonda) en Ecuador?",
        options: [
          "Quien ingresa por la derecha",
          "El vehículo que ya circula dentro del redondel",
          "Los camiones pesados",
          "Quien toque la bocina primero",
        ],
        correctIndex: 1,
        explanation:
          "Siempre tiene preferencia el vehículo que ya se encuentra circulando dentro del redondel.",
        difficulty: "basica",
      },
      {
        id: "ec-9",
        topic: "Señalización Vial",
        question:
          "¿Para qué sirve la señal vertical de forma triangular con vértice hacia abajo y borde rojo?",
        options: ["Pare", "Ceda el paso", "No estacionar", "Zona escolar"],
        correctIndex: 1,
        explanation:
          "El triángulo invertido rojo indica 'Ceda el paso' a los vehículos de la vía prioritaria.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conducir-costa-rica-cosevi",
    title: "Simulacro Examen Teórico de Manejo Costa Rica (COSEVI / Educación Vial)",
    shortTitle: "Examen COSEVI Costa Rica",
    countrySlug: "costa-rica",
    countryName: "Costa Rica",
    countryFlag: "🇨🇷",
    category: "conducir",
    authority: "COSEVI / MOPT Costa Rica",
    passingScorePercent: 70,
    officialQuestionCount: 40,
    officialDurationMinutes: 50,
    year: 2026,
    summary:
      "Practica el Manual del Conductor de Costa Rica (Ley 9078): conducción eficiente, rotondas, límites de velocidad, señales horizontales y seguridad pasiva.",
    seoTitle: "Examen Teórico de Manejo Costa Rica COSEVI 2026 — Simulacro Gratis",
    seoDescription:
      "Practica gratis el examen teórico de educación vial de Costa Rica (COSEVI). 40 preguntas estilo Manual del Conductor con explicación.",
    officialTips: [
      "El examen teórico del COSEVI tiene 40 preguntas y se aprueba con una nota mínima de 70 (28 aciertos).",
      "El Manual del Conductor de Costa Rica incluye muchas preguntas sobre conducción técnica, económica y eficiente (fuerzas que intervienen en el desplazamiento).",
      "Estudia las reglas exactas de carriles en rotondas y la Ley de Tránsito 9078.",
    ],
    faqs: [
      {
        question: "¿Con qué nota se aprueba la prueba teórica de manejo en Costa Rica?",
        answer:
          "La prueba teórica consta de 40 preguntas de selección única y requieres obtener al menos un 70% (28 respuestas correctas).",
      },
      {
        question: "¿Qué tema suele causar más fallos en el examen del COSEVI?",
        answer:
          "Las preguntas sobre rotondas, señalamiento horizontal (captaluces/ojos de gato) y conceptos de conducción eficiente del Manual del Conductor.",
      },
    ],
    contextualOffer: {
      badge: "Costa Rica COSEVI",
      title: "Guía de citas en Educación Vial y prueba práctica",
      description:
        "Requisitos de dictamen médico digital, matrícula teórica y circuito práctico.",
      ctaLabel: "Ver guía COSEVI",
      ctaUrl: "#recursos-pro",
      categoryTag: "cosevi-cr",
    },
    questions: [
      {
        id: "cr-1",
        topic: "Manual del Conductor y Ley 9078",
        question:
          "En Costa Rica, ¿cuál es el límite máximo de velocidad en zonas escolares o frente a hospitales cuando hay presencia de personas?",
        options: ["20 km/h", "25 km/h", "30 km/h", "40 km/h"],
        correctIndex: 1,
        explanation:
          "La Ley de Tránsito 9078 de Costa Rica establece un límite máximo de 25 km/h frente a centros educativos, hospitales y clínicas.",
        difficulty: "trampa",
      },
      {
        id: "cr-2",
        topic: "Manual del Conductor y Ley 9078",
        question:
          "¿Cuál es la velocidad máxima en zona urbana en Costa Rica si no existe señalamiento específico?",
        options: ["35 km/h", "40 km/h", "50 km/h", "60 km/h"],
        correctIndex: 1,
        explanation:
          "En Costa Rica el límite en zona urbana sin señalización específica es de 40 km/h (60 km/h en zona no urbana sin señal y hasta 80–100 km/h en autopistas señalizadas).",
        difficulty: "trampa",
      },
      {
        id: "cr-3",
        topic: "Manual del Conductor y Ley 9078",
        question:
          "¿Cuáles son los tres elementos que conforman la trilogía vial según el Manual del Conductor de Costa Rica?",
        options: [
          "Motor, frenos y llantas",
          "Factor humano, factor vehicular y factor ambiental/vía",
          "Semáforo, policía y peatón",
          "Licencia, marcha y seguro",
        ],
        correctIndex: 1,
        explanation:
          "La trilogía vial está integrada por el factor humano (usuario), el factor vehicular y el factor vía/entorno ambiental.",
        difficulty: "basica",
      },
      {
        id: "cr-4",
        topic: "Rotondas y Señalización",
        question:
          "Al circular por una rotonda de dos carriles en Costa Rica, ¿qué carril debes usar si vas a salir por la PRIMERA salida?",
        options: [
          "Carril interno (izquierdo)",
          "Carril externo (derecho)",
          "Cualquier carril indistintamente",
          "El espaldón",
        ],
        correctIndex: 1,
        explanation:
          "Para salir en la primera o segunda salida se utiliza el carril externo (derecho); para la tercera o cuarta salida (o retorno) se utiliza el carril interno.",
        difficulty: "media",
      },
      {
        id: "cr-5",
        topic: "Rotondas y Señalización",
        question:
          "¿De qué color es la línea de borde de calzada (que separa la pista del espaldón) en Costa Rica?",
        options: ["Amarilla", "Blanca continua", "Roja", "Azul"],
        correctIndex: 1,
        explanation:
          "La línea de borde es blanca continua y delimita el área transitable respecto al espaldón.",
        difficulty: "basica",
      },
      {
        id: "cr-6",
        topic: "Rotondas y Señalización",
        question:
          "¿Qué prioridad tiene el vehículo que circula dentro de una rotonda respecto a los que van a ingresar?",
        options: [
          "Prioridad el que ingresa",
          "Prioridad el que circula dentro de la rotonda",
          "Prioridad el vehículo más grande",
          "Depende de la hora del día",
        ],
        correctIndex: 1,
        explanation:
          "En toda rotonda tiene derecho de vía quien ya está circulando dentro de ella.",
        difficulty: "basica",
      },
      {
        id: "cr-7",
        topic: "Seguridad y Conducción Eficiente",
        question:
          "¿Qué dispositivo forma parte de la seguridad PASIVA de un automóvil?",
        options: [
          "Frenos ABS",
          "Cinturón de seguridad y bolsas de aire (airbags)",
          "Dirección asistida",
          "Espejos retrovisores",
        ],
        correctIndex: 1,
        explanation:
          "La seguridad pasiva (cinturón, airbags, apoyacabezas) reduce las lesiones cuando el accidente ya ocurrió; la activa (frenos, luces, llantas) ayuda a evitarlo.",
        difficulty: "basica",
      },
      {
        id: "cr-8",
        topic: "Seguridad y Conducción Eficiente",
        question:
          "Para un conductor NOVATO (primeros 3 años de licencia) en Costa Rica, ¿cuál es el límite de alcohol en sangre?",
        options: ["0.5 g/l", "0.2 g/l", "0.75 g/l", "0.4 g/l"],
        correctIndex: 1,
        explanation:
          "En Costa Rica los conductores novatos y profesionales tienen un límite más estricto (sanción desde más de 0.20 g/l en sangre).",
        difficulty: "media",
      },
      {
        id: "cr-9",
        topic: "Seguridad y Conducción Eficiente",
        question:
          "¿Cuál es una práctica clave de conducción económica y eficiente según el Manual del COSEVI?",
        options: [
          "Mantener el motor en ralentí más de 5 minutos",
          "Mantener una velocidad constante, evitar acelerones bruscos y revisar la presión de las llantas",
          "Conducir siempre en marchas bajas a altas revoluciones",
          "Usar las ventanas abiertas a 100 km/h en autopista",
        ],
        correctIndex: 1,
        explanation:
          "Mantener velocidad estable, presión correcta de neumáticos y cambios progresivos reduce significativamente el consumo de combustible.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conducir-uruguay",
    title: "Simulacro Examen Teórico de Conducir Uruguay (Categoría A - IMM / SUCIVE)",
    shortTitle: "Examen Conducir Uruguay",
    countrySlug: "uruguay",
    countryName: "Uruguay",
    countryFlag: "🇺🇾",
    category: "conducir",
    authority: "UNASEV / Intendencias de Uruguay",
    passingScorePercent: 85,
    officialQuestionCount: 30,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Prepara el examen teórico para la libreta de conducir Categoría A en Montevideo y todo Uruguay: Alcohol Cero, luces cortas 24h, preferencias y señales.",
    seoTitle: "Examen Teórico Libreta de Conducir Uruguay 2026 — Simulacro Gratis",
    seoDescription:
      "Practica gratis el examen teórico de manejo en Uruguay (IMM / UNASEV Categoría A). Incluye Ley de Tolerancia Cero y normativa vigente 2026.",
    officialTips: [
      "En Montevideo (IMM) el examen teórico tiene 30 preguntas y exige al menos 26 correctas (~85%) para aprobar.",
      "Uruguay tiene Tolerancia Cero de alcohol (0.0 g/l) para TODOS los conductores y uso obligatorio de luces cortas las 24 horas en todo el país.",
      "Estudia las preferencias en rotondas, cruces no señalizados y ramblas/avenidas.",
    ],
    faqs: [
      {
        question: "¿Cuál es el límite de alcohol permitido para conducir en Uruguay?",
        answer:
          "En todo Uruguay rige Tolerancia Cero (0.0 gramos de alcohol por litro de sangre) para todos los conductores de vehículos.",
      },
      {
        question: "¿Es obligatorio circular con luces bajas encendidas de día en Uruguay?",
        answer:
          "Sí, la Ley Nacional de Seguridad Vial exige circular con luces cortas (o DRL homologadas) encendidas las 24 horas en rutas y calles de todo el país.",
      },
    ],
    contextualOffer: {
      badge: "Uruguay UNASEV",
      title: "Guía de trámites para sacar tu libreta Categoría A",
      description:
        "Requisitos médicos, reserva de agenda en tu Intendencia y prueba práctica.",
      ctaLabel: "Ver guía Uruguay",
      ctaUrl: "#recursos-pro",
      categoryTag: "libreta-uy",
    },
    questions: [
      {
        id: "uy-1",
        topic: "Ley Nacional y Tolerancia Cero",
        question:
          "¿Cuál es la concentración máxima de alcohol en sangre permitida para conducir un auto particular en Uruguay?",
        options: ["0.3 g/l", "0.5 g/l", "0.0 g/l (Tolerancia Cero)", "0.2 g/l"],
        correctIndex: 2,
        explanation:
          "En Uruguay rige la Ley de Tolerancia Cero (0.0 g/l) para todo tipo de conductores sin excepción.",
        difficulty: "basica",
      },
      {
        id: "uy-2",
        topic: "Ley Nacional y Tolerancia Cero",
        question:
          "¿Cuándo es obligatorio encender las luces cortas (bajas) al conducir en Uruguay?",
        options: [
          "Solo de noche",
          "Solo en rutas nacionales",
          "En forma permanente las 24 horas en todas las vías (urbanas y rutas)",
          "Solo cuando llueve",
        ],
        correctIndex: 2,
        explanation:
          "La Ley 18.191 exige mantener las luces bajas encendidas de forma permanente en cualquier vía pública del país.",
        difficulty: "trampa",
      },
      {
        id: "uy-3",
        topic: "Ley Nacional y Tolerancia Cero",
        question:
          "¿Cuál es el límite máximo de velocidad general en zonas urbanas de Uruguay salvo señalización distinta?",
        options: ["40 km/h", "45 km/h", "50 km/h", "60 km/h"],
        correctIndex: 1,
        explanation:
          "En zonas urbanas de Uruguay (incluyendo calles comunes de Montevideo) el límite general es de 45 km/h (y 60–75 km/h en avenidas/ramblas señalizadas).",
        difficulty: "trampa",
      },
      {
        id: "uy-4",
        topic: "Preferencias y Cruces",
        question:
          "En un cruce de dos calles de igual importancia sin semáforo ni señal de Pare/Ceda el paso en Uruguay, ¿quién tiene preferencia?",
        options: [
          "El vehículo que aparece por la izquierda",
          "El vehículo que aparece por la derecha",
          "El vehículo más rápido",
          "El ómnibus siempre",
        ],
        correctIndex: 1,
        explanation:
          "En intersecciones sin señalizar tiene preferencia el vehículo que se aproxima por la derecha.",
        difficulty: "basica",
      },
      {
        id: "uy-5",
        topic: "Preferencias y Cruces",
        question:
          "En una rotonda, ¿quién tiene prioridad de paso en Uruguay?",
        options: [
          "El que va a entrar por la derecha",
          "El vehículo que ya circula dentro de la rotonda",
          "El que circula a mayor velocidad",
          "Quien haga cambio de luces",
        ],
        correctIndex: 1,
        explanation:
          "El vehículo que circula dentro de la rotonda tiene preferencia sobre quienes intentan ingresar.",
        difficulty: "basica",
      },
      {
        id: "uy-6",
        topic: "Preferencias y Cruces",
        question:
          "Si un peatón está cruzando por una cebra (paso peatonal) sin semáforo, ¿qué debe hacer el conductor?",
        options: [
          "Tocar bocina para avisar que pasa",
          "Detener el vehículo y ceder el paso al peatón",
          "Esquivarlo pasando por detrás",
          "Reducir solo si es un niño",
        ],
        correctIndex: 1,
        explanation:
          "Los peatones tienen prioridad absoluta en las cebras y esquinas al cruzar.",
        difficulty: "basica",
      },
      {
        id: "uy-7",
        topic: "Seguridad Vial",
        question:
          "¿En qué asientos es obligatorio el uso del cinturón de seguridad en Uruguay?",
        options: [
          "Solo adelante",
          "En todos los asientos (delanteros y traseros)",
          "Solo en carretera",
          "Solo el conductor",
        ],
        correctIndex: 1,
        explanation:
          "El uso del cinturón es obligatorio para todos los ocupantes del vehículo en zona urbana y carretera.",
        difficulty: "basica",
      },
      {
        id: "uy-8",
        topic: "Seguridad Vial",
        question:
          "¿Hasta qué edad los niños deben viajar obligatoriamente en los asientos traseros con Sistema de Retención Infantil (SRI) en Uruguay?",
        options: [
          "Hasta los 6 años",
          "Hasta los 12 años (con SRI adecuado hasta 1.50 m de estatura)",
          "Hasta los 8 años",
          "Hasta los 4 años",
        ],
        correctIndex: 1,
        explanation:
          "Los menores de 12 años deben viajar siempre atrás, usando SRI acorde a su peso y estatura hasta alcanzar 1.50 metros.",
        difficulty: "media",
      },
      {
        id: "uy-9",
        topic: "Seguridad Vial",
        question:
          "¿Qué elementos obligatorios de seguridad debe llevar todo automóvil en Uruguay?",
        options: [
          "Solo rueda auxiliar",
          "Extintor vigente, dos balizas triangulares reflectivas, botiquín y chaleco reflectivo",
          "Solo chaleco reflectivo",
          "GPS integrado",
        ],
        correctIndex: 1,
        explanation:
          "La normativa de UNASEV exige botiquín, balizas reflectivas, extintor vigente y chaleco de alta visibilidad.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conducir-panama-attt",
    title: "Simulacro Examen Teórico ATTT Panamá (Licencia Tipo C)",
    shortTitle: "Examen ATTT Panamá",
    countrySlug: "panama",
    countryName: "Panamá",
    countryFlag: "🇵🇦",
    category: "conducir",
    authority: "ATTT / SERTRACEN Panamá",
    passingScorePercent: 80,
    officialQuestionCount: 20,
    officialDurationMinutes: 30,
    year: 2026,
    summary:
      "Practica el examen teórico de SERTRACEN / ATTT Panamá para licencia Tipo C: Reglamento de Tránsito, velocidades, señales y sanciones.",
    seoTitle: "Simulacro Examen Teórico ATTT SERTRACEN Panamá 2026 — Gratis",
    seoDescription:
      "Practica gratis las preguntas del examen teórico de manejo en Panamá (ATTT / SERTRACEN Licencia Tipo C) con explicación inmediata.",
    officialTips: [
      "El examen teórico en SERTRACEN tiene preguntas de selección múltiple basadas en el Reglamento de Tránsito de la ATTT.",
      "Memoriza las velocidades máximas en calles/avenidas, zonas escolares y carreteras multicarril en Panamá.",
      "Repasa la vigencia de la licencia (2 años primera vez juvenil / 4 años estándar) y el sistema de puntos.",
    ],
    faqs: [
      {
        question: "¿Dónde se presenta el examen teórico de conducir en Panamá?",
        answer:
          "Se presenta en las sucursales de SERTRACEN (empresa autorizada por la ATTT) tras completar las horas teóricas y prácticas en una escuela de manejo autorizada.",
      },
      {
        question: "¿Qué tipo de licencia necesito para conducir un auto particular en Panamá?",
        answer:
          "La Licencia Tipo C autoriza la conducción de automóviles particulares y camionetas privadas.",
      },
    ],
    contextualOffer: {
      badge: "Panamá ATTT",
      title: "Checklist de requisitos para cita en SERTRACEN",
      description:
        "Certificado de escuela de manejo, tipo de sangre, examen visual/auditivo y paz y salvo.",
      ctaLabel: "Ver guía SERTRACEN",
      ctaUrl: "#recursos-pro",
      categoryTag: "attt-pa",
    },
    questions: [
      {
        id: "pa-1",
        topic: "Reglamento ATTT",
        question:
          "En Panamá, ¿cuál es el límite máximo de velocidad frente a escuelas, iglesias o centros deportivos cuando hay personas presentes?",
        options: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
        correctIndex: 1,
        explanation:
          "El Reglamento de Tránsito de Panamá establece un máximo de 30 km/h en zonas escolares y áreas de alta concurrencia peatonal.",
        difficulty: "basica",
      },
      {
        id: "pa-2",
        topic: "Reglamento ATTT",
        question:
          "¿Cuál es la velocidad máxima permitida en calles residenciales en Panamá si no hay señal diferente?",
        options: ["30 km/h", "40 km/h", "50 km/h", "60 km/h"],
        correctIndex: 1,
        explanation:
          "En calles residenciales es 40 km/h; en avenidas urbanas 60 km/h y en carreteras multicarril/autopistas entre 80 y 100 km/h según señalización.",
        difficulty: "media",
      },
      {
        id: "pa-3",
        topic: "Reglamento ATTT",
        question:
          "¿Qué tipo de licencia autoriza conducir vehículos particulares (sedán, SUV, pick-up) en Panamá?",
        options: ["Tipo A", "Tipo B", "Tipo C", "Tipo D"],
        correctIndex: 2,
        explanation:
          "Tipo A es bicicleta, Tipo B es motocicleta, Tipo C es automóvil particular y Tipo D es vehículo comercial liviano.",
        difficulty: "trampa",
      },
      {
        id: "pa-4",
        topic: "Señales y Prioridad",
        question:
          "¿Qué debes hacer al encontrar una señal octogonal roja de 'ALTO' en Panamá?",
        options: [
          "Reducir velocidad y seguir si no viene nadie",
          "Detener el vehículo completamente antes de la línea de parada y ceder el paso",
          "Tocar bocina y cruzar",
          "Detenerse solo de día",
        ],
        correctIndex: 1,
        explanation:
          "La señal de ALTO exige detención total de las ruedas antes de reanudar la marcha con seguridad.",
        difficulty: "basica",
      },
      {
        id: "pa-5",
        topic: "Señales y Prioridad",
        question:
          "En una rotonda en Panamá, ¿quién tiene derecho de vía?",
        options: [
          "El que entra por el carril derecho",
          "El vehículo que ya circula dentro de la rotonda",
          "El vehículo de mayor tamaño",
          "Los taxis únicamente",
        ],
        correctIndex: 1,
        explanation:
          "Quien ya se encuentra circulando dentro de la rotonda tiene preferencia de paso.",
        difficulty: "basica",
      },
      {
        id: "pa-6",
        topic: "Señales y Prioridad",
        question:
          "¿Qué indica una línea blanca discontinua (entrecortada) entre dos carriles del mismo sentido?",
        options: [
          "Prohibido cambiar de carril",
          "Permite cambiar de carril o rebasar con precaución",
          "Carril exclusivo de emergencias",
          "Zona de estacionamiento",
        ],
        correctIndex: 1,
        explanation:
          "Las líneas blancas entrecortadas permiten el cambio de carril cuando es seguro hacerlo.",
        difficulty: "basica",
      },
      {
        id: "pa-7",
        topic: "Seguridad y Sanciones",
        question:
          "¿Cuál es la consecuencia de negarse a realizar la prueba de alcoholemia solicitada por un agente de tránsito en Panamá?",
        options: [
          "No tiene sanción",
          "Se presume embriaguez comprobada, con multa, suspensión de licencia y retención del vehículo",
          "Solo una advertencia verbal",
          "Una multa menor sin puntos",
        ],
        correctIndex: 1,
        explanation:
          "Negarse a la prueba de alcoholemia se sanciona severamente con retención vehicular y suspensión de la licencia.",
        difficulty: "trampa",
      },
      {
        id: "pa-8",
        topic: "Seguridad y Sanciones",
        question:
          "¿Qué documento de seguro es obligatorio mantener vigente para circular en Panamá?",
        options: [
          "Seguro de cobertura completa únicamente",
          "Póliza de Seguro Obligatorio de Responsabilidad Civil (daños a terceros)",
          "No es obligatorio tener seguro",
          "Solo para vehículos comerciales",
        ],
        correctIndex: 1,
        explanation:
          "En Panamá es obligatorio portar póliza vigente de daños a terceros (responsabilidad civil) junto con el revisado vehicular y placa al día.",
        difficulty: "basica",
      },
      {
        id: "pa-9",
        topic: "Seguridad y Sanciones",
        question:
          "¿Está permitido conducir utilizando el teléfono celular en la mano en Panamá?",
        options: [
          "Sí, en avenidas lentas",
          "No, está prohibido y constituye infracción sancionada con multa y puntos",
          "Sí, si solo envías notas de voz",
          "Solo está prohibido en corredores",
        ],
        correctIndex: 1,
        explanation:
          "Usar el celular manualmente al conducir está prohibido por el Reglamento de Tránsito de la ATTT.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conducir-republica-dominicana-intrant",
    title: "Simulacro Examen Teórico INTRANT República Dominicana (Categoría 02)",
    shortTitle: "Examen INTRANT RD",
    countrySlug: "republica-dominicana",
    countryName: "República Dominicana",
    countryFlag: "🇩🇴",
    category: "conducir",
    authority: "INTRANT (Ley 63-17)",
    passingScorePercent: 70,
    officialQuestionCount: 20,
    officialDurationMinutes: 30,
    year: 2026,
    summary:
      "Practica el examen teórico del INTRANT en República Dominicana basado en la Ley 63-17: carnet de aprendizaje, señales, velocidades y seguridad vial.",
    seoTitle: "Examen Teórico INTRANT República Dominicana 2026 — Simulacro Gratis",
    seoDescription:
      "Prepárate gratis para el examen teórico del INTRANT (Ley 63-17) en República Dominicana. Preguntas actualizadas para tu carnet de aprendizaje y categoría 02.",
    officialTips: [
      "La Ley 63-17 regula la movilidad, transporte terrestre, tránsito y seguridad vial en República Dominicana.",
      "Para obtener tu licencia Categoría 02 primero apruebas el examen teórico para el Carnet de Aprendizaje.",
      "Estudia los límites de velocidad en zonas urbanas, residenciales, escolares y autopistas.",
    ],
    faqs: [
      {
        question: "¿Qué categoría de licencia corresponde a vehículos livianos en República Dominicana?",
        answer:
          "La Categoría 02 autoriza la conducción de vehículos livianos particulares (automóviles, jeeps y camionetas).",
      },
      {
        question: "¿Cuánto tiempo dura el Carnet de Aprendizaje en República Dominicana?",
        answer:
          "El Carnet de Aprendizaje tiene vigencia de 1 año y te habilita a practicar acompañado de un conductor con licencia vigente antes de tomar la prueba práctica.",
      },
    ],
    contextualOffer: {
      badge: "República Dominicana",
      title: "Guía paso a paso para tu cita en el INTRANT",
      description:
        "Impuestos en Banreservas, certificado de buena conducta, examen médico y carnet.",
      ctaLabel: "Ver guía INTRANT",
      ctaUrl: "#recursos-pro",
      categoryTag: "intrant-do",
    },
    questions: [
      {
        id: "do-1",
        topic: "Ley 63-17 y Velocidades",
        question:
          "Según la Ley 63-17 de República Dominicana, ¿cuál es el límite máximo de velocidad en zonas escolares o frente a iglesias?",
        options: ["15 km/h", "20 km/h", "30 km/h", "40 km/h"],
        correctIndex: 1,
        explanation:
          "La Ley 63-17 fija un límite máximo de 20 km/h en zonas escolares y áreas de cruce infantil.",
        difficulty: "trampa",
      },
      {
        id: "do-2",
        topic: "Ley 63-17 y Velocidades",
        question:
          "¿Cuál es la velocidad máxima en calles residenciales urbanas en República Dominicana si no hay otra señal?",
        options: ["30 km/h", "35 km/h", "50 km/h", "60 km/h"],
        correctIndex: 0,
        explanation:
          "En zonas residenciales urbanas el límite es 30 km/h (y hasta 60 km/h en avenidas urbanas principales señalizadas).",
        difficulty: "media",
      },
      {
        id: "do-3",
        topic: "Ley 63-17 y Velocidades",
        question:
          "¿Cuál es el límite máximo de alcohol en sangre permitido para conductores particulares según la Ley 63-17 en República Dominicana?",
        options: ["0.5 g/l", "0.8 g/l", "0.2 g/l", "1.0 g/l"],
        correctIndex: 0,
        explanation:
          "El límite general para conductores particulares es 0.5 gramos de alcohol por litro de sangre (y 0.0 g/l para menores de 21 años y conductores de transporte público/carga).",
        difficulty: "trampa",
      },
      {
        id: "do-4",
        topic: "Señales y Prioridad",
        question:
          "¿Qué indican las señales preventivas de fondo amarillo y forma de diamante?",
        options: [
          "Obligaciones estrictas",
          "Peligros o cambios próximos en la vía",
          "Servicios turísticos",
          "Zonas de parqueo pago",
        ],
        correctIndex: 1,
        explanation:
          "Las señales amarillas en rombo advierten peligros como curvas cerradas, cruces o pavimento resbaladizo.",
        difficulty: "basica",
      },
      {
        id: "do-5",
        topic: "Señales y Prioridad",
        question:
          "Al llegar a una intersección con semáforo en luz AMARILLA fija, ¿qué debes hacer?",
        options: [
          "Acelerar para cruzar antes del rojo",
          "Detenerte antes de la línea si puedes hacerlo de forma segura, pues va a cambiar a rojo",
          "Tocar bocina y seguir",
          "Girar a la izquierda",
        ],
        correctIndex: 1,
        explanation:
          "La luz amarilla advierte el cambio inminente a rojo y exige detenerse salvo que ya estés demasiado cerca para frenar con seguridad.",
        difficulty: "basica",
      },
      {
        id: "do-6",
        topic: "Señales y Prioridad",
        question:
          "¿Por qué lado se debe rebasar normalmente a otro vehículo en una carretera de varios carriles?",
        options: ["Por la derecha", "Por la izquierda", "Por el paseo (arcén)", "Por cualquier lado"],
        correctIndex: 1,
        explanation:
          "El rebase reglamentario se realiza siempre por el carril izquierdo tras verificar espejos y señalizar.",
        difficulty: "basica",
      },
      {
        id: "do-7",
        topic: "Licencias y Seguridad",
        question:
          "¿Qué categoría de licencia corresponde a vehículos livianos particulares en República Dominicana?",
        options: ["Categoría 01", "Categoría 02", "Categoría 03", "Categoría 04"],
        correctIndex: 1,
        explanation:
          "Categoría 01 es motocicleta, Categoría 02 es vehículo liviano particular, Categoría 03 es vehículos pesados/pasajeros.",
        difficulty: "basica",
      },
      {
        id: "do-8",
        topic: "Licencias y Seguridad",
        question:
          "¿Quiénes deben usar cinturón de seguridad en un vehículo liviano según la Ley 63-17?",
        options: [
          "Solo el chofer",
          "Conductor y todos los pasajeros del vehículo",
          "Solo en autopistas",
          "Solo en el asiento delantero",
        ],
        correctIndex: 1,
        explanation:
          "La Ley 63-17 obliga al conductor y a todos los acompañantes a utilizar el cinturón de seguridad.",
        difficulty: "basica",
      },
      {
        id: "do-9",
        topic: "Licencias y Seguridad",
        question:
          "¿Qué agencia estatal fiscaliza y controla el tránsito en las vías de República Dominicana bajo la Ley 63-17?",
        options: ["DIGESETT", "DGT", "MTC", "CONASET"],
        correctIndex: 0,
        explanation:
          "La DIGESETT (Dirección General de Seguridad de Tránsito y Transporte Terrestre) ejecuta la fiscalización en las vías.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conducir-guatemala",
    title: "Simulacro Examen Teórico de Manejo Guatemala (Licencia Tipo C)",
    shortTitle: "Examen Manejo Guatemala",
    countrySlug: "guatemala",
    countryName: "Guatemala",
    countryFlag: "🇬🇹",
    category: "conducir",
    authority: "Departamento de Tránsito PNC / MAYCOM",
    passingScorePercent: 75,
    officialQuestionCount: 30,
    officialDurationMinutes: 40,
    year: 2026,
    summary:
      "Prepara el examen teórico de conducción en Guatemala (Licencia Tipo C): Ley y Reglamento de Tránsito, velocidades, señales y prioridades.",
    seoTitle: "Examen Teórico de Manejo Guatemala 2026 — Simulacro Licencia C Gratis",
    seoDescription:
      "Practica gratis el examen teórico de manejo en Guatemala (Licencia Tipo C) con preguntas de la Ley y Reglamento de Tránsito.",
    officialTips: [
      "La Licencia Tipo C autoriza conducir automóviles, paneles y pick-ups de hasta 3.5 toneladas sin remuneración.",
      "Estudia los límites de velocidad en zonas urbanas (60 km/h en avenidas, 40 km/h en calles, 30 km/h en zonas escolares).",
      "Memoriza las prioridades en redondeles, vías rápidas y señales reglamentarias.",
    ],
    faqs: [
      {
        question: "¿Qué licencia necesito para manejar carro particular en Guatemala?",
        answer:
          "La Licencia Tipo C permite conducir vehículos particulares (automóviles, camionetas y pick-ups) de hasta 3.5 toneladas de peso bruto.",
      },
      {
        question: "¿Dónde se tramita la licencia tras aprobar el examen en una escuela autorizada?",
        answer:
          "Con el certificado de aprobación teórico-práctico de un centro evaluador autorizado, el trámite de emisión se realiza en las oficinas de MAYCOM.",
      },
    ],
    contextualOffer: {
      badge: "Guatemala Tránsito",
      title: "Checklist completo para sacar tu primera licencia en MAYCOM",
      description:
        "Examen de la vista, certificado de escuela evaluadora, boleto de ornato y recibo de pago.",
      ctaLabel: "Ver guía Guatemala",
      ctaUrl: "#recursos-pro",
      categoryTag: "maycom-gt",
    },
    questions: [
      {
        id: "gt-1",
        topic: "Ley de Tránsito y Velocidades",
        question:
          "En Guatemala, ¿cuál es el límite máximo de velocidad en zonas escolares o residenciales señalizadas?",
        options: ["20 km/h", "30 km/h", "45 km/h", "60 km/h"],
        correctIndex: 1,
        explanation:
          "El Reglamento de Tránsito fija 30 km/h en zonas escolares y de alta presencia peatonal.",
        difficulty: "basica",
      },
      {
        id: "gt-2",
        topic: "Ley de Tránsito y Velocidades",
        question:
          "¿Cuál es la velocidad máxima en autopistas de Guatemala para vehículos livianos si no hay otra señal?",
        options: ["80 km/h", "90 km/h", "100 km/h", "120 km/h"],
        correctIndex: 2,
        explanation:
          "El Reglamento de Tránsito de Guatemala establece hasta 100 km/h en autopistas, 90 km/h en vías rápidas y 80 km/h en carreteras principales.",
        difficulty: "media",
      },
      {
        id: "gt-3",
        topic: "Ley de Tránsito y Velocidades",
        question:
          "¿Qué tipo de licencia autoriza conducir vehículos particulares livianos en Guatemala?",
        options: ["Tipo A", "Tipo B", "Tipo C", "Tipo M"],
        correctIndex: 2,
        explanation:
          "Tipo C es para automóviles y vehículos livianos particulares; Tipo M es exclusiva para motocicletas.",
        difficulty: "basica",
      },
      {
        id: "gt-4",
        topic: "Prioridad y Señales",
        question:
          "En un redondel (rotonda) en Guatemala, ¿qué vehículo tiene derecho de vía?",
        options: [
          "El que va entrando",
          "El que ya está circulando dentro del redondel",
          "El de mayor cilindrada",
          "El que viene por la izquierda fuera del redondel",
        ],
        correctIndex: 1,
        explanation:
          "Siempre tiene prioridad el vehículo que ya circula en el interior del redondel.",
        difficulty: "basica",
      },
      {
        id: "gt-5",
        topic: "Prioridad y Señales",
        question:
          "¿A qué distancia mínima de una esquina está prohibido estacionarse en Guatemala?",
        options: ["2 metros", "5 metros", "10 metros", "15 metros"],
        correctIndex: 1,
        explanation:
          "El Reglamento de Tránsito prohíbe estacionar a menos de 5 metros de las esquinas e intersecciones.",
        difficulty: "trampa",
      },
      {
        id: "gt-6",
        topic: "Prioridad y Señales",
        question:
          "¿Qué indica una línea continua pintada de color ROJO en el bordillo de la banqueta (acera)?",
        options: [
          "Estacionamiento exclusivo de residentes",
          "Prohibición absoluta de estacionar y parar",
          "Zona de carga y descarga",
          "Parada de bus escolar",
        ],
        correctIndex: 1,
        explanation:
          "El bordillo rojo indica prohibición estricta de estacionar o detenerse (el amarillo indica prohibición de estacionar).",
        difficulty: "trampa",
      },
      {
        id: "gt-7",
        topic: "Seguridad y Documentos",
        question:
          "¿Qué documentos obligatorios debe portar el conductor al circular en Guatemala?",
        options: [
          "Solo el DPI",
          "Licencia de conducir vigente y tarjeta de circulación del vehículo",
          "Solo copia del pasaporte",
          "Factura de compra del vehículo",
        ],
        correctIndex: 1,
        explanation:
          "Es obligatorio portar la licencia vigente acorde al tipo de vehículo y la tarjeta de circulación.",
        difficulty: "basica",
      },
      {
        id: "gt-8",
        topic: "Seguridad y Documentos",
        question:
          "¿Cuándo deben encenderse obligatoriamente las luces del vehículo en Guatemala?",
        options: [
          "Desde las 18:00 horas hasta las 06:00 horas y siempre que haya lluvia, neblina o poca visibilidad",
          "Solo después de las 20:00 horas",
          "Únicamente fuera de la ciudad",
          "Solo en túneles",
        ],
        correctIndex: 0,
        explanation:
          "El reglamento exige encender luces de 18:00 a 06:00 y en cualquier condición de baja visibilidad.",
        difficulty: "basica",
      },
      {
        id: "gt-9",
        topic: "Seguridad y Documentos",
        question:
          "¿Cuál es la distancia mínima de seguimiento segura en condiciones normales?",
        options: [
          "Medio metro",
          "La regla de los 2 a 3 segundos respecto al vehículo de adelante",
          "Un metro exacto",
          "No existe recomendación",
        ],
        correctIndex: 1,
        explanation:
          "Mantener al menos 2–3 segundos de distancia permite reaccionar y frenar sin colisionar por alcance.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-manejo-jalisco-mexico",
    title: "Simulacro Examen de Manejo Jalisco / Guadalajara (SETRA / Movilidad)",
    shortTitle: "Examen Manejo Jalisco",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "conducir",
    authority: "Secretaría de Transporte Jalisco",
    passingScorePercent: 80,
    officialQuestionCount: 20,
    officialDurationMinutes: 25,
    year: 2026,
    summary:
      "Prepárate para el examen teórico de licencia de automovilista en Guadalajara y Jalisco: Ley de Movilidad, glorieta, alcoholímetro (Torito / CURVA) y velocidades.",
    seoTitle: "Examen de Manejo Jalisco Guadalajara 2026 — Simulacro Gratis",
    seoDescription:
      "Practica gratis el examen teórico de manejo de Jalisco (Guadalajara) 2026. Preguntas oficiales de la Ley de Movilidad y Seguridad Vial.",
    officialTips: [
      "El examen teórico en Jalisco requiere aprobar con al menos 80% antes de pasar a la prueba práctica en circuito.",
      "Memoriza las reglas de prioridad en glorietas (como La Minerva) y el programa Salvando Vidas.",
      "Conoce los límites de velocidad en vías rápidas (80 km/h), avenidas (50 km/h) y calles locales (30 km/h).",
    ],
    faqs: [
      {
        question: "¿Con qué calificación se aprueba el examen teórico de manejo en Jalisco?",
        answer:
          "Debes obtener al menos 80 de calificación sobre 100 en el examen de conocimientos viales para avanzar al examen práctico.",
      },
      {
        question: "¿Qué límite de alcohol aplica el programa Salvando Vidas en Guadalajara?",
        answer:
          "Superar 0.25 mg/l en aire espirado conlleva sanción económica severa, y desde 0.41 mg/l implica arresto administrativo inconmutable en el CURVA y retiro del vehículo.",
      },
    ],
    contextualOffer: {
      badge: "Jalisco / GDL",
      title: "Requisitos para cita de licencia nueva en Guadalajara",
      description:
        "Identificación, comprobante de domicilio, CURP, tipo de sangre y constancia vial.",
      ctaLabel: "Ver guía Jalisco",
      ctaUrl: "#recursos-pro",
      categoryTag: "movilidad-jalisco",
    },
    questions: [
      {
        id: "jal-1",
        topic: "Ley de Movilidad Jalisco",
        question:
          "De acuerdo con la Ley de Movilidad de Jalisco, ¿cuál es el límite de velocidad en calles locales y zonas residenciales?",
        options: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
        correctIndex: 1,
        explanation:
          "La Ley de Movilidad armonizada con la Ley General fija 30 km/h en calles secundarias/terciarias y 20 km/h en zonas escolares y hospitales.",
        difficulty: "trampa",
      },
      {
        id: "jal-2",
        topic: "Ley de Movilidad Jalisco",
        question:
          "En el programa Salvando Vidas de Jalisco, ¿a partir de qué concentración en aire espirado procede arresto administrativo en el CURVA?",
        options: ["0.15 mg/l", "0.25 mg/l", "0.41 mg/l o más", "0.80 mg/l"],
        correctIndex: 2,
        explanation:
          "De 0.25 a 0.40 mg/l aplica multa elevada; a partir de 0.41 mg/l en aire espirado procede arresto administrativo inconmutable de 12 a 36 horas.",
        difficulty: "trampa",
      },
      {
        id: "jal-3",
        topic: "Ley de Movilidad Jalisco",
        question:
          "¿Cuál es la velocidad máxima en avenidas principales (vías primarias) de Guadalajara si no hay otro señalamiento?",
        options: ["40 km/h", "50 km/h", "60 km/h", "70 km/h"],
        correctIndex: 1,
        explanation:
          "El límite general en vías primarias urbanas es de 50 km/h (80 km/h en carriles centrales de vías de acceso controlado).",
        difficulty: "basica",
      },
      {
        id: "jal-4",
        topic: "Glorietas y Prioridades",
        question:
          "Al ingresar a una glorieta en Guadalajara (como La Minerva o Glorieta Chapalita), ¿quién tiene preferencia?",
        options: [
          "Quien ingresa por la avenida más ancha",
          "Quien ya circula dentro de la glorieta",
          "El transporte de carga",
          "Quien acelere primero",
        ],
        correctIndex: 1,
        explanation:
          "Todo vehículo que ya circula en el interior de la glorieta tiene prioridad de paso.",
        difficulty: "basica",
      },
      {
        id: "jal-5",
        topic: "Glorietas y Prioridades",
        question:
          "En una intersección 'Uno y Uno' (paso de cortesía), ¿cómo deben avanzar los vehículos?",
        options: [
          "Pasan dos autos de la calle principal y uno de la secundaria",
          "Hacen alto total y avanzan alternadamente un vehículo por cada sentido",
          "Solo se detiene el que viene por la izquierda",
          "No es necesario detenerse",
        ],
        correctIndex: 1,
        explanation:
          "En cruces 1x1 todos deben hacer alto total y ceder el paso de manera alternada.",
        difficulty: "basica",
      },
      {
        id: "jal-6",
        topic: "Glorietas y Prioridades",
        question:
          "¿Qué distancia lateral mínima debes guardar al rebasar a un ciclista en Jalisco?",
        options: ["0.5 metros", "1.0 metro", "1.5 metros", "2.5 metros"],
        correctIndex: 2,
        explanation:
          "La Ley de Movilidad obliga a mantener al menos 1.5 metros de separación lateral al rebasar ciclistas.",
        difficulty: "basica",
      },
      {
        id: "jal-7",
        topic: "Seguridad y Señales",
        question:
          "¿A partir de qué edad pueden viajar los niños en el asiento delantero en Jalisco?",
        options: [
          "Desde los 6 años",
          "Desde los 8 años",
          "A partir de los 12 años (o estatura mayor a 1.45 m)",
          "Desde los 10 años",
        ],
        correctIndex: 2,
        explanation:
          "Los menores de 12 años deben viajar siempre en los asientos traseros con sistema de retención infantil adecuado.",
        difficulty: "media",
      },
      {
        id: "jal-8",
        topic: "Seguridad y Señales",
        question:
          "¿Qué tipo de señalamiento vial tiene forma rectangular o cuadrada con fondo blanco y anillo rojo?",
        options: ["Preventivo", "Restrictivo", "Informativo de servicios", "Turístico"],
        correctIndex: 1,
        explanation:
          "Las señales restrictivas (fondo blanco, borde/anillo rojo) indican limitaciones o prohibiciones obligatorias.",
        difficulty: "basica",
      },
      {
        id: "jal-9",
        topic: "Seguridad y Señales",
        question:
          "¿Qué vehículos tienen prohibido circular por el carril exclusivo de Mi Macro Calzada o Mi Macro Periférico?",
        options: [
          "Solo camiones de carga",
          "Todos los vehículos particulares y motocicletas",
          "Ninguno en hora pico",
          "Solo autos foráneos",
        ],
        correctIndex: 1,
        explanation:
          "El carril confinado de transporte masivo es de uso exclusivo para unidades del sistema y vehículos de emergencia en servicio.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-manejo-monterrey-mexico",
    title: "Simulacro Examen de Manejo Monterrey y Nuevo León (ICVNL)",
    shortTitle: "Examen Manejo Monterrey",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "conducir",
    authority: "Tránsito Municipal / ICVNL Nuevo León",
    passingScorePercent: 80,
    officialQuestionCount: 20,
    officialDurationMinutes: 25,
    year: 2026,
    summary:
      "Practica el Reglamento Homologado de Tránsito del Área Metropolitana de Monterrey: zonas escolares, vueltas permitidas, alcoholemia y señales.",
    seoTitle: "Examen de Manejo Monterrey Nuevo León 2026 — Simulacro ICVNL Gratis",
    seoDescription:
      "Estudia gratis para tu examen teórico de manejo en Monterrey, San Pedro, Guadalupe y Nuevo León. Reglamento homologado con explicaciones.",
    officialTips: [
      "El Reglamento de Tránsito Homologado aplica en Monterrey, San Pedro, San Nicolás, Guadalupe, Apodaca, Escobedo y Santa Catarina.",
      "Presta especial atención a los horarios y velocidad de zonas escolares (30 km/h).",
      "Recuerda que el seguro de responsabilidad civil vigente es obligatorio para circular en Nuevo León.",
    ],
    faqs: [
      {
        question: "¿Dónde se presenta el examen de manejo en Monterrey?",
        answer:
          "El examen teórico y práctico se presenta en la Dirección de Tránsito de tu municipio (Monterrey, Guadalupe, San Nicolás, etc.) y con la autorización se expide la licencia en el ICVNL.",
      },
      {
        question: "¿Cuál es la velocidad máxima en zonas escolares en Monterrey?",
        answer:
          "El límite máximo en zonas escolares del Área Metropolitana de Monterrey es de 30 km/h en horario escolar.",
      },
    ],
    contextualOffer: {
      badge: "Nuevo León / MTY",
      title: "Guía de trámites en Tránsito Municipal e ICVNL",
      description:
        "Requisitos actualizados de comprobante, examen médico y expedición de licencia.",
      ctaLabel: "Ver guía Monterrey",
      ctaUrl: "#recursos-pro",
      categoryTag: "icvnl-nl",
    },
    questions: [
      {
        id: "mty-1",
        topic: "Reglamento Metropolitano",
        question:
          "En el Área Metropolitana de Monterrey, ¿cuál es la velocidad máxima permitida en zonas escolares en horario de clases?",
        options: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
        correctIndex: 1,
        explanation:
          "El Reglamento Homologado establece 30 km/h en zonas escolares durante los horarios señalizados.",
        difficulty: "basica",
      },
      {
        id: "mty-2",
        topic: "Reglamento Metropolitano",
        question:
          "¿Cuál es el límite máximo de velocidad general en avenidas urbanas de Monterrey si no hay señal que indique otro límite?",
        options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
        correctIndex: 1,
        explanation:
          "El límite general en vías urbanas es de 50 km/h (y hasta 70–80 km/h en avenidas de flujo continuo como Constitución o Morones Prieto donde esté señalizado).",
        difficulty: "media",
      },
      {
        id: "mty-3",
        topic: "Reglamento Metropolitano",
        question:
          "En Nuevo León, ¿qué grado de alcohol en aire espirado ya constituye 'ebriedad incompleta' sancionable en operativos antialcohol?",
        options: [
          "0.08 a 0.149 g/dl (aprox. 0.40 mg/l en aire)",
          "Solo arriba de 1.0 mg/l",
          "Solo si causas un choque",
          "Aplica únicamente fines de semana",
        ],
        correctIndex: 0,
        explanation:
          "Desde 0.08 g/dl de alcohol en sangre (~0.40 mg/l en aire) se tipifica ebriedad incompleta, y desde 0.15 g/dl ebriedad completa, con multas muy elevadas y suspensión.",
        difficulty: "trampa",
      },
      {
        id: "mty-4",
        topic: "Cruces y Señales",
        question:
          "En un crucero sin semáforo ni señal de alto en Monterrey, ¿quién tiene preferencia de paso?",
        options: [
          "Quien circula por la calle de la izquierda",
          "Quien circula por la calle de la derecha (o por avenida principal frente a calle secundaria)",
          "Quien pita primero",
          "El vehículo más nuevo",
        ],
        correctIndex: 1,
        explanation:
          "En vías de igual jerarquía tiene preferencia el vehículo que se aproxima por la derecha; las avenidas tienen preferencia sobre calles locales.",
        difficulty: "basica",
      },
      {
        id: "mty-5",
        topic: "Cruces y Señales",
        question:
          "¿A qué distancia mínima de una esquina está prohibido estacionarse según el reglamento metropolitano?",
        options: ["2 metros", "5 metros", "10 metros", "15 metros"],
        correctIndex: 1,
        explanation:
          "Está prohibido estacionar a menos de 5 metros de una esquina o intersección (y frente a cocheras o hidrantes).",
        difficulty: "basica",
      },
      {
        id: "mty-6",
        topic: "Cruces y Señales",
        question:
          "¿Qué significa el cordón de banqueta pintado de color AZUL?",
        options: [
          "Zona de taxis",
          "Estacionamiento exclusivo para personas con discapacidad (con placa o tarjetón oficial)",
          "Carga y descarga comercial",
          "Estacionamiento libre",
        ],
        correctIndex: 1,
        explanation:
          "El color azul reserva cajones exclusivamente para personas con discapacidad; invadirlo conlleva multas de las más altas del reglamento.",
        difficulty: "basica",
      },
      {
        id: "mty-7",
        topic: "Seguridad Vial",
        question:
          "¿Es obligatorio contar con seguro de responsabilidad civil (daños a terceros) para circular en Monterrey y Nuevo León?",
        options: [
          "No, es opcional",
          "Sí, es obligatorio para todos los vehículos que circulen en el estado",
          "Solo para vehículos de plataforma (Uber/DiDi)",
          "Solo para modelos recientes",
        ],
        correctIndex: 1,
        explanation:
          "La póliza de responsabilidad civil vigente es obligatoria para circular en Nuevo León.",
        difficulty: "basica",
      },
      {
        id: "mty-8",
        topic: "Seguridad Vial",
        question:
          "Si un vehículo de emergencia (ambulancia o bomberos) se aproxima con sirena y torretas encendidas, ¿qué debes hacer?",
        options: [
          "Frenar en seco en medio del carril",
          "Orillarte hacia la derecha de forma segura para despejar el paso",
          "Acelerar delante de la ambulancia",
          "Cambiar al carril izquierdo",
        ],
        correctIndex: 1,
        explanation:
          "Debes ceder el paso orillándote a la derecha y reduciendo la velocidad hasta que pase el vehículo de emergencia.",
        difficulty: "basica",
      },
      {
        id: "mty-9",
        topic: "Seguridad Vial",
        question:
          "¿Qué pasa si usas el celular en la mano mientras manejas en el Área Metropolitana de Monterrey?",
        options: [
          "Está permitido si vas a menos de 40 km/h",
          "Está prohibido y se sanciona con multa económica elevada",
          "Solo está prohibido en autopistas",
          "Está permitido en semáforos en verde",
        ],
        correctIndex: 1,
        explanation:
          "Manipular el teléfono celular al conducir es una infracción grave en todo el Área Metropolitana.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-moto-espana-dgt",
    title: "Simulacro Examen Específico de Moto DGT España (Permisos A1 / A2)",
    shortTitle: "Test Moto DGT A1/A2",
    countrySlug: "espana",
    countryName: "España",
    countryFlag: "🇪🇸",
    category: "conducir",
    authority: "DGT (Dirección General de Tráfico)",
    passingScorePercent: 90,
    officialQuestionCount: 20,
    officialDurationMinutes: 20,
    year: 2026,
    summary:
      "Prepara el examen teórico específico de motocicleta de la DGT (Permisos A1 y A2): potencia máxima, trazado de curvas, frenado combinado, casco y equipamiento.",
    seoTitle: "Test Específico Moto DGT A2 y A1 Gratis 2026 — Simulacro 20 Preguntas",
    seoDescription:
      "Practica el examen teórico específico de moto DGT (Permiso A2 y A1) gratis. 20 preguntas, máximo 2 fallos, con explicaciones técnicas 2026.",
    officialTips: [
      "El examen específico de moto DGT tiene 20 preguntas y solo puedes cometer 2 fallos (90%) en 20 minutos.",
      "Domina los límites técnicos del A2: potencia máxima 35 kW y relación potencia/peso máxima 0,2 kW/kg.",
      "Presta atención al reparto de frenada (70% delantero / 30% trasero), efecto giroscópico y trazado de curvas.",
    ],
    faqs: [
      {
        question: "¿Cuántos fallos se permiten en el examen específico de moto A2 de la DGT?",
        answer:
          "El examen específico consta de 20 preguntas y solo se permiten como máximo 2 fallos (90% mínimo) en 20 minutos.",
      },
      {
        question: "¿Qué potencia máxima permite conducir el carnet A2 en España?",
        answer:
          "El permiso A2 autoriza motocicletas con una potencia máxima de 35 kW (47 CV) y una relación potencia/peso máxima de 0,2 kW/kg, no derivadas de un vehículo con más del doble de su potencia.",
      },
    ],
    contextualOffer: {
      badge: "Carnet A2 España",
      title: "Guía del circuito cerrado de maniobras y circulación A2",
      description:
        "Tiempos máximos del circuito rápido (25 segundos), paralelas y frenada de emergencia.",
      ctaLabel: "Ver guía Carnet A2",
      ctaUrl: "#recursos-pro",
      categoryTag: "moto-dgt-es",
    },
    questions: [
      {
        id: "moto-1",
        topic: "Permisos A1 y A2",
        question:
          "¿Cuál es la potencia máxima que autoriza a conducir el permiso A2 en España?",
        options: ["11 kW", "25 kW", "35 kW", "50 kW"],
        correctIndex: 2,
        explanation:
          "El permiso A2 permite conducir motocicletas de hasta 35 kW (47 CV) y relación potencia/peso máxima de 0,2 kW/kg.",
        difficulty: "basica",
      },
      {
        id: "moto-2",
        topic: "Permisos A1 y A2",
        question:
          "¿Cuál es la cilindrada y potencia máxima de las motocicletas que se pueden conducir con el permiso A1?",
        options: [
          "Hasta 125 cc y 11 kW (15 CV)",
          "Hasta 250 cc y 20 kW",
          "Hasta 50 cc y 4 kW",
          "Hasta 125 cc sin límite de potencia",
        ],
        correctIndex: 0,
        explanation:
          "El permiso A1 autoriza motocicletas de hasta 125 cm³, potencia máxima de 11 kW y relación potencia/peso ≤ 0,1 kW/kg.",
        difficulty: "basica",
      },
      {
        id: "moto-3",
        topic: "Permisos A1 y A2",
        question:
          "¿Cuántos años de antigüedad con el permiso A2 son obligatorios para acceder al permiso A en España?",
        options: ["1 año", "2 años", "3 años", "4 años"],
        correctIndex: 1,
        explanation:
          "Es obligatorio tener al menos 2 años de experiencia con el permiso A2 y realizar un curso de formación específico (sin examen DGT adicional).",
        difficulty: "media",
      },
      {
        id: "moto-4",
        topic: "Técnica de Conducción y Frenada",
        question:
          "En una motocicleta con frenos independientes y pavimento seco, ¿qué freno aporta la mayor eficacia de detención (~70%)?",
        options: [
          "El freno trasero",
          "El freno delantero, apoyado progresivamente por el trasero",
          "El freno motor exclusivamente",
          "Ambos frenan exactamente 50% y 50%",
        ],
        correctIndex: 1,
        explanation:
          "Al frenar, el peso se transfiere a la rueda delantera, por lo que el freno delantero aporta alrededor del 70% de la capacidad de frenado.",
        difficulty: "trampa",
      },
      {
        id: "moto-5",
        topic: "Técnica de Conducción y Frenada",
        question:
          "Al tomar una curva en motocicleta, ¿dónde debes dirigir la mirada para trazar con seguridad?",
        options: [
          "Justo delante de la rueda delantera",
          "Lejos, hacia el punto de salida de la curva",
          "Al cuadro de instrumentos",
          "Al espejo retrovisor izquierdo",
        ],
        correctIndex: 1,
        explanation:
          "La moto tiende a ir hacia donde miras; fijar la vista en la salida de la curva permite una trazada suave y segura.",
        difficulty: "basica",
      },
      {
        id: "moto-6",
        topic: "Técnica de Conducción y Frenada",
        question:
          "Si tienes que frenar sobre pavimento muy mojado o con gravilla en moto, ¿cómo debes actuar?",
        options: [
          "Clavar el freno delantero con fuerza",
          "Frenar con la moto lo más vertical posible, suavemente y usando más proporción de freno trasero y freno motor",
          "Inclinar al máximo la motocicleta",
          "Desembragar desde el inicio de la curva",
        ],
        correctIndex: 1,
        explanation:
          "En baja adherencia hay que frenar progresivamente con la moto recta para evitar el bloqueo de la rueda delantera.",
        difficulty: "trampa",
      },
      {
        id: "moto-7",
        topic: "Equipamiento y Normativa",
        question:
          "¿A partir de qué edad puede viajar un menor como pasajero en motocicleta si el conductor es su padre, madre o tutor autorizado?",
        options: [
          "Desde los 5 años",
          "A partir de los 7 años (llegando a los reposapiés y con casco homologado)",
          "Solo a partir de los 14 años",
          "Desde los 3 años",
        ],
        correctIndex: 1,
        explanation:
          "La norma general exige 12 años para ser pasajero en moto, pero excepcionalmente desde los 7 años si conduce el padre, madre o tutor legal y el niño alcanza los reposapiés.",
        difficulty: "trampa",
      },
      {
        id: "moto-8",
        topic: "Equipamiento y Normativa",
        question:
          "¿Qué tipo de casco ofrece la mayor protección integral para mandíbula y cráneo en motocicleta?",
        options: ["Casco tipo jet", "Casco integral homologado", "Casco abierto sin pantalla", "Casco de bicicleta"],
        correctIndex: 1,
        explanation:
          "El casco integral de una sola pieza es el que mayor protección ofrece en impactos frontales y de mentón.",
        difficulty: "basica",
      },
      {
        id: "moto-9",
        topic: "Equipamiento y Normativa",
        question:
          "¿Deben circular las motocicletas con la luz de cruce (corta) encendida durante el día en España?",
        options: [
          "No, solo de noche",
          "Sí, es obligatorio durante todo el día en cualquier vía",
          "Solo en autopistas",
          "Solo en invierno",
        ],
        correctIndex: 1,
        explanation:
          "Todas las motocicletas deben llevar la luz de cruce encendida las 24 horas del día para mejorar su visibilidad.",
        difficulty: "basica",
      },
    ],
  },
];
