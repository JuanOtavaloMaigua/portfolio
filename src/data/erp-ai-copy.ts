import type { Locale } from '@/i18n';

/** Copy for the "AI for your ERP" service pages. Both locales share the same shape. */
const es = {
  meta: {
    title: 'IA para tu ERP: conecta tu sistema a Claude o ChatGPT — Juan Otavalo',
    description:
      'Pregúntale a tu ERP en español y crea dashboards sin cambiar de sistema. Conecto Perseo, Mónica, Contífico, Aspel, SAP Business One y más a la IA con un MCP seguro.',
  },
  eyebrow: 'Servicio · IA para tu ERP',
  title: 'Pregúntale a tu ERP en español',
  lead: 'Conecto tu sistema actual a Claude o ChatGPT con un MCP. Tu equipo pregunta y recibe reportes y dashboards al momento, sin cambiar de ERP y sin esperar a un programador.',
  ctaPrimary: 'Cotizar por WhatsApp',
  ctaSecondary: 'Ver qué ERPs conecto',
  whatsappMessage: 'Hola Juan, quiero conectar mi ERP a la IA. El sistema que uso es: ',
  demo: {
    title: 'Así se ve una pregunta',
    note: 'Datos de ejemplo. El mismo MCP responde distinto según quién pregunta.',
    roleLabel: 'Ver como',
    roles: { manager: 'Gerencia', marketing: 'Marketing' },
    question: '¿Cuáles fueron los 5 productos más vendidos este mes?',
    answer: {
      manager: 'Estos son los 5 productos con más ventas netas en el mes:',
      marketing: 'Estos son los 5 productos con mayor participación en ventas este mes:',
    },
    chartTitle: { manager: 'Ventas netas (USD)', marketing: 'Participación en ventas (%)' },
    replay: 'Repetir',
  },
  how: {
    title: 'Cómo funciona',
    steps: [
      {
        title: 'Copia segura de tus datos',
        text: 'Leo tu ERP por su API o desde su base de datos, en modo solo lectura, y mantengo una copia actualizada. Tu sistema sigue igual.',
      },
      {
        title: 'Un MCP con permisos por persona',
        text: 'El MCP es el puente entre la IA y tus datos. Cada persona ve solo lo que debe: gerencia ve montos; marketing ve porcentajes y unidades.',
      },
      {
        title: 'Pregunta desde Claude, ChatGPT o tu propio chat',
        text: 'Reportes, gráficos y dashboards que se arman en segundos con los datos del día.',
      },
    ],
  },
  case: {
    eyebrow: 'Caso en producción',
    title: 'Importadora textil con Perseo',
    body: 'Una importadora de telas en Ecuador factura con Perseo. Copié sus datos de Perseo (ventas, facturas, clientes, productos, inventario y cartera) a una base PostgreSQL que se actualiza sola, y monté un MCP encima. Gerencia pregunta por ventas, cartera e inventario desde Claude y ChatGPT. El equipo administrativo y de marketing usa el mismo MCP, pero ve porcentajes y unidades, sin precios, costos ni datos de contacto de clientes.',
    points: ['Sin cambiar de sistema', 'Dos niveles de acceso', 'Funciona con Claude y ChatGPT'],
  },
  erps: {
    title: 'ERPs y sistemas que puedo conectar',
    intro:
      'Si tu sistema guarda los datos en una base de datos o tiene una API, se puede conectar. Antes de cotizar reviso contigo cómo exporta los datos tu versión.',
    proven: 'Caso en producción',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Tengo que cambiar de ERP?',
        a: 'No. Tu ERP sigue siendo donde facturas y registras todo. La IA lee una copia de los datos.',
      },
      {
        q: '¿La IA puede modificar mis datos?',
        a: 'No. La conexión es de solo lectura: la IA consulta, no escribe.',
      },
      {
        q: '¿Quién puede ver qué?',
        a: 'Cada persona entra con su cuenta y ve solo lo que su rol permite. Por ejemplo, marketing puede ver qué se vendió y en qué porcentaje, sin ver costos ni precios.',
      },
      {
        q: '¿Sirve para sistemas antiguos instalados en una PC?',
        a: 'Sí, si se puede leer su base de datos. Lo confirmo revisando tu instalación antes de cotizar.',
      },
      {
        q: '¿Qué necesito para empezar?',
        a: 'Acceso a la API o a la base de datos de tu ERP y una cuenta de Claude o ChatGPT. Si no la tienes, te ayudo a elegir.',
      },
    ],
  },
  cta: {
    title: '¿Qué te gustaría preguntarle a tu ERP?',
    text: 'Cuéntame qué sistema usas y qué reportes te faltan.',
  },
  erpPage: {
    eyebrow: 'IA para tu ERP',
    metaTitle: (name: string) => `IA para ${name}: conecta ${name} a Claude o ChatGPT — Juan Otavalo`,
    metaDescription: (name: string) =>
      `Pregúntale a ${name} en español y crea dashboards con IA sin cambiar de sistema. Conexión de solo lectura con permisos por persona.`,
    title: (name: string) => `Conecta ${name} a la inteligencia artificial`,
    lead: (name: string) =>
      `Pregunta a tus datos de ${name} en español (ventas, inventario, cartera y más) desde Claude o ChatGPT, sin cambiar de sistema.`,
    whatsappMessage: (name: string) => `Hola Juan, uso ${name} y quiero conectarlo a la IA.`,
    provenNote: (name: string) =>
      `Ya tengo una conexión con ${name} funcionando en producción para una importadora textil en Ecuador.`,
    reviewNote: (name: string) =>
      `Antes de cotizar reviso contigo cómo exporta los datos tu versión de ${name}: por API, base de datos o reportes.`,
    region: 'Dónde se usa',
    kind: 'Tipo',
    questionsTitle: (name: string) => `Preguntas que podrías hacerle a ${name}`,
    questions: [
      '¿Qué clientes me deben más de 60 días?',
      '¿Qué productos se venden menos y tienen más stock?',
      'Compara las ventas de este mes con el mismo mes del año pasado.',
      'Arma un dashboard de ventas por vendedor y por ciudad.',
    ],
    back: 'Ver el servicio completo',
    others: 'Otros sistemas',
  },
};

