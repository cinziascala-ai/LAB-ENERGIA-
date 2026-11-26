import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Lightbulb, X } from 'lucide-react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../data/lessonContent';

type GlossaryCategory = 'tutti' | 'centrale' | 'elettricita' | 'casa';

export const GlossarySection: React.FC = () => {
  const [filter, setFilter] = useState<GlossaryCategory>('tutti');
  const [activeTermId, setActiveTermId] = useState<string | null>(null);

  const visibleTerms = GLOSSARY_TERMS.filter((item) =>
    filter === 'tutti' ? true : item.category === filter
  );

  const activeIndex = activeTermId
    ? GLOSSARY_TERMS.findIndex((t) => t.id === activeTermId)
    : -1;
  const activeTerm: GlossaryTerm | null =
    activeIndex >= 0 ? GLOSSARY_TERMS[activeIndex] : null;

  useEffect(() => {
    if (!activeTerm) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTermId(null);
      } else if (e.key === 'ArrowRight') {
        setActiveTermId(GLOSSARY_TERMS[(activeIndex + 1) % GLOSSARY_TERMS.length].id);
      } else if (e.key === 'ArrowLeft') {
        setActiveTermId(
          GLOSSARY_TERMS[(activeIndex - 1 + GLOSSARY_TERMS.length) % GLOSSARY_TERMS.length].id
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTerm, activeIndex]);

  const handlePrev = () => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + GLOSSARY_TERMS.length) % GLOSSARY_TERMS.length;
    setActiveTermId(GLOSSARY_TERMS[prevIdx].id);
  };

  const handleNext = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % GLOSSARY_TERMS.length;
    setActiveTermId(GLOSSARY_TERMS[nextIdx].id);
  };

  return (
    <section id="glossario" className="py-10 lg:py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Vocabolario di Partenza
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 [text-wrap:balance]">
              Glossario interattivo: clicca sui termini chiave prima di iniziare
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Non conosci ancora una parola tecnica come <em>turbina</em>, <em>alternatore</em> o <em>inverter</em>? Selezionala qui sotto per aprire una spiegazione semplice con un esempio pratico.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg shrink-0 self-start">
            {(
              [
                { id: 'tutti', label: 'Tutti (12)' },
                { id: 'centrale', label: 'Centrale' },
                { id: 'elettricita', label: 'Elettricità' },
                { id: 'casa', label: 'Sicurezza' }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Clickable Terms Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {visibleTerms.map((item) => {
            const isSelected = activeTermId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTermId(item.id)}
                className={`text-left px-3.5 py-3 rounded-lg border transition-colors cursor-pointer min-h-11 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isSelected
                    ? 'bg-blue-700 border-blue-700 text-white'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-blue-600 hover:bg-blue-50/40'
                }`}
              >
                <span className="text-sm font-bold leading-snug">{item.term}</span>
                <span
                  className={`text-xs mt-1 ${
                    isSelected ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {item.categoryLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pop-up Modal Definition */}
      {activeTerm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
          onClick={() => setActiveTermId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="glossary-modal-title"
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  {activeTerm.categoryLabel}
                  {activeTerm.referenceValue ? ` · ${activeTerm.referenceValue}` : ''}
                </p>
                <h3
                  id="glossary-modal-title"
                  className="text-2xl font-bold text-slate-900 mt-0.5"
                >
                  {activeTerm.term}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTermId(null)}
                aria-label="Chiudi definizione"
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                  Che cos’è in parole semplici
                </p>
                <p className="text-base text-slate-800 leading-relaxed">
                  {activeTerm.simpleDefinition}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-950 mb-0.5">
                    Come immaginarlo nella vita di tutti i giorni
                  </p>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    {activeTerm.analogy}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer min-h-9"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Precedente
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer min-h-9"
                >
                  Successivo
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveTermId(null)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer min-h-9"
              >
                Ho capito
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
