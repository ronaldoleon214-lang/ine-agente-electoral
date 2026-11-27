export interface AgentQA {
  id: string;
  category: string;
  question: string;
  shortLabel: string;
  answer: string[];
  source: string;
  actionLabel?: string;
}

export interface ElectoralStage {
  number: string;
  title: string;
  period: string;
  summary: string;
  agentCapabilities: string[];
  keyTopics: string[];
}

export const QUICK_QUESTIONS: AgentQA[] = [
  {
    id: "credencial",
    category: "Credencial para Votar",
    shortLabel: "¿Cómo tramito o renuevo mi Credencial?",
    question: "¿Qué necesito para tramitar o renovar mi Credencial para Votar?",
    answer: [
      "Para tramitar, renovar por vigencia o actualizar tu domicilio en tu Credencial para Votar, debes agendar una cita en un Módulo de Atención Ciudadana (MAC) y presentar tres documentos originales:",
      "1. Documento de nacionalidad: Acta de nacimiento o carta de naturalización.",
      "2. Identificación con fotografía vigente: Pasaporte, cédula profesional, licencia de conducir, cartilla militar o credencial escolar/laboral.",
      "3. Comprobante de domicilio reciente (no mayor a 3 meses): Recibo de luz, agua, teléfono, predial o estado de cuenta bancario.",
      "El trámite es gratuito y, en promedio, tu credencial se entrega en un plazo de 7 a 15 días hábiles."
    ],
    source: "Lineamientos del Registro Federal de Electores · Módulo de Atención Ciudadana (MAC)",
    actionLabel: "Ubicar Módulo y Agendar Cita"
  },
  {
    id: "etapas",
    category: "Proceso Electoral",
    shortLabel: "¿Cuáles son las etapas del Proceso Electoral?",
    question: "¿Cuáles son las etapas oficiales del Proceso Electoral?",
    answer: [
      "De acuerdo con la Ley General de Instituciones y Procedimientos Electorales (LGIPE), el Proceso Electoral Ordinario se integra por cuatro etapas fundamentales:",
      "1. Preparación de la elección: Inicia con la primera sesión del Consejo General en septiembre del año previo. Incluye insaculación, capacitación de funcionariado de casilla, registro de candidaturas y producción de boletas.",
      "2. Jornada Electoral: Inicia a las 08:00 horas del primer domingo de junio y concluye con la clausura y entrega de paquetes electorales en los consejos distritales.",
      "3. Resultados y declaraciones de validez: Comprende el PREP, los Cómputos Distritales y la entrega de constancias de mayoría.",
      "4. Dictamen y declaraciones de validez (Calificación): Resolución de medios de impugnación ante el TEPJF y asignación de cargos por representación proporcional."
    ],
    source: "Art. 208 de la LGIPE · Manual de Proceso Electoral INE",
    actionLabel: "Ver línea de tiempo completa"
  },
  {
    id: "casilla",
    category: "Jornada Electoral",
    shortLabel: "¿Cómo ubico mi casilla y cómo voto?",
    question: "¿Cómo ubico mi casilla y qué debo llevar el día de la elección?",
    answer: [
      "El día de la Jornada Electoral las casillas operan de 08:00 a 18:00 horas (o hasta que vote la última persona formada a las 18:00 h).",
      "• Ubicación: Consulta tu sección electoral en el anverso de tu Credencial para Votar e ingrésala en el portal 'Ubica tu Casilla' junto con tu entidad federativa.",
      "• Requisito indispensable: Presentar tu Credencial para Votar vigente y estar inscrita o inscrito en la Lista Nominal de Electores.",
      "• Casillas especiales: Si te encuentras lejos de tu domicilio, puedes acudir a una casilla especial (cuentan con dotación limitada de boletas).",
      "• Accesibilidad: Las personas adultas mayores, con discapacidad o mujeres embarazadas tienen preferencia en la fila, así como acceso a mamparas especiales y plantillas Braille."
    ],
    source: "Reglamento de Elecciones · Guía de la Jornada Electoral INE",
    actionLabel: "Consultar Ubica tu Casilla"
  },
  {
    id: "prep-computos",
    category: "Resultados y Certeza",
    shortLabel: "¿Cuál es la diferencia entre PREP y Cómputos?",
    question: "¿Qué diferencia hay entre Conteo Rápido, PREP y Cómputos Distritales?",
    answer: [
      "Cada mecanismo cumple una función distinta para garantizar certeza y transparencia:",
      "• Conteo Rápido: Ejercicio estadístico basado en una muestra representativa de casillas que estima tendencias de votación la misma noche de la elección.",
      "• PREP (Programa de Resultados Electorales Preliminares): Captura y publica en tiempo real las actas de escrutinio y cómputo conforme llegan a los Centros de Acopio. Es informativo, no definitivo.",
      "• Cómputos Distritales: Inician el miércoles siguiente a la elección. Son la suma oficial y legal de todas las actas (y recuento de paquetes cuando marca la ley) que otorga validez legal a los resultados."
    ],
    source: "Reglamento de Elecciones INE · Dirección Ejecutiva de Organización Electoral"
  },
  {
    id: "observacion",
    category: "Participación Ciudadana",
    shortLabel: "¿Cómo ser Observador/a Electoral o SE/CAE?",
    question: "¿Cómo puedo participar como Observador/a Electoral o Capacitador/a?",
    answer: [
      "La ciudadanía puede participar activamente en la vigilancia y organización de la elección mediante dos vías principales:",
      "• Observación Electoral: Ciudadanas y ciudadanos mexicanos en pleno goce de sus derechos civiles y políticos, sin militancia ni candidaturas recientes, que toman el curso de capacitación del INE para presenciar la instalación, votación y cómputos.",
      "• Supervisores/as y Capacitadores/as-Asistentes Electorales (SE y CAE): Personal eventual contratado mediante convocatoria pública para visitar, notificar y capacitar a las personas sorteadas como funcionariado de casilla, además de asistir durante la Jornada Electoral."
    ],
    source: "Convocatorias Públicas INE · Dirección Ejecutiva de Capacitación Electoral y Educación Cívica"
  },
  {
    id: "conoceles",
    category: "Voto Informado",
    shortLabel: "¿Qué es 'Candidatas y Candidatos, Conóceles'?",
    question: "¿Dónde puedo consultar las propuestas y trayectoria de las candidaturas?",
    answer: [
      "El sistema oficial 'Candidatas y Candidatos, Conóceles' es la plataforma de transparencia del INE y los OPL donde puedes consultar de forma gratuita e imparcial:",
      "• Trayectoria académica, profesional y experiencia pública de cada candidatura.",
      "• Principales propuestas de campaña y visión de gobierno o legislativa.",
      "• Cuestionario de identidad (información voluntaria sobre pertenencia a grupos de atención prioritaria).",
      "Este agente nunca recomienda ni orienta el voto hacia ninguna fuerza política; únicamente facilita el acceso equitativo a la información oficial."
    ],
    source: "Lineamientos del Sistema 'Candidatas y Candidatos, Conóceles' · INE"
  }
];

