import React, { useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  FileDown,
  Globe,
  Link2,
  Share2
} from 'lucide-react';
import {
  LessonViewMode,
  ShareHostMode,
  buildShareableUrl,
  detectEnvironmentUrls,
  getSavedShareConfig,
  saveShareConfig
} from '../utils/shareUrls';
import { downloadDispensaPdf, downloadVerificaPdf } from '../utils/pdfExport';

export type { LessonViewMode };

interface ViewModeOption {
  id: LessonViewMode;
  label: string;
  description: string;
}

export const VIEW_MODE_OPTIONS: ViewModeOption[] = [
  {
    id: 'completo',
    label: 'Percorso Completo',
    description:
      'Tutta la lezione: introduzione, glossario, laboratori, dispensa e verifica finale.'
  },
  {
    id: 'dispensa',
    label: 'Solo Dispensa',
    description:
      'Versione snella da studiare: glossario interattivo, schede di ripasso, flashcard e PDF scaricabile.'
  },
  {
    id: 'esercitazioni',
    label: 'Solo Esercitazioni',
    description:
      'Versione laboratorio: simulatore centrale, quadro sicurezza, oscilloscopio CC/CA ed esploratore casa.'
  },
  {
    id: 'verifica',
    label: 'Solo Verifica',
    description:
      'Versione test: quiz finale interattivo da 10 domande e verifica stampabile in PDF.'
  }
];

interface ViewModeShareBarProps {
  mode: LessonViewMode;
  onChangeMode: (mode: LessonViewMode) => void;
}

export const ViewModeShareBar: React.FC<ViewModeShareBarProps> = ({
  mode,
  onChangeMode
}) => {
  const env = useMemo(() => detectEnvironmentUrls(), []);
  const initialConfig = useMemo(() => getSavedShareConfig(), []);

  const [hostMode, setHostMode] = useState<ShareHostMode>(initialConfig.hostMode);
  const [customUrl, setCustomUrl] = useState<string>(initialConfig.customUrl);
  const [copied, setCopied] = useState(false);

  const activeOption =
    VIEW_MODE_OPTIONS.find((opt) => opt.id === mode) ?? VIEW_MODE_OPTIONS[0];

  const resolvedShareUrl = useMemo(
    () => buildShareableUrl(mode, { hostMode, customUrl }),
    [mode, hostMode, customUrl]
  );

  const handleHostModeChange = (nextHostMode: ShareHostMode) => {
    setHostMode(nextHostMode);
    saveShareConfig(nextHostMode, customUrl);
  };

  const handleCustomUrlChange = (value: string) => {
    setCustomUrl(value);
    saveShareConfig('custom', value);
    if (hostMode !== 'custom') {
      setHostMode('custom');
    }
  };

  const handleCopyShareLink = async () => {
    if (!resolvedShareUrl) return;
    try {
      await navigator.clipboard.writeText(resolvedShareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore if clipboard permission is unavailable
    }
  };

  return (
    <section
      aria-label="Modalità di visualizzazione, download PDF e condivisione per gli studenti"
      className="no-print bg-slate-100 border-b border-slate-200 py-5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
          {/* Row 1: View Mode Tabs + Direct PDF Downloads */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 uppercase tracking-wide">
                <Share2 className="w-3.5 h-3.5" />
                <span>Condivisione Snella e Materiali PDF</span>
              </div>
              <p className="text-sm text-slate-600">{activeOption.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {VIEW_MODE_OPTIONS.map((option) => {
                  const isActive = mode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeMode(option.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => downloadDispensaPdf()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 transition-colors whitespace-nowrap cursor-pointer min-h-9"
              >
                <FileDown className="w-3.5 h-3.5" />
                Dispensa PDF
              </button>

              <button
                type="button"
                onClick={() => downloadVerificaPdf(false)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 transition-colors whitespace-nowrap cursor-pointer min-h-9"
              >
                <FileDown className="w-3.5 h-3.5" />
                Verifica PDF
              </button>
            </div>
          </div>

          {/* Row 2: Student-Accessible Public URL Builder */}
          <div className="pt-3.5 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 mr-1">
                <Globe className="w-3.5 h-3.5 text-blue-700" />
                Indirizzo di questa app per gli studenti:
              </span>

              {env.publicAppUrl && (
                <button
                  type="button"
                  onClick={() => handleHostModeChange('app')}
                  className={`px-2.5 py-1 rounded-md font-medium border cursor-pointer transition-colors ${
                    hostMode === 'app'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Link pubblico di questa app
                </button>
              )}

              <button
                type="button"
                onClick={() => handleHostModeChange('custom')}
                className={`px-2.5 py-1 rounded-md font-medium border cursor-pointer transition-colors ${
                  hostMode === 'custom'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Altro sito / GitHub Pages
              </button>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-1 lg:max-w-xl justify-end">
              {hostMode === 'custom' ? (
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => handleCustomUrlChange(e.target.value)}
                  placeholder="Incolla qui l'URL pubblico dove hai pubblicato questa app"
                  aria-label="Inserisci URL pubblico dove è pubblicata questa app"
                  className="flex-1 min-w-0 px-3 py-1.5 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              ) : (
                <div
                  title={resolvedShareUrl}
                  className="flex-1 min-w-0 px-3 py-1.5 text-xs font-mono text-slate-600 bg-slate-50 border border-slate-200 rounded-lg truncate"
                >
                  {resolvedShareUrl}
                </div>
              )}

              <button
                type="button"
                onClick={handleCopyShareLink}
                disabled={!resolvedShareUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer min-h-8"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Link copiato
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    Copia link vista
                  </>
                )}
              </button>

              {resolvedShareUrl && (
                <a
                  href={resolvedShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 whitespace-nowrap min-h-8"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Apri
                </a>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            <strong>Suggerimento per la condivisione:</strong> i file{' '}
            <strong>Dispensa PDF</strong> e <strong>Verifica PDF</strong> si scaricano subito e sono apribili da tutti gli studenti su Classroom o Registro Elettronico senza alcun accesso. Per far funzionare il{' '}
            <strong>link pubblico di questa app</strong> anche fuori dal tuo account, verifica di aver attivato la condivisione pubblica in alto su AI Studio (<em>Share → Anyone with the link</em>).
          </p>
        </div>
      </div>
    </section>
  );
};
