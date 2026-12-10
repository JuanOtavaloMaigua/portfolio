import { Ship, Truck, Warehouse, Printer, ScanLine, Store } from 'lucide-react';
import { siAndroid, siCloudflare, siDjango, siPostgresql, siReact, siRedis, siSentry } from 'simple-icons';
import type { EdgeId, InfraConfig, NodeDef } from './types';

const nodes: NodeDef[] = [
  { id: 'ship', x: 85, y: 120, w: 150, icon: { line: Ship } },
  { id: 'truck', x: 85, y: 360, w: 150, icon: { line: Truck } },
  { id: 'whA', x: 265, y: 120, w: 160, icon: { line: Warehouse } },
  { id: 'whB', x: 265, y: 360, w: 160, icon: { line: Warehouse } },
  { id: 'zebra', x: 460, y: 70, w: 182, icon: { line: Printer } },
  { id: 'readers', x: 460, y: 220, w: 182, icon: { line: ScanLine } },
  { id: 'app', x: 460, y: 340, w: 182, icon: { brand: siAndroid } },
  { id: 'stores', x: 460, y: 480, w: 182, icon: { line: Store } },
  { id: 'web', x: 710, y: 110, w: 200, icon: { brand: siReact } },
  { id: 'api', x: 710, y: 230, w: 200, icon: { brand: siDjango } },
  { id: 'redis', x: 710, y: 350, w: 200, icon: { brand: siRedis } },
  { id: 'postgres', x: 710, y: 470, w: 200, icon: { brand: siPostgresql } },
  { id: 'sentry', x: 915, y: 170, w: 140, icon: { brand: siSentry } },
  { id: 'r2', x: 915, y: 470, w: 140, icon: { brand: siCloudflare } },
];

const edges: EdgeId[] = [
  'ship>whA', 'truck>whB', 'whA>readers', 'whB>readers', 'readers>app', 'app>api',
  'web>zebra', 'zebra>whA', 'zebra>whB', 'stores>web', 'web>api', 'api>redis', 'api>postgres',
  'postgres>r2', 'api>sentry', 'web>sentry',
];

