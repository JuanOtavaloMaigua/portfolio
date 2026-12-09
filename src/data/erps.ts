import type { Locale } from '@/i18n';

/**
 * ERPs and accounting systems the "AI for your ERP" service targets.
 * Each entry gets its own landing page so people who search "<ERP> + ChatGPT/IA"
 * find the service. Only `proven: true` entries have a real connection in production;
 * the rest are described as "reviewed case by case" on their page.
 */
export interface Erp {
  slug: string;
  name: string;
  /** Where the system is most used. */
  region: Record<Locale, string>;
  kind: 'desktop' | 'cloud' | 'both' | 'custom';
  proven?: boolean;
}

export const ERPS: readonly Erp[] = [
  { slug: 'perseo', name: 'Perseo', region: { es: 'Ecuador', en: 'Ecuador' }, kind: 'both', proven: true },
  { slug: 'monica', name: 'Mónica', region: { es: 'Ecuador', en: 'Ecuador' }, kind: 'desktop' },
  { slug: 'contifico', name: 'Contífico', region: { es: 'Ecuador', en: 'Ecuador' }, kind: 'cloud' },
  { slug: 'latinium', name: 'Latinium', region: { es: 'Ecuador', en: 'Ecuador' }, kind: 'both' },
  { slug: 'safi', name: 'SAFI', region: { es: 'Ecuador', en: 'Ecuador' }, kind: 'both' },
  { slug: 'dynamopymes', name: 'DynamoPymes', region: { es: 'Ecuador', en: 'Ecuador' }, kind: 'both' },
  { slug: 'aspel-sae', name: 'Aspel SAE', region: { es: 'México', en: 'Mexico' }, kind: 'both' },
  { slug: 'contpaqi', name: 'CONTPAQi', region: { es: 'México', en: 'Mexico' }, kind: 'desktop' },
  { slug: 'microsip', name: 'Microsip', region: { es: 'México', en: 'Mexico' }, kind: 'desktop' },
  { slug: 'world-office', name: 'World Office', region: { es: 'Colombia', en: 'Colombia' }, kind: 'both' },
  { slug: 'helisa', name: 'Helisa', region: { es: 'Colombia', en: 'Colombia' }, kind: 'desktop' },
  { slug: 'siigo', name: 'Siigo', region: { es: 'Latinoamérica', en: 'Latin America' }, kind: 'cloud' },
  { slug: 'tango-gestion', name: 'Tango Gestión', region: { es: 'Argentina', en: 'Argentina' }, kind: 'desktop' },
  { slug: 'sap-business-one', name: 'SAP Business One', region: { es: 'Global', en: 'Global' }, kind: 'both' },
  { slug: 'dynamics-nav', name: 'Microsoft Dynamics NAV', region: { es: 'Global', en: 'Global' }, kind: 'desktop' },
  { slug: 'sage-50', name: 'Sage 50', region: { es: 'Global', en: 'Global' }, kind: 'desktop' },
  { slug: 'quickbooks-desktop', name: 'QuickBooks Desktop', region: { es: 'Global', en: 'Global' }, kind: 'desktop' },
  { slug: 'odoo', name: 'Odoo', region: { es: 'Global', en: 'Global' }, kind: 'both' },
  {
    slug: 'sistema-propio',
    name: 'Sistema propio (FoxPro, Access, Excel)',
    region: { es: 'Cualquier país', en: 'Any country' },
    kind: 'custom',
  },
];

export const KIND_LABELS: Record<Locale, Record<Erp['kind'], string>> = {
  es: { desktop: 'Instalado en PC', cloud: 'En la nube', both: 'PC y nube', custom: 'Hecho a medida' },
  en: { desktop: 'Installed on PC', cloud: 'Cloud', both: 'PC and cloud', custom: 'Custom built' },
};

/** Translated route segments of the service. */
export const SERVICE_PATHS: Record<Locale, string> = {
  es: 'servicios/ia-para-tu-erp',
  en: 'services/ai-for-your-erp',
};

export function servicePath(): Record<Locale, string> {
  return { ...SERVICE_PATHS };
}

export function erpPath(slug: string): Record<Locale, string> {
  return { es: `${SERVICE_PATHS.es}/${slug}`, en: `${SERVICE_PATHS.en}/${slug}` };
}
