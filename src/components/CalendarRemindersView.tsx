import {
  Bell,
  BellRing,
  Calendar as CalendarIcon,
  Check,
  Download,
  ExternalLink,
  Info,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FiscalDeadline, RegimeId } from '../types/fiscal';
import { FISCAL_DEADLINES_2027 } from '../data/deadlines2027';
import { REGIMES_MAP } from '../data/regimes';
import {
  MONTHS_ES,
  buildDeadlineDate2027,
  calculateExtendedDateWithSixthDigit,
  exportDeadlinesToIcs,
  formatSpanishDate,
} from '../utils/exportUtils';

interface CalendarRemindersViewProps {
  activeRegime: RegimeId;
  completedDeadlines: Record<string, boolean>;
  onToggleDeadlineDone: (key: string) => void;
  starredReminders: Record<string, boolean>;
  onToggleReminder: (deadlineId: string) => void;
}

const SIXTH_DIGIT_OPTIONS = [
  { label: 'Sin extensión (día 17)', value: -1 },
  { label: '6° dígito 1 o 2 (+1 día hábil)', value: 1 },
  { label: '6° dígito 3 o 4 (+2 días hábiles)', value: 3 },
  { label: '6° dígito 5 o 6 (+3 días hábiles)', value: 5 },
  { label: '6° dígito 7 o 8 (+4 días hábiles)', value: 7 },
  { label: '6° dígito 9 o 0 (+5 días hábiles)', value: 9 },
];

