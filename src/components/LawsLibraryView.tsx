import { ExternalLink, FileText, Scale, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LAWS_DIRECTORY_2027 } from '../data/laws2027';
import { REGIMES_MAP } from '../data/regimes';
import { RegimeId } from '../types/fiscal';

interface LawsLibraryViewProps {
  activeRegime: RegimeId;
}

export function LawsLibraryView({ activeRegime }: LawsLibraryViewProps) {
  const [query, setQuery] = useState('');
  const [filterByActiveRegime, setFilterByActiveRegime] = useState(true);
  const [onlyNew2027, setOnlyNew2027] = useState(false);

  const regimeMeta = REGIMES_MAP[activeRegime];

  const filteredLaws = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAWS_DIRECTORY_2027.map((law) => {
      const matchingArticles = law.articles.filter((art) => {
        if (filterByActiveRegime && !art.regimes.includes(activeRegime)) return false;
        if (onlyNew2027 && !art.isNew2027) return false;
        if (!q) return true;
        return (
          law.shortName.toLowerCase().includes(q) ||
          law.fullName.toLowerCase().includes(q) ||
          art.article.toLowerCase().includes(q) ||
          art.topic.toLowerCase().includes(q) ||
          art.summary.toLowerCase().includes(q)
        );
      });
      return { ...law, articles: matchingArticles };
    }).filter((law) => law.articles.length > 0);
  }, [activeRegime, filterByActiveRegime, onlyNew2027, query]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Filters */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#9E2222]">
              Biblioteca Jurídica Fiscal 2027 · Enlaces oficiales Cámara de Diputados, DOF y SAT
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-neutral-950">
              Acceso directo a las leyes y disposiciones aplicables
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
              Consulta los textos oficiales vigentes para el ejercicio fiscal 2027 y los artículos exactos que
              fundamentan cada punto del checklist preventivo.
            </p>
          </div>
          <div className="text-xs font-mono text-neutral-500">
            Régimen activo: <span className="text-neutral-900 font-semibold">{regimeMeta.shortTitle}</span>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-neutral-200 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar artículo o tema (ej. Art. 78-A, Trigésimo, 69-B, 206, 5-A, REPSE)..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-[#9E2222] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterByActiveRegime((prev) => !prev)}
              aria-pressed={filterByActiveRegime}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                filterByActiveRegime
                  ? 'bg-[#FDF2F2] border-[#9E2222] text-[#7F1B1B]'
                  : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              {filterByActiveRegime ? `Filtrado: ${regimeMeta.shortTitle.split('·')[0].trim()}` : 'Mostrando los 3 regímenes'}
            </button>

            <button
              type="button"
              onClick={() => setOnlyNew2027((prev) => !prev)}
              aria-pressed={onlyNew2027}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                onlyNew2027
                  ? 'bg-neutral-900 border-neutral-900 text-white'
                  : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              Solo reformas 2027
            </button>
          </div>
        </div>
      </div>

      {/* Laws Cards Grid */}
      {filteredLaws.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-xl p-10 text-center">
          <p className="font-display text-base font-semibold text-neutral-900">
            No se encontraron artículos con ese criterio
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilterByActiveRegime(false);
              setOnlyNew2027(false);
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg cursor-pointer"
          >
            Ver todas las leyes
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredLaws.map((law) => (
            <section
              key={law.id}
              className="bg-white border border-neutral-200 rounded-xl overflow-hidden"
            >
              <div className="p-5 sm:px-6 bg-neutral-50/70 border-b border-neutral-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                    <span className="font-mono font-semibold text-[#9E2222]">{law.shortName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{law.vigencia}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-neutral-950 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
                    <span>{law.fullName}</span>
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600 max-w-3xl">{law.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={law.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Consultar ley oficial</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  {law.secondaryUrl && (
                    <a
                      href={law.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-neutral-800 bg-white hover:bg-neutral-50 border border-neutral-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                      <span>{law.secondaryLabel || 'Documento PDF'}</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="divide-y divide-neutral-200">
                {law.articles.map((art, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:px-6 grid grid-cols-1 md:grid-cols-[210px_minmax(0,1fr)] gap-2 md:gap-6"
                  >
                    <div>
                      <div className="font-mono text-xs sm:text-sm font-semibold text-neutral-950">
                        {art.article}
                      </div>
                      {art.isNew2027 && (
                        <div className="mt-0.5 text-xs font-semibold text-[#9E2222]">
                          Vigente reforma 2027
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-neutral-900">
                        {art.topic}
                      </h4>
                      <p className="mt-1 text-sm text-neutral-600 leading-relaxed">
                        {art.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