export const FUNCIONARIADO_QUESTIONS: AgentQA[] = [
  {
    id: "instalacion",
    category: "Instalación (07:30 h)",
    shortLabel: "¿A qué hora se instala la casilla y quiénes participan?",
    question: "¿Cómo se realiza la instalación de la casilla a las 07:30 horas?",
    answer: [
      "Las personas integrantes de la Mesa Directiva de Casilla (Presidencia, Secretarías y Escrutadores) deben presentarse a las 07:30 horas para instalar la casilla antes de iniciar la votación a las 08:00 h.",
      "1. Verifican el material electoral (urnas transparentes, mamparas, tinta indeleble, marcadoras y boletas foliadas).",
      "2. Arman las urnas frente a las representaciones de partidos y observadores acreditados, mostrando que están vacías.",
      "3. Llenan y firman el apartado de instalación del Acta de la Jornada Electoral."
    ],
    source: "Manual de la y el Funcionario de Casilla · DECEYEC INE",
    actionLabel: "Checklist de apertura 07:30 h"
  },
  {
    id: "voto-valido",
    category: "Escrutinio y Cómputo",
    shortLabel: "¿Cómo sé si un voto es válido o nulo?",
    question: "¿Qué criterios determinan si una boleta cuenta como voto válido o nulo?",
    answer: [
      "Al cierre de la votación (18:00 h o al votar la última persona formada), la Mesa Directiva clasifica los votos:",
      "• Voto válido: Cuando la intención del elector es clara en un solo emblema, o en varios emblemas de partidos coaligados (se registra en el apartado de coalición correspondiente).",
      "• Voto nulo: Cuando se marcan dos o más emblemas de partidos que NO están coaligados, cuando la boleta está en blanco o cuando las marcas impiden identificar la intención del voto.",
      "• Candidaturas no registradas: Se contabilizan en el recuadro específico destinado para ello."
    ],
    source: "Cuadernillo de Consulta sobre Votos Válidos y Votos Nulos · INE",
    actionLabel: "Ver guía de votos válidos"
  },
  {
    id: "actas-paquete",
    category: "Cierre y Paquete Electoral",
    shortLabel: "¿Cómo se llena el acta y se entrega el paquete?",
    question: "¿Qué sigue después del conteo de votos y cómo se entrega el paquete electoral?",
    answer: [
      "Una vez concluido el escrutinio y cómputo:",
      "1. Se llena el Acta de Escrutinio y Cómputo y se entregan copias legibles a las representaciones de partidos políticos y candidaturas independientes.",
      "2. Se publica el cartel de resultados en el exterior de la casilla para conocimiento de la ciudadanía.",
      "3. Se integra el paquete electoral (expediente, boletas sobrantes, votos válidos y nulos) y la Presidencia, apoyada por el CAE, lo traslada de inmediato al Consejo Distrital."
    ],
    source: "Art. 295–299 de la LGIPE · Guía del Funcionariado de Casilla",
    actionLabel: "Protocolo de traslado CRyT"
  },
  {
    id: "sustitucion",
    category: "Ausencias en Casilla",
    shortLabel: "¿Qué pasa si falta un funcionario a las 08:15 h?",
    question: "¿Qué procedimiento aplica si no llegan todos los funcionarios a las 08:15 h?",
    answer: [
      "Si a las 08:15 horas no se ha integrado la totalidad de la Mesa Directiva de Casilla, la ley establece el corrimiento de cargos:",
      "• Las personas funcionarias presentes recorren los puestos en orden de prelación (Secretarías y Escrutadores).",
      "• Si aún faltan integrantes, la Presidencia designa de entre las personas electoras que se encuentren formadas en la fila, verificando que cuenten con Credencial para Votar de esa sección electoral."
    ],
    source: "Art. 274 de la LGIPE · Procedimiento de Integración de Casillas"
  }
];

