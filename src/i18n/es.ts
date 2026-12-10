/** Spanish UI strings (default locale). en.ts must provide the same keys. */
const es = {
  meta: {
    title: 'Juan Otavalo — Full Stack Engineer en Ecuador',
    description:
      'ERPs a medida, trazabilidad RFID, datos industriales y agentes de IA para empresas en Ecuador y el mundo.',
    labTitle: 'Lab — Juan Otavalo',
    labDescription: 'Experimentos interactivos en 3D. Próximamente.',
    notFoundTitle: 'Página no encontrada — Juan Otavalo',
    notFoundDescription: 'La página que buscas no existe.',
  },
  a11y: {
    skipToContent: 'Saltar al contenido',
    mainNav: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    toggleTheme: 'Cambiar entre tema claro y oscuro',
    language: 'Idioma',
    home: 'Juan Otavalo, inicio',
  },
  nav: {
    services: 'IA para tu ERP',
    projects: 'Proyectos',
    experience: 'Experiencia',
    contact: 'Contacto',
  },
  hero: {
    /** Words wrapped in *asterisks* are highlighted (see src/lib/marks.ts). */
    title: 'Construyo el *software* que mueve *industrias*.',
    tagline: 'Full Stack Engineer',
    cta: 'Hablemos',
    network: {
      storyLink: 'Ver historia',
      productsAria: 'Productos y soluciones que he construido, conectados entre sí',
      productsTitle: 'Productos y soluciones',
      productsSummary: 'Productos que he construido y cómo se conectan entre sí.',
      productsHint: 'Elige un producto para ver cómo se conecta',
      products: {
        erp: {
          name: 'ERP a medida',
          description: 'Inventario, producción y ventas en un solo sistema, multiempresa para varias textileras.',
        },
        textile: {
          name: 'Software textil',
          description: 'El ERP de un fabricante textil: inventario, producción y etiquetado de cada prenda.',
        },
        rfid: {
          name: 'Trazabilidad RFID',
          description: 'Etiquetado RFID con impresoras Zebra: descargar un contenedor ahora toma la mitad del tiempo.',
        },
        dashboards: {
          name: 'Dashboards industriales',
          description: 'PLC/SCADA en vivo para plantas de balanceado, con una sala de control de 6 pantallas.',
        },
        forecasting: {
          name: 'Forecasting de ventas',
          description: 'Modelos que pronostican la demanda (Prophet, Darts, N-BEATS) para bajar costos de inventario.',
        },
        ai: {
          name: 'Agentes de IA',
          description: 'Un agente que responde preguntas en lenguaje natural sobre los datos del ERP.',
        },
        crm: {
          name: 'CRM omnicanal',
          description: 'WhatsApp, Facebook e Instagram en una sola bandeja, sobre Chatwoot y WhatsApp Cloud API.',
        },
        apps: {
          name: 'Apps móviles',
          description: 'App en React Native para la Bolsa de Valores, conectada al flujo de compra de acciones.',
        },
        esign: {
          name: 'Firma electrónica',
          description: 'Firma electrónica integrada en el flujo de compra de acciones de la Bolsa de Valores.',
        },
        infra: {
          name: 'Infraestructura cloud',
          description: 'Hetzner, Coolify, GitHub Actions, backups en R2 y Sentry: más barato que la nube gestionada.',
        },
      },
    },
  },
  serviceTeaser: {
    eyebrow: 'Servicio',
    title: 'Conecta tu ERP a la IA',
    text: 'Pide en español el dashboard que necesitas y la IA lo arma con los datos de Perseo, Mónica, Contífico, Aspel, SAP Business One o tu sistema propio. Sin esperar a que alguien lo haga en Power BI.',
    cta: 'Ver el servicio',
  },
  projects: {
    eyebrow: '01 · Proyectos',
    title: 'Proyectos destacados',
    intro: 'Casos de estudio de sistemas en producción y en desarrollo.',
    problem: 'Problema',
    solution: 'Solución',
    result: 'Resultado',
    client: 'Cliente',
    tech: 'Tecnologías',
    status: {
      production: 'En producción',
      development: 'En desarrollo',
    },
    story: 'Ver la historia',
    visit: 'Visitar',
  },
  experience: {
    eyebrow: '02 · Experiencia',
    title: 'Experiencia',
    present: 'Presente',
    readStory: 'Ver cómo lo construí',
    storyBadge: 'Historia interactiva',
  },
  process: {
    eyebrow: '03 · Proceso',
    title: 'Cómo trabajo',
    steps: [
      {
        title: 'Entender el negocio',
        text: 'Antes de escribir código, mapeo procesos, cuellos de botella y lo que realmente mueve la aguja.',
      },
      {
        title: 'Prototipo rápido',
        text: 'Una primera versión funcional en semanas, no meses, para validar con usuarios reales.',
      },
      {
        title: 'Despliegue en producción',
        text: 'Infraestructura simple y robusta, CI/CD y datos migrados sin detener la operación.',
      },
      {
        title: 'Mantenimiento y monitoreo',
        text: 'Backups, alertas y mejoras continuas para que el sistema siga funcionando cuando crece.',
      },
    ],
  },
  stack: {
    eyebrow: '04 · Tecnologías',
    title: 'Tecnologías con las que he trabajado',
    intro: 'Herramientas que he usado en proyectos reales, agrupadas por área.',
    groups: {
      backend: 'Backend',
      frontend: 'Frontend',
      mobile: 'Móvil',
      data: 'Datos e IA',
      infra: 'Infra',
    },
  },
  contact: {
    eyebrow: '05 · Contacto',
    title: '¿Tienes un proyecto en mente?',
    text: 'Cuéntame qué necesitas y te respondo pronto.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    schedule: 'Agendar una llamada por WhatsApp',
    whatsappMessage: 'Hola, quiero cotizar un proyecto que tengo en mente.',
    sticky: 'Hablemos',
  },
  footer: {
    rights: 'Juan Otavalo',
    lab: 'Lab',
  },
  lab: {
    eyebrow: 'Lab',
    title: 'Próximamente',
    text: 'Un espacio para experimentos interactivos en 3D. Estoy trabajando en ello.',
    back: 'Volver al inicio',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe o fue movida.',
    back: 'Volver al inicio',
  },
  story: {
    titleSuffix: 'Juan Otavalo',
    back: 'Experiencia',
    role: 'Rol',
    location: 'Ubicación',
    stack: 'Stack',
    storyLabel: 'Historia',
    technical: {
      eyebrow: 'Para reclutadores',
      title: 'Detalles técnicos',
    },
    cta: {
      title: '¿Tu planta tiene un problema parecido?',
      text: 'Si tus datos de producción viven en máquinas, hojas de papel o sistemas que no se hablan entre sí, conversemos.',
      schedule: 'Agendar una llamada por WhatsApp',
      email: 'Escríbeme',
      home: 'Volver al inicio',
    },
    visuals: {
      machines: {
        aria: 'Diagrama: cuatro máquinas con PLC (peletizadora, extrusora, evaporador y silo) generan datos que terminan en papel en lugar de llegar a quien decide.',
        machines: ['Peletizadora', 'Extrusora', 'Evaporador', 'Silo'],
        paper: 'Papel',
      },
      recipes: {
        aria: 'Diagrama: una receta se descompone en materiales como maíz, cebada y soya, cada uno con su rendimiento; tres áreas colaboran: alimentos, automatización y software.',
        recipe: 'Receta',
        materials: ['Maíz', 'Cebada', 'Soya'],
        people: ['Alimentos', 'Automatización', 'Software'],
      },
      pipeline: {
        aria: 'Diagrama de la planta: peletizadora, extrusora, evaporador y silo envían datos a un servidor de PLC Siemens; los datos se guardan en Microsoft SQL Server, MongoDB y Redis, y llegan a un único computador de control.',
        machines: 'Máquinas',
        machineNames: ['Peletizadora', 'Extrusora', 'Evaporador', 'Silo'],
        plc: 'Servidor PLC',
        plcVendor: 'Siemens',
        databases: ['SQL Server', 'MongoDB', 'Redis'],
        computer: 'Computador de control',
        computerSub: 'Flask · React',
      },
      command: {
        aria: 'Diagrama de la sala de control: una pared de 6 pantallas que se encienden una a una, cada una con un gráfico distinto: líneas, barras, producido frente a pendiente, rendimiento, materiales y receta.',
        screens: ['Rendimiento', 'Producción', 'Turno', 'Material', 'Silos', 'Receta'],
        produced: 'Producido',
        pending: 'Pendiente',
      },
      tenants: {
        aria: 'Diagrama: plantas de alimento para pollos, cerdos, perros y caballos, cada una con sus recetas, conectadas a un mismo dashboard.',
        plants: ['Pollos', 'Cerdos', 'Perros', 'Caballos'],
        dashboard: 'Dashboard',
      },
      makila: {
        flow: {
          aria: 'Diagrama: un contenedor llega de China, cada unidad se etiqueta con código de barras o RFID, pasa por bodega y por la maquila con cosedoras, se reparte a locales y ferias, y se vende con la caja cuadrada.',
          icons: ['01', '02', '03', '04', '05', '06', '07'],
          steps: ['Contenedor', 'Etiqueta', 'Bodega', 'Maquila', 'Locales', 'Ferias', 'Caja'],
          caption: 'Una sola trazabilidad, del contenedor a la venta',
        },
        inventory: {
          aria: 'Pantalla real de Inventario en Makila: pestañas de kardex y transferencias, filtro por almacén y una tabla donde cada prenda tiene su código y código de barras.',
          callouts: ['Kardex y transferencias', 'Stock por almacén', 'Código único por prenda'],
        },
        pos: {
          aria: 'Pantalla real del punto de venta en Makila: apertura de caja con caja chica y cierres de caja por local con cobrado, gastos y diferencia.',
          callouts: ['Apertura de caja', 'Cierre de caja por local', 'Sobrante o faltante'],
        },
        stores: {
          aria: 'Pantalla real de Administración en Makila: alta de almacenes y ferias móviles, lista de locales y pestañas de accesos y cajas.',
          callouts: ['Locales y ferias móviles', 'Todos los almacenes', 'Accesos y cajas'],
        },
      },
    },
  },
};

export type Dictionary = typeof es;
export default es;
