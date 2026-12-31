import { RegimeId, RegimeMetadata } from '../types/fiscal';

export const REGIMES_LIST: RegimeMetadata[] = [
  {
    id: 'titulo-ii',
    shortTitle: 'Título II · Régimen General',
    buttonTitle: 'Personas Morales · Título II',
    subtitle: 'Régimen General de Ley del ISR',
    legalBasis: 'Título II LISR (Arts. 9 al 78-A) · CFF · LIVA · LIF 2027',
    headline2027: 'Control de deducciones Art. 78-A (> $50M), materialidad de anticipos y cruces automáticos CFDI 4.0',
    keyProvision2027: 'Art. 78-A LISR · Límite 50% pérdidas (> $50M)',
    summary:
      'Manual base diseñado a partir del Checklist Preventivo SAT (26 puntos originales más control de reforma 2027) para sociedades mercantiles del Régimen General. Enfocado en prevenir cartas invitación, restricción de CSD y rechazos de deducciones.',
    focusPoints: [
      'Conciliación mensual de CFDI emitidos, recibidos, REP, DIOT, bancos y balanzas electrónicas.',
      'Control de deducciones y límite de amortización de pérdidas fiscales al 50% (Art. 78-A LISR 2027 para ingresos > $50M).',
      'Materialidad de operaciones relevantes, anticipos a proveedores, listas 69-B y razón de negocios (Art. 5-A CFF).',
      'Cálculo preventivo de tasa efectiva de ISR, actualización de CUFIN/CUCA y carpeta fiscal de defensa por ejercicio.',
    ],
  },
  {
    id: 'resico',
    shortTitle: 'RESICO Personas Morales',
    buttonTitle: 'Personas Morales · RESICO',
    subtitle: 'Flujo de Efectivo · Nuevo Tope $50M (2027)',
    legalBasis: 'Título VII Cap. XII LISR (Arts. 206 al 215) · LIF 2027',
    headline2027: 'Tope elevado de $35M a $50M, carácter opcional/reincorporación y opción de tasa efectiva de IVA del 7%',
    keyProvision2027: 'Tope $50M · Opcionalidad · IVA 7% LIF',
    summary:
      'Guía preventiva actualizada a las disposiciones 2027 para sociedades integradas únicamente por personas físicas que tributan sobre flujo de efectivo efectivamente cobrado y pagado.',
    focusPoints: [
      'Validación del nuevo umbral de ingresos anuales de $50 millones de pesos y aviso de opción/reincorporación al 31 de enero de 2027.',
      'Amarre estricto de flujo de efectivo: ingresos efectivamente cobrados (PUE y PPD con REP) contra deducciones efectivamente pagadas.',
      'Evaluación y control de la facilidad LIF 2027 de IVA mensual mediante tasa efectiva del 7% sobre ingresos gravados cobrados.',
      'Aplicación de porcentajes acelerados de deducción de inversiones (Art. 209 LISR) y control de listas 69-B y materialidad.',
    ],
  },
  {
    id: 'titulo-iii',
    shortTitle: 'Título III · Fines No Lucrativos',
    buttonTitle: 'Personas Morales · Título III',
    subtitle: 'Programa de Revisión LIF 2027 y Donatarias',
    legalBasis: 'Título III LISR (Arts. 79 al 89) · Art. 28 y Art. 30° Transitorio LIF 2027',
    headline2027: 'Programa específico de verificación y comprobación del SAT (Art. Trigésimo Transitorio LIF 2027)',
    keyProvision2027: 'Art. 30° Trans. LIF · Programa Revisión SAT',
    summary:
      'Manual de blindaje preventivo para Asociaciones Civiles, Fundaciones, Colegios, Sindicatos y Donatarias Autorizadas frente al programa focalizado de verificación previsto en la Ley de Ingresos de la Federación 2027.',
    focusPoints: [
      'Congruencia absoluta entre actividades operativas reales, estatutos sociales y objeto autorizado ante el SAT.',
      'Blindaje contra remanente distribuible ficto (Art. 79 LISR), límite de 5% en gastos administrativos y tope de ingresos ajenos (10% / 50%).',
      'Trazabilidad de donativos, CFDI con complemento de donatarias, Declaración Anual (15 feb) e Informe de Transparencia (mayo).',
      'Diagnóstico para acogerse al Estímulo de Regularización Fiscal 2027 (Art. Vigésimo Primero Transitorio LIF 2027) antes de recibir revisión.',
    ],
  },
];

export const REGIMES_MAP: Record<RegimeId, RegimeMetadata> = {
  'titulo-ii': REGIMES_LIST[0],
  resico: REGIMES_LIST[1],
  'titulo-iii': REGIMES_LIST[2],
};
