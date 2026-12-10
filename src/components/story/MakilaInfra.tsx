import { useEffect, useMemo, useRef, useState } from 'react';
import { Ship, Truck, Warehouse, Printer, ScanLine, Store, type LucideIcon } from 'lucide-react';
import { siAndroid, siCloudflare, siDjango, siPostgresql, siReact, siRedis, siSentry } from 'simple-icons';
import type { Locale } from '@/i18n';

/** A brand logo from simple-icons, or a Lucide line icon. */
type IconDef = { brand: { path: string; hex: string } } | { line: LucideIcon };

type NodeId =
  | 'ship' | 'truck' | 'whA' | 'whB' | 'zebra' | 'readers' | 'app' | 'stores'
  | 'web' | 'api' | 'redis' | 'postgres' | 'r2' | 'sentry';

interface NodeDef {
  id: NodeId;
  x: number;
  y: number;
  w: number;
  icon: IconDef;
}

const H = 58;
const NODES: NodeDef[] = [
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

type EdgeId = `${NodeId}>${NodeId}`;
const EDGES: EdgeId[] = [
  'ship>whA', 'truck>whB', 'whA>readers', 'whB>readers', 'readers>app', 'app>api',
  'web>zebra', 'zebra>whA', 'zebra>whB', 'stores>web', 'web>api', 'api>redis', 'api>postgres',
  'postgres>r2', 'api>sentry', 'web>sentry',
];

const COPY = {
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
    } as Record<NodeId, [string, string, string]>,
    steps: [
      [['ship>whA', 'El contenedor llega a la Bodega A.'], ['web>api', 'Se registra el ingreso de la orden de importación.'], ['web>zebra', 'Se imprime una etiqueta RFID por rollo en la Zebra.'], ['whA>readers', 'Un lector RFID lee todo el lote de una pasada.'], ['app>api', 'La app en Kotlin envía las lecturas a la API.'], ['api>postgres', 'El inventario queda guardado en PostgreSQL.'], ['postgres>r2', 'Y respaldado en Cloudflare R2.']],
      [['truck>whB', 'Un camión con compra nacional llega a la Bodega B.'], ['web>zebra', 'Se imprimen etiquetas con código de barras.'], ['whB>readers', 'Se leen las etiquetas al recibir.'], ['app>api', 'Las lecturas llegan a la API.'], ['api>postgres', 'Se guarda el ingreso.'], ['api>redis', 'El stock actualizado queda en caché para todos los locales.']],
      [['stores>web', 'Un vendedor registra una venta desde su celular.'], ['web>api', 'La venta llega a la API con su caja abierta.'], ['api>redis', 'El stock del local se descuenta al instante.'], ['api>postgres', 'Venta, cobro y kardex quedan guardados.'], ['api>sentry', 'Si algo falla, Sentry avisa con el detalle.']],
    ] as [EdgeId, string][][],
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
    } as Record<NodeId, [string, string, string]>,
    steps: [
      [['ship>whA', 'The container reaches Warehouse A.'], ['web>api', 'The import order is received in the system.'], ['web>zebra', 'One RFID label per roll is printed on the Zebra.'], ['whA>readers', 'An RFID reader reads the whole batch in one pass.'], ['app>api', 'The Kotlin app sends the reads to the API.'], ['api>postgres', 'Inventory is stored in PostgreSQL.'], ['postgres>r2', 'And backed up to Cloudflare R2.']],
      [['truck>whB', 'A truck with a local purchase reaches Warehouse B.'], ['web>zebra', 'Barcode labels are printed.'], ['whB>readers', 'Labels are read on receiving.'], ['app>api', 'Reads reach the API.'], ['api>postgres', 'The receipt is stored.'], ['api>redis', 'Updated stock is cached for every store.']],
      [['stores>web', 'A salesperson records a sale on their phone.'], ['web>api', 'The sale reaches the API with its open register.'], ['api>redis', 'Store stock is updated instantly.'], ['api>postgres', 'Sale, payment and stock ledger are stored.'], ['api>sentry', 'If anything fails, Sentry alerts with the details.']],
    ] as [EdgeId, string][][],
  },
};

const byId = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, NodeDef>;

/** Curve between two node boxes: sideways when they sit in different columns, vertical otherwise. */
function edgePath(edge: EdgeId): string {
  const [a, b] = edge.split('>') as [NodeId, NodeId];
  const s = byId[a];
  const t = byId[b];
  if (Math.abs(s.x - t.x) < 40 && Math.abs(s.y - t.y) > 150) {
    const x = s.x + s.w / 2;
    return `M${x} ${s.y} C${x + 46} ${s.y} ${x + 46} ${t.y} ${x} ${t.y}`;
  }
  if (Math.abs(s.x - t.x) < 40) {
    const down = t.y > s.y;
    const y1 = s.y + (down ? H / 2 : -H / 2);
    const y2 = t.y + (down ? -H / 2 : H / 2);
    return `M${s.x} ${y1} L${t.x} ${y2}`;
  }
  const right = t.x > s.x;
  const x1 = s.x + (right ? s.w / 2 : -s.w / 2);
  const x2 = t.x + (right ? -t.w / 2 : t.w / 2);
  const mid = (x1 + x2) / 2;
  return `M${x1} ${s.y} C${mid} ${s.y} ${mid} ${t.y} ${x2} ${t.y}`;
}

