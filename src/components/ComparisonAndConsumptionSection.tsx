import React, { useState } from 'react';
import { Check, Home, Leaf, SunMedium } from 'lucide-react';
import {
  APPLIANCES,
  ENERGY_SOURCES,
  FUTURE_SOLUTIONS,
  INNOVATIVE_COSTS_SAVINGS
} from '../data/lessonContent';
import { HomeExplorerMode } from './HomeExplorerMode';
import futureSmartHomeImg from '../assets/images/future_smart_home_1795429277913.jpg';

type SourceFilter = 'tutte' | 'non-rinnovabile' | 'rinnovabile';
type HomeScenario = 'tradizionale' | 'efficiente' | 'sostenibile';
type HomeViewMode = 'esploratore' | 'scenari';

const ELECTRICITY_PRICE_EUR_PER_KWH = 0.28;
const ITALY_GRID_CO2_KG_PER_KWH = 0.26;

export const ComparisonAndConsumptionSection: React.FC = () => {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('tutte');
  const [homeViewMode, setHomeViewMode] = useState<HomeViewMode>('esploratore');
  const [homeScenario, setHomeScenario] = useState<HomeScenario>('tradizionale');
  const [enabledAppliances, setEnabledAppliances] = useState<Record<string, boolean>>({
    frigorifero: true,
    forno: true,
    lavatrice: true,
    illuminazione: true,
    elettronica: true
  });
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>(FUTURE_SOLUTIONS[0].id);
  const [smartHomeImgError, setSmartHomeImgError] = useState(false);

  const filteredSources = ENERGY_SOURCES.filter((src) =>
    sourceFilter === 'tutte' ? true : src.category === sourceFilter
  );

  const toggleAppliance = (id: string) => {
    setEnabledAppliances((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Calculate household scenario totals
  const rawTotalKwh = APPLIANCES.reduce((sum, item) => {
    if (!enabledAppliances[item.id]) return sum;
    return (
      sum +
      (homeScenario === 'tradizionale' ? item.annualKwhStandard : item.annualKwhEfficient)
    );
  }, 0);

  // In 'sostenibile' scenario, rooftop PV + storage covers ~68% of electricity bought from grid
  const solarSelfConsumptionFactor = homeScenario === 'sostenibile' ? 0.32 : 1;
  const gridKwhPerYear = Math.round(rawTotalKwh * solarSelfConsumptionFactor);
  const annualCostEur = Math.round(gridKwhPerYear * ELECTRICITY_PRICE_EUR_PER_KWH);
  const annualCo2Kg = Math.round(gridKwhPerYear * ITALY_GRID_CO2_KG_PER_KWH);

  const activeSolution =
    FUTURE_SOLUTIONS.find((s) => s.id === selectedSolutionId) ?? FUTURE_SOLUTIONS[0];

  return (
    <section id="confronto-consumi" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* PART A: Detailed Comparison of Power Plants */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2">
                04. Confronto tra Centrali Termoelettriche e Fonti Rinnovabili
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
                Produzione, impatto ambientale, costi, efficienza e integrazione domestica
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Non esiste una fonte perfetta in assoluto: ogni tecnologia ha un proprio rendimento, un costo di impianto e un impatto sull’ambiente. Confrontiamo la centrale termoelettrica con le principali energie rinnovabili.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start">
              {(
                [
                  { id: 'tutte', label: 'Tutte le fonti' },
                  { id: 'non-rinnovabile', label: 'Termoelettriche' },
                  { id: 'rinnovabile', label: 'Rinnovabili' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSourceFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    sourceFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSources.map((src) => {
              const co2Width = Math.max(4, Math.min(100, Math.round((src.co2PerKwh / 820) * 100)));
              const isRenewable = src.category === 'rinnovabile';
              return (
                <article
                  key={src.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-slate-700">
                        {isRenewable ? 'Fonte Rinnovabile' : 'Fonte Non Rinnovabile'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{src.continuity}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-4">{src.name}</h3>

                    {/* Key Quantitative Indicators */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <span className="text-xs text-slate-500 block">Efficienza energetica</span>
                        <span className="text-sm font-mono font-bold tabular-nums text-blue-700">
                          {src.efficiencyLabel}
                        </span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <span className="text-xs text-slate-500 block">Emissioni ciclo di vita</span>
                        <span className="text-sm font-mono font-bold tabular-nums text-slate-900">
                          {src.co2PerKwh} g CO₂/kWh
                        </span>
                        <div className="w-full h-1.5 bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              src.co2PerKwh > 300 ? 'bg-amber-600' : 'bg-emerald-600'
                            }`}
                            style={{ width: `${co2Width}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <dl className="space-y-3 text-sm leading-relaxed">
                      <div>
                        <dt className="font-semibold text-slate-900">Modalità di produzione</dt>
                        <dd className="text-slate-600">{src.productionMode}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Impatto ambientale</dt>
                        <dd className="text-slate-600">{src.environmentalImpact}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Costi di installazione e manutenzione</dt>
                        <dd className="text-slate-600">{src.costsAndMaintenance}</dd>
                      </div>
                      <div className="pt-2 border-t border-slate-200">
                        <dt className="font-semibold text-emerald-900">
                          Integrazione nel sistema elettrico domestico
                        </dt>
                        <dd className="text-slate-700">{src.homeIntegration}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* PART B: Home Consumption Scenarios & Interactive Explorer Mode */}
        <div id="consumi-casa" className="pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mb-2">
                05. I Consumi Elettrici in Una Casa Moderna
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
                Esplora la casa, analizza i consumi in tempo reale e scopri come risparmiare
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Usa la <strong>Modalità Esploratore</strong> per cliccare sugli elettrodomestici nella pianta di casa e osservare il grafico orario, oppure passa al <strong>Riepilogo Scenari</strong> per confrontare l’intera bolletta annua.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start">
              <button
                type="button"
                onClick={() => setHomeViewMode('esploratore')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  homeViewMode === 'esploratore'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Modalità Esploratore
              </button>
              <button
                type="button"
                onClick={() => setHomeViewMode('scenari')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  homeViewMode === 'scenari'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Riepilogo Scenari e Costi
              </button>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
            {homeViewMode === 'esploratore' ? (
              <HomeExplorerMode />
            ) : (
              <div>
            {/* Scenario Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    {
                      id: 'tradizionale',
                      label: '1. Casa Tradizionale (Apparecchi datati)'
                    },
                    {
                      id: 'efficiente',
                      label: '2. Casa Efficiente (LED + Classe A + No Stand-by)'
                    },
                    {
                      id: 'sostenibile',
                      label: '3. Casa Sostenibile (+ Fotovoltaico e Domotica)'
                    }
                  ] as const
                ).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setHomeScenario(sc.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                      homeScenario === sc.id
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              {/* Real-time Household Totals */}
              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="px-3.5 py-2 bg-white rounded-lg border border-slate-200">
                  <span className="text-xs text-slate-500 block">Prelievo rete</span>
                  <span className="text-base font-mono font-bold tabular-nums text-slate-900">
                    {gridKwhPerYear.toLocaleString('it-IT')} kWh/anno
                  </span>
                </div>
                <div className="px-3.5 py-2 bg-white rounded-lg border border-slate-200">
                  <span className="text-xs text-slate-500 block">Spesa stimata</span>
                  <span className="text-base font-mono font-bold tabular-nums text-blue-700">
                    {annualCostEur.toLocaleString('it-IT')} €/anno
                  </span>
                </div>
                <div className="px-3.5 py-2 bg-white rounded-lg border border-slate-200">
                  <span className="text-xs text-slate-500 block">Impronta CO₂</span>
                  <span className="text-base font-mono font-bold tabular-nums text-emerald-700">
                    {annualCo2Kg} kg/anno
                  </span>
                </div>
              </div>
            </div>

            {/* Appliance Table / Cards */}
            <div className="space-y-3">
              {APPLIANCES.map((app) => {
                const active = enabledAppliances[app.id];
                const kwh =
                  homeScenario === 'tradizionale' ? app.annualKwhStandard : app.annualKwhEfficient;
                const cost = Math.round(kwh * solarSelfConsumptionFactor * ELECTRICITY_PRICE_EUR_PER_KWH);
                const maxKwhBar = 700;
                const barWidth = Math.min(100, Math.round((kwh / maxKwhBar) * 100));

                return (
                  <div
                    key={app.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      active
                        ? 'bg-white border-slate-200'
                        : 'bg-slate-100/70 border-slate-200 opacity-60'
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                      <div className="lg:col-span-4 flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleAppliance(app.id)}
                          aria-pressed={active}
                          aria-label={`Attiva o disattiva ${app.name}`}
                          className={`mt-0.5 w-6 h-6 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                            active
                              ? 'bg-blue-700 border-blue-700 text-white'
                              : 'bg-white border-slate-300 text-transparent'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{app.name}</p>
                          <p className="text-xs font-mono text-slate-500 mt-0.5">
                            Potenza istantanea: {app.powerWatts} W
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-mono font-semibold tabular-nums text-slate-900">
                            {active ? `${kwh} kWh/anno` : '0 kWh'}
                          </span>
                          <span className="font-mono text-slate-600 tabular-nums">
                            {active ? `~${cost} €/anno` : '0 €'}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              homeScenario === 'tradizionale' ? 'bg-amber-600' : 'bg-emerald-600'
                            }`}
                            style={{ width: active ? `${barWidth}%` : '0%' }}
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-5 text-xs sm:text-sm text-slate-600">
                        <strong className="text-slate-800">Consiglio pratico: </strong>
                        {app.efficiencyTip}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Costs & Savings Table */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                Investimenti per la sostenibilità domestica: costi e tempi di rientro
              </h3>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">Soluzione</th>
                      <th className="py-3 px-4">Costo indicativo</th>
                      <th className="py-3 px-4">Risparmio annuo</th>
                      <th className="py-3 px-4">Rientro (Payback)</th>
                      <th className="py-3 px-4">Beneficio principale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {INNOVATIVE_COSTS_SAVINGS.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 px-4 font-semibold text-slate-900">{row.solution}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {row.initialCostRange}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums font-semibold text-emerald-700 whitespace-nowrap">
                          {row.annualSavingRange}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {row.paybackYears}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 max-w-xs">
                          {row.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
              </div>
            )}
          </div>
        </div>

        {/* PART C: Future Sustainable Home Solutions */}
        <div className="pt-12 border-t border-slate-200">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase mb-2">
              06. Soluzioni Innovative per il Futuro Elettrico Domestico
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance] mb-3">
              La casa del futuro: da semplice consumatore a protagonista dell’energia pulita
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Le nuove tecnologie stanno trasformando le nostre abitazioni in nodi intelligenti capaci di produrre, conservare e condividere elettricità rinnovabile.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                {!smartHomeImgError ? (
                  <img
                    src={futureSmartHomeImg}
                    alt="Spaccato assonometrico di una casa sostenibile con tegole solari, batteria domestica, pompa di calore e colonnina bidirezionale per auto elettrica"
                    referrerPolicy="no-referrer"
                    onError={() => setSmartHomeImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-emerald-50 to-slate-100">
                    <Home className="w-12 h-12 text-emerald-700 mb-3" />
                    <p className="text-sm font-semibold text-slate-900">
                      Abitazione Sostenibile e Smart Grid
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Fotovoltaico integrato, accumulo domestico e mobilità elettrica bidirezionale
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
                {FUTURE_SOLUTIONS.map((sol) => {
                  const isActive = sol.id === activeSolution.id;
                  return (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => setSelectedSolutionId(sol.id)}
                      className={`p-3 text-left rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold leading-snug">{sol.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 mb-2">
                    <SunMedium className="w-4 h-4" />
                    <span>{activeSolution.subtitle}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {activeSolution.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                    {activeSolution.howItWorks}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-white border border-slate-200 flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Da ricordare per il futuro</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {activeSolution.studentTakeaway}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
