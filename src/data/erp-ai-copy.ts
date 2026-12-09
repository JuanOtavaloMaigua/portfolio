import type { Locale } from '@/i18n';

/** Copy for the "AI for your ERP" service pages. Both locales share the same shape. */
const es = {
  meta: {
    title: 'Dashboards con IA para tu ERP, sin depender de Power BI — Juan Otavalo',
    description:
      'Pide el reporte que necesitas en español y la IA arma el dashboard en segundos con los datos de tu ERP. Sin esperar a un especialista en Power BI. Funciona con Perseo, Mónica, Contífico, Aspel, SAP Business One y más.',
  },
  eyebrow: 'Servicio · IA para tu ERP',
  title: 'Pide el dashboard que necesitas. La IA lo arma en segundos.',
  lead: 'Conecto tu sistema actual a una inteligencia artificial como Claude o ChatGPT. Escribes lo que quieres ver, como si le hablaras a un asistente, y aparece el reporte con los datos de tu negocio. Sin esperar a que alguien lo arme en Power BI.',
  ctaPrimary: 'Cotizar por WhatsApp',
  ctaSecondary: 'Ver qué ERPs conecto',
  whatsappMessage: 'Hola Juan, quiero conectar mi ERP a la IA. El sistema que uso es: ',
  problem: {
    title: 'El problema con Power BI y herramientas parecidas',
    intro: 'Son buenas para mostrar datos, pero casi siempre dependes de otra persona para ver algo nuevo.',
    before: 'Con Power BI o similares',
    after: 'Con tu ERP conectado a la IA',
    rows: [
      ['Cada dashboard nuevo lo arma un especialista', 'Lo pides escribiendo, como en un chat'],
      ['Cambiar un reporte puede tardar días', 'Lo ajustas en segundos: “ahora por ciudad”'],
      ['Solo ves lo que alguien preparó antes', 'Preguntas lo que se te ocurra en el momento'],
      ['Hay que aprender una herramienta nueva', 'Usas Claude o ChatGPT, que ya conoces'],
    ],
  },
  mcp: {
    title: '¿Qué es un MCP? En palabras simples',
    text: 'Es un conector seguro entre tu sistema y la IA. Funciona como darle a un asistente muy rápido una llave que solo abre tus reportes: puede leer los datos que tú autorices, pero nunca cambiarlos ni borrarlos. Tú decides qué ve cada persona de tu equipo.',
    points: ['Solo lectura', 'Permisos por persona', 'Tú controlas el acceso'],
  },
  how: {
    title: 'Cómo funciona',
    steps: [
      {
        title: 'Conecto tu sistema',
        text: 'Leo los datos de tu ERP en modo solo lectura y los mantengo actualizados. Tu sistema sigue funcionando igual que siempre.',
      },
      {
        title: 'Defino quién ve qué',
        text: 'Gerencia puede ver montos y costos; marketing o ventas, solo porcentajes y unidades. Cada persona entra con su cuenta.',
      },
      {
        title: 'Pides y la IA arma el reporte',
        text: 'Escribes lo que necesitas en Claude o ChatGPT y en segundos tienes el gráfico, la tabla o el dashboard.',
      },
    ],
  },
  case: {
    eyebrow: 'Caso en producción',
    title: 'Importadora textil con Perseo',
    body: 'Una importadora de telas en Ecuador factura con Perseo. Copié sus datos de Perseo (ventas, facturas, clientes, productos, inventario y cartera) a una base PostgreSQL que se actualiza sola, y la conecté a la IA. Gerencia pregunta por ventas, cartera e inventario desde Claude y ChatGPT. El equipo administrativo y de marketing usa la misma conexión, pero ve porcentajes y unidades, sin precios, costos ni datos de contacto de clientes.',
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
        q: '¿Reemplaza a Power BI?',
        a: 'Puede reemplazarlo si solo lo usas para ver reportes, o complementarlo si ya tienes dashboards fijos que te sirven. La diferencia es que aquí cualquier persona puede pedir un reporte nuevo sin esperar a un especialista.',
      },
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
      `Pide en español el reporte o dashboard que necesitas con los datos de ${name} (ventas, inventario, cartera y más) desde Claude o ChatGPT. Sin cambiar de sistema ni esperar a que alguien lo arme en Power BI.`,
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
    title: 'AI dashboards for your ERP, without waiting on Power BI — Juan Otavalo',
    description:
      'Ask for the report you need in plain language and AI builds the dashboard from your ERP data in seconds. No waiting on a Power BI specialist. Works with Perseo, Aspel, SAP Business One, QuickBooks Desktop and more.',
  },
  eyebrow: 'Service · AI for your ERP',
  title: 'Ask for the dashboard you need. AI builds it in seconds.',
  lead: 'I connect your current system to an AI like Claude or ChatGPT. You type what you want to see, as if talking to an assistant, and the report appears with your business data. No waiting for someone to build it in Power BI.',
  ctaPrimary: 'Get a quote on WhatsApp',
  ctaSecondary: 'See which ERPs I connect',
  whatsappMessage: 'Hi Juan, I want to connect my ERP to AI. The system I use is: ',
  problem: {
    title: 'The problem with Power BI and similar tools',
    intro: 'They are good at showing data, but you usually depend on someone else to see anything new.',
    before: 'With Power BI and similar',
    after: 'With your ERP connected to AI',
    rows: [
      ['A specialist builds every new dashboard', 'You ask for it in a chat'],
      ['Changing a report can take days', 'You adjust it in seconds: “now by city”'],
      ['You only see what someone prepared', 'You ask whatever comes to mind'],
      ['You have to learn a new tool', 'You use Claude or ChatGPT, which you already know'],
    ],
  },
  mcp: {
    title: 'What is an MCP? In plain words',
    text: 'It is a secure connector between your system and AI. Think of giving a very fast assistant a key that only opens your reports: it can read the data you allow, but never change or delete it. You decide what each person on your team sees.',
    points: ['Read-only', 'Per-person permissions', 'You control access'],
  },
  how: {
    title: 'How it works',
    steps: [
      {
        title: 'I connect your system',
        text: 'I read your ERP data read-only and keep it up to date. Your system keeps working as always.',
      },
      {
        title: 'I set who sees what',
        text: 'Management can see amounts and costs; marketing or sales only percentages and units. Everyone signs in with their own account.',
      },
      {
        title: 'You ask and AI builds the report',
        text: 'Type what you need in Claude or ChatGPT and get the chart, table or dashboard in seconds.',
      },
    ],
  },
  case: {
    eyebrow: 'In production',
    title: 'Textile importer on Perseo',
    body: 'A fabric importer in Ecuador invoices with Perseo. I copied its Perseo data (sales, invoices, customers, products, inventory and receivables) into a self-updating PostgreSQL database and connected it to AI. Management asks about sales, receivables and inventory from Claude and ChatGPT. The admin and marketing team uses the same connection but sees percentages and units, with no prices, costs or customer contact details.',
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
        q: 'Does it replace Power BI?',
        a: 'It can replace it if you only use it to view reports, or complement it if you already have fixed dashboards that work. The difference is that anyone can ask for a new report without waiting for a specialist.',
      },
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
      `Ask in plain language for the report or dashboard you need from your ${name} data (sales, inventory, receivables and more) in Claude or ChatGPT. No system change, no waiting on a Power BI specialist.`,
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