export const OBSERVACION_QUESTIONS: AgentQA[] = [
  {
    id: "acreditacion",
    category: "Acreditación",
    shortLabel: "¿Qué requisitos necesito para ser Observador/a?",
    question: "¿Cuáles son los requisitos para acreditarme como Observador u Observadora Electoral?",
    answer: [
      "De acuerdo con la LGIPE y la convocatoria del Consejo General del INE, debes cumplir con:",
      "1. Ser ciudadana o ciudadano mexicano en pleno goce de tus derechos civiles y políticos.",
      "2. No ser, ni haber sido, miembro de dirigencias nacionales, estatales o municipales de partido político u organización política en los últimos 3 años.",
      "3. No haber sido candidata o candidato a puesto de elección popular en los últimos 3 años.",
      "4. Tomar el curso de capacitación presencial o virtual impartido por el INE o los OPL."
    ],
    source: "Art. 217 de la LGIPE · Convocatoria de Observación Electoral INE",
    actionLabel: "Portal de registro de Observación"
  },
  {
    id: "derechos-limites",
    category: "Derechos y Límites",
    shortLabel: "¿Qué puedo hacer y qué está prohibido en casilla?",
    question: "¿Qué actividades puedo realizar dentro de la casilla y cuáles están prohibidas?",
    answer: [
      "Con tu acreditación oficial puedes presenciar todas las etapas de la Jornada Electoral (instalación, votación, escrutinio, publicación de resultados y clausura) sin obstaculizar el trabajo de la Mesa Directiva.",
      "Está estrictamente prohibido: sustituir u obstaculizar a las autoridades electorales, hacer proselitismo, externar opiniones a favor o en contra de candidaturas, ofender o difamar a instituciones y declarar triunfos antes de los cómputos oficiales."
    ],
    source: "Reglamento de Elecciones · Guía de Observación Electoral INE",
    actionLabel: "Decálogo de la Observación"
  },
  {
    id: "computos-obs",
    category: "Cómputos y Voto Anticipado",
    shortLabel: "¿Puedo observar los Cómputos Distritales y Voto Anticipado?",
    question: "¿La acreditación incluye el Voto Anticipado y los Cómputos Distritales?",
    answer: [
      "Sí. La acreditación de Observación Electoral abarca todo el territorio nacional y te faculta para observar:",
      "• Modalidades especiales como el Voto Anticipado y el Voto de Personas en Prisión Preventiva (bajo protocolos de seguridad).",
      "• Los Cómputos Distritales que inician el miércoles posterior a la Jornada Electoral.",
      "• El funcionamiento del PREP y las sesiones de los Consejos Locales y Distritales."
    ],
    source: "Lineamientos de Observación Electoral · INE"
  }
];

