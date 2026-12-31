import {
  AlertTriangle,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  Printer,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ChecklistItem,
  ChecklistStatus,
  ChecklistUserEntry,
  FiscalDeadline,
  RegimeId,
} from '../types/fiscal';
import { REGIMES_MAP } from '../data/regimes';

interface ChecklistWorkspaceProps {
  regime: RegimeId;
  items: ChecklistItem[];
  progress: Record<string, ChecklistUserEntry>;
  onUpdateEntry: (itemId: string, patch: Partial<ChecklistUserEntry>) => void;
  onResetRegime: () => void;
  upcomingDeadlines: FiscalDeadline[];
  onGoToCalendar: () => void;
  onGoToLaws: () => void;
  onExportExcel: () => void;
  onExportCsv: () => void;
}

const STATUS_OPTIONS: ChecklistStatus[] = ['Pendiente', 'En proceso', 'Cumplido', 'No aplica'];

function getStatusTextClass(status: ChecklistStatus): string {
  switch (status) {
    case 'Cumplido':
      return 'text-emerald-700 font-semibold';
    case 'En proceso':
      return 'text-amber-700 font-semibold';
    case 'No aplica':
      return 'text-neutral-500 font-medium';
    default:
      return 'text-neutral-600 font-medium';
  }
}

export function ChecklistWorkspace({
  regime,
  items,
  progress,
  onUpdateEntry,
  onResetRegime,
  upcomingDeadlines,
  onGoToCalendar,
  onGoToLaws,
  onExportExcel,
  onExportCsv,
}: ChecklistWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<ChecklistStatus | 'ALL'>('ALL');
  const [periodicityFilter, setPeriodicityFilter] = useState<string>('ALL');
  const [onlyNew2027, setOnlyNew2027] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  const regimeMeta = REGIMES_MAP[regime];

  const sections = useMemo(() => {
    const map = new Map<string, { name: string; total: number; done: number }>();
    for (const item of items) {
      const existing = map.get(item.seccion) || { name: item.seccion, total: 0, done: 0 };
      existing.total += 1;
      if (progress[item.id]?.estado === 'Cumplido') {
        existing.done += 1;
      }
      map.set(item.seccion, existing);
    }
    return Array.from(map.values());
  }, [items, progress]);

  const periodicities = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => set.add(item.periodicidad));
    return Array.from(set);
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedSection !== 'ALL' && item.seccion !== selectedSection) return false;
      if (onlyNew2027 && !item.esNovedad2027) return false;
      if (periodicityFilter !== 'ALL' && item.periodicidad !== periodicityFilter) return false;

      const entry = progress[item.id];
      const currentStatus: ChecklistStatus = entry?.estado || 'Pendiente';
      if (statusFilter !== 'ALL' && currentStatus !== statusFilter) return false;

      if (!q) return true;
      const haystack = [
        item.punto,
        item.seccion,
        item.evidencia,
        item.explicacion,
        item.alerta2027 || '',
        entry?.responsable || '',
        entry?.observaciones || '',
        ...item.fundamentos.map((f) => `${f.lawCode} ${f.articles}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, progress, searchQuery, selectedSection, statusFilter, periodicityFilter, onlyNew2027]);

  const groupedFiltered = useMemo(() => {
    const groups: { section: string; items: ChecklistItem[] }[] = [];
    for (const item of filteredItems) {
      const last = groups[groups.length - 1];
      if (last && last.section === item.seccion) {
        last.items.push(item);
      } else {
        groups.push({ section: item.seccion, items: [item] });
      }
    }
    return groups;
  }, [filteredItems]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filteredItems.forEach((item) => {
      next[item.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  const quickToggleComplete = (item: ChecklistItem) => {
    const current = progress[item.id]?.estado || 'Pendiente';
    const next: ChecklistStatus = current === 'Cumplido' ? 'Pendiente' : 'Cumplido';
    onUpdateEntry(item.id, { estado: next });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedSection('ALL');
    setStatusFilter('ALL');
    setPeriodicityFilter('ALL');
    setOnlyNew2027(false);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSection !== 'ALL' ||
    statusFilter !== 'ALL' ||
    periodicityFilter !== 'ALL' ||
    onlyNew2027;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-8 items-start">
        {/* Left Sidebar: Sections, Filters & Quick Reminders */}
        <aside className="space-y-6 lg:sticky lg:top-24 no-print">
          {/* Section Index */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-sm font-bold text-neutral-900">
                Secciones del manual
              </h3>
              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                {items.length} pts
              </span>
            </div>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setSelectedSection('ALL')}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                  selectedSection === 'ALL'
                    ? 'bg-[#FDF2F2] text-[#7F1B1B] font-semibold'
                    : 'text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span className="truncate">Todas las secciones</span>
                <span className="font-mono text-xs tabular-nums shrink-0">{items.length}</span>
              </button>
              {sections.map((sec) => {
                const isActive = selectedSection === sec.name;
                return (
                  <button
                    key={sec.name}
                    type="button"
                    onClick={() => setSelectedSection(sec.name)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#FDF2F2] text-[#7F1B1B] font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="truncate">{sec.name}</span>
                    <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
                      {sec.done}/{sec.total}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status & 2027 Filters */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4 space-y-4">
            <h3 className="font-display text-sm font-bold text-neutral-900">Filtrar revisión</h3>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setStatusFilter('ALL')}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  statusFilter === 'ALL'
                    ? 'bg-neutral-900 text-white font-medium'
                    : 'text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span>Todos los estados</span>
                <span className="font-mono text-xs tabular-nums">{items.length}</span>
              </button>
              {STATUS_OPTIONS.map((st) => {
                const count = items.filter(
                  (it) => (progress[it.id]?.estado || 'Pendiente') === st
                ).length;
                const isActive = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-neutral-900 text-white font-medium'
                        : 'text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    <span>{st}</span>
                    <span className="font-mono text-xs tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setOnlyNew2027((prev) => !prev)}
                aria-pressed={onlyNew2027}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                  onlyNew2027
                    ? 'bg-[#FDF2F2] border-[#9E2222] text-[#7F1B1B]'
                    : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span>Solo cambios 2027</span>
                <span className="font-mono text-xs tabular-nums">
                  {items.filter((i) => i.esNovedad2027).length}
                </span>
              </button>
            </div>
          </div>

          {/* Upcoming Deadlines Mini Panel */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-sm font-bold text-neutral-900">
                Fechas clave 2027
              </h3>
              <button
                type="button"
                onClick={onGoToCalendar}
                className="text-xs font-medium text-[#9E2222] hover:underline cursor-pointer"
              >
                Ver todas
              </button>
            </div>
            <ul className="divide-y divide-neutral-100">
              {upcomingDeadlines.slice(0, 4).map((dl) => (
                <li key={dl.id} className="py-2.5 first:pt-0 last:pb-0">
                  <div className="font-mono text-xs font-medium text-[#9E2222] tabular-nums">
                    {dl.frequency === 'Semanal'
                      ? 'Cada lunes · Semanal'
                      : dl.frequency === 'Mensual'
                        ? `Día ${dl.day} · Mensual`
                        : `${dl.day} / ${String(dl.month || 1).padStart(2, '0')} / 2027`}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-neutral-800 leading-snug">
                    {dl.title}
                  </p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onGoToLaws}
              className="mt-4 w-full py-2 px-3 text-xs font-medium text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Abrir biblioteca legal 2027</span>
            </button>
          </div>
        </aside>

        {/* Main Checklist & Manual Guide Column */}
        <div className="space-y-6 min-w-0">
          {/* Regime Legal Context Summary */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-[#9E2222]">
                  Marco preventivo vigente 2027 · {regimeMeta.shortTitle}
                </p>
                <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-neutral-950">
                  {regimeMeta.headline2027}
                </h2>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {regimeMeta.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                <button
                  type="button"
                  onClick={onExportExcel}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Excel (.xlsx)</span>
                </button>
                <button
                  type="button"
                  onClick={onExportCsv}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-neutral-700 bg-white hover:bg-neutral-50 border border-neutral-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-neutral-700 bg-white hover:bg-neutral-50 border border-neutral-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Imprimir</span>
                </button>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {regimeMeta.focusPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-700">
                  <span className="font-mono text-[#9E2222] font-semibold mt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Search & Action Bar */}
          <div className="bg-white border border-neutral-200 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-3 no-print">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por concepto, artículo (ej. 69-B, 78-A, REP, donatarias) o responsable..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-[#9E2222] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <select
                aria-label="Filtrar por periodicidad"
                value={periodicityFilter}
                onChange={(e) => setPeriodicityFilter(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm bg-white border border-neutral-200 rounded-lg text-neutral-700 focus:border-[#9E2222] focus:outline-none cursor-pointer"
              >
                <option value="ALL">Toda periodicidad</option>
                {periodicities.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={expandAll}
                className="px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 border border-neutral-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Abrir guías
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 border border-neutral-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Contraer
              </button>
            </div>
          </div>

          {/* Active filter indicator + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-600 px-1 no-print">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono tabular-nums font-medium text-neutral-900">
                Mostrando {filteredItems.length} de {items.length} puntos
              </span>
              {hasActiveFilters && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-[#9E2222] font-medium hover:underline cursor-pointer"
                  >
                    Limpiar filtros
                  </button>
                </>
              )}
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reiniciar avances de este régimen</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-neutral-700 font-medium">¿Confirmar reinicio?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetRegime();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 text-xs font-medium text-white bg-[#9E2222] rounded-md hover:bg-[#7F1B1B] cursor-pointer"
                >
                  Sí, reiniciar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 text-xs font-medium text-neutral-700 bg-neutral-100 rounded-md hover:bg-neutral-200 cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>

          {/* Empty State */}
          {groupedFiltered.length === 0 ? (
            <div className="bg-white border border-neutral-200 rounded-xl p-10 text-center">
              <p className="font-display text-base font-semibold text-neutral-900">
                No se encontraron puntos de revisión con los filtros actuales
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                Ajusta el término de búsqueda o restablece los filtros para ver todo el manual preventivo.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg transition-colors cursor-pointer"
              >
                Mostrar todos los puntos
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedFiltered.map((group) => (
                <section
                  key={group.section}
                  className="bg-white border border-neutral-200 rounded-xl overflow-hidden"
                >
                  {/* Section header */}
                  <div className="px-5 py-3.5 bg-neutral-50/80 border-b border-neutral-200 flex items-center justify-between gap-4">
                    <h3 className="font-display text-sm sm:text-base font-bold text-neutral-950">
                      {group.section}
                    </h3>
                    <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
                      {group.items.filter((i) => progress[i.id]?.estado === 'Cumplido').length}/
                      {group.items.length} cumplidos
                    </span>
                  </div>

                  {/* Items list */}
                  <div className="divide-y divide-neutral-200">
                    {group.items.map((item) => {
                      const entry = progress[item.id] || {
                        estado: 'Pendiente' as ChecklistStatus,
                        responsable: '',
                        observaciones: '',
                      };
                      const isExpanded = Boolean(expandedIds[item.id]);
                      const isDone = entry.estado === 'Cumplido';

                      return (
                        <article
                          key={item.id}
                          className={`transition-colors ${
                            isExpanded ? 'bg-neutral-50/50' : 'hover:bg-neutral-50/40'
                          }`}
                        >
                          {/* Row summary */}
                          <div className="p-4 sm:px-5 flex items-start gap-3.5">
                            {/* Quick completion checkbox button */}
                            <button
                              type="button"
                              onClick={() => quickToggleComplete(item)}
                              aria-label={
                                isDone
                                  ? `Marcar punto ${item.numero} como pendiente`
                                  : `Marcar punto ${item.numero} como cumplido`
                              }
                              className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                isDone
                                  ? 'bg-emerald-700 border-emerald-700 text-white'
                                  : 'bg-white border-neutral-300 hover:border-[#9E2222] text-transparent'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                            </button>

                            {/* Clickable content to open manual guide */}
                            <div className="flex-1 min-w-0">
                              <button
                                type="button"
                                onClick={() => toggleExpand(item.id)}
                                aria-expanded={isExpanded}
                                className="w-full text-left group cursor-pointer"
                              >
                                <div className="flex items-start justify-between gap-4">
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                      <span className="font-mono text-xs font-semibold text-neutral-400 tabular-nums">
                                        {String(item.numero).padStart(2, '0')}
                                      </span>
                                      <h4
                                        className={`text-sm sm:text-[15px] font-semibold leading-snug group-hover:text-[#9E2222] transition-colors ${
                                          isDone
                                            ? 'text-neutral-500 line-through decoration-neutral-400'
                                            : 'text-neutral-950'
                                        }`}
                                      >
                                        {item.punto}
                                      </h4>
                                    </div>

                                    {/* Clean unboxed metadata row with · separators (zero pills) */}
                                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500">
                                      <span className={getStatusTextClass(entry.estado)}>
                                        {entry.estado}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span>{item.periodicidad}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>Evidencia: {item.evidencia}</span>
                                      {entry.responsable && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span className="text-neutral-700 font-medium">
                                            Resp.: {entry.responsable}
                                          </span>
                                        </>
                                      )}
                                      {item.esNovedad2027 && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span className="text-[#9E2222] font-semibold">
                                            Actualización 2027
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  </div>

                                  <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 group-hover:text-[#9E2222] shrink-0 pt-0.5 no-print">
                                    <span className="hidden sm:inline">
                                      {isExpanded ? 'Ocultar guía' : 'Ver guía'}
                                    </span>
                                    {isExpanded ? (
                                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                                    ) : (
                                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                                    )}
                                  </span>
                                </div>
                              </button>

                              {/* Expanded Interactive Manual Guide */}
                              {isExpanded && (
                                <div className="mt-4 pt-4 border-t border-neutral-200 space-y-5">
                                  {/* 2027 Alert Notice (no thick left border) */}
                                  {item.alerta2027 && (
                                    <div className="p-3.5 rounded-lg bg-[#FDF2F2] border border-[#FECACA] flex items-start gap-2.5 text-xs sm:text-sm text-[#7F1B1B]">
                                      <AlertTriangle
                                        className="w-4 h-4 text-[#9E2222] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      />
                                      <div>
                                        <span className="font-semibold">Disposición vigente 2027: </span>
                                        <span>{item.alerta2027}</span>
                                      </div>
                                    </div>
                                  )}

                                  {/* Explanation + Steps Grid */}
                                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                      <div>
                                        <h5 className="font-display text-xs font-bold text-neutral-900 mb-1.5">
                                          ¿Por qué lo revisa el SAT?
                                        </h5>
                                        <p className="text-sm text-neutral-700 leading-relaxed">
                                          {item.explicacion}
                                        </p>
                                      </div>

                                      <div>
                                        <h5 className="font-display text-xs font-bold text-neutral-900 mb-1">
                                          Riesgo ante incumplimiento
                                        </h5>
                                        <p className="text-sm text-neutral-700 leading-relaxed">
                                          {item.riesgoSAT}
                                        </p>
                                      </div>

                                      <div className="pt-2 border-t border-neutral-200 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                                        <div className="flex items-center gap-1.5 text-neutral-700">
                                          <FileCheck2
                                            className="w-3.5 h-3.5 text-neutral-500"
                                            aria-hidden="true"
                                          />
                                          <span>
                                            <strong>Evidencia:</strong> {item.evidencia}
                                          </span>
                                        </div>
                                        {item.fechaLimiteRelacionada && (
                                          <div className="flex items-center gap-1.5 text-neutral-700">
                                            <Calendar
                                              className="w-3.5 h-3.5 text-[#9E2222]"
                                              aria-hidden="true"
                                            />
                                            <span>
                                              <strong>Plazo:</strong> {item.fechaLimiteRelacionada}
                                            </span>
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    <div className="space-y-4">
                                      <div>
                                        <h5 className="font-display text-xs font-bold text-neutral-900 mb-2">
                                          Guía paso a paso para cumplir
                                        </h5>
                                        <ol className="space-y-2">
                                          {item.pasos.map((paso, idx) => (
                                            <li
                                              key={idx}
                                              className="flex items-start gap-2.5 text-sm text-neutral-700 leading-relaxed"
                                            >
                                              <span className="font-mono text-xs font-semibold text-[#9E2222] mt-0.5 shrink-0">
                                                {idx + 1}.
                                              </span>
                                              <span>{paso}</span>
                                            </li>
                                          ))}
                                        </ol>
                                      </div>

                                      {/* Direct Legal Links */}
                                      <div className="pt-2 border-t border-neutral-200">
                                        <h5 className="font-display text-xs font-bold text-neutral-900 mb-2">
                                          Acceso directo a leyes aplicables
                                        </h5>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                          {item.fundamentos.map((f, idx) => (
                                            <a
                                              key={idx}
                                              href={f.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex items-center gap-1 text-xs font-medium text-[#9E2222] hover:text-[#7F1B1B] hover:underline"
                                            >
                                              <span>{f.label}</span>
                                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                            </a>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Taxpayer Tracking Controls */}
                                  <div className="pt-4 border-t border-neutral-200 space-y-4 no-print">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                      <span className="font-display text-xs font-bold text-neutral-900">
                                        Seguimiento interno del contribuyente
                                      </span>
                                      <div
                                        role="group"
                                        aria-label={`Estado del punto ${item.numero}`}
                                        className="inline-flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg"
                                      >
                                        {STATUS_OPTIONS.map((st) => {
                                          const active = entry.estado === st;
                                          return (
                                            <button
                                              key={st}
                                              type="button"
                                              onClick={() => onUpdateEntry(item.id, { estado: st })}
                                              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                                                active
                                                  ? st === 'Cumplido'
                                                    ? 'bg-emerald-700 text-white shadow-xs'
                                                    : st === 'En proceso'
                                                      ? 'bg-amber-600 text-white shadow-xs'
                                                      : 'bg-neutral-900 text-white shadow-xs'
                                                  : 'text-neutral-600 hover:text-neutral-950'
                                              }`}
                                            >
                                              {st}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div>
                                        <label
                                          htmlFor={`resp-${item.id}`}
                                          className="block text-xs font-medium text-neutral-700 mb-1"
                                        >
                                          Responsable asignado
                                        </label>
                                        <input
                                          id={`resp-${item.id}`}
                                          type="text"
                                          value={entry.responsable}
                                          onChange={(e) =>
                                            onUpdateEntry(item.id, { responsable: e.target.value })
                                          }
                                          placeholder="Ej. Contraloría / Despacho contable"
                                          className="w-full px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:border-[#9E2222] focus:outline-none"
                                        />
                                      </div>

                                      <div>
                                        <label
                                          htmlFor={`obs-${item.id}`}
                                          className="block text-xs font-medium text-neutral-700 mb-1"
                                        >
                                          Observaciones y referencia de evidencia
                                        </label>
                                        <input
                                          id={`obs-${item.id}`}
                                          type="text"
                                          value={entry.observaciones}
                                          onChange={(e) =>
                                            onUpdateEntry(item.id, { observaciones: e.target.value })
                                          }
                                          placeholder="Ej. Carpeta 2027-01, folio acuse o nota de seguimiento"
                                          className="w-full px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:border-[#9E2222] focus:outline-none"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
