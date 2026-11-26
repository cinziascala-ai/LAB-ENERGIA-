import React, { useEffect, useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

type CurrentMode = 'dc' | 'ac' | 'rectifier' | 'inverter';

const MODE_INFO: Record<
  CurrentMode,
  {
    title: string;
    badge: string;
    description: string;
    examples: string;
    conversionExplain: string;
  }
> = {
  dc: {
    title: 'Corrente Continua (CC / DC)',
    badge: 'Flusso costante in un solo verso',
    description:
      'Gli elettroni si muovono sempre nella stessa direzione, dal polo negativo al polo positivo, mantenendo un valore di tensione costante nel tempo (linea piatta sul grafico).',
    examples: 'Pile, batterie ricaricabili, smartphone, computer portatili, pannelli fotovoltaici.',
    conversionExplain:
      'Ideale per alimentare circuiti elettronici delicati e per essere immagazzinata nelle batterie chimiche.'
  },
  ac: {
    title: 'Corrente Alternata (CA / AC)',
    badge: 'Oscillazione periodica (50 Hz in Europa)',
    description:
      'Gli elettroni non viaggiano in un’unica direzione, ma oscillano avanti e indietro lungo il filo invertendo il verso 50 volte al secondo (frequenza di 50 Hertz), disegnando un’onda sinusoidale.',
    examples: 'Prese di casa (230 V), alternatori delle centrali elettriche, grandi elettrodomestici e rete nazionale.',
    conversionExplain:
      'Si usa nelle centrali e nelle reti di distribuzione perché permette ai trasformatori di alzare e abbassare facilmente la tensione.'
  },
  rectifier: {
    title: 'Raddrizzatore: da CA a CC (AC → DC)',
    badge: 'Conversione negli alimentatori e caricabatterie',
    description:
      'Quando colleghiamo il telefono o il computer alla presa a muro (CA 230 V), l’alimentatore contiene un raddrizzatore: un ponte di diodi che fa passare gli elettroni in una sola direzione e un condensatore elettronico che livella l’onda fino a renderla continua (es. 5 V o 19 V).',
    examples: 'Caricabatterie di smartphone, alimentatori di PC, TV LED e console.',
    conversionExplain:
      'Senza raddrizzatore, i microchip elettronici si danneggerebbero all’istante ricevendo tensione alternata.'
  },
  inverter: {
    title: 'Inverter: da CC a CA (DC → AC)',
    badge: 'Conversione per pannelli solari e batterie',
    description:
      'I pannelli fotovoltaici sul tetto e le batterie domestiche producono corrente continua (CC). L’inverter è una apparecchiatura elettronica che "commuta" velocemente la corrente continua ricreando un’onda alternata perfetta a 230 V e 50 Hz.',
    examples: 'Impianti fotovoltaici domestici, sistemi di accumulo, gruppi di continuità (UPS).',
    conversionExplain:
      'Permette di usare l’energia del sole direttamente nelle prese di casa o di immettere l’energia avanzata nella rete pubblica.'
  }
};

export const CurrentComparisonSection: React.FC = () => {
  const [mode, setMode] = useState<CurrentMode>('ac');
  const [frequency, setFrequency] = useState<number>(2); // visual cycles in oscilloscope
  const [tick, setTick] = useState<number>(0);

  useEffect(() => {
    let raf: number;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setTick((prev) => (prev + dt * 2.2) % (Math.PI * 200));
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const info = MODE_INFO[mode];

  // Build SVG waveform path
  const width = 560;
  const height = 180;
  const midY = height / 2;
  const amp = 62;

  const buildWavePath = () => {
    const pts: string[] = [];
    for (let x = 0; x <= width; x += 6) {
      const t = (x / width) * Math.PI * 2 * frequency - tick * 1.4;
      let y = midY;

      if (mode === 'dc') {
        y = midY - amp * 0.72;
      } else if (mode === 'ac') {
        y = midY - Math.sin(t) * amp;
      } else if (mode === 'rectifier') {
        // First half shows AC input, second half after diode bridge shows smoothed DC output
        if (x < width * 0.44) {
          y = midY - Math.sin(t) * amp;
        } else if (x < width * 0.56) {
          y = midY - Math.abs(Math.sin(t)) * amp * 0.78;
        } else {
          y = midY - amp * 0.72 + Math.sin(t * 2) * 3;
        }
      } else if (mode === 'inverter') {
        // First half shows steady DC input, second half after inverter shows generated AC sine
        if (x < width * 0.44) {
          y = midY - amp * 0.72;
        } else if (x < width * 0.56) {
          // stepped PWM transition
          const sq = Math.sin(t) >= 0 ? 1 : -1;
          y = midY - sq * amp * 0.65;
        } else {
          y = midY - Math.sin(t) * amp;
        }
      }
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // Animated electrons inside conductor wire
  const electronCount = 10;
  const electronPositions = Array.from({ length: electronCount }, (_, i) => {
    const base = (i + 0.5) / electronCount;
    if (mode === 'dc') {
      return ((base + tick * 0.08) % 1) * 520 + 20;
    }
    if (mode === 'ac') {
      const shift = Math.sin(tick * 2.2) * 0.045;
      return (base + shift) * 520 + 20;
    }
    if (mode === 'rectifier') {
      // Left side oscillates, right side moves forward steadily
      if (base < 0.45) {
        const shift = Math.sin(tick * 2.2) * 0.035;
        return (base + shift) * 520 + 20;
      }
      const rightPhase = ((base - 0.5 + tick * 0.07) % 0.5) + 0.5;
      return rightPhase * 520 + 20;
    }
    // inverter: left moves steadily, right oscillates
    if (base < 0.45) {
      const leftPhase = (base + tick * 0.07) % 0.45;
      return leftPhase * 520 + 20;
    }
    const shift = Math.sin(tick * 2.2) * 0.035;
    return (base + shift) * 520 + 20;
  });

  return (
    <section id="corrente" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2">
            03. Corrente Continua, Alternata e Conversione
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
            Due modi di viaggiare per gli elettroni: CC, CA e dispositivi di conversione
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Osservate l’oscilloscopio didattico qui sotto. Potete confrontare il comportamento della tensione nel tempo e il movimento reale degli elettroni dentro il filo, oltre ai due dispositivi che convertono un tipo di corrente nell’altro.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-200/70 rounded-xl mb-6">
          {(
            [
              { id: 'dc', label: 'Corrente Continua (CC)' },
              { id: 'ac', label: 'Corrente Alternata (CA)' },
              { id: 'rectifier', label: 'Raddrizzatore (CA → CC)' },
              { id: 'inverter', label: 'Inverter (CC → CA)' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap truncate ${
                mode === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Live Oscilloscope + Electron Wire */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-mono font-semibold text-slate-700">
                  OSCILLOSCOPIO DIDATTICO · TENSIONE V(t)
                </span>
                <span className="text-xs text-slate-500">{info.badge}</span>
              </div>

              <div className="bg-slate-900 rounded-lg p-3 sm:p-4 border border-slate-800">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Grafico della tensione per ${info.title}`}
                >
                  {/* Grid lines */}
                  <line x1="0" y1={midY} x2={width} y2={midY} stroke="#334155" strokeDasharray="4 4" />
                  <line x1="0" y1={midY - amp * 0.72} x2={width} y2={midY - amp * 0.72} stroke="#1E293B" />
                  <line x1="0" y1={midY + amp * 0.72} x2={width} y2={midY + amp * 0.72} stroke="#1E293B" />

                  {(mode === 'rectifier' || mode === 'inverter') && (
                    <>
                      <rect
                        x={width * 0.44}
                        y="12"
                        width={width * 0.12}
                        height={height - 24}
                        rx="6"
                        fill="#1E293B"
                        stroke="#475569"
                      />
                      <text
                        x={width * 0.5}
                        y="26"
                        textAnchor="middle"
                        className="fill-slate-300 text-[10px] font-mono"
                      >
                        {mode === 'rectifier' ? 'DIODI' : 'INVERTER'}
                      </text>
                    </>
                  )}

                  {/* Voltage axis labels */}
                  <text x="8" y="20" className="fill-slate-400 text-[10px] font-mono">
                    +V
                  </text>
                  <text x="8" y={midY - 6} className="fill-slate-400 text-[10px] font-mono">
                    0 V
                  </text>
                  <text x="8" y={height - 10} className="fill-slate-400 text-[10px] font-mono">
                    -V
                  </text>

                  {/* Waveform */}
                  <path
                    d={buildWavePath()}
                    fill="none"
                    stroke={mode === 'dc' ? '#10B981' : '#38BDF8'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Electron Drift Wire */}
              <div className="mt-4">
                <p className="text-xs font-medium text-slate-600 mb-1.5">
                  Movimento degli elettroni nel filo conduttore di rame:
                </p>
                <svg viewBox="0 0 560 46" className="w-full h-11 bg-slate-100 rounded-lg border border-slate-200">
                  <rect x="12" y="13" width="536" height="20" rx="10" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.5" />
                  {electronPositions.map((cx, idx) => (
                    <g key={idx} transform={`translate(${cx}, 23)`}>
                      <circle r="6" fill="#1D4ED8" />
                      <text y="3" textAnchor="middle" className="fill-white text-[9px] font-bold">
                        -
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Interactive Wave Frequency Control */}
            {mode !== 'dc' && (
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label htmlFor="wave-freq" className="font-semibold text-slate-700">
                    Scala temporale (cicli visibili dell’onda):
                  </label>
                  <span className="font-mono font-bold text-blue-700 tabular-nums">
                    {frequency} cicli (rete reale: 50 Hz)
                  </span>
                </div>
                <input
                  id="wave-freq"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Right: Teacher Explanation */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-blue-700 mb-2">
                <ArrowRightLeft className="w-4 h-4" />
                <span>Scheda Tecnica</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{info.title}</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                {info.description}
              </p>

              <div className="space-y-4">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-800 mb-1">
                    Dove la incontriamo ogni giorno?
                  </p>
                  <p className="text-sm text-slate-600">{info.examples}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-xs font-semibold text-blue-950 mb-1">
                    Perché è importante saperlo?
                  </p>
                  <p className="text-sm text-blue-900">{info.conversionExplain}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Simbolo CC / DC</span>
                <span className="font-mono font-semibold text-slate-900">━━━ (linea continua)</span>
              </div>
              <div>
                <span className="text-slate-500 block">Simbolo CA / AC</span>
                <span className="font-mono font-semibold text-slate-900">∿ (sinusoide)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
