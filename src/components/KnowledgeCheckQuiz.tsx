import React, { useState } from 'react';
import { Award, CheckCircle2, FileDown, KeyRound, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/lessonContent';
import { downloadVerificaPdf } from '../utils/pdfExport';

export const KnowledgeCheckQuiz: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const totalCount = QUIZ_QUESTIONS.length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const isCompleted = answeredCount === totalCount;
  const percentage = Math.round((correctCount / totalCount) * 100);
  const progressWidth = Math.round((answeredCount / totalCount) * 100);

  const handleSelect = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  const getFinalMessage = () => {
    if (percentage >= 90) {
      return 'Risultato eccellente! Padronanza completa del funzionamento delle centrali, della rete e dell’efficienza energetica.';
    }
    if (percentage >= 70) {
      return 'Ottimo lavoro! Hai compreso i concetti chiave; rileggi le spiegazioni delle poche domande sbagliate per consolidare tutto.';
    }
    return 'Buon punto di partenza! Ti consiglio di riesplorare lo schema della centrale e la Modalità Esploratore della casa prima di riprovare.';
  };

  return (
    <section id="verifica" className="py-14 lg:py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2">
              08. Quiz Finali e Autovalutazione
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
              Mettiti alla prova su tutto il percorso didattico
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => downloadVerificaPdf(false)}
              className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer min-h-10 whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              Scarica Verifica (PDF)
            </button>
            <button
              type="button"
              onClick={() => downloadVerificaPdf(true)}
              className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer min-h-10 whitespace-nowrap"
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-700" />
              Soluzioni Docente (PDF)
            </button>
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm">
              <span className="text-slate-500 mr-2">Punteggio:</span>
              <span className="font-mono font-bold tabular-nums text-slate-900">
                {correctCount} / {totalCount}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer min-h-10"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ricomincia
              </button>
            )}
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
            <span>Progresso quiz finale</span>
            <span className="font-mono font-semibold tabular-nums">
              {answeredCount} di {totalCount} risposte
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-700 rounded-full transition-all duration-200"
              style={{ width: `${progressWidth}%` }}
            />
          </div>
        </div>

        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const chosen = answers[q.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                  <span className="font-mono font-semibold text-blue-700">
                    Domanda {String(qIdx + 1).padStart(2, '0')} / {totalCount}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{q.topic}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                  {q.question}
                </h3>

                <div className="space-y-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isSelectedOption = chosen === optIdx;
                    const isRightOption = optIdx === q.correctIndex;

                    let buttonStyle =
                      'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                    if (hasAnswered) {
                      if (isRightOption) {
                        buttonStyle =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                      } else if (isSelectedOption) {
                        buttonStyle = 'bg-red-50 border-red-400 text-red-950';
                      } else {
                        buttonStyle = 'bg-white border-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${buttonStyle}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isRightOption && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        )}
                        {hasAnswered && isSelectedOption && !isRightOption && (
                          <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div
                    className={`mt-4 p-3.5 rounded-lg border text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <strong>{isCorrect ? 'Risposta corretta — ' : 'Spiegazione — '}</strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Assessment Summary Card when all 10 questions are answered */}
        {isCompleted && (
          <div className="mt-8 bg-white border border-blue-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
                  Esito Finale · {percentage}% risposte corrette
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  Hai totalizzato {correctCount} punti su {totalCount}
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {getFinalMessage()}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer shrink-0 min-h-11"
            >
              <RotateCcw className="w-4 h-4" />
              Ripeti Quiz Finale
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
