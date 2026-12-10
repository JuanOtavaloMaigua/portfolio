import { m } from 'motion/react';
import { draw, fade, usePlayback, type VisualLabels, type VisualProps } from './shared';

interface Callout {
  /** Box around the highlighted area, in image pixels. */
  box: [number, number, number, number];
  /** Where the label pill sits, in image pixels (top-left). */
  at: [number, number];
}
interface ScreenConfig {
  src: string;
  width: number;
  height: number;
  callouts: Callout[];
  /** Where this screen's aria text and callout labels live in the dictionary. */
  labels: (l: VisualLabels) => { aria: string; callouts: string[] };
}
type ScreenKey =
  | 'inventory' | 'pos' | 'stores'
  | 'rfid' | 'analytics' | 'costs' | 'planka' | 'crm' | 'ia' | 'access';

const K = (w: number) => (v: number) => Math.round(v * (1600 / w));
/** Converts coordinates measured on a 1512 px wide preview to the 1600 px image. */
const s = K(1512);
const box = (x: number, y: number, x2: number, y2: number, dy = 0): [number, number, number, number] =>
  [s(x), s(y - dy), s(x2 - x), s(y2 - y)];
const at = (x: number, y: number): [number, number] => [x, y];

/** Real Makila screens (cropped, usernames blurred) with the parts each story block talks about. */
const SCREENS: Record<ScreenKey, ScreenConfig> = {
  inventory: {
    src: '/stories/makila/inventario.webp',
    width: 1600,
    height: 1211,
    callouts: [
      { box: [150, 92, 610, 58], at: [790, 86] },
      { box: [50, 340, 500, 160], at: [600, 390] },
      { box: [262, 845, 300, 350], at: [600, 900] },
    ],
    labels: (l) => l.makila.inventory,
  },
  pos: {
    src: '/stories/makila/punto-de-venta.webp',
    width: 1600,
    height: 1287,
    callouts: [
      { box: [22, 342, 1560, 380], at: [900, 640] },
      { box: [22, 860, 1560, 420], at: [560, 770] },
      { box: [352, 1108, 150, 96], at: [560, 1210] },
    ],
    labels: (l) => l.makila.pos,
  },
  stores: {
    src: '/stories/makila/almacenes.webp',
    width: 1600,
    height: 1052,
    callouts: [
      { box: [40, 230, 1520, 220], at: [60, 470] },
      { box: [40, 540, 1520, 440], at: [700, 990] },
      { box: [150, 86, 240, 60], at: [420, 86] },
    ],
    labels: (l) => l.makila.stores,
  },
  rfid: {
    src: '/stories/kentex/toma-fisica.webp',
    width: 1600,
    height: 913,
    callouts: [
      { box: box(250, 34, 1462, 82), at: at(300, 104) },
      { box: box(250, 270, 1463, 466), at: at(700, 500) },
      { box: box(274, 705, 1438, 863), at: at(900, 676) },
    ],
    labels: (l) => l.kentex.rfid,
  },
  analytics: {
    src: '/stories/kentex/rendimiento.webp',
    width: 1600,
    height: 916,
    callouts: [
      { box: box(249, 200, 1465, 431), at: at(290, 134) },
      { box: box(249, 463, 1465, 553), at: at(660, 600) },
      { box: box(249, 740, 1465, 866), at: at(640, 700) },
    ],
    labels: (l) => l.kentex.analytics,
  },
  costs: {
    src: '/stories/kentex/contabilidad.webp',
    width: 1600,
    height: 762,
    callouts: [
      { box: box(249, 108, 637, 735, 40), at: at(290, 4) },
      { box: box(265, 555, 621, 592, 40), at: at(700, 548) },
      { box: box(1162, 220, 1290, 410, 40), at: at(900, 440) },
    ],
    labels: (l) => l.kentex.costs,
  },
  planka: {
    src: '/stories/kentex/planka.webp',
    width: 1600,
    height: 895,
    callouts: [
      { box: box(12, 290, 191, 346), at: at(240, 6) },
      { box: box(245, 500, 1467, 830), at: at(950, 380) },
    ],
    labels: (l) => l.kentex.planka,
  },
  crm: {
    src: '/stories/kentex/crm-cobros.webp',
    width: 1600,
    height: 741,
    callouts: [
      { box: box(250, 35, 1463, 83), at: at(280, 106) },
      { box: box(232, 305, 1480, 660), at: at(590, 560) },
      { box: box(1078, 255, 1326, 288), at: at(1000, 470) },
    ],
    labels: (l) => l.kentex.crm,
  },
  ia: {
    src: '/stories/kentex/ia.webp',
    width: 1600,
    height: 895,
    callouts: [
      { box: box(225, 145, 1487, 845), at: at(420, 30) },
      { box: box(1132, 492, 1252, 522), at: at(760, 720) },
    ],
    labels: (l) => l.kentex.ia,
  },
  access: {
    src: '/stories/kentex/accesos.webp',
    width: 1600,
    height: 916,
    callouts: [
      { box: box(273, 403, 1439, 803), at: at(820, 470) },
      { box: box(272, 357, 1066, 380), at: at(720, 170) },
    ],
    labels: (l) => l.kentex.access,
  },
};


