import { m } from 'motion/react';
import { Frame, draw, fade, usePlayback, type VisualProps } from './shared';

/** Node centres along the journey of one container, left to right. */
const STEPS: [number, number][] = [
  [34, 60], [104, 60], [174, 60], [244, 60], [286, 150], [174, 172], [62, 172],
];

/** A container from China becomes labelled units, goes through sewing, reaches stores and fairs, and gets sold. */
export default function MakilaFlow({ labels, startHidden }: VisualProps) {
  const { ref, phase } = usePlayback(startHidden);
  const t = labels.makila.flow;
  const path = `M${STEPS.map(([x, y]) => `${x} ${y}`).join(' L')}`;

  return (
    <Frame width={320} height={220} label={t.aria} phase={phase} svgRef={ref}>
      <m.path d={path} className="stroke-muted" strokeWidth={1} strokeDasharray="3 3" variants={draw} custom={1} />
      {STEPS.map(([x, y], i) => (
        <m.g key={i} variants={fade} custom={i * 0.7}>
          <rect x={x - 26} y={y - 20} width={52} height={40} rx={7} className={i === 1 ? 'fill-bg stroke-accent' : 'fill-surface stroke-fg'} strokeWidth={i === 1 ? 1.5 : 1.1} />
          <text x={x} y={y - 2} textAnchor="middle" fontSize={11} className="fill-fg">
            {t.icons[i]}
          </text>
          <text x={x} y={y + 12} textAnchor="middle" fontSize={6.5} className="fill-fg">
            {t.steps[i]}
          </text>
        </m.g>
      ))}
      {phase === 'play' && (
        <m.circle
          r={3}
          className="fill-accent"
          initial={{ offsetDistance: '0%' }}
          animate={{ offsetDistance: ['0%', '100%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear', delay: 1 }}
          style={{ offsetPath: `path('${path}')` }}
        />
      )}
      <m.text x={160} y={212} textAnchor="middle" fontSize={7.5} className="fill-muted" variants={fade} custom={6}>
        {t.caption}
      </m.text>
    </Frame>
  );
}
