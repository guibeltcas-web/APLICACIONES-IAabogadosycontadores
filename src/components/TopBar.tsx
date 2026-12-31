import { FileSpreadsheet, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppView } from '../types/fiscal';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onExportExcel: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'manual', label: 'Manual y Checklist' },
  { id: 'calendario', label: 'Fechas Límite' },
  { id: 'leyes', label: 'Leyes 2027' },
  { id: 'novedades', label: 'Novedades 2027' },
];

export function TopBar({ activeView, onSelectView, onExportExcel }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-neutral-200 no-print">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('manual')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-md"
        >
          <img
            src="/assets/aistudio/logo_circulo_512_f465318b.png"
            alt="Logo Defyplan"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover shrink-0 border border-neutral-200"
          />
          <span className="font-display text-lg font-bold tracking-tight text-neutral-900">
            Defyplan
          </span>
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#9E2222]'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#9E2222]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExportExcel}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Exportar Excel</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-neutral-200 bg-white px-4 py-2 flex flex-col"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-3 text-left text-sm font-medium border-b last:border-b-0 border-neutral-100 ${
                  isActive ? 'text-[#9E2222] font-semibold' : 'text-neutral-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