function Icon({ def, x, y }: { def: IconDef; x: number; y: number }) {
  if ('line' in def) {
    const L = def.line;
    return <L x={x} y={y} width={22} height={22} strokeWidth={1.75} className="text-fg" />;
  }
  return (
    <svg x={x} y={y} width={22} height={22} viewBox="0 0 24 24">
      <path d={def.brand.path} fill={`#${def.brand.hex}`} />
    </svg>
  );
}

const STEP_MS = 2200;

export default function MakilaInfra({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<NodeId | null>(null);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const steps = c.steps[scenario];
  const activeEdge = selected ? null : steps[step]?.[0];

  // Start playing once visible; respect reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setPlaying(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || selected) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, step, steps.length, selected]);

  const litEdges = useMemo(() => {
    if (selected) return new Set(EDGES.filter((e) => e.split('>').includes(selected)));
    return new Set(steps.slice(0, step + 1).map(([e]) => e));
  }, [selected, steps, step]);

  const litNodes = useMemo(() => {
    const set = new Set<string>();
    litEdges.forEach((e) => e.split('>').forEach((n) => set.add(n)));
    if (selected) set.add(selected);
    return set;
  }, [litEdges, selected]);

  const pick = (i: number) => {
    setSelected(null);
    setScenario(i);
    setStep(0);
    setPlaying(true);
  };

  const info = selected ? c.nodes[selected] : null;

  return (
    <div ref={root} className="not-prose rounded-2xl border border-border bg-surface/50 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium text-fg">{c.title}</p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={c.title}>
          {c.scenarios.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={!selected && scenario === i}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                !selected && scenario === i ? 'border-accent bg-accent text-on-accent' : 'border-border text-muted hover:text-fg'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-muted">{c.hint}</p>

      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 1000 540" className="block h-auto w-full min-w-[760px]" role="img" aria-label={c.title}>
          <rect x={596} y={52} width={228} height={478} rx={18} className="fill-bg stroke-border" strokeWidth={1.5} strokeDasharray="6 5" />
          <text x={710} y={42} textAnchor="middle" fontSize={13} className="fill-muted font-mono">
            {c.vps}
          </text>

          {EDGES.map((e) => {
            const lit = litEdges.has(e);
            const active = e === activeEdge;
            const d = edgePath(e);
            return (
              <g key={e}>
                <path d={d} fill="none" strokeWidth={active ? 2.5 : 1.5} className={lit ? 'stroke-accent' : 'stroke-border'} style={{ transition: 'stroke 0.3s' }} />
                {(active || (selected && lit)) && (
                  <circle r={5} className="fill-accent">
                    <animateMotion dur="1.2s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}

          {NODES.map((n) => {
            const [title, sub] = c.nodes[n.id];
            const parts = sub.split(' · ');
            const lines = sub.length > 24 && parts.length > 2 ? [parts.slice(0, 2).join(' · '), parts.slice(2).join(' · ')] : [sub];
            const ty = lines.length > 1 ? n.y - 9 : n.y - 3;
            const lit = litNodes.has(n.id);
            const isSel = selected === n.id;
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-label={`${title}: ${sub}`}
                onClick={() => setSelected(isSel ? null : n.id)}
                onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), setSelected(isSel ? null : n.id))}
                className="cursor-pointer outline-none"
                style={{ opacity: lit || (!selected && step === 0 && !playing) ? 1 : 0.55, transition: 'opacity 0.3s' }}
              >
                <rect
                  x={n.x - n.w / 2}
                  y={n.y - H / 2}
                  width={n.w}
                  height={H}
                  rx={12}
                  className={isSel || lit ? 'fill-bg stroke-accent' : 'fill-bg stroke-border'}
                  strokeWidth={isSel ? 2.5 : 1.5}
                />
                <Icon def={n.icon} x={n.x - n.w / 2 + 12} y={n.y - 11} />
                <text x={n.x - n.w / 2 + 44} y={ty} fontSize={14} fontWeight={600} className="fill-fg">
                  {title}
                </text>
                {lines.map((line, i) => (
                  <text key={line} x={n.x - n.w / 2 + 44} y={ty + 16 + i * 13} fontSize={lines.length > 1 ? 10 : 11} className="fill-muted">
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 min-h-[4.5rem] rounded-xl border border-border bg-bg p-4" aria-live="polite">
        {info ? (
          <>
            <p className="font-medium text-fg">
              {info[0]} <span className="font-mono text-xs text-muted">· {info[1]}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{info[2]}</p>
          </>
        ) : (
          <>
            <p className="font-mono text-xs text-accent">
              {c.scenarios[scenario]} · {c.step} {step + 1}/{steps.length}
            </p>
            <p className="mt-1 text-sm text-fg">{steps[step][1]}</p>
          </>
        )}
      </div>
    </div>
  );
}
