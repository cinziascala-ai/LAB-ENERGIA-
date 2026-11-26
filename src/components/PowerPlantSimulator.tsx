import React, { useEffect, useState } from 'react';
import { Flame, Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { PLANT_COMPONENTS, PlantComponentId } from '../data/lessonContent';

interface PowerPlantSimulatorProps {
  externalTriggerCount: number;
}

type FuelType = 'metano' | 'carbone' | 'biomasse';

const FUEL_LABELS: Record<FuelType, string> = {
  metano: 'Gas Metano',
  carbone: 'Carbone',
  biomasse: 'Biomasse'
};

const COMPONENT_ORDER: PlantComponentId[] = [
  'combustibile',
  'caldaia',
  'turbina',
  'condensatore',
  'alternatore',
  'trasformatore',
  'tralicci'
];

export const PowerPlantSimulator: React.FC<PowerPlantSimulatorProps> = ({
  externalTriggerCount
}) => {
  const [selectedId, setSelectedId] = useState<PlantComponentId>('caldaia');
  const [fuelType, setFuelType] = useState<FuelType>('metano');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [steamPower, setSteamPower] = useState<number>(75); // 0 to 100%
  const [angle, setAngle] = useState<number>(0);
  const [phase, setPhase] = useState<number>(0);

  useEffect(() => {
    if (externalTriggerCount > 0) {
      setIsRunning(true);
      setSteamPower((prev) => (prev < 40 ? 75 : prev));
    }
  }, [externalTriggerCount]);

  useEffect(() => {
    if (!isRunning || steamPower === 0) return;

    let animFrame: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const speedFactor = steamPower / 100;
      setAngle((prev) => (prev + dt * 260 * speedFactor) % 360);
      setPhase((prev) => (prev + dt * 1.4 * speedFactor) % 1);
      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame);
  }, [isRunning, steamPower]);

  const activeComponent = PLANT_COMPONENTS[selectedId];

  const boilerTemp = Math.round(100 + (steamPower / 100) * 440); // 100°C to 540°C
  const turbineRpm = isRunning ? Math.round((steamPower / 100) * 3000) : 0;
  const condenserWaterTemp = Math.round(24 + (steamPower / 100) * 14); // 24°C to 38°C
  const powerMw = isRunning ? Math.round((steamPower / 100) * 420) : 0;
  const outputKv = isRunning && steamPower > 5 ? 380 : 0;

  const getMetricValue = (id: PlantComponentId) => {
    switch (id) {
      case 'combustibile':
        return `${steamPower}% (${FUEL_LABELS[fuelType]})`;
      case 'caldaia':
        return `${boilerTemp} °C`;
      case 'turbina':
        return `${turbineRpm.toLocaleString('it-IT')} rpm`;
      case 'condensatore':
        return `${condenserWaterTemp} °C`;
      case 'alternatore':
        return `${powerMw} MW`;
      case 'trasformatore':
        return `${outputKv} kV`;
      case 'tralicci':
        return `${outputKv} kV`;
    }
  };

  const handleReset = () => {
    setSteamPower(75);
    setFuelType('metano');
    setIsRunning(true);
    setSelectedId('caldaia');
  };

  const particleOffsets = [0, 0.25, 0.5, 0.75];

  return (
    <section id="centrale" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2">
            01. Modello Interattivo della Centrale Termoelettrica
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
            Come funziona una centrale termoelettrica: dal combustibile ai tralicci
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Cliccate su ciascun elemento dello schema per seguire il ciclo completo dell’acqua-vapore e osservare tutte le trasformazioni di energia dal combustibile fino ai tralicci dell’alta tensione.
          </p>
        </div>

        {/* TOP ZONE: Full-Width High-Legibility Interactive Schematic */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
              <span className="font-mono font-semibold text-slate-900">
                {isRunning && steamPower > 0 ? '● CICLO ATTIVO' : '■ IMPIANTO IN PAUSA'}
              </span>
              <span aria-hidden="true">·</span>
              <span>Clicca sui componenti nello schema per esplorarli</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer min-h-9 whitespace-nowrap"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pausa
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Avvia
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer min-h-9 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ripristina
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 1180 540"
              className="w-full h-auto min-w-[820px] select-none"
              role="img"
              aria-label="Schema interattivo della centrale termoelettrica completo di combustibile, caldaia, turbina, condensatore, alternatore, trasformatore, tralicci e forme di energia"
            >
              <defs>
                <linearGradient id="boilerHeat" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#EA580C" stopOpacity={0.22 + (steamPower / 100) * 0.4} />
                  <stop offset="65%" stopColor="#F59E0B" stopOpacity={0.14 + (steamPower / 100) * 0.22} />
                  <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient id="condenserCold" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="100%" stopColor="#BAE6FD" />
                </linearGradient>
                <marker
                  id="arrowAmber"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
                </marker>
                <marker
                  id="arrowBlue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
                </marker>
                <marker
                  id="arrowIndigo"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
                </marker>
                <marker
                  id="arrowEmerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                </marker>
              </defs>

              {/* Background Canvas */}
              <rect x="0" y="0" width="1180" height="540" rx="14" fill="#F8FAFC" />

              {/* ============================================================
                  FLOW PIPES & CONNECTIONS (drawn cleanly behind component labels)
                 ============================================================ */}

              {/* 0 -> 1: Fuel Feed Pipe (Combustibile -> Caldaia) */}
              <path
                d="M 142 252 L 222 252"
                fill="none"
                stroke="#FED7AA"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 142 252 L 216 252"
                fill="none"
                stroke="#B45309"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                markerEnd="url(#arrowAmber)"
              />
              <text x="182" y="226" textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">
                En. Chimica
              </text>
              {isRunning &&
                steamPower > 0 &&
                particleOffsets.map((offset, idx) => {
                  const p = (phase + offset) % 1;
                  const cx = 146 + p * 66;
                  return (
                    <circle
                      key={`fuel-${idx}`}
                      cx={cx}
                      cy={252}
                      r="4.5"
                      fill={
                        fuelType === 'carbone'
                          ? '#334155'
                          : fuelType === 'biomasse'
                            ? '#15803D'
                            : '#D97706'
                      }
                    />
                  );
                })}

              {/* 1 -> 2: Superheated Steam Pipe (Caldaia -> Turbina) */}
              <path
                d="M 326 124 L 326 62 L 502 62 L 502 142"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 326 124 L 326 62 L 502 62 L 502 136"
                fill="none"
                stroke="#D97706"
                strokeWidth="3"
                strokeDasharray="8 6"
                markerEnd="url(#arrowAmber)"
              />
              <text x="414" y="28" textAnchor="middle" className="fill-amber-900 text-[12px] font-bold">
                Energia Termica
              </text>
              <text x="414" y="45" textAnchor="middle" className="fill-amber-700 text-[11px] font-medium">
                Vapore surriscaldato ({boilerTemp}°C)
              </text>

              {isRunning &&
                steamPower > 0 &&
                particleOffsets.map((offset, idx) => {
                  const p = (phase + offset) % 1;
                  let cx = 326;
                  let cy = 124;
                  if (p < 0.22) {
                    cx = 326;
                    cy = 124 - (p / 0.22) * 62;
                  } else if (p < 0.72) {
                    cx = 326 + ((p - 0.22) / 0.5) * 176;
                    cy = 62;
                  } else {
                    cx = 502;
                    cy = 62 + ((p - 0.72) / 0.28) * 76;
                  }
                  return (
                    <circle
                      key={`steam-${idx}`}
                      cx={cx}
                      cy={cy}
                      r={4.5 + (steamPower / 100) * 2}
                      fill="#EA580C"
                      opacity="0.9"
                    />
                  );
                })}

              {/* 2 -> 3: Exhaust Steam Pipe (Turbina -> Condensatore) */}
              <path
                d="M 526 262 L 526 332"
                fill="none"
                stroke="#E0F2FE"
                strokeWidth="20"
              />
              <path
                d="M 526 262 L 526 326"
                fill="none"
                stroke="#0284C7"
                strokeWidth="3"
                strokeDasharray="6 4"
                markerEnd="url(#arrowBlue)"
              />
              <text x="546" y="294" className="fill-sky-900 text-[11px] font-semibold">
                Vapore esausto
              </text>
              <text x="546" y="310" className="fill-sky-700 text-[10.5px]">
                (calore residuo)
              </text>

              {/* 3 -> 1: Condensed Water Return Loop (Condensatore -> Caldaia) */}
              <path
                d="M 434 388 L 244 388 L 244 306"
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="16"
                strokeLinejoin="round"
              />
              <path
                d="M 434 388 L 244 388 L 244 312"
                fill="none"
                stroke="#0284C7"
                strokeWidth="3"
                markerEnd="url(#arrowBlue)"
              />
              {/* Return Pump */}
              <circle cx="338" cy="388" r="15" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
              <text x="338" y="392" textAnchor="middle" className="fill-sky-800 text-[11px] font-bold">
                P
              </text>
              <text x="338" y="422" textAnchor="middle" className="fill-sky-900 text-[11px] font-semibold">
                Acqua condensata (ciclo chiuso)
              </text>

              {isRunning &&
                steamPower > 0 &&
                particleOffsets.map((offset, idx) => {
                  const p = (phase + offset) % 1;
                  let cx = 434;
                  let cy = 388;
                  if (p < 0.65) {
                    cx = 434 - (p / 0.65) * 190;
                    cy = 388;
                  } else {
                    cx = 244;
                    cy = 388 - ((p - 0.65) / 0.35) * 76;
                  }
                  return (
                    <circle
                      key={`water-${idx}`}
                      cx={cx}
                      cy={cy}
                      r="4.5"
                      fill="#0284C7"
                      opacity="0.9"
                    />
                  );
                })}

              {/* 2 -> 4: Mechanical Shaft (Turbina -> Alternatore) */}
              <rect x="596" y="198" width="84" height="14" fill="#475569" rx="2" />
              <text x="638" y="172" textAnchor="middle" className="fill-blue-800 text-[11.5px] font-bold">
                En. Meccanica
              </text>
              <text x="638" y="188" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
                Albero rotante
              </text>

              {/* 4 -> 5: Electrical Cable 20 kV (Alternatore -> Trasformatore) */}
              <path
                d="M 792 205 L 862 205"
                fill="none"
                stroke="#2563EB"
                strokeWidth="4.5"
                markerEnd="url(#arrowIndigo)"
              />
              <text x="827" y="176" textAnchor="middle" className="fill-indigo-800 text-[11.5px] font-bold">
                En. Elettrica
              </text>
              <text x="827" y="192" textAnchor="middle" className="fill-blue-700 text-[11px] font-mono font-semibold">
                20 kV
              </text>

              {/* 5 -> 6: High Voltage Overhead Lines 380 kV (Trasformatore -> Tralicci) */}
              <path
                d="M 976 184 Q 1012 198 1046 170"
                fill="none"
                stroke="#059669"
                strokeWidth="3"
              />
              <path
                d="M 976 212 Q 1012 226 1046 192"
                fill="none"
                stroke="#059669"
                strokeWidth="3"
              />
              <text x="1010" y="150" textAnchor="middle" className="fill-emerald-800 text-[11.5px] font-bold">
                En. Elettrica
              </text>
              <text x="1010" y="166" textAnchor="middle" className="fill-emerald-700 text-[11px] font-mono font-bold">
                380 kV
              </text>

              {isRunning &&
                steamPower > 5 &&
                [0, 0.5].map((offset, idx) => {
                  const p = (phase + offset) % 1;
                  const cx = 976 + p * 70;
                  const cy = 184 + (p * (170 - 184)) + Math.sin(p * Math.PI) * 10;
                  return <circle key={`hv-${idx}`} cx={cx} cy={cy} r="4.5" fill="#10B981" />;
                })}

              {/* ============================================================
                  INTERACTIVE CLICKABLE COMPONENTS
                 ============================================================ */}

              {/* 0. COMBUSTIBILE */}
              <g
                onClick={() => setSelectedId('combustibile')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('combustibile')}
                aria-label="Seleziona Combustibile"
              >
                <rect
                  x="18"
                  y="150"
                  width="124"
                  height="156"
                  rx="10"
                  fill="#FFFBEB"
                  stroke={selectedId === 'combustibile' ? '#D97706' : '#CBD5E1'}
                  strokeWidth={selectedId === 'combustibile' ? '3.5' : '2'}
                />
                <text x="80" y="172" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
                  0. COMBUSTIBILE
                </text>
                <rect
                  x="34"
                  y="186"
                  width="92"
                  height="64"
                  rx="6"
                  fill="#FDE68A"
                  stroke="#D97706"
                  strokeWidth="1.5"
                />
                <text x="80" y="214" textAnchor="middle" className="fill-amber-950 text-[12px] font-bold">
                  {FUEL_LABELS[fuelType]}
                </text>
                <text x="80" y="234" textAnchor="middle" className="fill-amber-800 text-[11px] font-mono font-semibold">
                  Portata: {steamPower}%
                </text>
                <text x="80" y="286" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
                  Energia Chimica
                </text>
              </g>

              {/* 1. CALDAIA */}
              <g
                onClick={() => setSelectedId('caldaia')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('caldaia')}
                aria-label="Seleziona Caldaia"
              >
                <rect
                  x="222"
                  y="124"
                  width="154"
                  height="182"
                  rx="10"
                  fill="url(#boilerHeat)"
                  stroke={selectedId === 'caldaia' ? '#D97706' : '#CBD5E1'}
                  strokeWidth={selectedId === 'caldaia' ? '3.5' : '2'}
                />
                <text x="299" y="148" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
                  1. CALDAIA
                </text>
                {/* Water tubes inside boiler */}
                <path
                  d="M 248 248 L 248 166 L 278 166 L 278 232 L 308 232 L 308 166 L 338 166 L 338 124"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Burner flame */}
                <path
                  d="M 272 288 Q 288 250 299 278 Q 312 242 326 288 Z"
                  fill="#EA580C"
                  opacity={isRunning && steamPower > 0 ? 0.55 + (steamPower / 100) * 0.45 : 0.2}
                />
                <text x="330" y="328" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
                  Chimica → Termica
                </text>
              </g>

              {/* 2. TURBINA */}
              <g
                onClick={() => setSelectedId('turbina')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('turbina')}
                aria-label="Seleziona Turbina a vapore"
              >
                <text x="545" y="128" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
                  2. TURBINA
                </text>
                <polygon
                  points="456,154 596,138 596,272 456,256"
                  fill="#FFFFFF"
                  stroke={selectedId === 'turbina' ? '#2563EB' : '#94A3B8'}
                  strokeWidth={selectedId === 'turbina' ? '3.5' : '2'}
                />
                {/* Rotating Turbine Wheel */}
                <g transform={`translate(526, 205) rotate(${angle})`}>
                  <circle cx="0" cy="0" r="36" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <line
                      key={deg}
                      x1="0"
                      y1="0"
                      x2={Math.cos((deg * Math.PI) / 180) * 33}
                      y2={Math.sin((deg * Math.PI) / 180) * 33}
                      stroke="#1D4ED8"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  ))}
                  <circle cx="0" cy="0" r="8" fill="#1E3A8A" />
                </g>
                <text x="446" y="290" textAnchor="middle" className="fill-blue-700 text-[11px] font-bold">
                  Termica → Meccanica
                </text>
              </g>

              {/* 3. CONDENSATORE */}
              <g
                onClick={() => setSelectedId('condensatore')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('condensatore')}
                aria-label="Seleziona Condensatore"
              >
                <rect
                  x="434"
                  y="332"
                  width="184"
                  height="110"
                  rx="10"
                  fill="url(#condenserCold)"
                  stroke={selectedId === 'condensatore' ? '#0284C7' : '#94A3B8'}
                  strokeWidth={selectedId === 'condensatore' ? '3.5' : '2'}
                />
                <text x="526" y="354" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
                  3. CONDENSATORE
                </text>
                {/* Cooling coil inside condenser */}
                <path
                  d="M 454 370 L 598 370 L 598 390 L 454 390 L 454 410 L 598 410"
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="526" y="431" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold">
                  Scambio termico → Acqua liquida
                </text>
              </g>

              {/* 4. ALTERNATORE */}
              <g
                onClick={() => setSelectedId('alternatore')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('alternatore')}
                aria-label="Seleziona Alternatore"
              >
                <text x="736" y="132" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
                  4. ALTERNATORE
                </text>
                <rect
                  x="680"
                  y="146"
                  width="112"
                  height="118"
                  rx="12"
                  fill="#FFFFFF"
                  stroke={selectedId === 'alternatore' ? '#4338CA' : '#94A3B8'}
                  strokeWidth={selectedId === 'alternatore' ? '3.5' : '2'}
                />
                <circle
                  cx="736"
                  cy="205"
                  r="34"
                  fill="#EEF2FF"
                  stroke="#B45309"
                  strokeWidth="4"
                  strokeDasharray="6 3"
                />
                <g transform={`translate(736, 205) rotate(${angle})`}>
                  <rect x="-22" y="-7" width="22" height="14" fill="#DC2626" rx="2" />
                  <rect x="0" y="-7" width="22" height="14" fill="#2563EB" rx="2" />
                  <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
                </g>
                <text x="736" y="284" textAnchor="middle" className="fill-indigo-700 text-[11px] font-bold">
                  Meccanica → Elettrica
                </text>
              </g>

              {/* 5. TRASFORMATORE */}
              <g
                onClick={() => setSelectedId('trasformatore')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('trasformatore')}
                aria-label="Seleziona Trasformatore"
              >
                <text x="920" y="132" textAnchor="middle" className="fill-slate-900 text-[12.5px] font-bold">
                  5. TRASFORMATORE
                </text>
                <rect
                  x="864"
                  y="146"
                  width="112"
                  height="118"
                  rx="10"
                  fill="#FFFFFF"
                  stroke={selectedId === 'trasformatore' ? '#059669' : '#94A3B8'}
                  strokeWidth={selectedId === 'trasformatore' ? '3.5' : '2'}
                />
                <rect x="898" y="172" width="44" height="66" fill="none" stroke="#64748B" strokeWidth="5" rx="3" />
                <path
                  d="M 886 182 C 894 182, 894 192, 886 192 C 894 192, 894 202, 886 202 C 894 202, 894 212, 886 212 C 894 212, 894 222, 886 222"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3"
                />
                <path
                  d="M 954 176 C 945 176, 945 184, 954 184 C 945 184, 945 192, 954 192 C 945 192, 945 200, 954 200 C 945 200, 945 208, 954 208 C 945 208, 945 216, 954 216 C 945 216, 945 224, 954 224 C 945 224, 945 232, 954 232"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="3"
                />
                <text x="920" y="284" textAnchor="middle" className="fill-emerald-700 text-[11px] font-bold">
                  Eleva tensione (380 kV)
                </text>
              </g>

              {/* 6. TRALICCI ALTA TENSIONE */}
              <g
                onClick={() => setSelectedId('tralicci')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId('tralicci')}
                aria-label="Seleziona Tralicci dell'Alta Tensione"
              >
                <text x="1102" y="132" textAnchor="middle" className="fill-slate-900 text-[12.5px] font-bold">
                  6. TRALICCI
                </text>
                <rect
                  x="1044"
                  y="146"
                  width="116"
                  height="136"
                  rx="10"
                  fill="#F0FDF4"
                  stroke={selectedId === 'tralicci' ? '#059669' : '#CBD5E1'}
                  strokeWidth={selectedId === 'tralicci' ? '3.5' : '1.5'}
                />
                {/* Tower 1 */}
                <g stroke="#334155" strokeWidth="2" fill="none">
                  <path d="M 1072 158 L 1060 264 M 1072 158 L 1084 264" />
                  <path d="M 1054 176 L 1090 176 M 1052 196 L 1092 196" strokeWidth="2.5" />
                  <path d="M 1066 216 L 1078 216 M 1063 238 L 1081 238 M 1060 264 L 1084 264" />
                  <path d="M 1066 216 L 1081 238 M 1078 216 L 1063 238" strokeWidth="1.2" />
                </g>
                {/* Connecting cables between Tower 1 and Tower 2 */}
                <path d="M 1090 176 Q 1110 184 1126 178" fill="none" stroke="#059669" strokeWidth="2" />
                <path d="M 1092 196 Q 1110 204 1126 196" fill="none" stroke="#059669" strokeWidth="2" />
                {/* Tower 2 */}
                <g stroke="#475569" strokeWidth="1.6" fill="none">
                  <path d="M 1136 164 L 1128 258 M 1136 164 L 1144 258" />
                  <path d="M 1122 178 L 1150 178 M 1122 196 L 1150 196" strokeWidth="2" />
                  <path d="M 1131 218 L 1141 218 M 1129 238 L 1143 238" />
                </g>
                <text x="1102" y="302" textAnchor="middle" className="fill-emerald-800 text-[11px] font-bold">
                  Trasporto in rete
                </text>
              </g>

              {/* ============================================================
                  BOTTOM ENERGY TRANSFORMATION CHAIN (4 clean non-overlapping blocks)
                 ============================================================ */}
              <g transform="translate(18, 458)">
                <rect x="0" y="0" width="1142" height="66" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />

                <rect x="14" y="11" width="250" height="44" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
                <text x="139" y="29" textAnchor="middle" className="fill-amber-900 text-[11.5px] font-bold">
                  1. Energia Chimica
                </text>
                <text x="139" y="45" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
                  Combustibile (Metano / Carbone)
                </text>

                <text x="282" y="37" textAnchor="middle" className="fill-slate-500 text-[14px] font-bold">
                  →
                </text>

                <rect x="300" y="11" width="250" height="44" rx="8" fill="#FFF7ED" stroke="#FED7AA" />
                <text x="425" y="29" textAnchor="middle" className="fill-orange-800 text-[11.5px] font-bold">
                  2. Energia Termica
                </text>
                <text x="425" y="45" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
                  Caldaia &amp; Vapore ({boilerTemp}°C)
                </text>

                <text x="568" y="37" textAnchor="middle" className="fill-slate-500 text-[14px] font-bold">
                  →
                </text>

                <rect x="586" y="11" width="250" height="44" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
                <text x="711" y="29" textAnchor="middle" className="fill-blue-800 text-[11.5px] font-bold">
                  3. Energia Meccanica
                </text>
                <text x="711" y="45" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
                  Turbina &amp; Albero ({turbineRpm.toLocaleString('it-IT')} rpm)
                </text>

                <text x="854" y="37" textAnchor="middle" className="fill-slate-500 text-[14px] font-bold">
                  →
                </text>

                <rect x="872" y="11" width="256" height="44" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
                <text x="1000" y="29" textAnchor="middle" className="fill-emerald-800 text-[11.5px] font-bold">
                  4. Energia Elettrica
                </text>
                <text x="1000" y="45" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
                  Alternatore → Trasformatore → Tralicci
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* BOTTOM ZONE: Controls (Left 5 cols) + Component Concept Deck (Right 7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls & Live Telemetry Card */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-3">
                Comandi della Centrale
              </h3>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold text-slate-700">
                  Combustibile in ingresso:
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(
                    [
                      { id: 'metano', label: 'Gas Metano' },
                      { id: 'carbone', label: 'Carbone' },
                      { id: 'biomasse', label: 'Biomasse' }
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFuelType(f.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        fuelType === f.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label
                    htmlFor="steam-power-slider"
                    className="text-sm font-semibold text-slate-800 flex items-center gap-2"
                  >
                    <Flame className="w-4 h-4 text-amber-600" />
                    Portata combustibile e pressione:
                  </label>
                  <span className="font-mono text-sm font-bold tabular-nums text-blue-700">
                    {steamPower}%
                  </span>
                </div>
                <input
                  id="steam-power-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={steamPower}
                  onChange={(e) => setSteamPower(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0% (Spenta)</span>
                  <span>50% (Carico medio)</span>
                  <span>100% (Piena potenza)</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-xs text-slate-500">Temperatura vapore</p>
                <p className="text-base font-mono font-bold tabular-nums text-slate-900">
                  {boilerTemp} °C
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-xs text-slate-500">Velocità turbina</p>
                <p className="text-base font-mono font-bold tabular-nums text-slate-900">
                  {turbineRpm.toLocaleString('it-IT')} rpm
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-xs text-slate-500">Potenza alternatore</p>
                <p className="text-base font-mono font-bold tabular-nums text-blue-700">
                  {powerMw} MW
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-xs text-slate-500">Tensione sui tralicci</p>
                <p className="text-base font-mono font-bold tabular-nums text-emerald-700">
                  {outputKv} kV
                </p>
              </div>
            </div>
          </div>

          {/* Concept & Component Detail Deck */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-lg mb-6">
              {COMPONENT_ORDER.map((id) => {
                const comp = PLANT_COMPONENTS[id];
                const isActive = selectedId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedId(id)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={comp.name}
                  >
                    {comp.order}. {comp.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Elemento {activeComponent.order} del ciclo
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  {activeComponent.name}
                </h3>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-slate-500">{activeComponent.keyMetricLabel}</p>
                <p className="text-base sm:text-lg font-bold font-mono tabular-nums text-blue-700">
                  {getMetricValue(activeComponent.id)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs font-medium text-slate-500">Energia in ingresso</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                  {activeComponent.energyIn}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs font-medium text-slate-500">Energia in uscita</p>
                <p className="text-xs sm:text-sm font-semibold text-blue-800 mt-0.5">
                  {activeComponent.energyOut}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              {activeComponent.summary}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              {activeComponent.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-blue-700 mt-1 shrink-0">
                    0{index + 1}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {activeComponent.steamMotionFocus && (
              <div className="mt-5 p-4 rounded-lg bg-blue-50 border border-blue-200">
                <h4 className="text-sm font-bold text-blue-950 flex items-center gap-2 mb-2.5">
                  <Wind className="w-4 h-4 text-blue-700" />
                  {activeComponent.steamMotionFocus.title}
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-blue-900">
                  {activeComponent.steamMotionFocus.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
