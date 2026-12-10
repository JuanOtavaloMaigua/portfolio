import { LazyMotion } from 'motion/react';
import Machines from './visuals/Machines';
import Recipes from './visuals/Recipes';
import Pipeline from './visuals/Pipeline';
import Command from './visuals/Command';
import Tenants from './visuals/Tenants';
import MakilaFlow from './visuals/MakilaFlow';
import {
  ScreenAccess,
  ScreenAnalytics,
  ScreenCosts,
  ScreenCrm,
  ScreenIa,
  ScreenInventory,
  ScreenPlanka,
  ScreenPos,
  ScreenRfid,
  ScreenStores,
} from './visuals/Screen';
import { KentexAiFlow, KentexCrmFlow, KentexSync } from './visuals/KentexNet';
import type { Orientation, VisualLabels, VisualProps } from './visuals/shared';

const loadFeatures = () => import('./motionFeatures').then((mod) => mod.default);

export type StoryVisualKey =
  | 'machines'
  | 'recipes'
  | 'pipeline'
  | 'command'
  | 'tenants'
  | 'makila-flow'
  | 'makila-inventory'
  | 'makila-pos'
  | 'makila-stores'
  | 'kentex-sync'
  | 'kentex-crm-flow'
  | 'kentex-ai-flow'
  | 'kentex-rfid'
  | 'kentex-analytics'
  | 'kentex-costs'
  | 'kentex-planka'
  | 'kentex-crm'
  | 'kentex-ia'
  | 'kentex-access';

const VISUALS: Record<StoryVisualKey, (props: VisualProps) => React.JSX.Element> = {
  machines: Machines,
  recipes: Recipes,
  pipeline: Pipeline,
  command: Command,
  tenants: Tenants,
  'makila-flow': MakilaFlow,
  'makila-inventory': ScreenInventory,
  'makila-pos': ScreenPos,
  'makila-stores': ScreenStores,
  'kentex-sync': KentexSync,
  'kentex-crm-flow': KentexCrmFlow,
  'kentex-ai-flow': KentexAiFlow,
  'kentex-rfid': ScreenRfid,
  'kentex-analytics': ScreenAnalytics,
  'kentex-costs': ScreenCosts,
  'kentex-planka': ScreenPlanka,
  'kentex-crm': ScreenCrm,
  'kentex-ia': ScreenIa,
  'kentex-access': ScreenAccess,
};

export interface StoryVisualProps {
  visual: StoryVisualKey;
  labels: VisualLabels;
  orientation?: Orientation;
  startHidden?: boolean;
}

/**
 * Island for one story diagram. The server render is the final, fully drawn state;
 * animation only starts after hydration and never with prefers-reduced-motion.
 */
export default function StoryVisual({ visual, labels, orientation = 'horizontal', startHidden = false }: StoryVisualProps) {
  const Visual = VISUALS[visual];
  return (
    <LazyMotion features={loadFeatures} strict>
      <Visual labels={labels} orientation={orientation} startHidden={startHidden} />
    </LazyMotion>
  );
}
