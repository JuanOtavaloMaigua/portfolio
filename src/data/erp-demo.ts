import type { Locale } from '@/i18n';

/**
 * Invented sample data for the interactive "AI for your ERP" dashboard demo.
 * `money` values are hidden for the marketing role, which sees `pct` instead.
 */
export interface DemoKpi {
  label: string;
  money: string;
  pct: string;
  delta?: string;
  good?: boolean;
}
export interface DemoView {
  id: 'sales' | 'stock' | 'debt' | 'team';
  menu: string;
  prompt: string;
  match: string;
  answer: string;
  /** Answer without money amounts, for the marketing role. */
  answerMkt?: string;
  kpis: DemoKpi[];
  line?: { title: string; points: number[]; labels: string[] };
  bars: { title: string; rows: [string, number, string, string][] };
  table: { title: string; head: string[]; rows: string[][]; moneyCols: number[] };
}

const months = {
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const es: DemoView[] = [
  {
    id: 'sales',
    menu: 'Ventas',
    prompt: 'Muéstrame las ventas del año por mes y por ciudad',
    match: 'venta|vend|mes|ciudad|año',
    answer: 'Listo. Este mes vendiste un 12% más que el anterior. Quito y Guayaquil suman más de la mitad.',
    kpis: [
      { label: 'Ventas del mes', money: '$48.920', pct: '+12%', delta: '+12% vs. mes anterior', good: true },
      { label: 'Facturas', money: '1.284', pct: '1.284', delta: '+86', good: true },
      { label: 'Ticket promedio', money: '$38,10', pct: '+4%', delta: '+4%', good: true },
    ],
    line: { title: 'Ventas por mes', points: [31, 29, 34, 33, 36, 35, 38, 37, 41, 40, 43, 49], labels: months.es },
    bars: {
      title: 'Ventas por ciudad',
      rows: [['Quito', 100, '$15.870', '32%'], ['Guayaquil', 74, '$11.740', '24%'], ['Ambato', 52, '$8.250', '17%'], ['Cuenca', 41, '$6.510', '13%'], ['Otavalo', 41, '$6.550', '14%']],
    },
    table: {
      title: 'Productos más vendidos',
      head: ['Producto', 'Unidades', 'Ventas'],
      rows: [['Tela jersey', '1.940 m', '$9.120'], ['Gabardina', '1.210 m', '$7.380'], ['Chompa adulto', '640 u', '$5.760']],
      moneyCols: [2],
    },
  },
  {
    id: 'stock',
    menu: 'Inventario',
    prompt: '¿Qué productos se están quedando sin stock?',
    match: 'stock|inventario|queda|agot|bodega|producto',
    answer: 'Hay 23 productos por debajo del mínimo. Estos son los que se acaban primero, según lo que vendes por semana.',
    kpis: [
      { label: 'Stock valorizado', money: '$126.400', pct: '100%', delta: '−3% este mes' },
      { label: 'Bajo el mínimo', money: '23', pct: '23', delta: '+5 esta semana' },
      { label: 'Días de inventario', money: '42', pct: '42', delta: '−6 días', good: true },
    ],
    bars: {
      title: 'Semanas de stock que quedan',
      rows: [['Gabardina negra', 18, '0,8 sem', '0,8 sem'], ['Jersey azul', 27, '1,2 sem', '1,2 sem'], ['Chompa niño T8', 36, '1,6 sem', '1,6 sem'], ['Polar gris', 50, '2,2 sem', '2,2 sem'], ['Lino beige', 64, '2,9 sem', '2,9 sem']],
    },
    table: {
      title: 'Pedido sugerido',
      head: ['Producto', 'Stock', 'Pedir'],
      rows: [['Gabardina negra', '42 m', '400 m'], ['Jersey azul', '60 m', '350 m'], ['Chompa niño T8', '9 u', '120 u']],
      moneyCols: [],
    },
  },
  {
    id: 'debt',
    menu: 'Cartera',
    prompt: '¿Quién me debe más de 60 días?',
    match: 'debe|deud|cobr|cartera|crédito|credito|vencid',
    answer: 'Tienes $8.900 vencidos hace más de 60 días en 9 clientes. Te ordené los mayores saldos.',
    answerMkt: 'El 28% de la cartera está vencida hace más de 60 días, en 9 clientes. Los montos están ocultos para tu rol.',
    kpis: [
      { label: 'Por cobrar', money: '$31.250', pct: '100%', delta: '47 clientes' },
      { label: 'Vencido +60 días', money: '$8.900', pct: '28%', delta: '9 clientes' },
      { label: 'Cobrado este mes', money: '$14.300', pct: '46%', delta: '+9%', good: true },
    ],
    bars: {
      title: 'Antigüedad de la cartera',
      rows: [['0 a 30 días', 100, '$14.200', '45%'], ['31 a 60 días', 57, '$8.150', '26%'], ['61 a 90 días', 38, '$5.400', '17%'], ['Más de 90 días', 25, '$3.500', '11%']],
    },
    table: {
      title: 'Mayores saldos vencidos',
      head: ['Cliente', 'Días', 'Saldo'],
      rows: [['Comercial Andrade', '95', '$1.840'], ['Textiles Guamán', '72', '$1.210'], ['Boutique Lía', '64', '$980']],
      moneyCols: [2],
    },
  },
  {
    id: 'team',
    menu: 'Vendedores',
    prompt: 'Compara a mis vendedores contra su meta del mes',
    match: 'vendedor|equipo|meta|comisi',
    answer: 'El equipo va en 87% de la meta. Ana y Luis ya la superaron; Pedro está 38% por debajo.',
    kpis: [
      { label: 'Meta del equipo', money: '87%', pct: '87%', delta: 'faltan 6 días' },
      { label: 'Mejor vendedora', money: 'Ana R.', pct: 'Ana R.', delta: '112% de su meta', good: true },
      { label: 'Clientes nuevos', money: '38', pct: '38', delta: '+11', good: true },
    ],
    bars: {
      title: 'Avance contra la meta',
      rows: [['Ana R.', 100, '112%', '112%'], ['Luis M.', 93, '104%', '104%'], ['Carla V.', 81, '91%', '91%'], ['Jorge P.', 72, '80%', '80%'], ['Pedro S.', 55, '62%', '62%']],
    },
    table: {
      title: 'Ventas por vendedor',
      head: ['Vendedor', 'Facturas', 'Ventas'],
      rows: [['Ana R.', '312', '$12.880'], ['Luis M.', '284', '$11.020'], ['Carla V.', '251', '$9.410']],
      moneyCols: [2],
    },
  },
];

const en: DemoView[] = [
  {
    ...es[0],
    menu: 'Sales',
    prompt: 'Show me this year’s sales by month and by city',
    match: 'sale|sold|month|city|year',
    answer: 'Done. This month you sold 12% more than last month. Quito and Guayaquil make up over half.',
    kpis: [
      { label: 'Sales this month', money: '$48,920', pct: '+12%', delta: '+12% vs. last month', good: true },
      { label: 'Invoices', money: '1,284', pct: '1,284', delta: '+86', good: true },
      { label: 'Average ticket', money: '$38.10', pct: '+4%', delta: '+4%', good: true },
    ],
    line: { title: 'Sales by month', points: es[0].line!.points, labels: months.en },
    bars: {
      title: 'Sales by city',
      rows: [['Quito', 100, '$15,870', '32%'], ['Guayaquil', 74, '$11,740', '24%'], ['Ambato', 52, '$8,250', '17%'], ['Cuenca', 41, '$6,510', '13%'], ['Otavalo', 41, '$6,550', '14%']],
    },
    table: {
      title: 'Best-selling products',
      head: ['Product', 'Units', 'Sales'],
      rows: [['Jersey fabric', '1,940 m', '$9,120'], ['Gabardine', '1,210 m', '$7,380'], ['Adult sweater', '640 u', '$5,760']],
      moneyCols: [2],
    },
  },
  {
    ...es[1],
    menu: 'Inventory',
    prompt: 'Which products are running out of stock?',
    match: 'stock|inventory|running|out|warehouse|product',
    answer: '23 products are below their minimum. These run out first, based on what you sell each week.',
    kpis: [
      { label: 'Stock value', money: '$126,400', pct: '100%', delta: '−3% this month' },
      { label: 'Below minimum', money: '23', pct: '23', delta: '+5 this week' },
      { label: 'Days of inventory', money: '42', pct: '42', delta: '−6 days', good: true },
    ],
    bars: {
      title: 'Weeks of stock left',
      rows: [['Black gabardine', 18, '0.8 wk', '0.8 wk'], ['Blue jersey', 27, '1.2 wk', '1.2 wk'], ['Kids sweater S8', 36, '1.6 wk', '1.6 wk'], ['Grey fleece', 50, '2.2 wk', '2.2 wk'], ['Beige linen', 64, '2.9 wk', '2.9 wk']],
    },
    table: {
      title: 'Suggested order',
      head: ['Product', 'Stock', 'Order'],
      rows: [['Black gabardine', '42 m', '400 m'], ['Blue jersey', '60 m', '350 m'], ['Kids sweater S8', '9 u', '120 u']],
      moneyCols: [],
    },
  },
  {
    ...es[2],
    menu: 'Receivables',
    prompt: 'Who has owed me money for more than 60 days?',
    match: 'owe|debt|receiv|collect|credit|overdue',
    answer: 'You have $8,900 overdue for more than 60 days across 9 customers. Largest balances first.',
    answerMkt: '28% of receivables are overdue by more than 60 days, across 9 customers. Amounts are hidden for your role.',
    kpis: [
      { label: 'Receivables', money: '$31,250', pct: '100%', delta: '47 customers' },
      { label: 'Overdue 60+ days', money: '$8,900', pct: '28%', delta: '9 customers' },
      { label: 'Collected this month', money: '$14,300', pct: '46%', delta: '+9%', good: true },
    ],
    bars: {
      title: 'Receivables aging',
      rows: [['0 to 30 days', 100, '$14,200', '45%'], ['31 to 60 days', 57, '$8,150', '26%'], ['61 to 90 days', 38, '$5,400', '17%'], ['Over 90 days', 25, '$3,500', '11%']],
    },
    table: {
      title: 'Largest overdue balances',
      head: ['Customer', 'Days', 'Balance'],
      rows: [['Comercial Andrade', '95', '$1,840'], ['Textiles Guamán', '72', '$1,210'], ['Boutique Lía', '64', '$980']],
      moneyCols: [2],
    },
  },
  {
    ...es[3],
    menu: 'Sales team',
    prompt: 'Compare my salespeople against this month’s target',
    match: 'salesp|team|target|goal|commission',
    answer: 'The team is at 87% of target. Ana and Luis already beat it; Pedro is 38% below.',
    kpis: [
      { label: 'Team target', money: '87%', pct: '87%', delta: '6 days left' },
      { label: 'Top seller', money: 'Ana R.', pct: 'Ana R.', delta: '112% of target', good: true },
      { label: 'New customers', money: '38', pct: '38', delta: '+11', good: true },
    ],
    bars: { title: 'Progress against target', rows: es[3].bars.rows },
    table: {
      title: 'Sales by salesperson',
      head: ['Salesperson', 'Invoices', 'Sales'],
      rows: [['Ana R.', '312', '$12,880'], ['Luis M.', '284', '$11,020'], ['Carla V.', '251', '$9,410']],
      moneyCols: [2],
    },
  },
];

export const DEMO_UI = {
  es: {
    app: 'Tu ERP + IA',
    home: 'Inicio',
    placeholder: 'Pídele algo a tu ERP…',
    ask: 'Pedir',
    thinking: 'Leyendo tus datos y armando el dashboard…',
    roleLabel: 'Ver como',
    roles: { manager: 'Gerencia', marketing: 'Marketing' },
    hidden: 'Oculto para tu rol',
    note: 'Datos de ejemplo. Escribe tu propia pregunta o toca una sugerencia.',
    empty: 'Pide un reporte y aparecerá aquí.',
  },
  en: {
    app: 'Your ERP + AI',
    home: 'Home',
    placeholder: 'Ask your ERP for something…',
    ask: 'Ask',
    thinking: 'Reading your data and building the dashboard…',
    roleLabel: 'View as',
    roles: { manager: 'Management', marketing: 'Marketing' },
    hidden: 'Hidden for your role',
    note: 'Sample data. Type your own question or tap a suggestion.',
    empty: 'Ask for a report and it will show up here.',
  },
};

const views: Record<Locale, DemoView[]> = { es, en };

export function getDemoViews(locale: Locale): DemoView[] {
  return views[locale];
}
