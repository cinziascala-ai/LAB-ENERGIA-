/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ViewModeShareBar, LessonViewMode } from './components/ViewModeShareBar';
import { GlossarySection } from './components/GlossarySection';
import { PowerPlantSimulator } from './components/PowerPlantSimulator';
import { GridAndSafetySection } from './components/GridAndSafetySection';
import { CurrentComparisonSection } from './components/CurrentComparisonSection';
import { ComparisonAndConsumptionSection } from './components/ComparisonAndConsumptionSection';
import { StudyNotebookSection } from './components/StudyNotebookSection';
import { KnowledgeCheckQuiz } from './components/KnowledgeCheckQuiz';

const VALID_MODES: LessonViewMode[] = ['completo', 'dispensa', 'esercitazioni', 'verifica'];

function getInitialViewMode(): LessonViewMode {
  try {
    const params = new URLSearchParams(window.location.search);
    const vista = params.get('vista') as LessonViewMode | null;
    if (vista && VALID_MODES.includes(vista)) {
      return vista;
    }
  } catch {
    // Ignore URL parsing errors
  }
  return 'completo';
}

export default function App() {
  const [simulationTriggerCount, setSimulationTriggerCount] = useState(0);
  const [viewMode, setViewMode] = useState<LessonViewMode>(getInitialViewMode);

  const handleChangeViewMode = (nextMode: LessonViewMode) => {
    setViewMode(nextMode);
    try {
      const url = new URL(window.location.href);
      if (nextMode === 'completo') {
        url.searchParams.delete('vista');
      } else {
        url.searchParams.set('vista', nextMode);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setViewMode(getInitialViewMode());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const handleStartSimulation = () => {
    if (viewMode === 'dispensa' || viewMode === 'verifica') {
      handleChangeViewMode('esercitazioni');
    }
    setSimulationTriggerCount((c) => c + 1);
    scrollToSection('centrale');
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'inizio') {
      handleChangeViewMode('completo');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (viewMode !== 'completo') {
      const isVisibleInCurrent =
        (viewMode === 'dispensa' && sectionId === 'quaderno') ||
        (viewMode === 'esercitazioni' &&
          ['centrale', 'rete-sicurezza', 'corrente', 'confronto-consumi'].includes(sectionId)) ||
        (viewMode === 'verifica' && sectionId === 'verifica');

      if (!isVisibleInCurrent) {
        handleChangeViewMode('completo');
      }
    }
    scrollToSection(sectionId);
  };

  const showHero = viewMode === 'completo';
  const showGlossary = viewMode === 'completo' || viewMode === 'dispensa';
  const showLabs = viewMode === 'completo' || viewMode === 'esercitazioni';
  const showNotebook = viewMode === 'completo' || viewMode === 'dispensa';
  const showQuiz = viewMode === 'completo' || viewMode === 'verifica';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onStartSimulation={handleStartSimulation}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {showHero && <HeroSection onStartSimulation={handleStartSimulation} />}

        <ViewModeShareBar mode={viewMode} onChangeMode={handleChangeViewMode} />

        {showGlossary && <GlossarySection />}

        {showLabs && (
          <>
            <PowerPlantSimulator externalTriggerCount={simulationTriggerCount} />
            <GridAndSafetySection />
            <CurrentComparisonSection />
            <ComparisonAndConsumptionSection />
          </>
        )}

        {showNotebook && <StudyNotebookSection />}

        {showQuiz && <KnowledgeCheckQuiz />}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center lg:text-left font-medium text-slate-600">
            © 2026 Prof.ssa Cinzia Scala · Laboratorio di Tecnologia · Rilasciato con licenza Creative Commons CC BY-NC-SA 4.0
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigateSection('centrale')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Centrale Termoelettrica
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('confronto-consumi')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Fonti e Consumi
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('quaderno')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Quaderno
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('verifica')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Verifica
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
