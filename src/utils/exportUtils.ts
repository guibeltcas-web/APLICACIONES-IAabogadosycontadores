import * as XLSX from 'xlsx';
import { ChecklistItem, ChecklistUserEntry, FiscalDeadline, RegimeId } from '../types/fiscal';
import { REGIMES_MAP } from '../data/regimes';
import { FISCAL_DEADLINES_2027 } from '../data/deadlines2027';
import { LAWS_DIRECTORY_2027 } from '../data/laws2027';

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ');
  if (/[",]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

export function exportChecklistToExcel(
  regime: RegimeId,
  items: ChecklistItem[],
  progress: Record<string, ChecklistUserEntry>
): void {
  const regimeMeta = REGIMES_MAP[regime];
  const workbook = XLSX.utils.book_new();
  const dateStamp = new Date().toISOString().slice(0, 10);

  const totalApplicable = items.filter((item) => progress[item.id]?.estado !== 'No aplica').length;
  const completedCount = items.filter((item) => progress[item.id]?.estado === 'Cumplido').length;
  const completionPct = totalApplicable > 0 ? Math.round((completedCount / totalApplicable) * 100) : 0;

  // Sheet 1: Checklist Preventivo
  const checklistHeaderRows: (string | number)[][] = [
    ['MANUAL PREVENTIVO FISCAL SAT 2027'],
    [`Régimen: ${regimeMeta.buttonTitle} (${regimeMeta.subtitle})`],
    ['Autor: Guillermo Beltrán Castillo · www.defyplan.com'],
    [
      `Fecha de exportación: ${dateStamp}`,
      '',
      `Avance: ${completedCount} de ${totalApplicable} puntos cumplidos (${completionPct}%)`,
    ],
    [],
    [
      'Sección',
      'No.',
      'Punto de revisión',
      'Periodicidad',
      'Responsable',
      'Evidencia',
      'Estado',
      'Observaciones',
      'Plazo / Fecha límite',
      'Fundamento legal 2027',
      'Disposición / Alerta 2027',
    ],
  ];

  const checklistDataRows: (string | number)[][] = items.map((item) => {
    const entry = progress[item.id];
    return [
      item.seccion,
      item.numero,
      item.punto,
      item.periodicidad,
      entry?.responsable || '',
      item.evidencia,
      entry?.estado || 'Pendiente',
      entry?.observaciones || '',
      item.fechaLimiteRelacionada || '',
      item.fundamentos.map((f) => f.label).join(' | '),
      item.alerta2027 || '',
    ];
  });

  const wsChecklist = XLSX.utils.aoa_to_sheet([...checklistHeaderRows, ...checklistDataRows]);
  wsChecklist['!cols'] = [
    { wch: 30 }, // Sección
    { wch: 6 },  // No.
    { wch: 58 }, // Punto de revisión
    { wch: 18 }, // Periodicidad
    { wch: 24 }, // Responsable
    { wch: 34 }, // Evidencia
    { wch: 14 }, // Estado
    { wch: 34 }, // Observaciones
    { wch: 26 }, // Plazo
    { wch: 36 }, // Fundamento
    { wch: 44 }, // Alerta 2027
  ];
  wsChecklist['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 10 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 10 } },
    { s: { r: 2, c: 0 }, e: { r: 2, c: 10 } },
  ];
  XLSX.utils.book_append_sheet(workbook, wsChecklist, 'Checklist Preventivo');

  // Sheet 2: Fechas Límite 2027
  const regimeDeadlines = FISCAL_DEADLINES_2027.filter((dl) => dl.regimes.includes(regime));
  const deadlineRows: (string | number)[][] = [
    [`CALENDARIO DE FECHAS LÍMITE 2027 — ${regimeMeta.shortTitle.toUpperCase()}`],
    ['Guillermo Beltrán Castillo · www.defyplan.com'],
    [],
    [
      'Frecuencia',
      'Fecha / Regla 2027',
      'Prioridad',
      'Obligación',
      'Recomendación práctica',
      'Fundamento legal',
    ],
    ...regimeDeadlines.map((dl) => [
      dl.frequency,
      dl.frequency === 'Semanal'
        ? 'Cada lunes de 2027'
        : dl.frequency === 'Mensual'
          ? dl.businessDaysRule
            ? `Primeros ${dl.day} días hábiles del mes`
            : `Día ${dl.day} de cada mes${dl.allowsSixthDigitExtension ? ' (+ regla 6° dígito RFC)' : ''}`
          : `${dl.day} de ${MONTHS_ES[(dl.month || 1) - 1]} de 2027`,
      dl.priority,
      dl.title,
      dl.actionTip,
      dl.legalBasis,
    ]),
  ];

  const wsDeadlines = XLSX.utils.aoa_to_sheet(deadlineRows);
  wsDeadlines['!cols'] = [
    { wch: 16 },
    { wch: 36 },
    { wch: 12 },
    { wch: 44 },
    { wch: 52 },
    { wch: 36 },
  ];
  wsDeadlines['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 5 } },
  ];
  XLSX.utils.book_append_sheet(workbook, wsDeadlines, 'Fechas Limite 2027');

  // Sheet 3: Leyes Aplicables 2027
  const lawRows: (string | number)[][] = [
    [`LEYES Y DISPOSICIONES APLICABLES 2027 — ${regimeMeta.shortTitle.toUpperCase()}`],
    ['Guillermo Beltrán Castillo · www.defyplan.com'],
    [],
    ['Ordenamiento', 'Artículo / Regla', 'Reforma 2027', 'Tema', 'Resumen', 'Enlace oficial'],
  ];

  for (const law of LAWS_DIRECTORY_2027) {
    for (const art of law.articles) {
      if (!art.regimes.includes(regime)) continue;
      lawRows.push([
        law.shortName,
        art.article,
        art.isNew2027 ? 'Sí (2027)' : 'Vigente',
        art.topic,
        art.summary,
        law.officialUrl,
      ]);
    }
  }

  const wsLaws = XLSX.utils.aoa_to_sheet(lawRows);
  wsLaws['!cols'] = [
    { wch: 18 },
    { wch: 26 },
    { wch: 14 },
    { wch: 42 },
    { wch: 60 },
    { wch: 46 },
  ];
  wsLaws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 5 } },
  ];
  XLSX.utils.book_append_sheet(workbook, wsLaws, 'Leyes Aplicables 2027');

  XLSX.writeFile(workbook, `Checklist-Preventivo-SAT-2027-${regime}-${dateStamp}.xlsx`);
}

