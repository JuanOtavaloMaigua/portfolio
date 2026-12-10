import type { LucideIcon } from 'lucide-react';
import type { Locale } from '@/i18n';

/** A brand logo from simple-icons, or a Lucide line icon. */
export type IconDef = { brand: { path: string; hex: string } } | { line: LucideIcon };

export interface NodeDef {
  id: string;
  x: number;
  y: number;
  w: number;
  icon: IconDef;
}

/** "from>to" node ids. */
export type EdgeId = string;

export interface InfraCopy {
  title: string;
  hint: string;
  vps: string;
  play: string;
  step: string;
  scenarios: string[];
  /** Per node: title, subtitle, description. */
  nodes: Record<string, [string, string, string]>;
  /** Per scenario: ordered [edge, caption] steps. */
  steps: [EdgeId, string][][];
}

export interface InfraConfig {
  width: number;
  height: number;
  /** Dashed box around what runs on the VPS. */
  vps: { x: number; y: number; w: number; h: number };
  nodes: NodeDef[];
  edges: EdgeId[];
  copy: Record<Locale, InfraCopy>;
}