export function CalendarRemindersView({
  activeRegime,
  completedDeadlines,
  onToggleDeadlineDone,
  starredReminders,
  onToggleReminder,
}: CalendarRemindersViewProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(1); // Enero 2027 default
  const [viewMode, setViewMode] = useState<'month' | 'year'>('month');
  const [showAllRegimes, setShowAllRegimes] = useState(false);
  const [sixthDigit, setSixthDigit] = useState<number>(-1);

  const regimeMeta = REGIMES_MAP[activeRegime];

  const regimeDeadlines = useMemo(() => {
    return FISCAL_DEADLINES_2027.filter((dl) =>
      showAllRegimes ? true : dl.regimes.includes(activeRegime)
    );
  }, [activeRegime, showAllRegimes]);

  const visibleDeadlines = useMemo(() => {
    if (viewMode === 'year') {
      return [...regimeDeadlines].sort((a, b) => {
        const orderFreq = { 'Especial 2027': 1, Anual: 2, Mensual: 3, Semanal: 4 };
        if (orderFreq[a.frequency] !== orderFreq[b.frequency]) {
          return orderFreq[a.frequency] - orderFreq[b.frequency];
        }
        return (a.month || 1) * 31 + a.day - ((b.month || 1) * 31 + b.day);
      });
    }

    return regimeDeadlines
      .filter((dl) => {
        if (dl.frequency === 'Semanal' || dl.frequency === 'Mensual') return true;
        return dl.month === selectedMonth;
      })
      .sort((a, b) => a.day - b.day);
  }, [regimeDeadlines, selectedMonth, viewMode]);

  const activeRemindersCount = regimeDeadlines.filter((dl) => starredReminders[dl.id]).length;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header strip */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#9E2222]">
              Calendario y recordatorios fiscales 2027 · {showAllRegimes ? 'Todos los regímenes' : regimeMeta.shortTitle}
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-neutral-950">
              Fechas límite de cumplimiento y recordatorios 2027
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
              Consulta tus vencimientos semanales, mensuales y anuales para el ejercicio 2027, calcula tu plazo
              adicional conforme al sexto dígito numérico del RFC y descarga los recordatorios en formato{' '}
              <span className="font-mono text-xs">.ics</span> para Google Calendar, Outlook o Apple Calendar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => exportDeadlinesToIcs(activeRegime, regimeDeadlines, selectedMonth)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Descargar calendario 2027 (.ics)</span>
            </button>
          </div>
        </div>

        {/* Controls Bar: Month selector, View toggle, RFC 6th digit calculator */}
        <div className="mt-6 pt-5 border-t border-neutral-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 bg-neutral-100 rounded-lg self-start">
              <button
                type="button"
                onClick={() => setViewMode('month')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  viewMode === 'month'
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                Vista por mes
              </button>
              <button
                type="button"
                onClick={() => setViewMode('year')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  viewMode === 'year'
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                Resumen anual 2027
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-neutral-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAllRegimes}
                  onChange={(e) => setShowAllRegimes(e.target.checked)}
                  className="rounded border-neutral-300 accent-[#9E2222]"
                />
                <span>Comparar los 3 regímenes</span>
              </label>

              <div className="flex items-center gap-2">
                <label htmlFor="rfc-sixth-digit" className="text-xs font-medium text-neutral-700 whitespace-nowrap">
                  Regla 6° dígito RFC:
                </label>
                <select
                  id="rfc-sixth-digit"
                  value={sixthDigit}
                  onChange={(e) => setSixthDigit(Number(e.target.value))}
                  className="px-2.5 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-800 focus:border-[#9E2222] focus:outline-none cursor-pointer"
                >
                  {SIXTH_DIGIT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 12 Month Selector Strip */}
          {viewMode === 'month' && (
            <div
              role="tablist"
              aria-label="Seleccionar mes de 2027"
              className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5"
            >
              {MONTHS_ES.map((monthName, idx) => {
                const monthNumber = idx + 1;
                const isSelected = selectedMonth === monthNumber;
                const hasSpecial = regimeDeadlines.some(
                  (dl) => (dl.frequency === 'Anual' || dl.frequency === 'Especial 2027') && dl.month === monthNumber
                );
                return (
                  <button
                    key={monthName}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedMonth(monthNumber)}
                    className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors text-center cursor-pointer border ${
                      isSelected
                        ? 'bg-[#9E2222] border-[#9E2222] text-white'
                        : hasSpecial
                          ? 'bg-[#FDF2F2]/60 border-[#FECACA] text-[#7F1B1B] hover:bg-[#FDF2F2]'
                          : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    <span>{monthName.slice(0, 3)}</span>
                    {hasSpecial && !isSelected && (
                      <span className="block font-mono text-[10px] text-[#9E2222] mt-0.5">Anual</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Info strip for RFC rule & active reminders */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-neutral-600">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-neutral-500 shrink-0" aria-hidden="true" />
          <span>
            Conforme al Art. 12 CFF, si una fecha límite cae en sábado, domingo o día inhábil se prorroga al siguiente día hábil.
          </span>
        </div>
        <span className="font-mono text-neutral-800 tabular-nums">
          Recordatorios priorizados: {activeRemindersCount}
        </span>
      </div>

      {/* Deadlines Table / List */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-neutral-50/80 border-b border-neutral-200 flex items-center justify-between gap-4">
          <h3 className="font-display text-sm sm:text-base font-bold text-neutral-950">
            {viewMode === 'month'
              ? `Obligaciones y fechas límite · ${MONTHS_ES[selectedMonth - 1]} 2027`
              : 'Calendario anual consolidado 2027'}
          </h3>
          <span className="font-mono text-xs text-neutral-500 tabular-nums">
            {visibleDeadlines.length} vencimientos
          </span>
        </div>

        <div className="divide-y divide-neutral-200">
          {visibleDeadlines.map((dl) => {
            const doneKey = `${activeRegime}-${dl.id}-${viewMode === 'month' ? selectedMonth : dl.month || 'year'}`;
            const isDone = Boolean(completedDeadlines[doneKey]);
            const isStarred = Boolean(starredReminders[dl.id]);
            const baseDate = buildDeadlineDate2027(dl, selectedMonth);

            let effectiveDateText = '';
            if (dl.frequency === 'Semanal') {
              effectiveDateText = 'Todos los lunes de 2027';
            } else if (dl.frequency === 'Mensual' && viewMode === 'year') {
              effectiveDateText = dl.businessDaysRule
                ? `Primeros ${dl.day} días hábiles · Mensual`
                : `Día ${dl.day} de cada mes`;
            } else if (dl.allowsSixthDigitExtension && sixthDigit >= 0) {
              const { extraBusinessDays, extendedDate } = calculateExtendedDateWithSixthDigit(
                baseDate,
                sixthDigit
              );
              effectiveDateText = `${formatSpanishDate(extendedDate)} (+${extraBusinessDays} días hábiles)`;
            } else {
              effectiveDateText = dl.businessDaysRule
                ? `Primeros ${dl.day} días hábiles de ${MONTHS_ES[baseDate.getMonth()]}`
                : formatSpanishDate(baseDate);
            }

            return (
              <article
                key={dl.id}
                className={`p-4 sm:p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4 transition-colors ${
                  isDone ? 'bg-neutral-50/70' : 'hover:bg-neutral-50/40'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onToggleDeadlineDone(doneKey)}
                    aria-label={isDone ? 'Marcar vencimiento pendiente' : 'Marcar vencimiento cumplido'}
                    className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-white border-neutral-300 hover:border-[#9E2222] text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs mb-1">
                      <span className="font-mono font-semibold text-[#9E2222] tabular-nums inline-flex items-center gap-1">
                        <CalendarIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{effectiveDateText}</span>
                      </span>
                      <span aria-hidden="true" className="text-neutral-300">·</span>
                      <span className="text-neutral-600 font-medium">{dl.frequency}</span>
                      <span aria-hidden="true" className="text-neutral-300">·</span>
                      <span
                        className={
                          dl.priority === 'Crítica'
                            ? 'text-[#9E2222] font-semibold'
                            : 'text-neutral-600'
                        }
                      >
                        Prioridad {dl.priority}
                      </span>
                      {isDone && (
                        <>
                          <span aria-hidden="true" className="text-neutral-300">·</span>
                          <span className="text-emerald-700 font-semibold">Atendido</span>
                        </>
                      )}
                    </div>

                    <h4
                      className={`font-display text-sm sm:text-base font-bold ${
                        isDone ? 'text-neutral-500 line-through' : 'text-neutral-950'
                      }`}
                    >
                      {dl.title}
                    </h4>

                    <p className="mt-1 text-sm text-neutral-600 leading-relaxed max-w-3xl">
                      {dl.description}
                    </p>

                    <p className="mt-2 text-xs text-neutral-700">
                      <strong className="text-neutral-900">Recomendación práctica:</strong> {dl.actionTip}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
                      <a
                        href={dl.lawUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#9E2222] hover:underline"
                      >
                        <span>{dl.legalBasis}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                      {showAllRegimes && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            Aplica a:{' '}
                            {dl.regimes.map((r) => REGIMES_MAP[r].shortTitle.split('·')[0].trim()).join(', ')}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right actions */}
                <div className="flex items-center gap-2 shrink-0 pl-9 lg:pl-0">
                  <button
                    type="button"
                    onClick={() => onToggleReminder(dl.id)}
                    aria-pressed={isStarred}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      isStarred
                        ? 'bg-[#FDF2F2] border-[#9E2222] text-[#7F1B1B]'
                        : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {isStarred ? (
                      <BellRing className="w-3.5 h-3.5 text-[#9E2222]" aria-hidden="true" />
                    ) : (
                      <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{isStarred ? 'Priorizado' : 'Recordar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => exportDeadlinesToIcs(activeRegime, regimeDeadlines, selectedMonth, dl)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 bg-white hover:bg-neutral-50 border border-neutral-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>.ics</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
