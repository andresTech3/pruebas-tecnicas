import type { ExamSpec } from "../lib/types";

export const EXAMS_CONDUCIR: ExamSpec[] = [
  {
    slug: "examen-conducir-espana-dgt",
    title: "Simulacro Examen Teórico DGT España (Permiso B)",
    shortTitle: "Test DGT Permiso B",
    countrySlug: "espana",
    countryName: "España",
    countryFlag: "🇪🇸",
    category: "conducir",
    authority: "DGT (Dirección General de Tráfico)",
    passingScorePercent: 90,
    officialQuestionCount: 30,
    officialDurationMinutes: 30,
    year: 2026,
    summary:
      "Practica preguntas tipo examen oficial de la DGT para el carnet de coche (Permiso B): velocidades, tasas de alcoholemia, prioridad en intersecciones y señales.",
    seoTitle: "Test DGT Permiso B Gratis 2026 — Simulacro Examen Teórico España",
    seoDescription:
      "Haz el simulacro oficial del examen teórico DGT Permiso B en España gratis. Incluye modo examen cronometrado, explicación de fallos y preguntas trampa 2026.",
    officialTips: [
      "En el examen oficial de la DGT tienes 30 preguntas y solo puedes cometer 3 fallos (90% mínimo).",
      "Lee con cuidado los adverbios: 'siempre', 'nunca', 'como norma general' y 'salvo señal en contrario'.",
      "Repasa los límites de velocidad en vías urbanas (20, 30 y 50 km/h) y la tasa de alcoholemia para noveles (0,15 mg/l en aire).",
    ],
    faqs: [
      {
        question: "¿Cuántos fallos se permiten en el examen teórico de la DGT?",
        answer:
          "Para aprobar el examen teórico del Permiso B de la DGT se permiten como máximo 3 fallos de un total de 30 preguntas, en un tiempo límite de 30 minutos.",
      },
      {
        question: "¿Cuál es la tasa máxima de alcohol para conductores noveles en España?",
        answer:
          "Durante los dos primeros años tras obtener el permiso, la tasa máxima permitida es de 0,15 mg/l en aire espirado (0,3 g/l en sangre).",
      },
      {
        question: "¿Cuánto tiempo tengo para hacer el examen práctico tras aprobar el teórico?",
        answer:
          "Una vez aprobado el examen teórico de la DGT, tienes una validez de 2 años para presentarte y aprobar el examen práctico de circulación.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado España",
      title: "Prepara el práctico y ahorra en tu autoescuela online",
      description:
        "Compara packs de clases prácticas y tramitación DGT sin permanencia en tu ciudad.",
      ctaLabel: "Ver recursos DGT",
      ctaUrl: "#recursos-pro",
      categoryTag: "autoescuela-es",
    },
    questions: [
      {
        id: "dgt-1",
        topic: "Velocidades y Vías",
        question:
          "En una vía urbana de un único carril por sentido de circulación, ¿cuál es el límite genérico máximo de velocidad para un turismo?",
        options: ["50 km/h", "30 km/h", "40 km/h", "20 km/h"],
        correctIndex: 1,
        explanation:
          "Desde la reforma del Reglamento General de Circulación en España, el límite genérico en vías urbanas de un solo carril por sentido es de 30 km/h.",
        difficulty: "trampa",
      },
      {
        id: "dgt-2",
        topic: "Velocidades y Vías",
        question:
          "¿Cuál es la velocidad máxima permitida para un turismo en una carretera convencional (fuera de poblado) con separación física o sin ella, como norma general?",
        options: ["100 km/h", "90 km/h", "80 km/h", "110 km/h"],
        correctIndex: 1,
        explanation:
          "El límite genérico para turismos y motocicletas en carreteras convencionales en España es de 90 km/h (y ya no existe el margen de +20 km/h para adelantar).",
        difficulty: "trampa",
      },
      {
        id: "dgt-3",
        topic: "Velocidades y Vías",
        question:
          "En una vía urbana que dispone de plataforma única de calzada y acera, ¿cuál es la velocidad máxima permitida?",
        options: ["20 km/h", "30 km/h", "15 km/h", "40 km/h"],
        correctIndex: 0,
        explanation:
          "En calles de plataforma única (calzada y acera al mismo nivel), el límite máximo genérico es de 20 km/h para proteger a los peatones.",
        difficulty: "basica",
      },
      {
        id: "dgt-4",
        topic: "Alcohol y Seguridad",
        question:
          "Si obtienes hoy tu primer permiso de conducir (conductor novel), ¿cuál es la tasa máxima de alcohol permitida en aire espirado durante los dos primeros años?",
        options: ["0,25 mg/l", "0,15 mg/l", "0,30 mg/l", "0,05 mg/l"],
        correctIndex: 1,
        explanation:
          "Para conductores noveles (primeros 2 años) y profesionales, el límite es 0,15 mg/l en aire espirado (0,3 g/l en sangre).",
        difficulty: "basica",
      },
      {
        id: "dgt-5",
        topic: "Alcohol y Seguridad",
        question:
          "¿Con qué antigüedad debe pasar un turismo particular su primera inspección técnica (ITV) en España?",
        options: ["A los 2 años", "A los 3 años", "A los 4 años", "A los 5 años"],
        correctIndex: 2,
        explanation:
          "Los turismos particulares están exentos los primeros 4 años; luego pasan ITV cada 2 años hasta cumplir los 10 años, y anualmente a partir de entonces.",
        difficulty: "media",
      },
      {
        id: "dgt-6",
        topic: "Alcohol y Seguridad",
        question:
          "¿Qué efecto produce la fatiga en el tiempo de reacción del conductor?",
        options: [
          "Disminuye el tiempo de reacción",
          "Aumenta el tiempo de reacción",
          "No afecta al tiempo de reacción, solo a la distancia de frenado",
          "Aumenta la capacidad de concentración en rectas",
        ],
        correctIndex: 1,
        explanation:
          "La fatiga ralentiza la respuesta neuromuscular, por lo que el tiempo de reacción aumenta (tardas más en pisar el freno) y recorres más metros antes de reaccionar.",
        difficulty: "trampa",
      },
      {
        id: "dgt-7",
        topic: "Prioridad y Señales",
        question:
          "En una intersección sin señalizar entre dos vías pavimentadas del mismo rango, ¿quién tiene prioridad de paso?",
        options: [
          "El vehículo que circula por la vía más ancha",
          "El vehículo que se aproxima por la derecha",
          "El vehículo que circula a mayor velocidad",
          "El vehículo de mayor tamaño",
        ],
        correctIndex: 1,
        explanation:
          "Como norma general, en ausencia de señalización expresa tiene prioridad el vehículo que se aproxima por la derecha.",
        difficulty: "basica",
      },
      {
        id: "dgt-8",
        topic: "Prioridad y Señales",
        question:
          "En una glorieta (rotonda) sin señalización específica, ¿qué vehículos tienen prioridad?",
        options: [
          "Los que van a entrar por la derecha",
          "Los que ya se encuentran circulando dentro de la vía circular",
          "Los autobuses y camiones únicamente",
          "Quien llegue primero al paso de peatones",
        ],
        correctIndex: 1,
        explanation:
          "En las glorietas tienen preferencia de paso los vehículos que ya se hallan dentro de la vía circular frente a los que pretenden acceder a ella.",
        difficulty: "basica",
      },
      {
        id: "dgt-9",
        topic: "Prioridad y Señales",
        question:
          "Si encuentras una señal de STOP junto a un semáforo en verde, ¿a cuál debes obedecer?",
        options: [
          "A la señal de STOP por ser más restrictiva",
          "Al semáforo en verde, por orden de prioridad entre señales",
          "A ambas, deteniéndote 3 segundos",
          "Depende de si es de día o de noche",
        ],
        correctIndex: 1,
        explanation:
          "El orden de prioridad entre señales es: 1) Agentes, 2) Señalización circunstancial/balizamiento, 3) Semáforos, 4) Señales verticales, 5) Marcas viales. El semáforo prevalece sobre la señal vertical de STOP.",
        difficulty: "trampa",
      },
    ],
  },
  {
    slug: "examen-manejo-dmv-california-espanol",
    title: "Simulacro Examen de Manejo DMV California en Español",
    shortTitle: "Examen DMV California",
    countrySlug: "estados-unidos",
    countryName: "Estados Unidos",
    countryFlag: "🇺🇸",
    category: "conducir",
    authority: "DMV California",
    passingScorePercent: 83,
    officialQuestionCount: 46,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Prepara el examen escrito del DMV de California (Clase C) completamente en español: señales, límites escolares, alcoholemia, giros y seguridad vial.",
    seoTitle: "Examen de Manejo DMV California en Español 2026 — Simulacro Gratis",
    seoDescription:
      "Practica el examen escrito del DMV California en español gratis. Preguntas actualizadas del manual de automovilista 2026 con explicación paso a paso.",
    officialTips: [
      "Para mayores de 18 años en California el examen tiene 46 preguntas y necesitas al menos 38 correctas (83%).",
      "Memoriza los colores de las aceras (curbs): rojo, amarillo, blanco, verde y azul.",
      "Presta especial atención a las reglas de autobús escolar con luces rojas intermitentes y zonas escolares.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas puedo fallar en el examen escrito del DMV de California?",
        answer:
          "Los solicitantes adultos tienen 46 preguntas y pueden fallar un máximo de 8 (necesitas 38 aciertos para aprobar). Tienes 3 oportunidades por solicitud.",
      },
      {
        question: "¿Puedo tomar el examen del DMV de California en español?",
        answer:
          "Sí, el DMV de California ofrece el examen de conocimientos escritos (Clase C) completamente en español, tanto en computadora en la oficina como en modalidad en línea supervisada.",
      },
    ],
    contextualOffer: {
      badge: "EE. UU. en Español",
      title: "Compara seguros de auto en California para conductores nuevos",
      description:
        "Cotiza cobertura mínima exigida por California y ahorra en tu primera póliza.",
      ctaLabel: "Ver guía de seguros CA",
      ctaUrl: "#recursos-pro",
      categoryTag: "seguros-us-ca",
    },
    questions: [
      {
        id: "dmv-ca-1",
        topic: "Aceras y Estacionamiento",
        question:
          "En California, ¿qué indica una acera (banqueta) pintada de color BLANCO?",
        options: [
          "No detenerse, estacionarse ni dejar pasajeros nunca",
          "Detenerse solo el tiempo necesario para subir o bajar pasajeros o correo",
          "Estacionamiento exclusivo para carga y descarga comercial",
          "Estacionamiento limitado a 30 minutos",
        ],
        correctIndex: 1,
        explanation:
          "En California, una acera blanca permite detenerse brevemente solo para recoger o dejar pasajeros o depositar correo.",
        difficulty: "media",
      },
      {
        id: "dmv-ca-2",
        topic: "Aceras y Estacionamiento",
        question:
          "Al estacionar cuesta arriba en una calle CON acera (curb), ¿hacia dónde debes girar las ruedas delanteras?",
        options: [
          "Hacia la acera (a la derecha)",
          "En dirección contraria a la acera (a la izquierda)",
          "Totalmente rectas",
          "No importa si pones el freno de mano",
        ],
        correctIndex: 1,
        explanation:
          "Regla 'Up, Up and Away': cuesta arriba con acera, gira las ruedas en dirección contraria a la acera (izquierda) para que si el auto rueda hacia atrás, la llanta tope con el borde.",
        difficulty: "trampa",
      },
      {
        id: "dmv-ca-3",
        topic: "Aceras y Estacionamiento",
        question:
          "¿A qué distancia mínima de una boca de incendios (fire hydrant) debes estacionarte en California?",
        options: ["5 pies", "10 pies", "15 pies", "25 pies"],
        correctIndex: 2,
        explanation:
          "La ley de California prohíbe estacionar a menos de 15 pies (unos 4,5 metros) de una boca de incendios.",
        difficulty: "basica",
      },
      {
        id: "dmv-ca-4",
        topic: "Límites y Zonas Escolares",
        question:
          "Cuando conduces cerca de una escuela mientras hay niños presentes fuera o cruzando la calle, ¿cuál es el límite de velocidad salvo señal distinta?",
        options: ["15 mph", "25 mph", "30 mph", "35 mph"],
        correctIndex: 1,
        explanation:
          "El límite estándar en zona escolar en California cuando hay niños presentes es de 25 mph (algunas zonas señalizadas bajan a 15 mph).",
        difficulty: "basica",
      },
      {
        id: "dmv-ca-5",
        topic: "Límites y Zonas Escolares",
        question:
          "¿Cuál es el límite de velocidad en un callejón (alley) en California?",
        options: ["10 mph", "15 mph", "20 mph", "25 mph"],
        correctIndex: 1,
        explanation:
          "En callejones, cruces de ferrocarril sin visibilidad y esquinas ciegas el límite en California es de 15 mph.",
        difficulty: "media",
      },
      {
        id: "dmv-ca-6",
        topic: "Límites y Zonas Escolares",
        question:
          "Un autobús escolar se detiene delante de ti y enciende sus luces ROJAS intermitentes. ¿Qué debes hacer?",
        options: [
          "Reducir a 15 mph y rebasar con precaución",
          "Detenerte por completo hasta que las luces rojas dejen de parpadear",
          "Tocar el claxon y cambiar al carril izquierdo",
          "Detenerte solo si ves niños cruzando",
        ],
        correctIndex: 1,
        explanation:
          "Debes detenerte por completo mientras las luces rojas estén parpadeando y permanecer detenido hasta que se apaguen y el autobús reanude la marcha (salvo que circules en sentido contrario en una carretera dividida por mediana física).",
        difficulty: "trampa",
      },
      {
        id: "dmv-ca-7",
        topic: "Alcohol y Reglas de Tránsito",
        question:
          "Para un conductor de 21 años o más en California, ¿qué concentración de alcohol en sangre (BAC) es ilegal para conducir un vehículo particular?",
        options: ["0.05% o más", "0.08% o más", "0.10% o más", "0.01% o más"],
        correctIndex: 1,
        explanation:
          "Para mayores de 21 años el límite legal es 0.08% BAC (para menores de 21 años es 0.01% y para comerciales 0.04%).",
        difficulty: "basica",
      },
      {
        id: "dmv-ca-8",
        topic: "Alcohol y Reglas de Tránsito",
        question:
          "¿Qué significa una luz de semáforo ROJA intermitente en una intersección?",
        options: [
          "Reduce la velocidad y cruza si no vienen autos",
          "Haz un alto total (como señal de STOP) y avanza solo cuando sea seguro",
          "El semáforo está descompuesto y tienes prioridad",
          "Solo se detienen los camiones",
        ],
        correctIndex: 1,
        explanation:
          "Una luz roja intermitente equivale exactamente a una señal de ALTO (STOP): detención completa antes de la línea, ceder paso y continuar cuando sea seguro.",
        difficulty: "basica",
      },
      {
        id: "dmv-ca-9",
        topic: "Alcohol y Reglas de Tránsito",
        question:
          "¿Con cuánta anticipación mínima debes activar la luz direccional antes de girar en una intersección en California?",
        options: ["50 pies", "100 pies", "200 pies", "300 pies"],
        correctIndex: 1,
        explanation:
          "El manual del DMV de California indica activar la direccional al menos 100 pies antes de doblar (y al menos 5 segundos antes de cambiar de carril en autopista).",
        difficulty: "media",
      },
    ],
  },
  {
    slug: "examen-manejo-dmv-florida-espanol",
    title: "Simulacro Examen de Manejo DMV Florida (FLHSMV) en Español",
    shortTitle: "Examen DMV Florida",
    countrySlug: "estados-unidos",
    countryName: "Estados Unidos",
    countryFlag: "🇺🇸",
    category: "conducir",
    authority: "FLHSMV (Florida Highway Safety)",
    passingScorePercent: 80,
    officialQuestionCount: 50,
    officialDurationMinutes: 60,
    year: 2026,
    summary:
      "Prepárate para el examen oficial de Clase E en Florida (50 preguntas en español): ley Move Over, puntos de licencia, velocidades y señales.",
    seoTitle: "Examen DMV Florida en Español 2026 — Simulacro Clase E Gratis",
    seoDescription:
      "Simulacro gratuito del examen de manejo de Florida (FLHSMV Clase E) en español. Practica con preguntas reales y aprueba con 80% o más.",
    officialTips: [
      "El examen oficial de Florida tiene 50 preguntas de opción múltiple y requieres 40 correctas (80%) para aprobar.",
      "La ley 'Move Over' en Florida aplica a vehículos de emergencia, grúas, servicio público y vehículos averiados con luces intermitentes.",
      "Memoriza las distancias mínimas de estacionamiento y el sistema de puntos por infracciones.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen de manejo en Florida?",
        answer:
          "El examen teórico Clase E de Florida consta de 50 preguntas y debes responder correctamente al menos 40 (80%) para aprobar.",
      },
      {
        question: "¿Qué es la ley Move Over en Florida?",
        answer:
          "Exige cambiar de carril al pasar cerca de un vehículo de emergencia, grúa o vehículo detenido en el arcén; si no puedes cambiar de carril con seguridad, debes reducir tu velocidad a 20 mph por debajo del límite.",
      },
    ],
    contextualOffer: {
      badge: "Florida en Español",
      title: "Curso TLSAE (4 horas) y seguro de auto en Florida",
      description:
        "Requisitos obligatorios para sacar tu primera licencia Clase E en Florida.",
      ctaLabel: "Ver requisitos Florida",
      ctaUrl: "#recursos-pro",
      categoryTag: "cursos-us-fl",
    },
    questions: [
      {
        id: "dmv-fl-1",
        topic: "Ley Move Over y Velocidades",
        question:
          "Según la ley 'Move Over' de Florida, si no puedes cambiar de carril con seguridad al pasar un vehículo de emergencia detenido en una vía con límite de 50 mph, ¿a qué velocidad debes bajar?",
        options: ["40 mph", "30 mph", "25 mph", "15 mph"],
        correctIndex: 1,
        explanation:
          "Debes reducir la velocidad a 20 mph por debajo del límite publicado (50 - 20 = 30 mph). Si el límite es 20 mph o menos, debes bajar a 5 mph.",
        difficulty: "trampa",
      },
      {
        id: "dmv-fl-2",
        topic: "Ley Move Over y Velocidades",
        question:
          "¿Cuál es el límite de velocidad estándar en zonas residenciales o comerciales en Florida si no hay señal que indique otro límite?",
        options: ["20 mph", "25 mph", "30 mph", "35 mph"],
        correctIndex: 2,
        explanation:
          "En Florida, el límite estatutario en áreas municipales comerciales o residenciales es de 30 mph, salvo señal contraria.",
        difficulty: "media",
      },
      {
        id: "dmv-fl-3",
        topic: "Ley Move Over y Velocidades",
        question:
          "¿A qué distancia mínima detrás de un vehículo de bomberos en servicio debes mantenerte en Florida?",
        options: ["200 pies", "300 pies", "500 pies", "100 pies"],
        correctIndex: 2,
        explanation:
          "La ley de Florida exige mantenerse al menos a 500 pies de distancia de un vehículo de bomberos respondiendo a una emergencia.",
        difficulty: "media",
      },
      {
        id: "dmv-fl-4",
        topic: "Señales y Carriles",
        question:
          "En Florida, ¿qué significa una señal de forma OCTAGONAL?",
        options: ["Ceda el paso", "Zona escolar", "Alto (STOP)", "Cruce de ferrocarril"],
        correctIndex: 2,
        explanation:
          "El octágono rojo se utiliza exclusivamente para las señales de ALTO (STOP).",
        difficulty: "basica",
      },
      {
        id: "dmv-fl-5",
        topic: "Señales y Carriles",
        question:
          "¿Cuándo debes encender las luces bajas (no solo luces diurnas) al conducir en Florida?",
        options: [
          "Solo de noche",
          "Al atardecer, de noche y siempre que llueva, haya niebla o humo",
          "Únicamente en autopistas interestatales",
          "Solo cuando el limpiaparabrisas esté en velocidad máxima",
        ],
        correctIndex: 1,
        explanation:
          "En Florida es obligatorio encender los faros delanteros entre el atardecer y el amanecer, y durante lluvia, humo o niebla (nunca uses luces de emergencia intermitentes en movimiento bajo lluvia fuerte salvo autopistas con límite ≥55 mph según reforma reciente, pero los faros sí son obligatorios siempre).",
        difficulty: "basica",
      },
      {
        id: "dmv-fl-6",
        topic: "Señales y Carriles",
        question:
          "¿Qué indica una doble línea amarilla continua en el centro de la calzada?",
        options: [
          "Se puede rebasar solo por el lado derecho",
          "Está prohibido rebasar desde ambos sentidos",
          "Carril exclusivo para giros a la izquierda",
          "Zona de estacionamiento nocturno",
        ],
        correctIndex: 1,
        explanation:
          "Dos líneas amarillas continuas prohíben adelantar o cruzar la línea central para rebasar en ambos sentidos de circulación.",
        difficulty: "basica",
      },
      {
        id: "dmv-fl-7",
        topic: "Puntos y Licencias",
        question:
          "En Florida, si acumulas 12 puntos en tu historial de conducción en un periodo de 12 meses, ¿cuánto tiempo te suspenden la licencia?",
        options: ["15 días", "30 días", "90 días", "1 año"],
        correctIndex: 1,
        explanation:
          "12 puntos en 12 meses conllevan una suspensión de 30 días; 18 puntos en 18 meses, 3 meses; 24 puntos en 36 meses, 1 año.",
        difficulty: "trampa",
      },
      {
        id: "dmv-fl-8",
        topic: "Puntos y Licencias",
        question:
          "Si cambias de domicilio en Florida, ¿cuántos días tienes para actualizar tu dirección en la licencia de conducir?",
        options: ["10 días", "30 días", "60 días", "90 días"],
        correctIndex: 1,
        explanation:
          "Debes actualizar tu dirección ante el FLHSMV dentro de los 30 días posteriores a tu mudanza.",
        difficulty: "media",
      },
      {
        id: "dmv-fl-9",
        topic: "Puntos y Licencias",
        question:
          "¿Es obligatorio el seguro PIP (Personal Injury Protection) para registrar un vehículo en Florida?",
        options: [
          "No, es opcional",
          "Sí, mínimo $10,000 en PIP y $10,000 en PDL (daños a propiedad)",
          "Solo para menores de 25 años",
          "Solo si el vehículo es financiado",
        ],
        correctIndex: 1,
        explanation:
          "Florida exige mantener al menos $10,000 de PIP y $10,000 de PDL activos para todo vehículo registrado con 4 ruedas.",
        difficulty: "trampa",
      },
    ],
  },
  {
    slug: "examen-manejo-cdmx-mexico",
    title: "Simulacro Examen de Manejo CDMX y Estado de México",
    shortTitle: "Examen Manejo CDMX",
    countrySlug: "mexico",
    countryName: "México",
    countryFlag: "🇲🇽",
    category: "conducir",
    authority: "SEMOVI CDMX / Reglamento de Tránsito",
    passingScorePercent: 80,
    officialQuestionCount: 20,
    officialDurationMinutes: 25,
    year: 2026,
    summary:
      "Practica el Reglamento de Tránsito de la CDMX para tramitar tu licencia de conducir: pirámide de movilidad, límites de velocidad, alcoholímetro y señalización.",
    seoTitle: "Examen de Manejo CDMX Gratis 2026 — Simulacro SEMOVI Reglamento",
    seoDescription:
      "Haz el simulacro del examen teórico de manejo CDMX 2026 gratis. Preguntas oficiales del Reglamento de Tránsito y guía SEMOVI con explicación inmediata.",
    officialTips: [
      "Conoce la Pirámide de la Movilidad: los peatones siempre están en el primer nivel de prioridad.",
      "Memoriza los límites de velocidad en vías de acceso controlado (80 km/h), vías primarias (50 km/h) y secundarias (40 km/h).",
      "Recuerda las normas sobre uso del celular, cinturón en todos los asientos y carriles exclusivos de Metrobús.",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas tiene el examen teórico de manejo en CDMX?",
        answer:
          "El examen teórico de evaluación de conocimientos viales suele constar de 20 preguntas basadas en la Guía Básica de Seguridad Vial y el Reglamento de Tránsito de la CDMX, requiriendo al menos 80% de aciertos.",
      },
      {
        question: "¿Cuál es el límite de alcohol en el alcoholímetro de la CDMX?",
        answer:
          "El límite máximo permitido para conductores particulares es de 0.4 mg/l en aire espirado (0.8 g/l en sangre); superarlo implica arresto administrativo en 'El Torito' y remisión del vehículo.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado México",
      title: "Cotiza tu seguro de auto obligatorio en CDMX",
      description:
        "En CDMX es obligatorio contar con póliza de Responsabilidad Civil vigente para circular.",
      ctaLabel: "Ver requisitos CDMX",
      ctaUrl: "#recursos-pro",
      categoryTag: "seguros-mx",
    },
    questions: [
      {
        id: "cdmx-1",
        topic: "Límites de Velocidad",
        question:
          "Según el Reglamento de Tránsito de la CDMX, ¿cuál es la velocidad máxima en vías primarias (como Insurgentes o Reforma) salvo señalamiento distinto?",
        options: ["60 km/h", "50 km/h", "40 km/h", "80 km/h"],
        correctIndex: 1,
        explanation:
          "En vías primarias de la CDMX el límite general es de 50 km/h; en vías de acceso controlado (Periférico, Viaducto) es de 80 km/h y en secundarias de 40 km/h.",
        difficulty: "basica",
      },
      {
        id: "cdmx-2",
        topic: "Límites de Velocidad",
        question:
          "¿Cuál es la velocidad máxima permitida en zonas escolares, de hospitales o de tránsito calmado en la CDMX?",
        options: ["30 km/h", "20 km/h", "10 km/h", "40 km/h"],
        correctIndex: 1,
        explanation:
          "En zonas escolares, de hospitales, asilos y albergues el límite máximo es de 20 km/h (y en estacionamientos o vías peatonales con acceso vehicular, 10 km/h).",
        difficulty: "media",
      },
      {
        id: "cdmx-3",
        topic: "Límites de Velocidad",
        question:
          "¿Cuál es la velocidad máxima en carriles centrales de vías de acceso controlado como Periférico o Circuito Interior?",
        options: ["70 km/h", "80 km/h", "90 km/h", "100 km/h"],
        correctIndex: 1,
        explanation:
          "En los carriles centrales de vías de acceso controlado de la CDMX la velocidad máxima permitida es de 80 km/h.",
        difficulty: "basica",
      },
      {
        id: "cdmx-4",
        topic: "Pirámide de Movilidad",
        question:
          "De acuerdo con la jerarquía de la movilidad en la CDMX, ¿quién tiene el primer nivel de prioridad en la vía pública?",
        options: [
          "El transporte público masivo",
          "Los ciclistas",
          "Los peatones, especialmente personas con discapacidad y movilidad limitada",
          "Los vehículos particulares",
        ],
        correctIndex: 2,
        explanation:
          "La pirámide coloca primero a peatones (con énfasis en personas vulnerables), segundo a ciclistas, tercero a transporte público, cuarto a transporte de carga y al final autos particulares.",
        difficulty: "basica",
      },
      {
        id: "cdmx-5",
        topic: "Pirámide de Movilidad",
        question:
          "Al rebasar a un ciclista en la CDMX, ¿qué distancia lateral mínima debes respetar?",
        options: ["0.5 metros", "1.0 metro", "1.5 metros", "2.5 metros"],
        correctIndex: 2,
        explanation:
          "El Reglamento de Tránsito obliga a guardar al menos 1.5 metros de distancia lateral al rebasar ciclistas.",
        difficulty: "media",
      },
      {
        id: "cdmx-6",
        topic: "Pirámide de Movilidad",
        question:
          "En un crucero con semáforo en rojo, ¿está permitida la vuelta continua a la derecha en la CDMX?",
        options: [
          "Sí, siempre que no vengan autos",
          "No, está prohibida salvo que exista señalamiento expreso que la autorice",
          "Sí, solo entre las 22:00 y las 06:00",
          "Sí, únicamente en vías secundarias",
        ],
        correctIndex: 1,
        explanation:
          "La vuelta continua a la derecha con luz roja está prohibida en la CDMX para proteger a peatones, excepto cuando una señal explícita lo permite.",
        difficulty: "trampa",
      },
      {
        id: "cdmx-7",
        topic: "Seguridad y Sanciones",
        question:
          "¿A partir de qué concentración de alcohol en aire espirado se prohíbe conducir un vehículo particular en la CDMX?",
        options: ["0.2 mg/l", "0.4 mg/l", "0.6 mg/l", "0.8 mg/l"],
        correctIndex: 1,
        explanation:
          "Superar 0.4 mg/l en aire espirado (o 0.8 g/l en sangre) constituye infracción grave con arresto inconmutable de 20 a 36 horas.",
        difficulty: "trampa",
      },
      {
        id: "cdmx-8",
        topic: "Seguridad y Sanciones",
        question:
          "¿Quiénes deben usar cinturón de seguridad en un automóvil particular en la CDMX?",
        options: [
          "Solo el conductor",
          "Conductor y copiloto únicamente",
          "Todos los ocupantes del vehículo, tanto delanteros como traseros",
          "Solo en vías de acceso controlado",
        ],
        correctIndex: 2,
        explanation:
          "Es obligatorio que todos los pasajeros utilicen cinturón de seguridad (y menores de 12 años viajen atrás con sistema de retención infantil si miden menos de 1.45 m).",
        difficulty: "basica",
      },
      {
        id: "cdmx-9",
        topic: "Seguridad y Sanciones",
        question:
          "¿Qué vehículos pueden invadir o circular por el carril confinado del Metrobús?",
        options: [
          "Cualquier vehículo en caso de embotellamiento",
          "Taxis con pasaje únicamente",
          "Solo unidades del sistema y vehículos de emergencia con sirena/torreta encendida",
          "Motocicletas de más de 250 cc",
        ],
        correctIndex: 2,
        explanation:
          "Invadir el carril confinado del transporte público es una falta grave sancionada con multa elevada y penalización de puntos.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-manejo-colombia-runt",
    title: "Simulacro Examen Teórico de Conducción Colombia (RUNT / CEA)",
    shortTitle: "Examen Conducir Colombia",
    countrySlug: "colombia",
    countryName: "Colombia",
    countryFlag: "🇨🇴",
    category: "conducir",
    authority: "Ministerio de Transporte / Código Nacional de Tránsito",
    passingScorePercent: 80,
    officialQuestionCount: 40,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Prepárate para el examen teórico en los CEA de Colombia (Categorías A2, B1 y C1): Código Nacional de Tránsito, señales reglamentarias, SOAT y velocidades.",
    seoTitle: "Simulacro Examen de Conducción Colombia 2026 — Test RUNT y CEA Gratis",
    seoDescription:
      "Practica el examen teórico de conducción en Colombia (Categorías A2 y B1) gratis. Preguntas actualizadas de la Ley 769 y Ley 2251 con explicación.",
    officialTips: [
      "La Ley 2251 (Ley Julián Esteban) fijó el límite urbano general en 50 km/h y en zonas escolares/residenciales en 30 km/h.",
      "Distingue bien las 3 familias de señales: Reglamentarias (rojo/blanco), Preventivas (amarillo/negro) e Informativas (azul/verde).",
      "Repasa los requisitos obligatorios de equipo de prevención y seguridad (botiquín, extintor, triángulos, linterna, tacos, llanta de repuesto).",
    ],
    faqs: [
      {
        question: "¿Con qué porcentaje se aprueba el examen teórico de conducción en Colombia?",
        answer:
          "En los Centros de Enseñanza Automovilística (CEA) y las pruebas teóricas reglamentadas se exige generalmente aprobar con un mínimo del 80% de respuestas correctas.",
      },
      {
        question: "¿Cuál es la velocidad máxima en vías urbanas en Colombia?",
        answer:
          "Según la Ley 2251 de 2022, la velocidad máxima en vías urbanas y carreteras municipales es de 50 km/h, y de 30 km/h en zonas escolares y residenciales.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado Colombia",
      title: "Guía de trámites RUNT, SOAT y revisión técnico-mecánica",
      description:
        "Checklist actualizado de documentos obligatorios para estrenar tu licencia B1 o A2.",
      ctaLabel: "Ver checklist Colombia",
      ctaUrl: "#recursos-pro",
      categoryTag: "tramites-co",
    },
    questions: [
      {
        id: "co-1",
        topic: "Código Nacional y Velocidades",
        question:
          "Según la Ley 2251 de 2022 en Colombia, ¿cuál es el límite máximo de velocidad general en vías urbanas?",
        options: ["60 km/h", "50 km/h", "40 km/h", "80 km/h"],
        correctIndex: 1,
        explanation:
          "La Ley 2251 redujo el límite urbano máximo general en Colombia de 60 km/h a 50 km/h (y 30 km/h en zonas escolares y residenciales).",
        difficulty: "trampa",
      },
      {
        id: "co-2",
        topic: "Código Nacional y Velocidades",
        question:
          "En carreteras nacionales y departamentales de doble calzada (sin pasos peatonales) en Colombia, ¿cuál es el límite máximo para vehículos particulares?",
        options: ["80 km/h", "90 km/h", "100 km/h", "120 km/h"],
        correctIndex: 3,
        explanation:
          "En vías de doble calzada sin pasos peatonales el límite máximo es de 120 km/h; en carreteras nacionales de una calzada es de 90 km/h.",
        difficulty: "media",
      },
      {
        id: "co-3",
        topic: "Código Nacional y Velocidades",
        question:
          "¿A qué distancia mínima de una esquina o intersección está prohibido estacionar en Colombia?",
        options: ["2 metros", "5 metros", "10 metros", "15 metros"],
        correctIndex: 1,
        explanation:
          "El Código Nacional de Tránsito prohíbe estacionar a menos de 5 metros de una intersección para no obstruir visibilidad ni giros.",
        difficulty: "basica",
      },
      {
        id: "co-4",
        topic: "Señales de Tránsito",
        question:
          "¿Qué función cumplen las señales de tránsito de color AMARILLO en forma de rombo en Colombia?",
        options: [
          "Indicar prohibiciones u obligaciones legales",
          "Advertir sobre peligros o condiciones especiales en la vía (Preventivas)",
          "Informar destinos turísticos y servicios",
          "Regular únicamente obras temporales",
        ],
        correctIndex: 1,
        explanation:
          "Las señales preventivas tienen fondo amarillo y símbolos negros en forma de rombo; advierten peligros próximos como curvas o resalto.",
        difficulty: "basica",
      },
      {
        id: "co-5",
        topic: "Señales de Tránsito",
        question:
          "¿Qué indica una señal de fondo NARANJA en una vía colombiana?",
        options: [
          "Zona escolar",
          "Señalización transitoria por obras o trabajos en la vía",
          "Vía exclusiva de bicicletas",
          "Peaje electrónico",
        ],
        correctIndex: 1,
        explanation:
          "El color naranja identifica señales transitorias utilizadas durante construcciones, reparaciones o cierres temporales de la vía.",
        difficulty: "basica",
      },
      {
        id: "co-6",
        topic: "Señales de Tránsito",
        question:
          "Al llegar a una glorieta (rompoy) en Colombia, ¿quién tiene prelación de paso?",
        options: [
          "El vehículo que va a ingresar por la derecha",
          "El vehículo que ya se encuentra circulando dentro de la glorieta",
          "El transporte público aunque esté afuera",
          "Quien llegue a mayor velocidad",
        ],
        correctIndex: 1,
        explanation:
          "Todo vehículo que ya circula dentro de la glorieta tiene prioridad sobre quienes desean ingresar.",
        difficulty: "basica",
      },
      {
        id: "co-7",
        topic: "Documentos y Seguridad",
        question:
          "¿Cuál es el grado de tolerancia de alcohol para conducir en Colombia (Ley 1696)?",
        options: [
          "Se permite hasta 1 cerveza (Grado 0 sin sanción)",
          "Tolerancia cero: desde Grado 0 (20–39 mg de etanol/100 ml de sangre) ya hay multa, suspensión e inmovilización",
          "Solo se sanciona desde Grado 2",
          "Aplica únicamente a conductores de servicio público",
        ],
        correctIndex: 1,
        explanation:
          "En Colombia rige tolerancia cero: incluso Grado 0 implica multa elevada, suspensión de la licencia por 1 año e inmovilización del vehículo.",
        difficulty: "trampa",
      },
      {
        id: "co-8",
        topic: "Documentos y Seguridad",
        question:
          "¿Cada cuánto tiempo debe realizar la Revisión Técnico-Mecánica un automóvil particular NUEVO en Colombia?",
        options: [
          "Al año de matrícula",
          "A los 2 años de matrícula",
          "A los 5 años a partir de la fecha de matrícula (y luego cada año)",
          "A los 6 años a partir de la matrícula",
        ],
        correctIndex: 2,
        explanation:
          "Con la reforma del Plan Nacional de Desarrollo (Ley 2294 de 2023), los vehículos particulares nuevos realizan su primera técnico-mecánica a los 5 años de matriculados (antes eran 6).",
        difficulty: "trampa",
      },
      {
        id: "co-9",
        topic: "Documentos y Seguridad",
        question:
          "¿Cuál de los siguientes elementos hace parte obligatoria del kit de carretera (equipo de prevención y seguridad) en Colombia?",
        options: [
          "Cámara de tablero (dashcam)",
          "Dos señales reflectivas en forma de triángulo, extintor, botiquín y dos tacos",
          "Cadenas para nieve",
          "Compresor eléctrico portátil",
        ],
        correctIndex: 1,
        explanation:
          "El artículo 30 del Código Nacional de Tránsito exige gato, cruceta, dos señales reflectivas, botiquín, extintor, dos tacos, caja de herramientas, llanta de repuesto y linterna.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-reglas-mtc-peru",
    title: "Simulacro Examen de Reglas MTC Perú (Categoría A-I)",
    shortTitle: "Examen Reglas MTC Perú",
    countrySlug: "peru",
    countryName: "Perú",
    countryFlag: "🇵🇪",
    category: "conducir",
    authority: "MTC (Ministerio de Transportes y Comunicaciones)",
    passingScorePercent: 87.5,
    officialQuestionCount: 40,
    officialDurationMinutes: 40,
    year: 2026,
    summary:
      "Practica el balotario oficial del MTC Perú para licencia A-I: infracciones muy graves, señales reguladoras, límites urbanos y preferencia de paso.",
    seoTitle: "Simulacro Examen de Reglas MTC Perú 2026 — Balotario A-I Gratis",
    seoDescription:
      "Haz el simulacro del examen de reglas MTC Perú categoría A-I gratis. Practica preguntas del balotario oficial 2026 y consigue tus 35 aciertos.",
    officialTips: [
      "El examen oficial del MTC consta de 40 preguntas en 40 minutos y necesitas mínimo 35 respuestas correctas (87.5%).",
      "Repasa los nuevos límites de velocidad urbana en Perú: 30 km/h en calles y jirones, 50 km/h en avenidas.",
      "Presta atención a las infracciones M (Muy Graves), G (Graves) y L (Leves).",
    ],
    faqs: [
      {
        question: "¿Cuántas preguntas debo acertar para aprobar el examen de reglas del MTC?",
        answer:
          "Necesitas responder correctamente al menos 35 de las 40 preguntas en un máximo de 40 minutos.",
      },
      {
        question: "¿Cuál es la velocidad máxima en avenidas y calles en Perú?",
        answer:
          "Desde la modificación del Reglamento Nacional de Tránsito, el límite es 30 km/h en calles y jirones, y 50 km/h en avenidas.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado Perú",
      title: "Guía paso a paso para tu brevete A-I en Touring / MTC",
      description:
        "Requisitos de examen médico, cita de reglas y circuitos de manejo.",
      ctaLabel: "Ver guía brevete A-I",
      ctaUrl: "#recursos-pro",
      categoryTag: "brevete-pe",
    },
    questions: [
      {
        id: "mtc-1",
        topic: "Velocidades y Reglamento",
        question:
          "En zonas urbanas del Perú, ¿cuál es el límite máximo de velocidad en CALLES y JIRONES?",
        options: ["40 km/h", "30 km/h", "50 km/h", "25 km/h"],
        correctIndex: 1,
        explanation:
          "El Reglamento Nacional de Tránsito fija 30 km/h como límite máximo en calles y jirones, y 50 km/h en avenidas.",
        difficulty: "trampa",
      },
      {
        id: "mtc-2",
        topic: "Velocidades y Reglamento",
        question:
          "¿Cuál es el límite máximo de alcohol en sangre permitido para conductores de vehículos particulares (Categoría A-I) en el Perú?",
        options: ["0.25 g/l", "0.50 g/l", "0.80 g/l", "0.10 g/l"],
        correctIndex: 1,
        explanation:
          "Para conductores particulares el límite es 0.50 gramos de alcohol por litro de sangre (para transporte público o de carga es 0.25 g/l).",
        difficulty: "media",
      },
      {
        id: "mtc-3",
        topic: "Velocidades y Reglamento",
        question:
          "¿Cuál es la velocidad máxima en avenidas urbanas en el Perú si no hay señal que indique un límite distinto?",
        options: ["60 km/h", "50 km/h", "45 km/h", "70 km/h"],
        correctIndex: 1,
        explanation:
          "En avenidas urbanas del Perú el límite máximo general es de 50 km/h.",
        difficulty: "basica",
      },
      {
        id: "mtc-4",
        topic: "Señales y Semáforos",
        question:
          "¿Qué indica una luz ÁMBAR (amarilla) intermitente en un semáforo según el Reglamento del MTC?",
        options: [
          "Detención obligatoria total",
          "Precaución: reducir velocidad y cruzar observando el entorno",
          "Acelerar antes de que cambie a rojo",
          "Prohibido girar a la izquierda",
        ],
        correctIndex: 1,
        explanation:
          "La luz amarilla intermitente advierte peligro y exige disminuir la velocidad y continuar con extrema precaución.",
        difficulty: "basica",
      },
      {
        id: "mtc-5",
        topic: "Señales y Semáforos",
        question:
          "Si un efectivo de la Policía Nacional del Perú asignado al control de tránsito da una indicación distinta a la del semáforo, ¿a quién debes obedecer?",
        options: [
          "Al semáforo",
          "Al efectivo de la Policía Nacional del Perú",
          "A la señal vertical más cercana",
          "A las líneas pintadas en la calzada",
        ],
        correctIndex: 1,
        explanation:
          "Las indicaciones del efectivo de la PNP prevalecen sobre cualquier semáforo, señal vertical o marca en el pavimento.",
        difficulty: "basica",
      },
      {
        id: "mtc-6",
        topic: "Señales y Semáforos",
        question:
          "En la pista, ¿qué indica una línea amarilla continua pintada junto al borde de la acera (sardinel)?",
        options: [
          "Zona de estacionamiento gratuito",
          "Prohibición de estacionar",
          "Paradero de taxis",
          "Zona de carga nocturna",
        ],
        correctIndex: 1,
        explanation:
          "El borde de acera pintado de amarillo indica prohibición de estacionar a lo largo de ese tramo.",
        difficulty: "basica",
      },
      {
        id: "mtc-7",
        topic: "Infracciones y Puntos",
        question:
          "¿Con cuántos puntos firmes acumulados en el Sistema de Control de Licencias por Puntos se suspende la licencia por primera vez en el Perú?",
        options: ["50 puntos", "80 puntos", "100 puntos", "120 puntos"],
        correctIndex: 2,
        explanation:
          "Al acumular 100 puntos firmes en un periodo de 24 meses se aplica la suspensión de la licencia (6 meses la primera vez).",
        difficulty: "trampa",
      },
      {
        id: "mtc-8",
        topic: "Infracciones y Puntos",
        question:
          "¿Cuál es la vigencia de la primera licencia de conducir Categoría A-I en el Perú si no cometes infracciones graves?",
        options: ["5 años", "8 años", "10 años", "3 años"],
        correctIndex: 2,
        explanation:
          "La licencia A-I tiene una vigencia de 10 años si el conductor no ha sido sancionado con infracciones muy graves o graves específicas.",
        difficulty: "media",
      },
      {
        id: "mtc-9",
        topic: "Infracciones y Puntos",
        question:
          "¿Qué documentos son obligatorios portar (en físico o digital autorizado) al conducir un auto particular en el Perú?",
        options: [
          "Solo el DNI",
          "Licencia de conducir, Tarjeta de Identificación Vehicular (TIVe), SOAT vigente y CITV si corresponde",
          "Pasaporte y recibo de luz",
          "Solo la licencia de conducir",
        ],
        correctIndex: 1,
        explanation:
          "Todo conductor debe contar con licencia vigente, TIV/TIVe, SOAT/CAT vigente y Certificado de Inspección Técnica Vehicular (CITV) cuando el vehículo supera los 3 años desde su fabricación.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-conaset-chile",
    title: "Simulacro Examen Teórico CONASET Chile (Clase B)",
    shortTitle: "Examen CONASET Chile",
    countrySlug: "chile",
    countryName: "Chile",
    countryFlag: "🇨🇱",
    category: "conducir",
    authority: "CONASET (Libro del Nuevo Conductor)",
    passingScorePercent: 87,
    officialQuestionCount: 35,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Practica el examen teórico municipal Clase B de Chile basado en el Libro del Nuevo Conductor: preguntas de doble puntaje, distancias de frenado y Ley de Tránsito.",
    seoTitle: "Examen Teórico CONASET Chile 2026 — Simulacro Clase B Gratis",
    seoDescription:
      "Haz el simulacro oficial del examen teórico CONASET Clase B en Chile gratis. Incluye preguntas clave del Libro del Nuevo Conductor con explicación.",
    officialTips: [
      "El examen oficial CONASET tiene 35 preguntas (3 de ellas valen doble puntaje = 38 puntos totales) y necesitas mínimo 33 puntos para aprobar.",
      "Las preguntas de doble puntaje siempre tratan sobre alcohol/drogas, velocidad y sistemas de retención infantil.",
      "Memoriza la regla de distancia de detención = distancia de reacción + distancia de frenado.",
    ],
    faqs: [
      {
        question: "¿Cuántos puntos necesito para aprobar el examen teórico Clase B en Chile?",
        answer:
          "El examen tiene 35 preguntas y un máximo de 38 puntos (porque 3 preguntas valen doble). Necesitas obtener al menos 33 puntos en un máximo de 45 minutos.",
      },
      {
        question: "¿Cuál es la velocidad máxima urbana en Chile?",
        answer:
          "Desde la Ley de Reducción de Velocidad, el límite máximo en zonas urbanas en Chile es de 50 km/h.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado Chile",
      title: "Resumen del Libro del Nuevo Conductor y SOAP",
      description:
        "Repasa los capítulos con preguntas de doble puntaje antes de tu hora municipal.",
      ctaLabel: "Ver resumen CONASET",
      ctaUrl: "#recursos-pro",
      categoryTag: "conaset-cl",
    },
    questions: [
      {
        id: "cl-1",
        topic: "Alcohol y Doble Puntaje",
        question:
          "En Chile, según la Ley Tolerancia Cero, ¿desde qué nivel de alcohol en sangre se considera 'conducción bajo la influencia del alcohol'?",
        options: ["0.1 g/l", "0.3 g/l", "0.5 g/l", "0.8 g/l"],
        correctIndex: 1,
        explanation:
          "De 0.3 a 0.79 g/l de alcohol en sangre es 'bajo la influencia del alcohol'; desde 0.8 g/l en adelante se tipifica como 'estado de ebriedad'.",
        difficulty: "trampa",
      },
      {
        id: "cl-2",
        topic: "Alcohol y Doble Puntaje",
        question:
          "¿Hasta qué edad los niños deben viajar obligatoriamente en un Sistema de Retención Infantil (silla o alzador) en los asientos traseros en Chile?",
        options: [
          "Hasta cumplir 4 años",
          "Hasta cumplir 6 años",
          "Hasta cumplir 9 años (o estatura de 135 cm y 33 kg)",
          "Hasta cumplir 12 años",
        ],
        correctIndex: 2,
        explanation:
          "En Chile es obligatorio usar sistema de retención infantil hasta cumplir 9 años (o 135 cm y 33 kg), y los menores de 12 años siempre deben viajar en el asiento trasero.",
        difficulty: "trampa",
      },
      {
        id: "cl-3",
        topic: "Alcohol y Doble Puntaje",
        question:
          "Si duplicas tu velocidad de circulación (por ejemplo de 40 km/h a 80 km/h), ¿qué ocurre aproximadamente con tu distancia de frenado?",
        options: [
          "Se mantiene igual",
          "Se duplica",
          "Se cuadruplica (aumenta 4 veces)",
          "Aumenta un 50%",
        ],
        correctIndex: 2,
        explanation:
          "La energía cinética crece con el cuadrado de la velocidad: al duplicar la velocidad, la distancia de frenado se multiplica por 4.",
        difficulty: "trampa",
      },
      {
        id: "cl-4",
        topic: "Velocidades y Distancias",
        question:
          "¿Cuál es el límite máximo de velocidad en zonas urbanas en Chile para vehículos livianos?",
        options: ["60 km/h", "50 km/h", "40 km/h", "70 km/h"],
        correctIndex: 1,
        explanation:
          "El límite máximo urbano en Chile es de 50 km/h (en zonas rurales con una pista por sentido es 100 km/h y con dos o más pistas por sentido es 120 km/h).",
        difficulty: "basica",
      },
      {
        id: "cl-5",
        topic: "Velocidades y Distancias",
        question:
          "¿De qué depende principalmente la distancia de REACCIÓN de un conductor?",
        options: [
          "Del estado de los neumáticos y la lluvia",
          "De la velocidad y del estado psicofísico del conductor (cansancio, alcohol, distracción)",
          "Del peso del vehículo únicamente",
          "Del tipo de frenos ABS",
        ],
        correctIndex: 1,
        explanation:
          "La distancia de reacción depende de la velocidad y del tiempo que tarda el conductor en percibir el peligro y pisar el freno.",
        difficulty: "media",
      },
      {
        id: "cl-6",
        topic: "Velocidades y Distancias",
        question:
          "Al adelantar a un ciclista en Chile, ¿cuál es la distancia lateral mínima exigida por la Ley de Convivencia Vial?",
        options: ["0.5 metros", "1.0 metro", "1.5 metros", "2.0 metros"],
        correctIndex: 2,
        explanation:
          "La Ley de Convivencia Vial exige mantener al menos 1.5 metros de distancia lateral al adelantar bicicletas o ciclos.",
        difficulty: "basica",
      },
      {
        id: "cl-7",
        topic: "Prioridad y Señales",
        question:
          "¿Qué debes hacer ante una señal 'CEDA EL PASO' al aproximarte a un cruce?",
        options: [
          "Detenerte obligatoriamente siempre por 3 segundos",
          "Reducir la velocidad hasta detenerte si es necesario para ceder el paso a los vehículos que circulan por la otra vía",
          "Tocar la bocina y cruzar primero",
          "Acelerar para integrarte rápido",
        ],
        correctIndex: 1,
        explanation:
          "A diferencia del PARE (que exige detención total siempre), CEDA EL PASO obliga a reducir velocidad y detenerse solo si vienen vehículos con preferencia.",
        difficulty: "basica",
      },
      {
        id: "cl-8",
        topic: "Prioridad y Señales",
        question:
          "Al estacionar cerca de un grifo contra incendios en Chile, ¿a qué distancia mínima debes dejar tu vehículo?",
        options: ["3 metros", "5 metros", "10 metros", "15 metros"],
        correctIndex: 1,
        explanation:
          "Está prohibido estacionar a menos de 5 metros de un grifo contra incendios y a menos de 10 metros de una esquina.",
        difficulty: "media",
      },
      {
        id: "cl-9",
        topic: "Prioridad y Señales",
        question:
          "¿Cuándo se deben encender las luces bajas obligatoriamente al circular por rutas interurbanas (carreteras) en Chile?",
        options: [
          "Solo de noche",
          "Las 24 horas del día, incluso con sol",
          "Solo en invierno",
          "Solo si hay neblina",
        ],
        correctIndex: 1,
        explanation:
          "En carreteras y rutas interurbanas de Chile es obligatorio circular con luces bajas (o luces diurnas DRL reglamentarias) encendidas las 24 horas.",
        difficulty: "basica",
      },
    ],
  },
  {
    slug: "examen-manejo-caba-argentina",
    title: "Simulacro Examen Teórico de Manejo CABA Argentina (Licencia B1)",
    shortTitle: "Examen Manejo CABA",
    countrySlug: "argentina",
    countryName: "Argentina",
    countryFlag: "🇦🇷",
    category: "conducir",
    authority: "GCBA (Gobierno de la Ciudad de Buenos Aires)",
    passingScorePercent: 85,
    officialQuestionCount: 40,
    officialDurationMinutes: 45,
    year: 2026,
    summary:
      "Prepara el examen teórico de licencia de conducir en CABA (Buenos Aires): prioridades de paso, avenidas vs calles, alcohol cero/límites y señales viales.",
    seoTitle: "Examen de Manejo CABA 2026 Gratis — Simulacro Teórico Buenos Aires",
    seoDescription:
      "Practica gratis el examen teórico de conducir de CABA (Licencia B1). Preguntas oficiales del manual del conductor con respuestas explicadas.",
    officialTips: [
      "El examen oficial en CABA tiene 40 preguntas y exige un 85% de respuestas correctas (34 aciertos) en 45 minutos.",
      "Presta especial atención a la diferencia entre la prioridad en calles vs avenidas en CABA.",
      "Los conductores principiantes deben llevar el cartel de 'Principiante' durante 6 meses y tienen Alcohol Cero.",
    ],
    faqs: [
      {
        question: "¿Con cuánto se aprueba el examen teórico de manejo en CABA?",
        answer:
          "El examen consta de 40 preguntas de opción múltiple en 45 minutos y se aprueba alcanzando el 85% de respuestas correctas (34 aciertos).",
      },
      {
        question: "¿Por cuánto tiempo un conductor principiante en CABA no puede circular por autopistas ni avenidas de alta velocidad?",
        answer:
          "Durante los primeros 6 meses debe exhibir el cartel de 'Principiante' y no puede circular por zonas céntricas restringidas, autopistas ni semiautopistas donde la velocidad máxima supere los 70 km/h.",
      },
    ],
    contextualOffer: {
      badge: "Recomendado Argentina",
      title: "Checklist de turnos y curso de educación vial CABA",
      description:
        "Todo lo que necesitas llevar el día del examen teórico y práctico en Parque Roca / sedes.",
      ctaLabel: "Ver guía trámites CABA",
      ctaUrl: "#recursos-pro",
      categoryTag: "tramites-ar",
    },
    questions: [
      {
        id: "ar-1",
        topic: "Velocidades en CABA",
        question:
          "En la Ciudad Autónoma de Buenos Aires (CABA), ¿cuál es la velocidad máxima permitida en CALLES comunes salvo señal contraria?",
        options: ["30 km/h", "40 km/h", "50 km/h", "60 km/h"],
        correctIndex: 1,
        explanation:
          "En CABA el límite máximo en calles es 40 km/h, en avenidas 60 km/h (excepto algunas señalizadas a 70 km/h) y en pasajes 20 km/h.",
        difficulty: "basica",
      },
      {
        id: "ar-2",
        topic: "Velocidades en CABA",
        question:
          "¿Cuál es la velocidad máxima permitida en pasajes y cruces ferroviarios a nivel sin barrera en CABA?",
        options: ["20 km/h", "30 km/h", "40 km/h", "15 km/h"],
        correctIndex: 0,
        explanation:
          "En pasajes y al cruzar vías férreas a nivel sin barrera el límite máximo es de 20 km/h.",
        difficulty: "media",
      },
      {
        id: "ar-3",
        topic: "Velocidades en CABA",
        question:
          "¿Cuál es la velocidad máxima en las avenidas de CABA como norma general?",
        options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
        correctIndex: 1,
        explanation:
          "La velocidad máxima general en avenidas de CABA es de 60 km/h.",
        difficulty: "basica",
      },
      {
        id: "ar-4",
        topic: "Prioridades de Paso",
        question:
          "En una encrucijada sin semáforo entre dos calles de igual jerarquía en CABA, ¿quién tiene prioridad de paso?",
        options: [
          "El vehículo que circula por la izquierda",
          "El vehículo que se presenta por la derecha",
          "El vehículo más grande",
          "Quien haga señas de luces primero",
        ],
        correctIndex: 1,
        explanation:
          "La prioridad absoluta en intersecciones sin señalizar corresponde al vehículo que aparece por la derecha (salvo excepciones expresas como ingreso a avenidas o vehículos de emergencia).",
        difficulty: "basica",
      },
      {
        id: "ar-5",
        topic: "Prioridades de Paso",
        question:
          "En CABA, si circulas por una calle común y llegas a una intersección sin semáforo con una AVENIDA, ¿quién tiene prioridad?",
        options: [
          "Quien viene por la derecha aunque sea por la calle",
          "Quien circula por la avenida",
          "El que llega primero",
          "Ambos deben turnarse uno y uno",
        ],
        correctIndex: 1,
        explanation:
          "El Código de Tránsito y Transporte de CABA establece que los vehículos que circulan por una avenida tienen prioridad sobre los que intentan ingresar o cruzarla desde una calle.",
        difficulty: "trampa",
      },
      {
        id: "ar-6",
        topic: "Prioridades de Paso",
        question:
          "En una rotonda sin señalización que indique lo contrario, ¿quién tiene prioridad de paso?",
        options: [
          "El que ingresa por la derecha",
          "El que circula por la rotonda y el que intenta salir de ella",
          "El transporte de carga",
          "El que circula más rápido",
        ],
        correctIndex: 1,
        explanation:
          "Tiene prioridad de paso el que circula por la rotonda sobre el que intenta ingresar, debiendo permitir también la salida de quienes abandonan la rotonda.",
        difficulty: "basica",
      },
      {
        id: "ar-7",
        topic: "Principiantes y Alcohol",
        question:
          "¿Cuál es el límite máximo de alcohol en sangre permitido para conductores PRINCIPIANTES en CABA?",
        options: ["0.5 g/l", "0.2 g/l", "0.0 g/l (Alcohol Cero)", "0.3 g/l"],
        correctIndex: 2,
        explanation:
          "Para conductores principiantes y profesionales rige 0.0 g/l (tolerancia cero). Además, en rutas nacionales de toda Argentina rige Alcohol Cero.",
        difficulty: "trampa",
      },
      {
        id: "ar-8",
        topic: "Principiantes y Alcohol",
        question:
          "¿Durante cuánto tiempo debe un conductor principiante en CABA exhibir el cartel identificatorio de 'Principiante' en el vehículo?",
        options: ["3 meses", "6 meses", "1 año", "2 años"],
        correctIndex: 1,
        explanation:
          "Los conductores principiantes deben portar el distintivo visible en la luneta trasera durante los primeros 6 meses.",
        difficulty: "basica",
      },
      {
        id: "ar-9",
        topic: "Principiantes y Alcohol",
        question:
          "En CABA, ¿cuál es el límite de alcohol en sangre para conductores de motovehículos (motos)?",
        options: ["0.5 g/l", "0.2 g/l", "0.0 g/l", "0.4 g/l"],
        correctIndex: 1,
        explanation:
          "En CABA el límite para conductores de motovehículos es de 0.2 g/l (y 0.5 g/l para acompañante; 0.5 g/l para autos particulares no principiantes).",
        difficulty: "trampa",
      },
    ],
  },
];
