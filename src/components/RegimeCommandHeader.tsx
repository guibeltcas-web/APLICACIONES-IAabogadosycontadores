import { ArrowUpRight, CalendarClock, CheckCircle2 } from 'lucide-react';
import { ChecklistItem, ChecklistUserEntry, FiscalDeadline, RegimeId } from '../types/fiscal';
import { REGIMES_LIST, REGIMES_MAP } from '../data/regimes';
import { buildDeadlineDate2027, formatSpanishDate } from '../utils/exportUtils';

interface RegimeCommandHeaderProps {
  activeRegime: RegimeId;
  onSelectRegime: (regime: RegimeId) => void;
  items: ChecklistItem[];
  progress: Record<string, ChecklistUserEntry>;
  nextDeadline?: FiscalDeadline;
  onOpenCalendar: () => void;
}

export function RegimeCommandHeader({
  activeRegime,
  onSelectRegime,
  items,
  progress,
  nextDeadline,
  onOpenCalendar,
}: RegimeCommandHeaderProps) {
  const regimeMeta = REGIMES_MAP[activeRegime];
  const totalApplicable = items.filter((item) => progress[item.id]?.estado !== 'No aplica').length;
  const completedCount = items.filter((item) => progress[item.id]?.estado === 'Cumplido').length;
  const inProgressCount = items.filter((item) => progress[item.id]?.estado === 'En proceso').length;
  const completionPct = totalApplicable > 0 ? Math.round((completedCount / totalApplicable) * 100) : 0;
  const novedadesCount = items.filter((item) => item.esNovedad2027).length;

  const nextDeadlineLabel = nextDeadline
    ? formatSpanishDate(buildDeadlineDate2027(nextDeadline, 1))
    : '17 de enero de 2027';

  return (
    <section className="bg-white border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Clean editorial attribution line (zero pills) */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-neutral-600 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-neutral-900">Manual Preventivo Fiscal SAT 2027</span>
            <span aria-hidden="true">·</span>
            <span>Por Guillermo Beltrán Castillo</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.defyplan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#9E2222] hover:underline"
            >
              <span>www.defyplan.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <span className="font-mono text-xs text-neutral-500 tabular-nums">
            Disposiciones vigentes 2027 · LIF DOF 13 nov 2026
          </span>
        </div>

        {/* Main headline */}
        <div className="max-w-4xl mb-6">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-neutral-950 leading-tight">
            Guía preventiva para contribuyentes Personas Morales
          </h1>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            Selecciona el régimen fiscal aplicable para consultar paso a paso qué revisar, qué evidencia conservar,
            las fechas límite de cumplimiento y el acceso directo a las leyes vigentes en 2027.
          </p>
        </div>

        {/* Three Requested Regime Selector Buttons */}
        <div
          role="tablist"
          aria-label="Seleccionar régimen de Personas Morales"
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4"
        >
          {REGIMES_LIST.map((regime, index) => {
            const isSelected = activeRegime === regime.id;
            return (
              <button
                key={regime.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectRegime(regime.id)}
                className={`group text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
                  isSelected
                    ? 'bg-[#FDF2F2] border-[#9E2222] ring-1 ring-[#9E2222]'
                    : 'bg-white border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50/70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-1">
                      <span className={isSelected ? 'text-[#9E2222] font-semibold' : ''}>
                        0{index + 1}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className={isSelected ? 'text-[#7F1B1B] font-medium' : ''}>
                        {regime.id === 'titulo-ii'
                          ? 'Régimen General'
                          : regime.id === 'resico'
                            ? 'Tope $50M · 2027'
                            : 'Revisión LIF 2027'}
                      </span>
                    </div>
                    <h2
                      className={`font-display text-base font-bold tracking-tight ${
                        isSelected ? 'text-[#7F1B1B]' : 'text-neutral-900'
                      }`}
                    >
                      {regime.buttonTitle}
                    </h2>
                  </div>
                  {isSelected && (
                    <CheckCircle2
                      className="w-5 h-5 text-[#9E2222] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <p className="mt-2 text-xs sm:text-[13px] text-neutral-600 leading-snug">
                  {regime.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* 4-column single-elevation summary strip */}
        <div className="mt-6 pt-5 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-neutral-200">
          <div className="lg:pr-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-neutral-500">Avance del checklist</span>
              <span className="font-mono text-xs font-semibold text-neutral-900 tabular-nums">
                {completionPct}%
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-xl font-semibold text-neutral-950 tabular-nums">
                {completedCount} / {totalApplicable}
              </span>
              <span className="text-xs text-neutral-500">
                cumplidos{inProgressCount > 0 ? ` · ${inProgressCount} en proceso` : ''}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9E2222] transition-all duration-200"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          <div className="lg:px-6">
            <span className="text-xs font-medium text-neutral-500">Próximo vencimiento 2027</span>
            <button
              type="button"
              onClick={onOpenCalendar}
              className="mt-1 group block text-left w-full cursor-pointer"
            >
              <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-neutral-950 group-hover:text-[#9E2222] transition-colors tabular-nums">
                <CalendarClock className="w-4 h-4 text-[#9E2222] shrink-0" aria-hidden="true" />
                <span className="truncate">{nextDeadlineLabel}</span>
              </div>
              <p className="mt-0.5 text-xs text-neutral-600 truncate">
                {nextDeadline ? nextDeadline.title : 'Pagos provisionales y retenciones'}
              </p>
            </button>
          </div>

          <div className="lg:px-6">
            <span className="text-xs font-medium text-neutral-500">Puntos con cambios 2027</span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-xl font-semibold text-[#9E2222] tabular-nums">
                {novedadesCount}
              </span>
              <span className="text-xs text-neutral-600">
                de {items.length} revisiones en {regimeMeta.shortTitle.split('·')[0].trim()}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-neutral-500">
              Actualizado a LIF 2027 y Reforma LISR
            </p>
          </div>

          <div className="lg:pl-6">
            <span className="text-xs font-medium text-neutral-500">Foco normativo 2027</span>
            <p className="mt-1 font-display text-sm font-semibold text-neutral-950">
              {regimeMeta.keyProvision2027}
            </p>
            <p className="mt-0.5 text-xs text-neutral-500 truncate" title={regimeMeta.legalBasis}>
              {regimeMeta.legalBasis}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
