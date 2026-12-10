import { m } from 'motion/react';
import {
  ArrowLeftRight,
  Bot,
  ChartPie,
  Clock,
  Database,
  Funnel,
  Inbox,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  Plug,
  Printer,
  ScanLine,
  Server,
  Share2,
  Sparkles,
  SquareKanban,
  Tag,
  type LucideIcon,
} from 'lucide-react';
import { Frame, draw, fade, usePlayback, type VisualLabels, type VisualProps } from './shared';

interface NetNode {
  x: number;
  y: number;
  icon: LucideIcon;
  key?: boolean;
}
interface NetConfig {
  width: number;
  height: number;
  nodes: NetNode[];
  /** [from, to] node indexes, in the order the dots travel. */
  edges: [number, number][];
  labels: (l: VisualLabels) => { aria: string; nodes: string[]; caption: string };
}

const NETS = {
  sync: {
    width: 320,
    height: 262,
    nodes: [
      { x: 36, y: 46, icon: Server },
      { x: 116, y: 46, icon: Clock },
      { x: 200, y: 46, icon: Database, key: true },
      { x: 284, y: 46, icon: LayoutDashboard },
      { x: 116, y: 140, icon: ScanLine },
      { x: 284, y: 140, icon: ArrowLeftRight },
      { x: 200, y: 214, icon: Printer },
      { x: 200, y: 140, icon: Database, key: true },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [2, 7], [4, 7], [5, 7], [6, 7]],
    labels: (l) => l.kentex.sync,
  },
  crm: {
    width: 320,
    height: 262,
    nodes: [
      { x: 36, y: 46, icon: Megaphone },
      { x: 36, y: 140, icon: MessageCircle },
      { x: 120, y: 93, icon: Inbox },
      { x: 204, y: 93, icon: Bot, key: true },
      { x: 284, y: 46, icon: Sparkles },
      { x: 284, y: 140, icon: Database },
      { x: 120, y: 200, icon: Tag },
      { x: 204, y: 200, icon: Funnel, key: true },
    ],
    edges: [[0, 2], [1, 2], [6, 2], [2, 3], [4, 3], [5, 3], [3, 7]],
    labels: (l) => l.kentex.crmFlow,
  },
  ai: {
    width: 320,
    height: 262,
    nodes: [
      { x: 36, y: 34, icon: Database },
      { x: 36, y: 92, icon: Tag },
      { x: 36, y: 150, icon: SquareKanban },
      { x: 36, y: 208, icon: Share2 },
      { x: 128, y: 121, icon: Plug, key: true },
      { x: 208, y: 121, icon: Bot, key: true },
      { x: 284, y: 121, icon: ChartPie },
    ],
    edges: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 5], [5, 6]],
    labels: (l) => l.kentex.aiFlow,
  },
} satisfies Record<string, NetConfig>;

type NetKey = keyof typeof NETS;
const LOOP = 5;

/** Straight segment between two node boxes (56×50), trimmed to their borders. */
function segment(a: NetNode, b: NetNode): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.min(dx ? 28 / Math.abs(dx) : 1, dy ? 25 / Math.abs(dy) : 1);
  return `M${a.x + dx * t} ${a.y + dy * t} L${b.x - dx * t} ${b.y - dy * t}`;
}

function makeNet(key: NetKey) {
  return function KentexNet({ labels, startHidden }: VisualProps) {
    const { ref, phase } = usePlayback(startHidden);
    const cfg: NetConfig = NETS[key];
    const t = cfg.labels(labels);
    const step = LOOP / cfg.edges.length;
    return (
      <Frame width={cfg.width} height={cfg.height} label={t.aria} phase={phase} svgRef={ref}>
        {cfg.edges.map(([a, b], i) => {
          const d = segment(cfg.nodes[a] as NetNode, cfg.nodes[b] as NetNode);
          return (
            <g key={`${a}-${b}`}>
              <m.path d={d} className="stroke-muted" strokeWidth={1} strokeDasharray="3 3" variants={draw} custom={1 + i * 0.5} />
              {phase === 'play' && (
                <m.circle
                  r={2.8}
                  className="fill-accent"
                  initial={{ offsetDistance: '0%', opacity: 0 }}
                  animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: step * 1.6, repeat: Infinity, repeatDelay: LOOP - step * 1.6, ease: 'easeInOut', delay: 1 + i * step }}
                  style={{ offsetPath: `path('${d}')` }}
                />
              )}
            </g>
          );
        })}
        {cfg.nodes.map(({ x, y, icon: Icon, key: accent }, i) => (
          <m.g key={i} variants={fade} custom={i * 0.5}>
            <rect
              x={x - 28}
              y={y - 25}
              width={56}
              height={50}
              rx={9}
              className={accent ? 'fill-bg stroke-accent' : 'fill-surface stroke-fg'}
              strokeWidth={accent ? 1.5 : 1}
            />
            <circle cx={x} cy={y - 7} r={11} className={accent ? 'fill-accent' : 'fill-bg stroke-border'} strokeWidth={1} />
            <Icon x={x - 7} y={y - 14} width={14} height={14} strokeWidth={1.75} className={accent ? 'text-bg' : 'text-fg'} />
            <text x={x} y={y + 17} textAnchor="middle" fontSize={6.6} className="fill-fg">
              {t.nodes[i]}
            </text>
          </m.g>
        ))}
        <m.text x={cfg.width / 2} y={cfg.height - 6} textAnchor="middle" fontSize={7.5} className="fill-muted" variants={fade} custom={6}>
          {t.caption}
        </m.text>
      </Frame>
    );
  };
}

export const KentexSync = makeNet('sync');
export const KentexCrmFlow = makeNet('crm');
export const KentexAiFlow = makeNet('ai');