const copy: InfraConfig['copy'] = {
  es: {
    title: 'Mapa de la infraestructura',
    hint: 'Elige un recorrido o toca cualquier pieza para ver qué hace.',
    vps: 'VPS · Coolify',
    play: 'Reproducir',
    step: 'Paso',
    scenarios: ['Llega un contenedor', 'Llega un camión', 'Venta en un local'],
    nodes: {
      ship: ['Contenedor', 'desde China', 'Cada contenedor se registra como orden de importación con sus productos, cantidades y costos.'],
      truck: ['Camión', 'compra nacional', 'Las compras a proveedores locales entran por la misma pantalla de ingresos.'],
      whA: ['Bodega A', 'recibe contenedores', 'Al descargar, cada rollo recibe una etiqueta y se ubica en el almacén.'],
      whB: ['Bodega B', 'recibe camiones', 'Otra bodega con su propio stock; las transferencias entre almacenes quedan en el kardex.'],
      zebra: ['Impresoras Zebra', 'ZD621R · ZPL', 'El sistema arma cada etiqueta en ZPL y la envía a la impresora: código de barras o chip RFID grabado.'],
      readers: ['Lectores RFID', 'Chainway C5P · Zebra RFD40 · Ezscan R50U', 'Lectores de mano que leen cientos de etiquetas a la vez para recibir, transferir y contar.'],
      app: ['App Android', 'Kotlin', 'App nativa que corre en los lectores, usa el SDK de cada marca y envía las lecturas a la API.'],
      stores: ['Locales y ferias', 'web en el celular', 'Los vendedores abren caja, venden y cobran desde el navegador del celular.'],
      web: ['Web', 'React · TypeScript', 'La aplicación que usa todo el equipo: compras, producción, inventario, ventas y administración.'],
      api: ['API', 'Django REST Framework', 'El corazón del sistema: reglas de negocio, permisos por menú y por caja, y separación de datos por empresa.'],
      redis: ['Redis', 'caché', 'Guarda en memoria consultas frecuentes, como el stock por local, para responder al instante.'],
      postgres: ['PostgreSQL', 'base de datos', 'Una sola base con los datos de cada empresa separados por tenant.'],
      sentry: ['Sentry', 'errores', 'Si algo falla en la web o en la API, llega una alerta con el detalle antes de que el cliente llame.'],
      r2: ['Cloudflare R2', 'respaldos', 'Las copias de la base de datos se guardan fuera del servidor.'],
    },
    steps: [
      [['ship>whA', 'El contenedor llega a la Bodega A.'], ['web>api', 'Se registra el ingreso de la orden de importación.'], ['web>zebra', 'Se imprime una etiqueta RFID por rollo en la Zebra.'], ['whA>readers', 'Un lector RFID lee todo el lote de una pasada.'], ['app>api', 'La app en Kotlin envía las lecturas a la API.'], ['api>postgres', 'El inventario queda guardado en PostgreSQL.'], ['postgres>r2', 'Y respaldado en Cloudflare R2.']],
      [['truck>whB', 'Un camión con compra nacional llega a la Bodega B.'], ['web>zebra', 'Se imprimen etiquetas con código de barras.'], ['whB>readers', 'Se leen las etiquetas al recibir.'], ['app>api', 'Las lecturas llegan a la API.'], ['api>postgres', 'Se guarda el ingreso.'], ['api>redis', 'El stock actualizado queda en caché para todos los locales.']],
      [['stores>web', 'Un vendedor registra una venta desde su celular.'], ['web>api', 'La venta llega a la API con su caja abierta.'], ['api>redis', 'El stock del local se descuenta al instante.'], ['api>postgres', 'Venta, cobro y kardex quedan guardados.'], ['api>sentry', 'Si algo falla, Sentry avisa con el detalle.']],
    ],
  },
  en: {
    title: 'Infrastructure map',
    hint: 'Pick a journey or tap any piece to see what it does.',
    vps: 'VPS · Coolify',
    play: 'Play',
    step: 'Step',
    scenarios: ['A container arrives', 'A truck arrives', 'A sale in a store'],
    nodes: {
      ship: ['Container', 'from China', 'Each container is recorded as an import order with its products, quantities and costs.'],
      truck: ['Truck', 'local purchase', 'Purchases from local suppliers come in through the same receiving screen.'],
      whA: ['Warehouse A', 'receives containers', 'On unloading, every roll gets a label and a location.'],
      whB: ['Warehouse B', 'receives trucks', 'Another warehouse with its own stock; transfers between them are logged in the stock ledger.'],
      zebra: ['Zebra printers', 'ZD621R · ZPL', 'The system builds each label in ZPL and sends it to the printer: a barcode or an encoded RFID chip.'],
      readers: ['RFID readers', 'Chainway C5P · Zebra RFD40 · Ezscan R50U', 'Handheld readers that read hundreds of tags at once to receive, transfer and count.'],
      app: ['Android app', 'Kotlin', 'Native app running on the readers, using each vendor’s SDK and sending reads to the API.'],
      stores: ['Stores and fairs', 'web on the phone', 'Salespeople open their register, sell and collect from the phone’s browser.'],
      web: ['Web', 'React · TypeScript', 'The app the whole team uses: purchasing, production, inventory, sales and admin.'],
      api: ['API', 'Django REST Framework', 'The core: business rules, permissions per menu and register, and data kept apart per company.'],
      redis: ['Redis', 'cache', 'Keeps frequent queries in memory, like stock per store, to answer instantly.'],
      postgres: ['PostgreSQL', 'database', 'One database with each company’s data separated by tenant.'],
      sentry: ['Sentry', 'errors', 'If something breaks in the web or the API, an alert arrives with the details before the client calls.'],
      r2: ['Cloudflare R2', 'backups', 'Database copies are stored off the server.'],
    },
    steps: [
      [['ship>whA', 'The container reaches Warehouse A.'], ['web>api', 'The import order is received in the system.'], ['web>zebra', 'One RFID label per roll is printed on the Zebra.'], ['whA>readers', 'An RFID reader reads the whole batch in one pass.'], ['app>api', 'The Kotlin app sends the reads to the API.'], ['api>postgres', 'Inventory is stored in PostgreSQL.'], ['postgres>r2', 'And backed up to Cloudflare R2.']],
      [['truck>whB', 'A truck with a local purchase reaches Warehouse B.'], ['web>zebra', 'Barcode labels are printed.'], ['whB>readers', 'Labels are read on receiving.'], ['app>api', 'Reads reach the API.'], ['api>postgres', 'The receipt is stored.'], ['api>redis', 'Updated stock is cached for every store.']],
      [['stores>web', 'A salesperson records a sale on their phone.'], ['web>api', 'The sale reaches the API with its open register.'], ['api>redis', 'Store stock is updated instantly.'], ['api>postgres', 'Sale, payment and stock ledger are stored.'], ['api>sentry', 'If anything fails, Sentry alerts with the details.']],
    ],
  },
};


/** Makila: containers and trucks to stores, RFID, and the VPS behind it. */
export const MAKILA_INFRA: InfraConfig = {
  width: 1000,
  height: 540,
  vps: { x: 596, y: 52, w: 228, h: 478 },
  nodes,
  edges,
  copy,
};
