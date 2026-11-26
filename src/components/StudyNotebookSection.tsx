import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileDown,
  Link2,
  Printer,
  RotateCcw
} from 'lucide-react';
import { STUDY_FLASHCARDS, STUDY_NOTEBOOK_UNITS } from '../data/lessonContent';
import { downloadDispensaPdf } from '../utils/pdfExport';
import { buildShareableUrl } from '../utils/shareUrls';

const CHECKS_STORAGE_KEY = 'energia_quaderno_checks_v1';
const NOTES_STORAGE_KEY = 'energia_quaderno_notes_v1';

export const StudyNotebookSection: React.FC = () => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('tutti');
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [studentNotes, setStudentNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [copyFeedback, setCopyFeedback] = useState<'none' | 'text' | 'link'>('none');

  useEffect(() => {
    try {
      localStorage.setItem(CHECKS_STORAGE_KEY, JSON.stringify(checkedPoints));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedPoints]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(studentNotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [studentNotes]);

  const totalPointsCount = STUDY_NOTEBOOK_UNITS.reduce((sum, u) => sum + u.points.length, 0);
  const studiedCount = Object.values(checkedPoints).filter(Boolean).length;

  const visibleUnits = STUDY_NOTEBOOK_UNITS.filter((unit) =>
    selectedChapterId === 'tutti' ? true : unit.id === selectedChapterId
  );

  const togglePoint = (id: string) => {
    setCheckedPoints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFlashcard = (id: string) => {
    setRevealedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const buildPlainTextHandout = () => {
    const lines: string[] = [
      'QUADERNO DI STUDIO - ENERGIA ELETTRICA (TECNOLOGIA)',
      '© 2026 Prof.ssa Cinzia Scala · Laboratorio di Tecnologia · Licenza CC BY-NC-SA 4.0',
      '================================================================================',
      ''
    ];

    STUDY_NOTEBOOK_UNITS.forEach((unit) => {
      lines.push(`${unit.chapterNumber.toUpperCase()}: ${unit.title}`);
      lines.push(`Schema chiave: ${unit.keyFormula}`);
      lines.push('');
      unit.points.forEach((pt, idx) => {
        const mark = checkedPoints[pt.id] ? '[x]' : '[ ]';
        lines.push(`${mark} ${idx + 1}. ${pt.label}: ${pt.text}`);
      });
      lines.push('');
      lines.push(`Da ricordare: ${unit.rememberBox}`);
      const note = studentNotes[unit.id]?.trim();
      if (note) {
        lines.push(`Appunti personali: ${note}`);
      }
      lines.push('');
      lines.push('---------------------------------------------------');
      lines.push('');
    });

    lines.push('DOMANDE DI RIPASSO RAPIDO:');
    STUDY_FLASHCARDS.forEach((fc, i) => {
      lines.push(`${i + 1}) ${fc.question}`);
      lines.push(`   Risposta: ${fc.answer}`);
    });

    return lines.join('\n');
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextHandout());
      setCopyFeedback('text');
      setTimeout(() => setCopyFeedback('none'), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = buildShareableUrl('dispensa');
      if (!shareUrl) return;
      await navigator.clipboard.writeText(shareUrl);
      setCopyFeedback('link');
      setTimeout(() => setCopyFeedback('none'), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildPlainTextHandout()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quaderno-studio-energia.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleResetStudy = () => {
    setCheckedPoints({});
    setRevealedCards({});
  };

  return (
    <section id="quaderno" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Share Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2 flex items-center gap-1.5">
              <BookMarked className="w-3.5 h-3.5" />
              07. Quaderno di Studio Condivisibile
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
              Schede di ripasso, appunti personali e condivisione per gli studenti
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Qui trovi il riassunto ordinato di tutta la lezione diviso in tre capitoli. Spunta gli argomenti man mano che li studi, scrivi i tuoi appunti e condividi o scarica il quaderno per ripassare a casa.
            </p>
          </div>

          {/* Share & Export Controls */}
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer min-h-10 whitespace-nowrap"
            >
              <Link2 className="w-3.5 h-3.5 text-blue-700" />
              {copyFeedback === 'link' ? 'Link copiato' : 'Copia link dispensa'}
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer min-h-10 whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5 text-blue-700" />
              {copyFeedback === 'text' ? 'Testo copiato' : 'Copia per Classroom'}
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer min-h-10 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-blue-700" />
              Scarica (.txt)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer min-h-10 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 text-blue-700" />
              Stampa
            </button>
            <button
              type="button"
              onClick={() => downloadDispensaPdf(studentNotes, checkedPoints)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer min-h-10 whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              Scarica Dispensa (PDF)
            </button>
          </div>
        </div>

        {/* Filter & Study Progress Bar */}
        <div className="no-print bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setSelectedChapterId('tutti')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedChapterId === 'tutti'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tutti i capitoli
            </button>
            {STUDY_NOTEBOOK_UNITS.map((unit) => (
              <button
                key={unit.id}
                type="button"
                onClick={() => setSelectedChapterId(unit.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedChapterId === unit.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {unit.chapterNumber}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="text-xs">
              <span className="text-slate-500 mr-2">Avanzamento studio:</span>
              <span className="font-mono font-bold tabular-nums text-slate-900">
                {studiedCount} / {totalPointsCount} concetti
              </span>
            </div>
            {studiedCount > 0 && (
              <button
                type="button"
                onClick={handleResetStudy}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-md cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Azzera spunte
              </button>
            )}
          </div>
        </div>

        {/* Study Units Cards */}
        <div className="space-y-6 mb-12">
          {visibleUnits.map((unit) => (
            <article
              key={unit.id}
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs font-mono font-semibold text-blue-700">
                    {unit.chapterNumber} · {unit.subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 mt-0.5">{unit.title}</h3>
                </div>
                <div className="px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono font-semibold text-slate-800 shrink-0">
                  {unit.keyFormula}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                {unit.points.map((pt) => {
                  const isChecked = Boolean(checkedPoints[pt.id]);
                  return (
                    <div
                      key={pt.id}
                      className={`p-4 rounded-lg border transition-colors ${
                        isChecked
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => togglePoint(pt.id)}
                          aria-pressed={isChecked}
                          aria-label={`Segna come studiato: ${pt.label}`}
                          className={`no-print mt-0.5 w-6 h-6 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                            isChecked
                              ? 'bg-emerald-700 border-emerald-700 text-white'
                              : 'bg-white border-slate-300 text-transparent hover:border-blue-600'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{pt.label}</p>
                          <p className="text-sm text-slate-600 leading-relaxed mt-1">{pt.text}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-6 p-4 rounded-lg bg-amber-50 border border-amber-200">
                  <p className="text-xs font-bold text-amber-950 uppercase tracking-wide mb-1">
                    Da ricordare per l’interrogazione
                  </p>
                  <p className="text-sm text-amber-900 leading-relaxed">{unit.rememberBox}</p>
                </div>

                <div className="lg:col-span-6 p-4 rounded-lg bg-white border border-slate-200">
                  <label
                    htmlFor={`note-${unit.id}`}
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Appunti personali dello studente ({unit.chapterNumber}):
                  </label>
                  <textarea
                    id={`note-${unit.id}`}
                    rows={2}
                    value={studentNotes[unit.id] ?? ''}
                    onChange={(e) =>
                      setStudentNotes((prev) => ({ ...prev, [unit.id]: e.target.value }))
                    }
                    placeholder="Scrivi qui un promemoria, una domanda per la prof o una parola chiave..."
                    className="w-full text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Active Recall Flashcards */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-900">
              Allenamento orale: Domande rapide di ripasso
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Prova a rispondere ad alta voce, poi clicca su &ldquo;Mostra risposta&rdquo; per verificare se ricordi i punti essenziali.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STUDY_FLASHCARDS.map((card, index) => {
              const isOpen = Boolean(revealedCards[card.id]);
              return (
                <div
                  key={card.id}
                  className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono font-semibold text-blue-700 mb-1">
                      Scheda 0{index + 1}
                    </p>
                    <p className="text-sm font-bold text-slate-900 leading-snug">
                      {card.question}
                    </p>
                    {isOpen && (
                      <p className="mt-3 pt-3 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
                        {card.answer}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFlashcard(card.id)}
                    className="no-print inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 cursor-pointer min-h-9"
                  >
                    {isOpen ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Nascondi risposta
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Mostra risposta
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Printable Author & Creative Commons Attribution */}
        <p className="mt-6 text-xs text-slate-500 text-center">
          © 2026 Prof.ssa Cinzia Scala · Laboratorio di Tecnologia · Rilasciato con licenza Creative Commons CC BY-NC-SA 4.0
        </p>
      </div>
    </section>
  );
};
