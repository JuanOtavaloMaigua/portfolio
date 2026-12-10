import type { Dictionary } from './es';

/** English UI strings. Must match the shape of es.ts. */
const en: Dictionary = {
  meta: {
    title: 'Juan Otavalo — Full Stack Engineer based in Ecuador',
    description:
      'Custom ERPs, RFID traceability, industrial data and AI agents for companies in Ecuador and worldwide.',
    labTitle: 'Lab — Juan Otavalo',
    labDescription: 'Interactive 3D experiments. Coming soon.',
    notFoundTitle: 'Page not found — Juan Otavalo',
    notFoundDescription: 'The page you are looking for does not exist.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleTheme: 'Toggle light and dark theme',
    language: 'Language',
    home: 'Juan Otavalo, home',
  },
  nav: {
    services: 'AI for your ERP',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    /** Words wrapped in *asterisks* are highlighted (see src/lib/marks.ts). */
    title: 'I build the *software* that keeps *industries* moving.',
    tagline: 'Full Stack Engineer',
    cta: "Let's talk",
    network: {
      storyLink: 'Read the story',
      productsAria: 'Products and solutions I have built, and how they connect',
      productsTitle: 'Products and solutions',
      productsSummary: 'Products I have built and how they connect.',
      productsHint: 'Pick a product to see how it connects',
      products: {
        erp: {
          name: 'Custom ERP',
          description: 'Inventory, production and sales in one multi-tenant system shared by several textile companies.',
        },
        textile: {
          name: 'Textile software',
          description: 'The ERP of a textile manufacturer: inventory, production and labeling of every garment.',
        },
        rfid: {
          name: 'RFID traceability',
          description: 'RFID labeling with Zebra printers that cut container unloading time in half.',
        },
        dashboards: {
          name: 'Industrial dashboards',
          description: 'Live PLC/SCADA data for animal-feed plants, with a 6-screen control room.',
        },
        forecasting: {
          name: 'Sales forecasting',
          description: 'Demand forecasting models (Prophet, Darts, N-BEATS) to cut inventory costs.',
        },
        ai: {
          name: 'AI agents',
          description: 'An agent that answers natural-language questions about ERP data.',
        },
        crm: {
          name: 'Omnichannel CRM',
          description: 'WhatsApp, Facebook and Instagram in a single inbox, built on Chatwoot and the WhatsApp Cloud API.',
        },
        apps: {
          name: 'Mobile apps',
          description: 'A React Native app for the Stock Exchange, tied into the stock-purchase flow.',
        },
        esign: {
          name: 'E-signature',
          description: 'Electronic signature built into the Stock Exchange stock-purchase flow.',
        },
        infra: {
          name: 'Cloud infrastructure',
          description: 'Hetzner, Coolify, GitHub Actions, R2 backups and Sentry: cheaper than managed cloud.',
        },
      },
    },
  },
  serviceTeaser: {
    eyebrow: 'Service',
    title: 'Connect your ERP to AI',
    text: 'Ask in plain language for the dashboard you need and AI builds it from Perseo, Aspel, SAP Business One, QuickBooks Desktop or your own system. No waiting on a Power BI specialist.',
    cta: 'See the service',
  },
  projects: {
    eyebrow: '01 · Projects',
    title: 'Featured projects',
    intro: 'Case studies of systems in production and in development.',
    problem: 'Problem',
    solution: 'Solution',
    result: 'Result',
    client: 'Client',
    tech: 'Technologies',
    status: {
      production: 'In production',
      development: 'In development',
    },
    story: 'Read the story',
    preview: 'Preview:',
    visit: 'Visit',
  },
  experience: {
    eyebrow: '02 · Experience',
    title: 'Experience',
    present: 'Present',
    readStory: 'See how I built it',
    storyBadge: 'Interactive story',
  },
  process: {
    eyebrow: '03 · Process',
    title: 'How I work',
    steps: [
      {
        title: 'Understand the business',
        text: 'Before writing code, I map processes, bottlenecks and what actually moves the needle.',
      },
      {
        title: 'Rapid prototype',
        text: 'A working first version in weeks, not months, validated with real users.',
      },
      {
        title: 'Production deployment',
        text: 'Simple, robust infrastructure, CI/CD and data migrated without stopping operations.',
      },
      {
        title: 'Maintenance and monitoring',
        text: 'Backups, alerts and continuous improvements so the system keeps running as it grows.',
      },
    ],
  },
  stack: {
    eyebrow: '04 · Technologies',
    title: "Technologies I've worked with",
    intro: "Tools I've used on real projects, grouped by area.",
    groups: {
      backend: 'Backend',
      frontend: 'Frontend',
      mobile: 'Mobile',
      data: 'Data & AI',
      infra: 'Infra',
    },
  },
  contact: {
    eyebrow: '05 · Contact',
    title: 'Have a project in mind?',
    text: "Tell me what you need and I'll get back to you soon.",
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    schedule: 'Book a call on WhatsApp',
    whatsappMessage: "Hi, I'd like to get a quote for a project I have in mind.",
    sticky: "Let's talk",
  },
  footer: {
    rights: 'Juan Otavalo',
    lab: 'Lab',
  },
  lab: {
    eyebrow: 'Lab',
    title: 'Coming soon',
    text: 'A space for interactive 3D experiments. Work in progress.',
    back: 'Back to home',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
  story: {
    titleSuffix: 'Juan Otavalo',
    back: 'Experience',
    role: 'Role',
    location: 'Location',
    stack: 'Stack',
    storyLabel: 'Story',
    dashboards: {
      eyebrow: 'AI menu',
      title: 'Sample dashboards',
      text: 'This is what the dashboards the AI builds from the combined data look like. Sample figures: switch menus and roles to see how what each person can see changes.',
    },
    technical: {
      eyebrow: 'For recruiters',
      title: 'Technical details',
    },
    cta: {
      title: 'Does your plant have a similar problem?',
      text: 'If your production data lives in machines, paper sheets or systems that do not talk to each other, let’s talk.',
      schedule: 'Book a call on WhatsApp',
      email: 'Email me',
      home: 'Back to home',
    },
    visuals: {
      machines: {
        aria: 'Diagram: four PLC-equipped machines (pellet mill, extruder, evaporator and silo) produce data that ends up on paper instead of reaching decision makers.',
        machines: ['Pellet mill', 'Extruder', 'Evaporator', 'Silo'],
        paper: 'Paper',
      },
      recipes: {
        aria: 'Diagram: a recipe breaks down into materials such as corn, barley and soy, each with its own yield; three teams collaborate: food, automation and software.',
        recipe: 'Recipe',
        materials: ['Corn', 'Barley', 'Soy'],
        people: ['Food', 'Automation', 'Software'],
      },
      pipeline: {
        aria: 'Plant diagram: pellet mill, extruder, evaporator and silo send data to a Siemens PLC server; the data is stored in Microsoft SQL Server, MongoDB and Redis, and reaches one single control computer.',
        machines: 'Machines',
        machineNames: ['Pellet mill', 'Extruder', 'Evaporator', 'Silo'],
        plc: 'PLC server',
        plcVendor: 'Siemens',
        databases: ['SQL Server', 'MongoDB', 'Redis'],
        computer: 'Control computer',
        computerSub: 'Flask · React',
      },
      command: {
        aria: 'Control room diagram: a wall of 6 screens lighting up one by one, each with a different chart: lines, bars, produced versus pending, yield, materials and recipe.',
        screens: ['Yield', 'Output', 'Shift', 'Material', 'Silos', 'Recipe'],
        produced: 'Produced',
        pending: 'Pending',
      },
      tenants: {
        aria: 'Diagram: feed plants for poultry, pigs, dogs and horses, each with its own recipes, connected to one shared dashboard.',
        plants: ['Poultry', 'Pigs', 'Dogs', 'Horses'],
        dashboard: 'Dashboard',
      },
      makila: {
        flow: {
          aria: 'Diagram: a container arrives from China, each unit gets a barcode or RFID label, goes through the warehouse and outsourced sewing, is distributed to stores and fairs, and is sold with a balanced cash register.',
          icons: ['01', '02', '03', '04', '05', '06', '07'],
          steps: ['Container', 'Label', 'Warehouse', 'Sewing', 'Stores', 'Fairs', 'Register'],
          caption: 'One trace, from container to sale',
        },
        inventory: {
          aria: 'Real Makila Inventory screen: stock ledger and transfer tabs, a warehouse filter and a table where each garment has its own code and barcode.',
          callouts: ['Stock ledger and transfers', 'Stock per warehouse', 'Unique code per garment'],
        },
        pos: {
          aria: 'Real Makila point-of-sale screen: opening a register with petty cash and register closings per store with collected, expenses and difference.',
          callouts: ['Open the register', 'Closing per store', 'Over or short'],
        },
        stores: {
          aria: 'Real Makila Administration screen: adding warehouses and mobile fairs, the list of stores and the access and register tabs.',
          callouts: ['Stores and mobile fairs', 'Every warehouse', 'Access and registers'],
        },
      },
      kentex: {
        sync: {
          aria: 'Diagram: a cron pulls data from the Perseo API into a PostgreSQL copy; a second operations database stores transfers, labels and RFID stock counts and is matched with the copy; the web app reads both.',
          nodes: ['Perseo API', 'Cron', 'Perseo copy', 'Web app', 'RFID', 'Transfers', 'Labels', 'Operations'],
          caption: 'Before: up to 10 min per query · Now: read from the copy',
        },
        crmFlow: {
          aria: 'Diagram: Facebook, Instagram and WhatsApp messages reach Chatwoot; an AI agent with OpenRouter models answers with data from the Perseo copy and labeling, and every conversation enters its funnel.',
          nodes: ['Facebook · IG', 'WhatsApp', 'Chatwoot', 'AI agent', 'OpenRouter', 'Perseo copy', 'Labeling', 'Funnels'],
          caption: 'Every message reaches the right funnel, with its context',
        },
        aiFlow: {
          aria: 'Diagram: the Perseo copy, labeling, Planka and social media connect through custom MCPs to an AI agent that builds dashboards.',
          nodes: ['Perseo copy', 'Labeling', 'Planka', 'Social', 'Custom MCPs', 'AI agent', 'Dashboards'],
          caption: 'The whole business’s data, together in one chat',
        },
        rfid: {
          aria: 'Real stock-count screen: a warehouse report with scan time, items found and not found, and the code-by-code detail.',
          callouts: ['All of inventory', 'Found and not found', 'Code by code'],
        },
        analytics: {
          aria: 'Analytics screen with sample figures: filters by line, warehouse and color, overall margin and a table of cost, price and margin per line.',
          callouts: ['By line, warehouse, color', 'Margin computed for you', 'Cost, price and margin'],
        },
        costs: {
          aria: 'Real accounting screen: costs of an import such as customs broker, stevedoring, freight and ISD tax, and the unit and selling cost of each product.',
          callouts: ['Import costs', 'ISD and duties', 'True cost per product'],
        },
        planka: {
          aria: 'Real tasks screen: Planka boards per area (marketing, accounting, imports, sales, logistics) inside the system.',
          callouts: ['Planka inside the system', 'One board per area'],
        },
        crm: {
          aria: 'CRM screen with test data: inbox, campaigns, templates and funnel tabs, and a collections funnel with customers per stage.',
          callouts: ['Inbox, campaigns, funnels', 'Collections funnel', 'Balances from Perseo'],
        },
        ia: {
          aria: 'Real AI menu screen: Open WebUI embedded in the system with the Hermes agent.',
          callouts: ['Open WebUI in the system', 'Agent with custom MCPs'],
        },
        access: {
          aria: 'Real admin screen: per-module permissions for each user and their link to a Chatwoot agent.',
          callouts: ['Per-module permissions', 'Linked to Chatwoot'],
        },
      },
    },
  },
};

export default en;