export type ErpAiCopy = typeof es;

const en: ErpAiCopy = {
  meta: {
    title: 'AI for your ERP: connect your system to Claude or ChatGPT — Juan Otavalo',
    description:
      'Ask your ERP questions in plain language and build dashboards without switching systems. I connect Perseo, Aspel, SAP Business One, QuickBooks Desktop and more to AI with a secure MCP.',
  },
  eyebrow: 'Service · AI for your ERP',
  title: 'Ask your ERP in plain language',
  lead: 'I connect your current system to Claude or ChatGPT with an MCP. Your team asks and gets reports and dashboards right away, without switching ERPs or waiting for a developer.',
  ctaPrimary: 'Get a quote on WhatsApp',
  ctaSecondary: 'See which ERPs I connect',
  whatsappMessage: 'Hi Juan, I want to connect my ERP to AI. The system I use is: ',
  demo: {
    title: 'What a question looks like',
    note: 'Sample data. The same MCP answers differently depending on who asks.',
    roleLabel: 'View as',
    roles: { manager: 'Management', marketing: 'Marketing' },
    question: 'What were the 5 best-selling products this month?',
    answer: {
      manager: 'These are the 5 products with the highest net sales this month:',
      marketing: 'These are the 5 products with the largest share of sales this month:',
    },
    chartTitle: { manager: 'Net sales (USD)', marketing: 'Share of sales (%)' },
    replay: 'Replay',
  },
  how: {
    title: 'How it works',
    steps: [
      {
        title: 'A safe copy of your data',
        text: 'I read your ERP through its API or its database, read-only, and keep an up-to-date copy. Your system stays as it is.',
      },
      {
        title: 'An MCP with per-person permissions',
        text: 'The MCP is the bridge between AI and your data. Everyone sees only what they should: management sees amounts; marketing sees percentages and units.',
      },
      {
        title: 'Ask from Claude, ChatGPT or your own chat',
        text: 'Reports, charts and dashboards built in seconds from today’s data.',
      },
    ],
  },
  case: {
    eyebrow: 'In production',
    title: 'Textile importer on Perseo',
    body: 'A fabric importer in Ecuador invoices with Perseo. I copied its Perseo data (sales, invoices, customers, products, inventory and receivables) into a self-updating PostgreSQL database and built an MCP on top. Management asks about sales, receivables and inventory from Claude and ChatGPT. The admin and marketing team uses the same MCP but sees percentages and units, with no prices, costs or customer contact details.',
    points: ['No system change', 'Two access levels', 'Works with Claude and ChatGPT'],
  },
  erps: {
    title: 'ERPs and systems I can connect',
    intro:
      'If your system stores its data in a database or has an API, it can be connected. Before quoting, I check with you how your version exports data.',
    proven: 'In production',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Do I have to switch ERPs?',
        a: 'No. Your ERP stays where you invoice and record everything. The AI reads a copy of the data.',
      },
      {
        q: 'Can the AI change my data?',
        a: 'No. The connection is read-only: the AI queries, it does not write.',
      },
      {
        q: 'Who can see what?',
        a: 'Each person signs in with their own account and only sees what their role allows. For example, marketing can see what sold and its share, without costs or prices.',
      },
      {
        q: 'Does it work with old systems installed on a PC?',
        a: 'Yes, if its database can be read. I confirm it by reviewing your installation before quoting.',
      },
      {
        q: 'What do I need to start?',
        a: 'Access to your ERP’s API or database and a Claude or ChatGPT account. If you don’t have one, I’ll help you choose.',
      },
    ],
  },
  cta: {
    title: 'What would you ask your ERP?',
    text: 'Tell me which system you use and which reports you are missing.',
  },
  erpPage: {
    eyebrow: 'AI for your ERP',
    metaTitle: (name: string) => `AI for ${name}: connect ${name} to Claude or ChatGPT — Juan Otavalo`,
    metaDescription: (name: string) =>
      `Ask ${name} questions in plain language and build AI dashboards without switching systems. Read-only connection with per-person permissions.`,
    title: (name: string) => `Connect ${name} to artificial intelligence`,
    lead: (name: string) =>
      `Ask your ${name} data in plain language (sales, inventory, receivables and more) from Claude or ChatGPT, without switching systems.`,
    whatsappMessage: (name: string) => `Hi Juan, I use ${name} and want to connect it to AI.`,
    provenNote: (name: string) =>
      `I already run a ${name} connection in production for a textile importer in Ecuador.`,
    reviewNote: (name: string) =>
      `Before quoting, I check with you how your version of ${name} exports data: API, database or reports.`,
    region: 'Where it is used',
    kind: 'Type',
    questionsTitle: (name: string) => `Questions you could ask ${name}`,
    questions: [
      'Which customers owe me for more than 60 days?',
      'Which products sell the least and have the most stock?',
      'Compare this month’s sales with the same month last year.',
      'Build a dashboard of sales by salesperson and city.',
    ],
    back: 'See the full service',
    others: 'Other systems',
  },
};

const copies: Record<Locale, ErpAiCopy> = { es, en };

export function getErpAiCopy(locale: Locale): ErpAiCopy {
  return copies[locale];
}