function makeScreen(key: ScreenKey) {
  return function Screen({ labels, startHidden }: VisualProps) {
    const { ref, phase } = usePlayback(startHidden);
    const cfg = SCREENS[key];
    const t = cfg.labels(labels);
    return (
      <m.svg
        ref={ref}
        viewBox={`0 0 ${cfg.width} ${cfg.height}`}
        role="img"
        aria-label={t.aria}
        className="block h-auto w-full font-sans"
        style={{ aspectRatio: `${cfg.width} / ${cfg.height}` }}
        fill="none"
        initial={false}
        animate={phase === 'hidden' ? 'hidden' : 'show'}
      >
        <rect x={1} y={1} width={cfg.width - 2} height={cfg.height - 2} rx={22} className="fill-bg stroke-border" strokeWidth={3} />
        <m.image href={cfg.src} x={0} y={0} width={cfg.width} height={cfg.height} variants={fade} custom={0} />
        {cfg.callouts.map((c, i) => {
          const [x, y, w, h] = c.box;
          const text = t.callouts[i] ?? '';
          const pillW = text.length * 19 + 70;
          return (
            <g key={i}>
              <m.rect x={x} y={y} width={w} height={h} rx={14} className="stroke-accent" strokeWidth={6} variants={draw} custom={2 + i * 2} />
              <m.g variants={fade} custom={3 + i * 2}>
                <rect x={c.at[0]} y={c.at[1]} width={pillW} height={66} rx={33} className="fill-accent" />
                <circle cx={c.at[0] + 33} cy={c.at[1] + 33} r={17} className="fill-bg" />
                <text x={c.at[0] + 33} y={c.at[1] + 44} textAnchor="middle" fontSize={28} fontWeight={700} className="fill-accent">
                  {i + 1}
                </text>
                <text x={c.at[0] + 62} y={c.at[1] + 44} fontSize={32} fontWeight={600} fill="white">
                  {text}
                </text>
              </m.g>
            </g>
          );
        })}
      </m.svg>
    );
  };
}

export const ScreenInventory = makeScreen('inventory');
export const ScreenPos = makeScreen('pos');
export const ScreenStores = makeScreen('stores');
export const ScreenRfid = makeScreen('rfid');
export const ScreenAnalytics = makeScreen('analytics');
export const ScreenCosts = makeScreen('costs');
export const ScreenPlanka = makeScreen('planka');
export const ScreenCrm = makeScreen('crm');
export const ScreenIa = makeScreen('ia');
export const ScreenAccess = makeScreen('access');
