import { ArrowUpRight } from 'lucide-react';
import { AppView } from '../types/fiscal';

interface FooterProps {
  onSelectView: (view: AppView) => void;
}

export function Footer({ onSelectView }: FooterProps) {
  return (
    <footer className="mt-16 bg-white border-t border-neutral-200 no-print">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/aistudio/logo_circulo_512_f465318b.png"
              alt="Logo Defyplan — Guillermo Beltrán Castillo"
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover border border-neutral-200 shrink-0"
            />
            <div>
              <div className="font-display text-sm font-bold text-neutral-950">
                Guillermo Beltrán Castillo
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-neutral-600">
                <span>Manual Preventivo Fiscal SAT 2027</span>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.defyplan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#9E2222] hover:underline"
                >
                  <span>www.defyplan.com</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-neutral-600">
            <button
              type="button"
              onClick={() => onSelectView('manual')}
              className="hover:text-neutral-950 cursor-pointer"
            >
              Manual y Checklist
            </button>
            <button
              type="button"
              onClick={() => onSelectView('calendario')}
              className="hover:text-neutral-950 cursor-pointer"
            >
              Fechas Límite 2027
            </button>
            <button
              type="button"
              onClick={() => onSelectView('leyes')}
              className="hover:text-neutral-950 cursor-pointer"
            >
              Leyes Aplicables
            </button>
            <button
              type="button"
              onClick={() => onSelectView('novedades')}
              className="hover:text-neutral-950 cursor-pointer"
            >
              Novedades 2027
            </button>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500">
          <p>
            Herramienta informativa y preventiva elaborada conforme a la LISR, CFF, LIVA y Ley de Ingresos de la
            Federación vigentes para 2027. No sustituye el análisis particular de cada contribuyente.
          </p>
          <span className="font-mono shrink-0">Guardado local automático en este navegador</span>
        </div>
      </div>
    </footer>
  );
}
