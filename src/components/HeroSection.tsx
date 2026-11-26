import React, { useState } from 'react';
import { ArrowDown, Zap } from 'lucide-react';
import heroPowerPlantImg from '../assets/images/hero_power_plant_1795429278631.jpg';

interface HeroSectionProps {
  onStartSimulation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartSimulation }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="inizio" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-4">
              <span>Lezione di Tecnologia</span>
              <span aria-hidden="true">·</span>
              <span>Scuola Secondaria di Primo Grado</span>
              <span aria-hidden="true">·</span>
              <span>Modulo Energia Elettrica</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance] mb-5">
              Dal vapore alla presa di casa: come nasce e viaggia l’energia elettrica
            </h1>

            <p className="text-base text-slate-600 leading-relaxed mb-4 max-w-2xl">
              Ogni volta che premiamo un interruttore in classe o colleghiamo il caricabatterie a casa, si conclude un viaggio tecnologico straordinario che inizia spesso a centinaia di chilometri di distanza.
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-2xl">
              In questo percorso interattivo osserveremo da vicino il funzionamento di una centrale termoelettrica, scopriremo come il vapore genera movimento e corrente, seguiremo gli elettrodotti fino al quadro elettrico domestico e confronteremo fonti tradizionali, rinnovabili e consumi di casa.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartSimulation}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-11 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Zap className="w-4 h-4" />
                Esplora la Centrale Interattiva
              </button>
              <a
                href="#confronto-consumi"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-11"
              >
                Confronta Fonti e Consumi
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative">
              {!imageFailed ? (
                <img
                  src={heroPowerPlantImg}
                  alt="Illustrazione tecnica di una centrale termoelettrica collegata alle linee ad alta tensione e a una città sostenibile"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
                  <Zap className="w-12 h-12 text-blue-700 mb-3" />
                  <p className="text-sm font-semibold text-slate-800">
                    Centrale Termoelettrica e Rete di Distribuzione
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Produzione, trasformazione ad alta tensione e consegna alle abitazioni
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-200">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs font-medium text-slate-500">Temperatura vapore in caldaia</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
              540 °C
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs font-medium text-slate-500">Rotazione turbina / alternatore</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
              3.000 rpm
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs font-medium text-slate-500">Tensione rete di trasmissione</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
              380.000 V
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs font-medium text-slate-500">Presa domestica europea</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
              230 V · 50 Hz
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
