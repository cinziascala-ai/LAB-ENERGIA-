import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { GRID_STAGES } from '../data/lessonContent';

type SafetyScenario = 'normale' | 'dispersione' | 'cortocircuito';

export const GridAndSafetySection: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [highVoltageTransport, setHighVoltageTransport] = useState<boolean>(true);
  const [safetyScenario, setSafetyScenario] = useState<SafetyScenario>('normale');

  const activeStage = GRID_STAGES[activeStageIndex];

  // Simplified educational Joule loss model for transporting 100 MW over 150 km
  // At 380 kV -> low current -> ~2.5% heat loss
  // At 20 kV -> 19x higher current -> massive heat loss (capped visually for clarity)
  const transportCurrentLabel = highVoltageTransport ? '263 A' : '5.000 A';
  const heatLossPercent = highVoltageTransport ? '2,4%' : '84% (cavi fusi!)';

  return (
    <section id="rete-sicurezza" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2">
            02. Trasporto, Utilizzo Domestico e Sicurezza
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
            Dalla centrale alle nostre case: il viaggio sulla rete e la protezione in casa
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            L’energia elettrica non può essere immagazzinata facilmente in grandi quantità sulla rete: viene prodotta e consegnata nell’istante stesso in cui la richiediamo. Vediamo come attraversa il Paese in sicurezza fino alle prese di casa.
          </p>
        </div>

        {/* 5-Stage Interactive Journey */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-6">
            {GRID_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white border-blue-600 shadow-sm'
                      : 'bg-slate-100/70 border-slate-200 hover:bg-white'
                  }`}
                >
                  <p className="text-xs font-mono font-semibold text-blue-700">
                    Tappa {stage.stepNumber}
                  </p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5 truncate">
                    {stage.title}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-slate-500 mt-1">
                    {stage.voltage}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-slate-200 rounded-lg p-5 sm:p-6">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                <span>{activeStage.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-blue-700">
                  {activeStage.voltage}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {activeStage.stepNumber}. {activeStage.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                {activeStage.description}
              </p>
              <p className="text-sm text-slate-800 font-medium">
                Funzione chiave: <span className="font-normal text-slate-600">{activeStage.role}</span>
              </p>
            </div>

            {/* Interactive Joule Effect Proof Box */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-slate-800 mb-2">
                Esperimento: Perché alzare la tensione a 380 kV?
              </p>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                Per l’effetto Joule, il calore disperso nei cavi cresce con il quadrato della corrente. Confrontate il trasporto di 100 MW scegliendo la tensione:
              </p>
              <div className="flex gap-1.5 p-1 bg-slate-200/70 rounded-lg mb-3">
                <button
                  type="button"
                  onClick={() => setHighVoltageTransport(true)}
                  className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    highVoltageTransport
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Alta Tensione (380 kV)
                </button>
                <button
                  type="button"
                  onClick={() => setHighVoltageTransport(false)}
                  className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    !highVoltageTransport
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Media Tensione (20 kV)
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 bg-white rounded border border-slate-200">
                  <span className="text-slate-500 block">Corrente nei cavi</span>
                  <span className="font-mono font-bold tabular-nums text-slate-900 text-sm">
                    {transportCurrentLabel}
                  </span>
                </div>
                <div className="p-2.5 bg-white rounded border border-slate-200">
                  <span className="text-slate-500 block">Energia persa in calore</span>
                  <span
                    className={`font-mono font-bold tabular-nums text-sm ${
                      highVoltageTransport ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {heatLossPercent}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Home Protection Simulator + Efficiency Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                  Simulatore di Sicurezza: Il Quadro Elettrico di Casa
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Scegliete una situazione per capire come intervengono salvavita, magnetotermico e messa a terra.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              <button
                type="button"
                onClick={() => setSafetyScenario('normale')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  safetyScenario === 'normale'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Uso Normale
              </button>
              <button
                type="button"
                onClick={() => setSafetyScenario('dispersione')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  safetyScenario === 'dispersione'
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Test Dispersione (Salvavita)
              </button>
              <button
                type="button"
                onClick={() => setSafetyScenario('cortocircuito')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  safetyScenario === 'cortocircuito'
                    ? 'bg-red-700 text-white border-red-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Test Sovraccarico / Cortocircuito
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div
                  className={`p-3 rounded-lg border ${
                    safetyScenario === 'dispersione'
                      ? 'bg-amber-50 border-amber-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-800">
                    1. Differenziale (Salvavita)
                  </p>
                  <p className="text-xs font-mono mt-1 font-semibold">
                    {safetyScenario === 'dispersione' ? (
                      <span className="text-amber-800">▲ SCATTATO (OFF)</span>
                    ) : (
                      <span className="text-emerald-700">● ATTIVO (ON)</span>
                    )}
                  </p>
                </div>

                <div
                  className={`p-3 rounded-lg border ${
                    safetyScenario === 'cortocircuito'
                      ? 'bg-red-50 border-red-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-800">
                    2. Magnetotermico
                  </p>
                  <p className="text-xs font-mono mt-1 font-semibold">
                    {safetyScenario === 'cortocircuito' ? (
                      <span className="text-red-800">▲ SCATTATO (OFF)</span>
                    ) : (
                      <span className="text-emerald-700">● ATTIVO (ON)</span>
                    )}
                  </p>
                </div>

                <div className="p-3 rounded-lg border bg-slate-50 border-slate-200">
                  <p className="text-xs font-semibold text-slate-800">
                    3. Messa a Terra (Giallo/Verde)
                  </p>
                  <p className="text-xs font-mono mt-1 font-semibold text-slate-700">
                    {safetyScenario === 'dispersione'
                      ? '● SCARICA A TERRA'
                      : '● COLLEGATA'}
                  </p>
                </div>
              </div>

              {safetyScenario === 'normale' && (
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Circuito sicuro:</strong> la corrente che entra dal filo di fase è identica a quella che esce dal neutro. Tutti gli elettrodomestici funzionano regolarmente a 230 V e la messa a terra vigila in silenzio.
                  </p>
                </div>
              )}

              {safetyScenario === 'dispersione' && (
                <div className="flex items-start gap-3 text-sm text-amber-950">
                  <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Protezione delle persone:</strong> un filo scoperto tocca la carcassa metallica della lavatrice. La messa a terra devia subito la corrente nel terreno e il <strong>salvavita (interruttore differenziale)</strong> rileva la differenza di corrente aprendo l’impianto in meno di 30 millisecondi!
                  </p>
                </div>
              )}

              {safetyScenario === 'cortocircuito' && (
                <div className="flex items-start gap-3 text-sm text-red-950">
                  <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Protezione dell’impianto dagli incendi:</strong> accendendo troppi apparecchi insieme (es. forno + asciugacapelli + lavatrice) o in caso di cortocircuito, i fili si surriscaldano. Il <strong>magnetotermico</strong> stacca la corrente prima che l’isolante possa fondersi.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Plant & Grid Safety + Energy Efficiency */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-blue-700" />
                Sicurezza in Centrale ed Efficienza Energetica
              </h3>
              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <li>
                  <strong className="text-slate-900">Sicurezza negli impianti:</strong> in centrale valvole di sfogo controllano automaticamente la pressione in caldaia, mentre sui tralicci gli isolatori e le distanze di sicurezza proteggono da scariche ad alta tensione.
                </li>
                <li>
                  <strong className="text-slate-900">Cogenerazione in centrale:</strong> nelle centrali moderne il calore residuo del vapore non viene sprecato nell’ambiente, ma usato per il <em>teleriscaldamento</em> di case, scuole e ospedali vicini, portando l’efficienza globale oltre l’80%.
                </li>
                <li>
                  <strong className="text-slate-900">Regole d’oro a casa:</strong> mai toccare spine o interruttori con mani bagnate, non tirare mai il cavo per staccare una spina, e non collegare troppe multiprese ("ciabatte") in cascata.
                </li>
              </ul>
            </div>

            <div className="mt-5 p-3.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600">
              <strong className="text-slate-900 block mb-1">Come utilizziamo l’elettricità in casa?</strong>
              La corrente a 230 V alimenta quattro effetti principali: <strong>luce</strong> (LED), <strong>calore</strong> (forno, piastra, scaldabagno), <strong>movimento</strong> (motori di lavatrice e frigorifero) ed <strong>elettronica</strong> (computer e smartphone, dopo essere stata convertita in corrente continua).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