export const FOLLOWUP_ANSWERS: Record<
  string,
  { content: string[]; source: string }
> = {
  "Ubicar Módulo y Agendar Cita": {
    content: [
      "Para agendar tu cita en un Módulo de Atención Ciudadana (MAC):",
      "• Ingresa al Sistema de Atención Ciudadana en ine.mx o llama a INETEL (800 433 2000).",
      "• Selecciona tu entidad federativa, municipio y el módulo más cercano a tu domicilio o trabajo.",
      "• Elige fecha y horario disponible; recibirás un folio de confirmación que deberás presentar junto con tus 3 documentos originales.",
      "• Tip: Si eres persona con discapacidad, adulta mayor o mujer embarazada, cuentas con atención preferente."
    ],
    source: "Sistema de Citas MAC · Registro Federal de Electores INE"
  },
  "Consultar Ubica tu Casilla": {
    content: [
      "Así consultas tu casilla en menos de 1 minuto:",
      "1. Localiza el número de 'SECCIÓN' (4 dígitos) en la parte frontal inferior de tu Credencial para Votar.",
      "2. Entra a ubicatucasilla.ine.mx, selecciona tu entidad e ingresa tu sección electoral.",
      "3. El sistema te mostrará la dirección exacta, horario (08:00 a 18:00 h) y si te corresponde casilla Básica o Contigua según tu apellido."
    ],
    source: "Portal Ubica tu Casilla · Dirección Ejecutiva de Organización Electoral"
  },
  "Checklist de apertura 07:30 h": {
    content: [
      "Checklist rápido de apertura para la Mesa Directiva de Casilla (07:30 h):",
      "• Verificar nombramientos de Presidencia, Secretarías y Escrutadores.",
      "• Contar y rubricar las boletas electorales recibidas en presencia de representaciones.",
      "• Armar urnas transparentes y mamparas garantizando el secreto del voto.",
      "• Llenar el apartado de Instalación en el Acta de la Jornada Electoral y abrir votación a las 08:00 h."
    ],
    source: "Manual de Capacitación Electoral · DECEYEC INE"
  },
  "Ver guía de votos válidos": {
    content: [
      "Criterios clave del Cuadernillo de Votos Válidos y Nulos:",
      "• Marca en un solo recuadro (cualquier símbolo claro como X, paloma o texto): Voto válido para ese partido o candidatura.",
      "• Marca en dos o más partidos coaligados: Voto válido para la coalición (el voto para la candidatura cuenta completo y se reparte conforme a la ley).",
      "• Marca en partidos NO coaligados o boleta totalmente en blanco: Se clasifica como Voto Nulo."
    ],
    source: "Cuadernillo de Consulta sobre Votos Válidos y Votos Nulos · INE"
  },
  "Protocolo de traslado CRyT": {
    content: [
      "Traslado seguro del Paquete Electoral al cierre de la casilla:",
      "• El paquete sellado y firmado por quienes integran la mesa se entrega al Consejo Distrital o mediante los Centros de Recepción y Traslado (CRyT).",
      "• Se acompaña del sobre PREP por fuera del paquete para su digitalización inmediata.",
      "• Las representaciones de partidos y observadores pueden acompañar el traslado."
    ],
    source: "Reglamento de Elecciones · Mecanismos de Recolección y Traslado INE"
  },
  "Portal de registro de Observación": {
    content: [
      "Pasos para registrarte como Observador u Observadora Electoral:",
      "1. Ingresa al portal público de Observación Electoral en ine.mx y crea tu solicitud en línea o acude a tu Junta Local/Distrital.",
      "2. Adjunta tu fotografía digital, copia de tu Credencial para Votar vigente y carta bajo protesta de decir verdad.",
      "3. Completa el curso de capacitación (en línea o presencial) para recibir tu acreditación oficial."
    ],
    source: "Convocatoria Pública de Observación Electoral · INE"
  },
  "Decálogo de la Observación": {
    content: [
      "Principios de actuación para Observadoras y Observadores Electorales:",
      "• Portar en todo momento tu gafete de acreditación visible.",
      "• Observar con objetividad e imparcialidad todas las etapas de la jornada.",
      "• Abstenerse de intervenir en decisiones de la Mesa Directiva o realizar proselitismo.",
      "• Presentar, si lo deseas, tu informe final ante la autoridad electoral."
    ],
    source: "Guía de Observación Electoral · DECEYEC INE"
  }
};