export function exportChecklistToCsv(
  regime: RegimeId,
  items: ChecklistItem[],
  progress: Record<string, ChecklistUserEntry>
): void {
  const headers = [
    'Sección',
    'No.',
    'Punto de revisión',
    'Periodicidad',
    'Responsable',
    'Evidencia',
    'Estado',
    'Observaciones',
  ];

  const rows = items.map((item) => {
    const entry = progress[item.id];
    return [
      escapeCsvCell(item.seccion),
      String(item.numero),
      escapeCsvCell(item.punto),
      escapeCsvCell(item.periodicidad),
      escapeCsvCell(entry?.responsable || ''),
      escapeCsvCell(item.evidencia),
      escapeCsvCell(entry?.estado || 'Pendiente'),
      escapeCsvCell(entry?.observaciones || ''),
    ].join(',');
  });

  // Add UTF-8 BOM so Microsoft Excel opens Spanish accents cleanly
  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `Checklist-Preventivo-SAT-2027-${regime}-${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function escapeIcsText(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildDeadlineDate2027(deadline: FiscalDeadline, selectedMonth: number): Date {
  const m = deadline.frequency === 'Anual' || deadline.frequency === 'Especial 2027'
    ? (deadline.month ?? selectedMonth)
    : selectedMonth;
  const maxDay = new Date(2027, m, 0).getDate();
  const safeDay = Math.min(deadline.day, maxDay);
  return new Date(2027, m - 1, safeDay);
}

/**
 * Adds N business days (skipping Saturdays & Sundays) for the 6th numeric RFC digit extension rule
 * (Decreto 26 dic 2013 vigente).
 */
export function calculateExtendedDateWithSixthDigit(baseDate: Date, sixthDigit: number): {
  extraBusinessDays: number;
  extendedDate: Date;
} {
  let extraBusinessDays = 0;
  if (sixthDigit === 1 || sixthDigit === 2) extraBusinessDays = 1;
  else if (sixthDigit === 3 || sixthDigit === 4) extraBusinessDays = 2;
  else if (sixthDigit === 5 || sixthDigit === 6) extraBusinessDays = 3;
  else if (sixthDigit === 7 || sixthDigit === 8) extraBusinessDays = 4;
  else if (sixthDigit === 9 || sixthDigit === 0) extraBusinessDays = 5;

  const current = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  // First ensure baseDate itself moves to next Monday if it falls on weekend (Art. 12 CFF)
  while (current.getDay() === 0 || current.getDay() === 6) {
    current.setDate(current.getDate() + 1);
  }

  let added = 0;
  while (added < extraBusinessDays) {
    current.setDate(current.getDate() + 1);
    const dow = current.getDay();
    if (dow !== 0 && dow !== 6) {
      added++;
    }
  }
  return { extraBusinessDays, extendedDate: current };
}

export function exportDeadlinesToIcs(
  regime: RegimeId,
  deadlines: FiscalDeadline[],
  selectedMonth: number,
  singleDeadline?: FiscalDeadline
): void {
  const list = singleDeadline ? [singleDeadline] : deadlines;
  const regimeName = REGIMES_MAP[regime].shortTitle;
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const events: string[] = [];

  for (const dl of list) {
    if (dl.frequency === 'Semanal') {
      // Weekly Monday reminder for all of 2027
      events.push(
        [
          'BEGIN:VEVENT',
          `UID:${dl.id}-${regime}-2027@defyplan.com`,
          `DTSTAMP:${nowStamp}`,
          'DTSTART;VALUE=DATE:20270104',
          'RRULE:FREQ=WEEKLY;BYDAY=MO;UNTIL=20271231T235959Z',
          `SUMMARY:${escapeIcsText(`[SAT 2027] ${dl.title}`)}`,
          `DESCRIPTION:${escapeIcsText(`${dl.description} | Fundamento: ${dl.legalBasis} | Manual Defyplan · Guillermo Beltrán Castillo (www.defyplan.com)`)}`,
          'BEGIN:VALARM',
          'ACTION:DISPLAY',
          'DESCRIPTION:Recordatorio fiscal Defyplan 2027',
          'TRIGGER:-PT2H',
          'END:VALARM',
          'END:VEVENT',
        ].join('\r\n')
      );
    } else if (dl.frequency === 'Mensual' && !singleDeadline) {
      // Monthly event for the 12 months of 2027
      for (let month = 1; month <= 12; month++) {
        const dt = buildDeadlineDate2027(dl, month);
        const ymd = `${dt.getFullYear()}${pad2(dt.getMonth() + 1)}${pad2(dt.getDate())}`;
        events.push(
          [
            'BEGIN:VEVENT',
            `UID:${dl.id}-${regime}-2027-${pad2(month)}@defyplan.com`,
            `DTSTAMP:${nowStamp}`,
            `DTSTART;VALUE=DATE:${ymd}`,
            `SUMMARY:${escapeIcsText(`[SAT 2027] ${dl.title}`)}`,
            `DESCRIPTION:${escapeIcsText(`${dl.description} | Fundamento: ${dl.legalBasis} | ${dl.actionTip} | www.defyplan.com`)}`,
            'BEGIN:VALARM',
            'ACTION:DISPLAY',
            'DESCRIPTION:Recordatorio 3 días antes · Defyplan 2027',
            'TRIGGER:-P3D',
            'END:VALARM',
            'END:VEVENT',
          ].join('\r\n')
        );
      }
    } else {
      const dt = buildDeadlineDate2027(dl, selectedMonth);
      const ymd = `${dt.getFullYear()}${pad2(dt.getMonth() + 1)}${pad2(dt.getDate())}`;
      events.push(
        [
          'BEGIN:VEVENT',
          `UID:${dl.id}-${regime}-${ymd}@defyplan.com`,
          `DTSTAMP:${nowStamp}`,
          `DTSTART;VALUE=DATE:${ymd}`,
          `SUMMARY:${escapeIcsText(`[SAT 2027] ${dl.title}`)}`,
          `DESCRIPTION:${escapeIcsText(`${dl.description} | Fundamento: ${dl.legalBasis} | ${dl.actionTip} | www.defyplan.com`)}`,
          'BEGIN:VALARM',
          'ACTION:DISPLAY',
          'DESCRIPTION:Recordatorio 5 días antes · Defyplan 2027',
          'TRIGGER:-P5D',
          'END:VALARM',
          'END:VEVENT',
        ].join('\r\n')
      );
    }
  }

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Defyplan//Manual Preventivo Fiscal SAT 2027//ES',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:Calendario Fiscal SAT 2027 (${regimeName})`,
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const filename = singleDeadline
    ? `Recordatorio-${singleDeadline.id}-2027.ics`
    : `Calendario-Fiscal-SAT-2027-${regime}.ics`;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatSpanishDate(date: Date): string {
  return date.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const MONTHS_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];
