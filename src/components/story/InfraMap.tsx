import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/i18n';
import type { EdgeId, IconDef, InfraConfig, NodeDef } from './infra/types';
import { MAKILA_INFRA } from './infra/makila';
import { KENTEX_INFRA } from './infra/kentex';

export type InfraKey = 'makila' | 'kentex';
const MAPS: Record<InfraKey, InfraConfig> = { makila: MAKILA_INFRA, kentex: KENTEX_INFRA };
const H = 58;

/** Curve between two node boxes: sideways when they sit in different columns, vertical otherwise. */
function edgePath(byId: Record<string, NodeDef>, edge: EdgeId): string {
  const [a = '', b = ''] = edge.split('>');
  const s = byId[a] as NodeDef;
  const t = byId[b] as NodeDef;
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

export default function InfraMap({ map, locale }: { map: InfraKey; locale: Locale }) {
  const cfg = MAPS[map];
  const { nodes: NODES, edges: EDGES } = cfg;
  const byId = useMemo(() => Object.fromEntries(NODES.map((n) => [n.id, n])), [NODES]);
  const c = cfg.copy[locale];
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const steps = c.steps[scenario] ?? [];
  const activeEdge = selected ? null : steps[step]?.[0];

  // Start playing once visible; respect reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setPlaying(true), io.disconnect()), { threshold: 0.3 });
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
  }, [selected, steps, step, EDGES]);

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
        <svg viewBox={`0 0 ${cfg.width} ${cfg.height}`} className="block h-auto w-full min-w-[760px]" role="img" aria-label={c.title}>
          <rect x={cfg.vps.x} y={cfg.vps.y} width={cfg.vps.w} height={cfg.vps.h} rx={18} className="fill-bg stroke-border" strokeWidth={1.5} strokeDasharray="6 5" />
          <text x={cfg.vps.x + cfg.vps.w / 2} y={cfg.vps.y - 10} textAnchor="middle" fontSize={13} className="fill-muted font-mono">
            {c.vps}
          </text>

          {EDGES.map((e) => {
            const lit = litEdges.has(e);
            const active = e === activeEdge;
            const d = edgePath(byId, e);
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
            const [title, sub] = c.nodes[n.id] ?? [n.id, '', ''];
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
            <p className="mt-1 text-sm text-fg">{steps[step]?.[1]}</p>
          </>
        )}
      </div>
    </div>
  );
}