export const EXTRA_ELECTORAL_QA: Array<{
  keywords: string[];
  qa: AgentQA;
}> = [
  {
    keywords: ["robo", "extravi", "perdi", "perdida", "robaron", "reimpresion"],
    qa: {
      id: "extravio",
      category: "Robo o Extravío",
      shortLabel: "Robo o extravío de Credencial",
      question: "¿Qué hago si perdí o me robaron mi Credencial para Votar?",
      answer: [
        "Si extraviaste o te robaron tu Credencial para Votar:",
        "1. Reporta de inmediato el robo o extravío en INETEL (800 433 2000) para proteger tus datos.",
        "2. Agenda una cita en un Módulo de Atención Ciudadana (MAC) para solicitar una reposición o reimpresión.",
        "3. Si estás dentro del periodo previo a la elección en que ya cerró el Padrón, puedes solicitar una 'Reimpresión' sin cambios de datos hasta la fecha límite que fije el Consejo General."
      ],
      source: "Lineamientos del Registro Federal de Electores · INE"
    }
  },
  {
    keywords: ["extranjero", "fuera de mexico", "consulado", "postal", "electronico"],
    qa: {
      id: "voto-extranjero",
      category: "Voto en el Extranjero",
      shortLabel: "Voto desde el extranjero",
      question: "¿Cómo puedo votar si vivo fuera de México?",
      answer: [
        "Las mexicanas y los mexicanos residentes en el extranjero pueden votar registrándose en la Lista Nominal de Electores Residentes en el Extranjero (LNERE) a través de votoextranjero.mx.",
        "Existen tres modalidades: voto electrónico por internet, voto postal y voto presencial en sedes consulares habilitadas."
      ],
      source: "Portal Voto de las y los Mexicanos Residentes en el Extranjero · INE"
    }
  },
  {
    keywords: ["delito", "denuncia", "compra", "coaccion", "fisel", "fepade", "multa"],
    qa: {
      id: "delitos-electorales",
      category: "Delitos Electorales",
      shortLabel: "Denuncia de delitos electorales",
      question: "¿Dónde denuncio la compra de votos o coacción electoral?",
      answer: [
        "La compra o coacción del voto, la retención de credenciales y el uso indebido de recursos públicos son delitos electorales.",
        "Puedes denunciarlos de forma gratuita y confidencial ante la Fiscalía Especializada en materia de Delitos Electorales (FISEL) en fisel.fgr.org.mx o al teléfono 800 833 7233."
      ],
      source: "Ley General en Materia de Delitos Electorales · FISEL / INE"
    }
  },
  {
    keywords: ["discapacidad", "braille", "accesible", "embarazada", "adulto mayor"],
    qa: {
      id: "voto-accesible",
      category: "Inclusión y Accesibilidad",
      shortLabel: "Voto accesible",
      question: "¿Qué medidas de accesibilidad existen en las casillas?",
      answer: [
        "El INE garantiza el ejercicio del voto en igualdad de condiciones:",
        "• Paso preferente en la fila para personas adultas mayores, con discapacidad o mujeres embarazadas.",
        "• Mamparas especiales adaptadas para personas en silla de ruedas o de talla baja.",
        "• Plantillas Braille y lupas Fresnel disponibles en cada casilla, además de la posibilidad de ser asistido por una persona de tu entera confianza."
      ],
      source: "Protocolo para la Inclusión de Personas con Discapacidad · INE"
    }
  },
  {
    keywords: ["insaculacion", "sorteo", "mes", "letra", "seleccion"],
    qa: {
      id: "insaculación",
      category: "Integración de Casillas",
      shortLabel: "Cómo se elige al funcionariado",
      question: "¿Cómo se sortean las personas funcionarias de casilla?",
      answer: [
        "Mediante un doble sorteo (insaculación) público y transparente:",
        "1. El Consejo General sortea un mes del calendario y una letra del apellido.",
        "2. Se selecciona al 13% de la Lista Nominal de cada sección para ser visitados y capacitados por las y los CAE.",
        "3. Quienes cumplen los requisitos legales integran la segunda insaculación para asignar presidencias, secretarías y escrutadores."
      ],
      source: "Art. 254 de la LGIPE · Estrategia de Capacitación y Asistencia Electoral"
    }
  }
];

