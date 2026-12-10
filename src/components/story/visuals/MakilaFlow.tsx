import { m } from 'motion/react';
import { Container, Tag, Warehouse, Scissors, Store, Tent, Wallet, type LucideIcon } from 'lucide-react';
import { Frame, draw, fade, usePlayback, type VisualProps } from './shared';

/** Node centres along the journey of one container. */
const STEPS: [number, number][] = [
  [36, 56], [108, 56], [180, 56], [252, 56], [286, 150], [180, 168], [72, 168],
];
const ICONS: LucideIcon[] = [Container, Tag, Warehouse, Scissors, Store, Tent, Wallet];
const LOOP = 6;

/** A container from China becomes labelled units, goes through sewing, reaches stores and fairs, and gets sold. */
export default function MakilaFlow({ labels, startHidden }: VisualProps) {
  const { ref, phase } = usePlayback(startHidden);
  const t = labels.makila.flow;
  const path = `M${STEPS.map(([x, y]) => `${x} ${y}`).join(' L')}`;

  return (
    <Frame width={320} height={222} label={t.aria} phase={phase} svgRef={ref}>
      <m.path d={path} className="stroke-muted" strokeWidth={1} strokeDasharray="3 3" variants={draw} custom={1} />
      {STEPS.map(([x, y], i) => {
        const Icon = ICONS[i];
        const key = i === 1 || i === STEPS.length - 1;
        return (
          <m.g key={i} variants={fade} custom={i * 0.6}>
            <m.g
              style={{ originX: `${x}px`, originY: `${y}px` }}
              {...(phase === 'play'
                ? {
                    animate: { scale: [1, 1.14, 1] },
                    transition: { duration: 0.6, repeat: Infinity, repeatDelay: LOOP - 0.6, delay: 1 + (i * LOOP) / (STEPS.length - 1) },
                  }
                : {})}
            >
              <rect
                x={x - 28}
                y={y - 25}
                width={56}
                height={50}
                rx={9}
                className={key ? 'fill-bg stroke-accent' : 'fill-surface stroke-fg'}
                strokeWidth={key ? 1.5 : 1}
              />
              <circle cx={x} cy={y - 7} r={11} className={key ? 'fill-accent' : 'fill-bg stroke-border'} strokeWidth={1} />
              <Icon x={x - 7} y={y - 14} width={14} height={14} strokeWidth={1.75} className={key ? 'text-bg' : 'text-fg'} />
              <text x={x} y={y + 17} textAnchor="middle" fontSize={7} className="fill-fg">
                {t.steps[i]}
              </text>
            </m.g>
          </m.g>
        );
      })}
      {phase === 'play' && (
        <m.circle
          r={3.2}
          className="fill-accent"
          initial={{ offsetDistance: '0%' }}
          animate={{ offsetDistance: ['0%', '100%'] }}
          transition={{ duration: LOOP, repeat: Infinity, ease: 'linear', delay: 1 }}
          style={{ offsetPath: `path('${path}')` }}
        />
      )}
      <m.text x={160} y={214} textAnchor="middle" fontSize={7.5} className="fill-muted" variants={fade} custom={6}>
        {t.caption}
      </m.text>
    </Frame>
  );
}
