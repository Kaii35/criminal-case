import { CaseData } from '@/types';

export const caseData: CaseData = {
  caseNumber: "CTI-2026-05147",
  title: "Homicidio con Arma de Fuego",
  classification: "HOMICIDIO AGRAVADO",
  date: "14 de mayo de 2026",
  time: "18:50 horas (estimada)",
  location: "Pasillo Bloque X - Universidad de Medellín",
  status: "EN INVESTIGACIÓN",

  initialReport: {
    callTime: "18:52",
    caller: "Vigilante de la universidad",
    callDescription: "Persona tendida en el suelo con aparente herida por arma de fuego",
    dispatchTime: "18:56",
    arrivalTime: "19:08",
    observations: [
      "Cuerpo sin signos vitales",
      "Mancha hemática en el tórax",
      "Escena cerrada (pasillo universitario)"
    ],
    firstResponder: {
      unit: "Cuadrante X",
      actions: [
        "Verificación de signos vitales (negativos)",
        "Acordonamiento del área",
        "Solicitud de apoyo médico y Policía Judicial"
      ]
    },
    medicalConfirmation: "19:22",
    ctiArrival: "19:37"
  },

  crimeScene: {
    type: "Pasillo interno universitario",
    lighting: "Artificial",
    conditions: [
      "Sin signos de lucha",
      "Sin desorden visible",
      "Escena relativamente limpia",
      "Tránsito universitario habitual"
    ],
    bodyPosition: {
      position: "Decúbito supino",
      wounds: "Heridas visibles en región torácica",
      defenseMarks: "Sin signos de defensa"
    },
    distances: [
      { element: "Vainilla (cartucho)", distance: "1.5 metros del cuerpo" },
      { element: "Escopeta", distance: "4 metros del cuerpo" }
    ],
    interactiveElements: [
      {
        id: "body",
        name: "Cuerpo de la víctima",
        x: 50,
        y: 52,
        width: 8,
        height: 18,
        type: "critical",
        description: "Masculino, 23 años, posición decúbito supino. Heridas visibles en región torácica. Sin signos de defensa.",
        empReference: "EMP-03"
      },
      {
        id: "shell",
        name: "Vainilla (Cartucho)",
        x: 64,
        y: 38,
        width: 4,
        height: 4,
        type: "evidence",
        description: "Cartucho percutido calibre 12 gauge. Evidencia balística principal. Ubicado a 1.5 metros del cuerpo.",
        empReference: "EMP-01"
      },
      {
        id: "shotgun",
        name: "Escopeta",
        x: 24,
        y: 72,
        width: 18,
        height: 5,
        type: "weapon",
        description: "Escopeta calibre 12. Abandonada por el agresor a 4 metros del cuerpo, hacia la entrada del pasillo.",
        empReference: "EMP-04"
      },
      {
        id: "wallet",
        name: "Billetera",
        x: 59,
        y: 66,
        width: 5,
        height: 4,
        type: "evidence",
        description: "Billetera de la víctima con documento, dinero intacto y tarjetas. Descarta móvil de hurto.",
        empReference: "EMP-06"
      },
      {
        id: "bloodstain",
        name: "Mancha hemática",
        x: 52,
        y: 52,
        width: 12,
        height: 8,
        type: "biological",
        description: "Mancha hemática extensa en región torácica, consistente con trauma por arma de fuego."
      }
    ]
  },

  evidences: [
    {
      id: "emp-01",
      code: "EMP-01",
      name: "Vainilla (Cartucho de escopeta)",
      type: "Balístico",
      description: "Cartucho percutido de escopeta",
      technicalDetails: [
        "Tipo: Cartucho percutido",
        "Calibre: 12 gauge (estándar)",
        "Estado: Disparado recientemente",
        "Ubicación: 1.5 metros del cuerpo"
      ],
      forensicValue: "CRÍTICO - Evidencia balística principal que vincula el arma con el disparo",
      location: "1.5 metros del cuerpo, hacia el este",
      collectionMethod: "Pinzas metálicas estériles",
      packaging: "Sobre de papel kraft rotulado",
      destination: "Laboratorio de Balística - CTI",
      chainOfCustody: [
        { time: "19:45", action: "Fijación fotográfica", responsible: "Investigador CTI" },
        { time: "19:52", action: "Recolección con pinzas", responsible: "Técnico criminalístico" },
        { time: "19:55", action: "Embalaje en sobre de papel", responsible: "Técnico criminalístico" },
        { time: "20:30", action: "Transporte a laboratorio", responsible: "Cadena de custodia CTI" }
      ]
    },
    {
      id: "emp-02",
      code: "EMP-02",
      name: "Proyectiles (Perdigones)",
      type: "Balístico",
      description: "Múltiples perdigones extraídos del cuerpo",
      technicalDetails: [
        "Tipo: Perdigones de plomo",
        "Cantidad: Múltiples impactos en tórax",
        "Patrón de dispersión: Reducido (indica corta distancia)",
        "Extracción: Durante necropsia"
      ],
      forensicValue: "ALTO - Confirman tipo de munición y distancia del disparo",
      location: "Extraídos del cuerpo de la víctima",
      collectionMethod: "Extracción durante procedimiento de necropsia",
      packaging: "Frasco de vidrio con solución salina",
      destination: "Laboratorio de Balística - CTI",
      chainOfCustody: [
        { time: "21:00", action: "Inicio de necropsia", responsible: "Médico forense" },
        { time: "22:15", action: "Extracción de proyectiles", responsible: "Médico forense" },
        { time: "22:20", action: "Embalaje en frasco estéril", responsible: "Auxiliar forense" },
        { time: "23:00", action: "Envío a balística", responsible: "Cadena de custodia" }
      ]
    },
    {
      id: "emp-03",
      code: "EMP-03",
      name: "Cuerpo de la víctima",
      type: "Biológico",
      description: "Cuerpo del occiso para análisis forense",
      technicalDetails: [
        "Sexo: Masculino",
        "Edad: 23 años",
        "Ocupación: Estudiante universitario",
        "Causa de muerte: Trauma torácico múltiple por arma de fuego"
      ],
      forensicValue: "CRÍTICO - Fuente principal de evidencia biológica y causa de muerte",
      location: "Pasillo Bloque X",
      collectionMethod: "Levantamiento según protocolo de medicina legal",
      packaging: "Bolsa para cadáver rotulada",
      destination: "Instituto de Medicina Legal",
      chainOfCustody: [
        { time: "19:22", action: "Confirmación de fallecimiento", responsible: "Paramédicos" },
        { time: "19:40", action: "Fijación fotográfica del cuerpo", responsible: "Investigador CTI" },
        { time: "20:15", action: "Levantamiento del cuerpo", responsible: "Equipo forense" },
        { time: "20:45", action: "Transporte a Medicina Legal", responsible: "Vehículo forense" }
      ]
    },
    {
      id: "emp-04",
      code: "EMP-04",
      name: "Arma de fuego (Escopeta)",
      type: "Arma",
      description: "Escopeta calibre 12 usada en el homicidio",
      technicalDetails: [
        "Tipo: Escopeta",
        "Calibre: 12 gauge",
        "Estado: Un disparo realizado",
        "Ubicación: 4 metros del cuerpo (abandonada)",
        "Registro: Tenencia legal a nombre de familiar del sospechoso"
      ],
      forensicValue: "CRÍTICO - Arma homicida con huellas dactilares",
      location: "4 metros del cuerpo, hacia la entrada del pasillo",
      collectionMethod: "Manipulación con guantes, preservando huellas",
      packaging: "Caja de cartón reforzado para armas",
      destination: "Laboratorio de Balística y Dactiloscopia - CTI",
      chainOfCustody: [
        { time: "19:48", action: "Fijación fotográfica in situ", responsible: "Investigador CTI" },
        { time: "19:58", action: "Recolección con guantes", responsible: "Técnico criminalístico" },
        { time: "20:05", action: "Embalaje en caja para armas", responsible: "Técnico criminalístico" },
        { time: "20:30", action: "Transporte a laboratorio", responsible: "Cadena de custodia CTI" }
      ]
    },
    {
      id: "emp-05",
      code: "EMP-05",
      name: "Huella dactilar",
      type: "Lofoscópico",
      description: "Huella dactilar hallada en la empuñadura del arma",
      technicalDetails: [
        "Ubicación: Empuñadura de la escopeta",
        "Tipo: Parcial pero útil para cotejo",
        "Calidad: Suficiente para identificación",
        "Método de revelado: Polvo magnético"
      ],
      forensicValue: "CRÍTICO - Puede identificar al agresor",
      location: "Empuñadura del arma (EMP-04)",
      collectionMethod: "Revelado con polvo magnético y levantamiento con cinta",
      packaging: "Tarjeta porta-huellas",
      destination: "Laboratorio de Dactiloscopia - CTI",
      chainOfCustody: [
        { time: "20:10", action: "Revelado de huella en laboratorio", responsible: "Dactiloscopista" },
        { time: "20:25", action: "Levantamiento con cinta especial", responsible: "Dactiloscopista" },
        { time: "20:30", action: "Fijación en tarjeta porta-huellas", responsible: "Dactiloscopista" },
        { time: "20:45", action: "Ingreso a sistema AFIS", responsible: "Técnico dactiloscópico" }
      ]
    },
    {
      id: "emp-06",
      code: "EMP-06",
      name: "Billetera de la víctima",
      type: "Documental",
      description: "Billetera con pertenencias intactas",
      technicalDetails: [
        "Contenido: Documento de identidad",
        "Dinero: INTACTO (sin sustracción)",
        "Tarjetas: Presentes sin alteración",
        "Estado: Sin daños"
      ],
      forensicValue: "ALTO - Descarta hurto como móvil del crimen",
      location: "Bolsillo posterior de la víctima",
      collectionMethod: "Extracción manual con guantes",
      packaging: "Bolsa plástica con cierre hermético",
      destination: "Bodega de evidencias - CTI",
      chainOfCustody: [
        { time: "19:50", action: "Identificación y fijación fotográfica", responsible: "Investigador CTI" },
        { time: "20:00", action: "Extracción del cuerpo", responsible: "Técnico criminalístico" },
        { time: "20:02", action: "Inventario de contenido", responsible: "Investigador CTI" },
        { time: "20:10", action: "Embalaje y rotulado", responsible: "Técnico criminalístico" }
      ]
    }
  ],

  hypothesis: {
    main: "El homicidio fue motivado por un conflicto económico entre la víctima y el agresor, derivado de una deuda de dinero pendiente.",
    aggravatingFactors: [
      "Intención directa (dolo)",
      "Planeación previa del acto",
      "Conocimiento de la rutina de la víctima",
      "Uso de arma de fuego de alto poder",
      "Estado de indefensión de la víctima"
    ],
    motive: {
      type: "Económico-Emocional",
      description: "El objetivo del agresor no era intimidar ni recuperar dinero, sino ejecutar un acto letal como consecuencia de la frustración acumulada por el conflicto económico.",
      evidence: "La billetera con dinero intacto demuestra que no hubo intención de hurto. El crimen no es económico directo, sino emocional derivado de una deuda."
    },
    connections: [
      { from: "Deuda económica", to: "Conflictos previos", type: "causa" },
      { from: "Conflictos previos", to: "Frustración acumulada", type: "consecuencia" },
      { from: "Frustración acumulada", to: "Decisión de actuar", type: "motivación" },
      { from: "Acceso al arma", to: "Ejecución del plan", type: "medio" },
      { from: "Conocimiento de rutina", to: "Emboscada en universidad", type: "oportunidad" }
    ]
  },

  profiles: {
    victim: {
      name: "Víctima",
      age: 23,
      occupation: "Estudiante universitario",
      institution: "Universidad de Medellín",
      description: "Joven estudiante que mantenía una deuda económica con el agresor. Posiblemente había incumplido pagos o generado conflicto previo relacionado con el dinero.",
      relevance: "Víctima de homicidio selectivo, no aleatorio. El agresor lo conocía y tenía motivos específicos contra él.",
      characteristics: [
        "Estudiante activo de la universidad",
        "Mantenía deuda económica con el agresor",
        "Posible incumplimiento de pagos",
        "Conflictos previos documentados"
      ]
    },
    suspect: {
      name: "Sospechoso",
      age: "Joven (entorno cercano a la víctima)",
      occupation: "Por determinar",
      description: "Hombre joven del entorno cercano a la víctima con conocimiento de la deuda y acceso a arma de fuego a través de un familiar.",
      profile: {
        behavioral: [
          "Motivación económica que derivó en frustración acumulada",
          "Posible escalamiento del conflicto (discusiones previas)",
          "Decisión de 'resolver' el conflicto de forma violenta",
          "Sin antecedentes previos de conductas similares"
        ],
        relationship: "Conocido de la víctima, probablemente del mismo entorno social o académico",
        access: "Acceso al arma de fuego desde domicilio de familiar"
      },
      characteristics: [
        "Conocimiento de la deuda económica",
        "Acceso a escopeta calibre 12",
        "Conocía la rutina de la víctima",
        "Actuó con premeditación"
      ]
    }
  },

  weaponOrigin: {
    type: "Escopeta calibre 12",
    registration: "Tenencia legal registrada ante INDUMIL",
    owner: "Familiar del agresor (padre o tío)",
    ownerOccupation: "Seguridad privada o administración de finca rural",
    justification: "Las escopetas calibre 12 son comunes en entornos de seguridad privada y administración rural. INDUMIL autoriza estos permisos para defensa y protección en dichos contextos.",
    access: "El agresor tenía acceso al arma en el domicilio familiar o la obtuvo días previos de una finca administrada por el familiar.",
    implications: [
      "Acceso previo al arma",
      "Planeación del crimen (no fue impulsivo)",
      "Uso de medio altamente letal para asegurar resultado"
    ]
  },

  reconstruction: [
    {
      step: 1,
      title: "Origen del conflicto",
      description: "La víctima mantiene una deuda económica con el agresor",
      icon: "money"
    },
    {
      step: 2,
      title: "Escalamiento",
      description: "Se presentan conflictos previos: discusiones, presión por pago, posibles amenazas",
      icon: "conflict"
    },
    {
      step: 3,
      title: "Decisión criminal",
      description: "El agresor, frustrado ante la imposibilidad de resolver el conflicto, decide actuar violentamente",
      icon: "decision"
    },
    {
      step: 4,
      title: "Obtención del arma",
      description: "Obtiene la escopeta calibre 12 desde el domicilio de su familiar con tenencia legal",
      icon: "weapon"
    },
    {
      step: 5,
      title: "Desplazamiento",
      description: "Se dirige a la Universidad de Medellín conociendo la rutina de la víctima",
      icon: "movement"
    },
    {
      step: 6,
      title: "Localización",
      description: "Ubica a la víctima en el pasillo del Bloque X",
      icon: "location"
    },
    {
      step: 7,
      title: "Confrontación",
      description: "Intercepta a la víctima, posiblemente exige el pago de la deuda",
      icon: "confrontation"
    },
    {
      step: 8,
      title: "Ejecución",
      description: "Ante negativa o tensión, realiza un disparo a corta distancia con la escopeta",
      icon: "shot"
    },
    {
      step: 9,
      title: "Resultado fatal",
      description: "La víctima cae inmediatamente por trauma torácico múltiple",
      icon: "death"
    },
    {
      step: 10,
      title: "Abandono del arma",
      description: "El agresor, alterado y sin antecedentes de conductas similares, abandona el arma en la escena",
      icon: "abandon"
    },
    {
      step: 11,
      title: "Huida",
      description: "Huye del lugar sin intentar recuperar dinero ni ocultar evidencias",
      icon: "escape"
    }
  ],

  forensicAnalysis: [
    {
      id: "ballistics",
      name: "Análisis Balístico",
      icon: "target",
      status: "Completado",
      findings: [
        "Cartucho (EMP-01) percutido por escopeta EMP-04",
        "Patrón de dispersión indica distancia de disparo menor a 3 metros",
        "Perdigones (EMP-02) consistentes con munición calibre 12 estándar",
        "Arma funcional sin alteraciones mecánicas"
      ],
      conclusion: "El disparo fue realizado a corta distancia, lo que maximizó el daño y demuestra la intención letal del agresor."
    },
    {
      id: "dactyloscopy",
      name: "Análisis Dactiloscópico",
      icon: "fingerprint",
      status: "En proceso",
      findings: [
        "Huella parcial recuperada de la empuñadura del arma",
        "Calidad suficiente para cotejo en sistema AFIS",
        "Búsqueda activa en base de datos"
      ],
      conclusion: "La huella dactilar puede vincular directamente al agresor con el arma homicida."
    },
    {
      id: "autopsy",
      name: "Necropsia",
      icon: "medical",
      status: "Completado",
      findings: [
        "Causa de muerte: Trauma torácico múltiple por proyectiles de arma de fuego",
        "Múltiples perdigones alojados en cavidad torácica",
        "Daño severo a órganos vitales (pulmones, corazón)",
        "Muerte casi instantánea",
        "Sin signos de defensa en extremidades"
      ],
      conclusion: "La víctima no tuvo oportunidad de defenderse. La muerte fue rápida debido a la gravedad de las lesiones."
    },
    {
      id: "communications",
      name: "Análisis de Comunicaciones",
      icon: "phone",
      status: "Pendiente",
      findings: [
        "Solicitud de registros de llamadas en proceso",
        "Análisis de mensajes de texto pendiente",
        "Revisión de chats y redes sociales programada"
      ],
      conclusion: "Se espera encontrar evidencia de comunicaciones previas sobre la deuda entre víctima y agresor."
    }
  ],

  legalClassification: {
    crime: "Homicidio Agravado",
    article: "Artículo 104 del Código Penal Colombiano",
    aggravatingFactors: [
      "Uso de arma de fuego",
      "Estado de indefensión de la víctima",
      "Motivación económica con premeditación",
      "Alevosía (ataque sorpresivo)"
    ]
  },

  conclusion: {
    summary: "El hecho corresponde a un homicidio intencional motivado por un conflicto económico, en el cual el agresor, ante la imposibilidad de resolver la deuda por vías legales o personales, decide ejecutar un acto violento utilizando un arma de fuego de alto poder.",
    keyPoints: [
      "La billetera intacta descarta el hurto como móvil",
      "El crimen fue emocional derivado de una deuda, no económico directo",
      "La escopeta fue obtenida de un familiar con tenencia legal",
      "Hubo planeación previa y conocimiento de la rutina de la víctima",
      "El abandono del arma sugiere que el agresor no tenía experiencia criminal previa"
    ],
    weaponAnalysis: "La utilización de una escopeta, obtenida del entorno familiar con registro legal ante INDUMIL, evidencia acceso previo, planeación y la intención de asegurar el resultado letal."
  }
};
