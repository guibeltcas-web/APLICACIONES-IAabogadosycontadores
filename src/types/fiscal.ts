export type RegimeId = 'titulo-ii' | 'resico' | 'titulo-iii';

export type ChecklistStatus = 'Pendiente' | 'En proceso' | 'Cumplido' | 'No aplica';

export type AppView = 'manual' | 'calendario' | 'leyes' | 'novedades';

export type LawCode = 'LISR' | 'CFF' | 'LIVA' | 'LIF2027' | 'RMF2027' | 'LSS' | 'SAT';

export interface LegalCitation {
  lawCode: LawCode;
  articles: string;
  label: string;
  url: string;
}

export interface ChecklistItem {
  id: string;
  regime: RegimeId;
  numero: number;
  seccion: string;
  punto: string;
  periodicidad: string;
  evidencia: string;
  explicacion: string;
  pasos: string[];
  riesgoSAT: string;
  alerta2027?: string;
  esNovedad2027?: boolean;
  prioridad: 'Alta' | 'Media';
  fundamentos: LegalCitation[];
  fechaLimiteRelacionada?: string;
}

export interface ChecklistUserEntry {
  estado: ChecklistStatus;
  responsable: string;
  observaciones: string;
  updatedAt?: string;
}

export interface RegimeMetadata {
  id: RegimeId;
  shortTitle: string;
  buttonTitle: string;
  subtitle: string;
  legalBasis: string;
  headline2027: string;
  keyProvision2027: string;
  summary: string;
  focusPoints: string[];
}

export interface LawArticleSummary {
  article: string;
  topic: string;
  summary: string;
  regimes: RegimeId[];
  isNew2027?: boolean;
}

export interface LawDocument {
  id: LawCode;
  shortName: string;
  fullName: string;
  vigencia: string;
  description: string;
  officialUrl: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  regimes: RegimeId[];
  articles: LawArticleSummary[];
}

export interface FiscalDeadline {
  id: string;
  title: string;
  description: string;
  regimes: RegimeId[];
  frequency: 'Semanal' | 'Mensual' | 'Anual' | 'Especial 2027';
  /** ISO date YYYY-MM-DD for 2027 (for monthly, represents the next upcoming or canonical day in the selected month) */
  month?: number; // 1-12 for specific annual/special dates
  day: number;
  businessDaysRule?: boolean;
  allowsSixthDigitExtension?: boolean;
  legalBasis: string;
  lawUrl: string;
  priority: 'Crítica' | 'Alta' | 'Regular';
  actionTip: string;
}
