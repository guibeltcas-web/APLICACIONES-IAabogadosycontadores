import { ChecklistItem, RegimeId } from '../types/fiscal';
import { CHECKLIST_TITULO_II } from './checklistTituloII';
import { CHECKLIST_RESICO } from './checklistResico';
import { CHECKLIST_TITULO_III } from './checklistTituloIII';

export const CHECKLISTS_BY_REGIME: Record<RegimeId, ChecklistItem[]> = {
  'titulo-ii': CHECKLIST_TITULO_II,
  resico: CHECKLIST_RESICO,
  'titulo-iii': CHECKLIST_TITULO_III,
};