export const ELECTORAL_STAGES: ElectoralStage[] = [
  {
    number: "01",
    title: "Preparación de la Elección",
    period: "Septiembre previo – Víspera de la Jornada",
    summary:
      "Etapa de mayor volumen de dudas administrativas: credencialización, convocatorias SE/CAE, insaculación, registro de candidaturas y veda electoral.",
    agentCapabilities: [
      "Orientación paso a paso para trámites en MAC y citas",
      "Requisitos y fechas límite de convocatorias SE/CAE y Observación",
      "Explicación clara de precampañas, intercampañas, campañas y veda"
    ],
    keyTopics: ["Credencial para Votar", "Insaculación", "Conóceles", "Veda Electoral"]
  },
  {
    number: "02",
    title: "Jornada Electoral",
    period: "Primer domingo de junio · 08:00 a 18:00 h",
    summary:
      "Atención de alta concurrencia en tiempo real para millones de votantes y funcionariado de casilla ante incidencias o dudas operativas.",
    agentCapabilities: [
      "Guía inmediata para ubicar casillas ordinarias y especiales",
      "Resolución de dudas sobre boletas válidas, votos nulos y accesibilidad",
      "Soporte operativo rápido para presidencias, secretarías y escrutadores"
    ],
    keyTopics: ["Ubica tu Casilla", "Casillas Especiales", "Voto Accesible", "Actas"]
  },
  {
    number: "03",
    title: "Resultados y Cómputos",
    period: "Noche de la elección y semana posterior",
    summary:
      "Combate a la desinformación explicando con rigor técnico y lenguaje ciudadano la diferencia entre Conteo Rápido, PREP y Cómputos Distritales.",
    agentCapabilities: [
      "Explicación pedagógica de actas, paquetes y causales de recuento",
      "Enlaces directos a portales oficiales de resultados en tiempo real",
      "Respuestas verificadas ante preguntas sobre inconsistencias o boletas"
    ],
    keyTopics: ["Conteo Rápido", "PREP", "Cómputos Distritales", "Recuento"]
  },
  {
    number: "04",
    title: "Calificación y Asignación",
    period: "Cierre del Proceso Electoral",
    summary:
      "Transparencia sobre medios de impugnación, entrega de constancias de mayoría y asignación de representación proporcional.",
    agentCapabilities: [
      "Explicación de competencias entre el INE y el TEPJF",
      "Consulta sobre representación proporcional y paridad de género",
      "Cierre estadístico de participación ciudadana y memorias electorales"
    ],
    keyTopics: ["TEPJF", "Impugnaciones", "Constancias", "Paridad"]
  }
];
