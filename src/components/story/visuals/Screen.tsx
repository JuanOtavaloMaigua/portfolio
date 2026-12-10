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
}
type ScreenKey = 'inventory' | 'pos' | 'stores';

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
  },
};

function labelsFor(labels: VisualLabels, key: ScreenKey) {
  return labels.makila[key];
}

function makeScreen(key: ScreenKey) {
  return function Screen({ labels, startHidden }: VisualProps) {
    const { ref, phase } = usePlayback(startHidden);
    const cfg = SCREENS[key];
    const t = labelsFor(labels, key);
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
