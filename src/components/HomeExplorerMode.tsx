import React, { useEffect, useState } from 'react';
import { Lightbulb, SlidersHorizontal } from 'lucide-react';
import { APPLIANCES, ApplianceItem } from '../data/lessonContent';

const ELECTRICITY_PRICE_EUR_PER_KWH = 0.28;
const ITALY_GRID_CO2_KG_PER_KWH = 0.26;

export const HomeExplorerMode: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('illuminazione');
  const [dailyHoursMap, setDailyHoursMap] = useState<Record<string, number>>(() =>
    APPLIANCES.reduce(
      (acc, app) => ({ ...acc, [app.id]: app.dailyHoursDefault }),
      {} as Record<string, number>
    )
  );
  const [showEfficientComparison, setShowEfficientComparison] = useState<boolean>(true);
  const [activeHour, setActiveHour] = useState<number>(19);

  // Subtle live hour scan so the "real-time" indicator feels alive when user isn't hovering
  const [autoScan, setAutoScan] = useState<boolean>(true);

  useEffect(() => {
    if (!autoScan) return;
    const timer = setInterval(() => {
      setActiveHour((h) => (h + 1) % 24);
    }, 1600);
    return () => clearInterval(timer);
  }, [autoScan]);

  const selectedAppliance: ApplianceItem =
    APPLIANCES.find((a) => a.id === selectedId) ?? APPLIANCES[0];

  const currentHours = dailyHoursMap[selectedAppliance.id] ?? selectedAppliance.dailyHoursDefault;
  const usageMultiplier =
    selectedAppliance.dailyHoursDefault > 0
      ? currentHours / selectedAppliance.dailyHoursDefault
      : 1;

  // Dynamic annual kWh scaled by student's slider
  const estimatedKwhStd = Math.round(selectedAppliance.annualKwhStandard * usageMultiplier);
  const estimatedKwhEff = Math.round(selectedAppliance.annualKwhEfficient * usageMultiplier);
  const estimatedCostStd = Math.round(estimatedKwhStd * ELECTRICITY_PRICE_EUR_PER_KWH);
  const estimatedCostEff = Math.round(estimatedKwhEff * ELECTRICITY_PRICE_EUR_PER_KWH);
  const annualSavingsEur = Math.max(0, estimatedCostStd - estimatedCostEff);
  const annualCo2SavedKg = Math.round((estimatedKwhStd - estimatedKwhEff) * ITALY_GRID_CO2_KG_PER_KWH);

  // Build 24h chart coordinates
  const chartW = 520;
  const chartH = 190;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const maxWattsScale = Math.max(
    selectedAppliance.powerWatts * Math.min(1.5, Math.max(1, usageMultiplier)),
    100
  );

  const hourlyStdWatts = selectedAppliance.hourlyProfile.map((factor) =>
    Math.min(
      selectedAppliance.powerWatts * 1.35,
      Math.round(factor * selectedAppliance.powerWatts * usageMultiplier)
    )
  );
  const hourlyEffWatts = selectedAppliance.hourlyProfile.map((factor) =>
    Math.min(
      selectedAppliance.efficientPowerWatts * 1.35,
      Math.round(factor * selectedAppliance.efficientPowerWatts * usageMultiplier)
    )
  );

  const buildPolyline = (values: number[]) =>
    values
      .map((val, hr) => {
        const x = padL + (hr / 23) * plotW;
        const y = padT + plotH - Math.min(1, val / maxWattsScale) * plotH;
        return `${hr === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  const stdPath = buildPolyline(hourlyStdWatts);
  const effPath = buildPolyline(hourlyEffWatts);
  const stdAreaPath = `${stdPath} L ${padL + plotW} ${padT + plotH} L ${padL} ${padT + plotH} Z`;
  const effAreaPath = `${effPath} L ${padL + plotW} ${padT + plotH} L ${padL} ${padT + plotH} Z`;

  const currentHourX = padL + (activeHour / 23) * plotW;
  const currentStdW = hourlyStdWatts[activeHour] ?? 0;
  const currentEffW = hourlyEffWatts[activeHour] ?? 0;

  return (
    <div className="space-y-6">
      {/* Quick Object Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <p className="text-sm font-medium text-slate-700">
          Seleziona un oggetto direttamente nella pianta della casa o dai pulsanti:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {APPLIANCES.map((app) => {
            const isActive = app.id === selectedId;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setSelectedId(app.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {app.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Left Interactive House Plan + Right Real-time Graph & Specific Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Interactive House Cross-Section */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-semibold text-slate-700">
              ESPLORATORE CASA · PIANTA INTERATTIVA
            </span>
            <span className="text-xs text-slate-500">Stanza attiva: {selectedAppliance.roomName}</span>
          </div>

          <svg
            viewBox="0 0 600 410"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Pianta interattiva della casa con frigorifero, forno, lavatrice, luci e dispositivi elettronici cliccabili"
          >
            {/* Sky & Ground Backdrop */}
            <rect x="0" y="0" width="600" height="410" rx="10" fill="#F8FAFC" />
            <rect x="0" y="366" width="600" height="44" fill="#E2E8F0" />

            {/* Roof */}
            <polygon points="30,120 300,24 570,120" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
            {/* Solar Panels hint on roof */}
            <polygon points="330,44 470,94 452,102 314,52" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="300" y="102" textAnchor="middle" className="fill-slate-200 text-[11px] font-semibold">
              Impianto elettrico domestico (230 V · 50 Hz)
            </text>

            {/* House Outer Walls */}
            <rect x="52" y="120" width="496" height="246" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
            {/* Floor Divider */}
            <line x1="52" y1="242" x2="548" y2="242" stroke="#64748B" strokeWidth="3" />
            {/* Vertical Room Dividers */}
            <line x1="300" y1="120" x2="300" y2="366" stroke="#94A3B8" strokeWidth="2" />

            {/* Room Labels */}
            <text x="70" y="142" className="fill-slate-400 text-[11px] font-semibold uppercase">
              Zona Giorno / Illuminazione
            </text>
            <text x="318" y="142" className="fill-slate-400 text-[11px] font-semibold uppercase">
              Lavanderia / Bagno
            </text>
            <text x="70" y="264" className="fill-slate-400 text-[11px] font-semibold uppercase">
              Soggiorno e Studio
            </text>
            <text x="318" y="264" className="fill-slate-400 text-[11px] font-semibold uppercase">
              Cucina
            </text>

            {/* 1. CLICKABLE: ILLUMINAZIONE / LUCI (Top Left Room) */}
            <g
              onClick={() => setSelectedId('illuminazione')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedId('illuminazione')}
              aria-label="Seleziona Illuminazione domestica"
            >
              <rect
                x="72"
                y="154"
                width="206"
                height="74"
                rx="8"
                fill={selectedId === 'illuminazione' ? '#FEF3C7' : '#F8FAFC'}
                stroke={selectedId === 'illuminazione' ? '#D97706' : '#CBD5E1'}
                strokeWidth={selectedId === 'illuminazione' ? '3' : '1.5'}
              />
              {/* Lamp & Light rays */}
              <line x1="132" y1="154" x2="132" y2="174" stroke="#475569" strokeWidth="2" />
              <circle cx="132" cy="184" r="11" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
              <line x1="112" y1="184" x2="104" y2="184" stroke="#D97706" strokeWidth="2" />
              <line x1="152" y1="184" x2="160" y2="184" stroke="#D97706" strokeWidth="2" />
              <line x1="132" y1="201" x2="132" y2="208" stroke="#D97706" strokeWidth="2" />
              <text x="180" y="184" className="fill-slate-900 text-[13px] font-bold">
                Luci (12 punti)
              </text>
              <text x="180" y="202" className="fill-slate-600 text-[11px] font-mono">
                {selectedId === 'illuminazione' ? '● Selezionato' : '480 W → 96 W LED'}
              </text>
            </g>

            {/* 2. CLICKABLE: LAVATRICE (Top Right Room) */}
            <g
              onClick={() => setSelectedId('lavatrice')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedId('lavatrice')}
              aria-label="Seleziona Lavatrice"
            >
              <rect
                x="320"
                y="154"
                width="208"
                height="74"
                rx="8"
                fill={selectedId === 'lavatrice' ? '#EFF6FF' : '#F8FAFC'}
                stroke={selectedId === 'lavatrice' ? '#2563EB' : '#CBD5E1'}
                strokeWidth={selectedId === 'lavatrice' ? '3' : '1.5'}
              />
              {/* Washing machine icon */}
              <rect x="336" y="166" width="38" height="48" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
              <circle cx="355" cy="193" r="11" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
              <line x1="342" y1="173" x2="352" y2="173" stroke="#475569" strokeWidth="2" />
              <text x="388" y="185" className="fill-slate-900 text-[13px] font-bold">
                Lavatrice
              </text>
              <text x="388" y="203" className="fill-slate-600 text-[11px] font-mono">
                {selectedId === 'lavatrice' ? '● Selezionato' : '1.800 W (picco)'}
              </text>
            </g>

            {/* 3. CLICKABLE: ELETTRONICA E TV (Bottom Left Room) */}
            <g
              onClick={() => setSelectedId('elettronica')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedId('elettronica')}
              aria-label="Seleziona TV, PC e dispositivi elettronici"
            >
              <rect
                x="72"
                y="276"
                width="206"
                height="76"
                rx="8"
                fill={selectedId === 'elettronica' ? '#EEF2FF' : '#F8FAFC'}
                stroke={selectedId === 'elettronica' ? '#4338CA' : '#CBD5E1'}
                strokeWidth={selectedId === 'elettronica' ? '3' : '1.5'}
              />
              {/* TV & Laptop icon */}
              <rect x="86" y="290" width="50" height="32" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="2" />
              <line x1="111" y1="322" x2="111" y2="332" stroke="#475569" strokeWidth="3" />
              <line x1="99" y1="332" x2="123" y2="332" stroke="#475569" strokeWidth="2.5" />
              <circle cx="130" cy="317" r="2.2" fill="#EF4444" />
              <text x="148" y="308" className="fill-slate-900 text-[13px] font-bold">
                TV, PC e Router
              </text>
              <text x="148" y="326" className="fill-slate-600 text-[11px] font-mono">
                {selectedId === 'elettronica' ? '● Selezionato' : '190 W + stand-by'}
              </text>
            </g>

            {/* 4. CLICKABLE: FRIGORIFERO (Bottom Right - Left half) */}
            <g
              onClick={() => setSelectedId('frigorifero')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedId('frigorifero')}
              aria-label="Seleziona Frigorifero"
            >
              <rect
                x="316"
                y="276"
                width="102"
                height="76"
                rx="8"
                fill={selectedId === 'frigorifero' ? '#ECFEFF' : '#F8FAFC'}
                stroke={selectedId === 'frigorifero' ? '#0891B2' : '#CBD5E1'}
                strokeWidth={selectedId === 'frigorifero' ? '3' : '1.5'}
              />
              <rect x="351" y="284" width="32" height="44" rx="4" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2" />
              <line x1="351" y1="312" x2="383" y2="312" stroke="#0E7490" strokeWidth="1.5" />
              <line x1="357" y1="292" x2="357" y2="306" stroke="#0891B2" strokeWidth="2" />
              <text x="367" y="344" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
                Frigorifero
              </text>
            </g>

            {/* 5. CLICKABLE: FORNO ELETTRICO (Bottom Right - Right half) */}
            <g
              onClick={() => setSelectedId('forno')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedId('forno')}
              aria-label="Seleziona Forno elettrico"
            >
              <rect
                x="426"
                y="276"
                width="102"
                height="76"
                rx="8"
                fill={selectedId === 'forno' ? '#FFF7ED' : '#F8FAFC'}
                stroke={selectedId === 'forno' ? '#EA580C' : '#CBD5E1'}
                strokeWidth={selectedId === 'forno' ? '3' : '1.5'}
              />
              <rect x="456" y="286" width="42" height="40" rx="4" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
              <rect x="463" y="297" width="28" height="20" rx="2" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.5" />
              <text x="477" y="344" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
                Forno
              </text>
            </g>
          </svg>
        </div>

        {/* RIGHT: Real-time Consumption Graph + Specific Efficiency Tips */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-5">
          {/* Selected Object Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-blue-700">
                Oggetto analizzato · {selectedAppliance.roomName}
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {selectedAppliance.name}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowEfficientComparison((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                showEfficientComparison
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              {showEfficientComparison ? 'Confronto Alta Efficienza: ON' : 'Mostra Confronto Efficiente'}
            </button>
          </div>

          {/* Real-Time Daily Usage Slider */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-1.5">
              <label
                htmlFor="explorer-hours-slider"
                className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4 text-blue-700" />
                Ore di utilizzo medio giornaliero:
              </label>
              <span className="font-mono text-sm font-bold tabular-nums text-blue-700">
                {currentHours.toFixed(1)} h/giorno
              </span>
            </div>
            <input
              id="explorer-hours-slider"
              type="range"
              min={0.2}
              max={selectedAppliance.maxDailyHours}
              step={0.2}
              value={currentHours}
              onChange={(e) =>
                setDailyHoursMap((prev) => ({
                  ...prev,
                  [selectedAppliance.id]: Number(e.target.value)
                }))
              }
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          {/* Live 24-Hour Consumption Chart */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
              <span className="font-semibold text-slate-800">
                Grafico in tempo reale (profilo 24 ore · Watt istantanei)
              </span>
              <span className="font-mono text-slate-700 tabular-nums">
                Ora {String(activeHour).padStart(2, '0')}:00 →{' '}
                <strong className="text-amber-700">{currentStdW} W</strong>
                {showEfficientComparison && (
                  <>
                    {' / '}
                    <strong className="text-emerald-700">{currentEffW} W</strong>
                  </>
                )}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto cursor-crosshair"
              onMouseLeave={() => setAutoScan(true)}
              onMouseMove={(e) => {
                setAutoScan(false);
                const rect = e.currentTarget.getBoundingClientRect();
                const relX = ((e.clientX - rect.left) / rect.width) * chartW;
                const clamped = Math.max(0, Math.min(1, (relX - padL) / plotW));
                setActiveHour(Math.round(clamped * 23));
              }}
              role="img"
              aria-label={`Grafico del consumo elettrico nelle 24 ore per ${selectedAppliance.name}`}
            >
              {/* Horizontal Grid Lines */}
              {[0, 0.5, 1].map((frac) => {
                const y = padT + plotH - frac * plotH;
                const labelW = Math.round(frac * maxWattsScale);
                return (
                  <g key={frac}>
                    <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                    <text x={padL - 6} y={y + 3} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                      {labelW}W
                    </text>
                  </g>
                );
              })}

              {/* X-axis Hour Ticks */}
              {[0, 6, 12, 18, 23].map((hr) => {
                const x = padL + (hr / 23) * plotW;
                return (
                  <text key={hr} x={x} y={chartH - 6} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                    {String(hr).padStart(2, '0')}h
                  </text>
                );
              })}

              {/* Standard Curve Area & Line */}
              <path d={stdAreaPath} fill="#F59E0B" fillOpacity="0.14" />
              <path d={stdPath} fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />

              {/* Efficient Curve Area & Line */}
              {showEfficientComparison && (
                <>
                  <path d={effAreaPath} fill="#10B981" fillOpacity="0.16" />
                  <path d={effPath} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round" />
                </>
              )}

              {/* Active Hour Vertical Cursor */}
              <line
                x1={currentHourX}
                y1={padT}
                x2={currentHourX}
                y2={padT + plotH}
                stroke="#1D4ED8"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle
                cx={currentHourX}
                cy={padT + plotH - Math.min(1, currentStdW / maxWattsScale) * plotH}
                r="4.5"
                fill="#D97706"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              {showEfficientComparison && (
                <circle
                  cx={currentHourX}
                  cy={padT + plotH - Math.min(1, currentEffW / maxWattsScale) * plotH}
                  r="4.5"
                  fill="#059669"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              )}
            </svg>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-1 bg-amber-600 inline-block rounded" />
                Modello Standard ({estimatedKwhStd} kWh/anno · {estimatedCostStd} €)
              </span>
              {showEfficientComparison && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1 bg-emerald-600 inline-block rounded" />
                  Alta Efficienza ({estimatedKwhEff} kWh/anno · {estimatedCostEff} €)
                </span>
              )}
            </div>
          </div>

          {/* Live Numeric KPI Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs text-slate-500 block">Consumo stimato</span>
              <span className="text-sm sm:text-base font-mono font-bold tabular-nums text-slate-900">
                {estimatedKwhStd} kWh/a
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs text-slate-500 block">Risparmio annuo</span>
              <span className="text-sm sm:text-base font-mono font-bold tabular-nums text-emerald-700">
                -{annualSavingsEur} €/anno
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs text-slate-500 block">CO₂ evitata</span>
              <span className="text-sm sm:text-base font-mono font-bold tabular-nums text-blue-700">
                -{annualCo2SavedKg} kg/anno
              </span>
            </div>
          </div>

          {/* Specific Efficiency Tips for Selected Object */}
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
            <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-2 mb-2.5">
              <Lightbulb className="w-4 h-4 text-emerald-700" />
              Suggerimenti specifici per: {selectedAppliance.shortName}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-950 leading-relaxed">
              {selectedAppliance.detailedTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-700 mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
