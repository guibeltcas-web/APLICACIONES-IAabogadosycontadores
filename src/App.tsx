import { useEffect, useMemo, useState } from 'react';
import { AppView, ChecklistUserEntry, RegimeId } from './types/fiscal';
import { CHECKLISTS_BY_REGIME } from './data/checklists';
import { FISCAL_DEADLINES_2027 } from './data/deadlines2027';
import { exportChecklistToCsv, exportChecklistToExcel } from './utils/exportUtils';
import { TopBar } from './components/TopBar';
import { RegimeCommandHeader } from './components/RegimeCommandHeader';
import { ChecklistWorkspace } from './components/ChecklistWorkspace';
import { CalendarRemindersView } from './components/CalendarRemindersView';
import { LawsLibraryView } from './components/LawsLibraryView';
import { Reforms2027View } from './components/Reforms2027View';
import { Footer } from './components/Footer';

const STORAGE_PROGRESS_KEY = 'defyplan_sat_2027_progress_v1';
const STORAGE_DEADLINES_KEY = 'defyplan_sat_2027_deadlines_v1';
const STORAGE_REMINDERS_KEY = 'defyplan_sat_2027_reminders_v1';
const STORAGE_REGIME_KEY = 'defyplan_sat_2027_regime_v1';

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeRegime, setActiveRegime] = useState<RegimeId>(() => {
    const saved = loadJsonStorage<string>(STORAGE_REGIME_KEY, 'titulo-ii');
    if (saved === 'titulo-ii' || saved === 'resico' || saved === 'titulo-iii') {
      return saved;
    }
    return 'titulo-ii';
  });

  const [activeView, setActiveView] = useState<AppView>('manual');

  const [progress, setProgress] = useState<Record<string, ChecklistUserEntry>>(() =>
    loadJsonStorage<Record<string, ChecklistUserEntry>>(STORAGE_PROGRESS_KEY, {})
  );

  const [completedDeadlines, setCompletedDeadlines] = useState<Record<string, boolean>>(() =>
    loadJsonStorage<Record<string, boolean>>(STORAGE_DEADLINES_KEY, {})
  );

  const [starredReminders, setStarredReminders] = useState<Record<string, boolean>>(() =>
    loadJsonStorage<Record<string, boolean>>(STORAGE_REMINDERS_KEY, {
      'dl-pagos-provisionales': true,
      'dl-declaracion-anual-pm': true,
      'dl-aviso-resico-2027': true,
      'dl-transparencia-donatarias': true,
    })
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_REGIME_KEY, JSON.stringify(activeRegime));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeRegime]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DEADLINES_KEY, JSON.stringify(completedDeadlines));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedDeadlines]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_REMINDERS_KEY, JSON.stringify(starredReminders));
    } catch {
      // Ignore storage quota errors
    }
  }, [starredReminders]);

  const activeItems = CHECKLISTS_BY_REGIME[activeRegime];

  const upcomingRegimeDeadlines = useMemo(() => {
    const list = FISCAL_DEADLINES_2027.filter((dl) => dl.regimes.includes(activeRegime));
    // Sort: special 2027 / annual earliest first, then monthly critical
    return [...list].sort((a, b) => {
      const score = (dl: typeof a) => {
        if (dl.frequency === 'Especial 2027' && (dl.month || 12) <= 3) return 10 + (dl.month || 1);
        if (dl.frequency === 'Anual' && (dl.month || 12) <= 5) return 20 + (dl.month || 1);
        if (dl.frequency === 'Mensual' && dl.priority === 'Crítica') return 30 + dl.day;
        return 100 + (dl.month || 1) * 10 + dl.day;
      };
      return score(a) - score(b);
    });
  }, [activeRegime]);

  const handleUpdateEntry = (itemId: string, patch: Partial<ChecklistUserEntry>) => {
    setProgress((prev) => {
      const existing = prev[itemId] || {
        estado: 'Pendiente',
        responsable: '',
        observaciones: '',
      };
      return {
        ...prev,
        [itemId]: {
          ...existing,
          ...patch,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleResetRegime = () => {
    setProgress((prev) => {
      const next = { ...prev };
      for (const item of activeItems) {
        delete next[item.id];
      }
      return next;
    });
  };

  const handleToggleDeadlineDone = (key: string) => {
    setCompletedDeadlines((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleToggleReminder = (deadlineId: string) => {
    setStarredReminders((prev) => ({
      ...prev,
      [deadlineId]: !prev[deadlineId],
    }));
  };

  const handleExportCsv = () => {
    exportChecklistToCsv(activeRegime, activeItems, progress);
  };

  const handleExportExcel = () => {
    exportChecklistToExcel(activeRegime, activeItems, progress);
  };

  const handleSelectRegimeAndOpenManual = (regime: RegimeId) => {
    setActiveRegime(regime);
    setActiveView('manual');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111827]">
      <TopBar
        activeView={activeView}
        onSelectView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onExportExcel={handleExportExcel}
      />

      <RegimeCommandHeader
        activeRegime={activeRegime}
        onSelectRegime={setActiveRegime}
        items={activeItems}
        progress={progress}
        nextDeadline={upcomingRegimeDeadlines[0]}
        onOpenCalendar={() => setActiveView('calendario')}
      />

      <main className="flex-1">
        {activeView === 'manual' && (
          <ChecklistWorkspace
            key={activeRegime}
            regime={activeRegime}
            items={activeItems}
            progress={progress}
            onUpdateEntry={handleUpdateEntry}
            onResetRegime={handleResetRegime}
            upcomingDeadlines={upcomingRegimeDeadlines}
            onGoToCalendar={() => setActiveView('calendario')}
            onGoToLaws={() => setActiveView('leyes')}
            onExportExcel={handleExportExcel}
            onExportCsv={handleExportCsv}
          />
        )}

        {activeView === 'calendario' && (
          <CalendarRemindersView
            activeRegime={activeRegime}
            completedDeadlines={completedDeadlines}
            onToggleDeadlineDone={handleToggleDeadlineDone}
            starredReminders={starredReminders}
            onToggleReminder={handleToggleReminder}
          />
        )}

        {activeView === 'leyes' && <LawsLibraryView activeRegime={activeRegime} />}

        {activeView === 'novedades' && (
          <Reforms2027View
            activeRegime={activeRegime}
            onSelectRegimeAndOpenManual={handleSelectRegimeAndOpenManual}
          />
        )}
      </main>

      <Footer
        onSelectView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
