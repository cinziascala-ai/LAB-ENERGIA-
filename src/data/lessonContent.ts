export type PlantComponentId =
  | 'combustibile'
  | 'caldaia'
  | 'turbina'
  | 'condensatore'
  | 'alternatore'
  | 'trasformatore'
  | 'tralicci';

export interface PlantComponentInfo {
  id: PlantComponentId;
  order: string;
  name: string;
  shortLabel: string;
  energyIn: string;
  energyOut: string;
  energyTransformation: string;
  summary: string;
  details: string[];
  steamMotionFocus?: {
    title: string;
    steps: string[];
  };
  keyMetricLabel: string;
  accentColor: 'amber' | 'blue' | 'cyan' | 'indigo' | 'emerald';
}

export const PLANT_COMPONENTS: Record<PlantComponentId, PlantComponentInfo> = {
  combustibile: {
    id: 'combustibile',
    order: '00',
    name: 'Il Combustibile (Alimentazione)',
    shortLabel: 'Combustibile',
    energyIn: 'Energia Chimica (immagazzinata)',
    energyOut: 'Energia Chimica verso il bruciatore',
    energyTransformation: 'Energia chimica pronta per la combustione in caldaia',
    summary:
      'Ogni centrale termoelettrica parte da una fonte primaria che contiene energia chimica: gas naturale (metano), carbone, olio combustibile oppure biomasse solide o gassose.',
    details: [
      'Il combustibile viene dosato attraverso condotte o nastri trasportatori fino ai bruciatori della caldaia in base alla richiesta di elettricità della rete.',
      'Reagendo con l’ossigeno dell’aria nella camera di combustione, i legami chimici del combustibile liberano grandi quantità di calore.',
      'Regolando il flusso del combustibile con il cursore qui a lato si controlla direttamente l’intera potenza prodotta dalla centrale.'
    ],
    keyMetricLabel: 'Flusso combustibile',
    accentColor: 'amber'
  },
  caldaia: {
    id: 'caldaia',
    order: '01',
    name: 'La Caldaia (Generatore di Vapore)',
    shortLabel: 'Caldaia',
    energyIn: 'Energia Chimica (combustibile)',
    energyOut: 'Energia Termica (vapore surriscaldato)',
    energyTransformation: 'Energia chimica del combustibile → Energia termica',
    summary:
      'È il grande "cuore termico" della centrale. Qui il combustibile brucia nella camera di combustione per scaldare acqua purissima che scorre dentro fitti fasci di tubi.',
    details: [
      'Il calore intenso della fiamma porta l’acqua ben oltre i 100 °C perché si trova in un circuito chiuso ad altissima pressione: si trasforma così in vapore surriscaldato (fino a circa 540 °C).',
      'I gas caldi prodotti dalla combustione vengono filtrati prima di uscire dal camino, mentre tutto il calore viene trasferito con cura ai tubi dell’acqua.',
      'Più combustibile bruciamo nella caldaia, maggiore è la pressione del vapore inviato verso il cuore meccanico della centrale.'
    ],
    keyMetricLabel: 'Temperatura vapore',
    accentColor: 'amber'
  },
  turbina: {
    id: 'turbina',
    order: '02',
    name: 'La Turbina a Vapore',
    shortLabel: 'Turbina',
    energyIn: 'Energia Termica e di Pressione (vapore)',
    energyOut: 'Energia Meccanica (albero rotante)',
    energyTransformation: 'Energia termica e di pressione → Energia meccanica di rotazione',
    summary:
      'È una grande girante dotata di centinaia di palette curve fissate su un albero centrale. Il vapore ad alta pressione attraversa ugelli speciali che ne aumentano enormemente la velocità, spingendo con forza le palette.',
    details: [
      'Proprio come il vento fa girare le pale di un mulino, il getto di vapore colpisce le palette inclinate della turbina e mette in rapida rotazione l’intero albero (fino a 3.000 giri al minuto in Europa).',
      'La turbina ha più stadi, con palette sempre più grandi: man mano che il vapore si espande e cede energia per spingere le pale, la sua pressione e la sua temperatura diminuiscono.',
      'L’albero della turbina è collegato direttamente all’alternatore, trasferendo il movimento rotatorio senza interruzioni.'
    ],
    steamMotionFocus: {
      title: 'Come fa il vapore a produrre movimento?',
      steps: [
        '1. Pressione accumulata: nella caldaia il vapore è compresso ad alta pressione come una molla pronta a scattare.',
        '2. Accelerazione negli ugelli: passando attraverso strettoie chiamate ugelli, il vapore si espande trasformando la pressione in un getto velocissimo (energia cinetica).',
        '3. Spinta sulle palette curve: il getto ad alta velocità colpisce le palette inclinate della turbina e devia la propria traiettoria, esercitando una spinta costante.',
        '4. Rotazione continua: migliaia di spinte simultanee fanno ruotare l’albero motore in modo fluido e potentissimo.'
      ]
    },
    keyMetricLabel: 'Velocità rotazione',
    accentColor: 'blue'
  },
  condensatore: {
    id: 'condensatore',
    order: '03',
    name: 'Il Condensatore',
    shortLabel: 'Condensatore',
    energyIn: 'Energia Termica residua (vapore esausto)',
    energyOut: 'Acqua liquida fredda (ciclo chiuso)',
    energyTransformation: 'Raffreddamento del vapore → Recupero acqua liquida (ciclo chiuso)',
    summary:
      'Dopo aver ceduto la propria energia nella turbina, il vapore esausto scende nel condensatore: una camera attraversata da migliaia di tubicini in cui scorre acqua fredda (proveniente da un fiume, dal mare o da torri di raffreddamento).',
    details: [
      'A contatto con le pareti fredde dei tubi, il vapore perde calore e condensa, cioè torna allo stato liquido.',
      'Questo passaggio è fondamentale per due motivi: permette di recuperare l’acqua purissima e riutilizzarla nella caldaia senza sprecarla, e crea una depressione all’uscita della turbina che aiuta ad "aspirare" il vapore aumentando il rendimento.',
      'Una pompa spinge infine l’acqua condensata di nuovo verso la caldaia, completando il ciclo chiuso del vapore.'
    ],
    keyMetricLabel: 'Temperatura acqua di ritorno',
    accentColor: 'cyan'
  },
  alternatore: {
    id: 'alternatore',
    order: '04',
    name: 'L’Alternatore',
    shortLabel: 'Alternatore',
    energyIn: 'Energia Meccanica (albero in rotazione)',
    energyOut: 'Energia Elettrica (CA · 20 kV)',
    energyTransformation: 'Energia meccanica di rotazione → Energia elettrica (CA)',
    summary:
      'È la macchina che sfrutta il principio dell’induzione elettromagnetica scoperto da Michael Faraday: trasforma il movimento meccanico ricevuto dalla turbina in corrente elettrica alternata.',
    details: [
      'È composto da due parti principali: il rotore (un potente elettromagnete che gira insieme all’albero della turbina) e lo statore (la parte esterna fissa, formata da grandi avvolgimenti di filo di rame).',
      'Mentre il rotore gira velocemente, il suo campo magnetico varia continuamente davanti alle bobine di rame dello statore, mettendo in movimento gli elettroni lungo i fili.',
      'Poiché i poli nord e sud del rotore si alternano ad ogni mezzo giro, la corrente elettrica prodotta cambia verso regolarmente: nasce così la corrente alternata (CA) alla frequenza di 50 Hz.'
    ],
    keyMetricLabel: 'Potenza elettrica generata',
    accentColor: 'indigo'
  },
  trasformatore: {
    id: 'trasformatore',
    order: '05',
    name: 'Il Trasformatore Elevatore',
    shortLabel: 'Trasformatore',
    energyIn: 'Energia Elettrica (20 kV)',
    energyOut: 'Energia Elettrica ad Alta Tensione (380 kV)',
    energyTransformation: 'Energia elettrica a media tensione (20 kV) → Altissima tensione (380 kV)',
    summary:
      'All’uscita dell’alternatore la tensione elettrica è intorno ai 15.000–20.000 Volt, ancora troppo bassa per viaggiare per centinaia di chilometri senza disperdere energia sotto forma di calore.',
    details: [
      'Il trasformatore è costituito da due avvolgimenti di rame (primario e secondario) avvolti attorno a un nucleo di ferro. Funziona solo con la corrente alternata, sfruttando il campo magnetico variabile.',
      'Aumentando il numero di spire nell’avvolgimento secondario, il trasformatore eleva la tensione fino a 380.000 Volt (380 kV), riducendo in proporzione l’intensità della corrente.',
      'Meno intensità di corrente significa molto meno surriscaldamento dei cavi (effetto Joule): così l’elettricità attraversa l’intero Paese arrivando efficientemente alle cabine di città.'
    ],
    keyMetricLabel: 'Tensione in uscita',
    accentColor: 'emerald'
  },
  tralicci: {
    id: 'tralicci',
    order: '06',
    name: 'I Tralicci dell’Alta Tensione',
    shortLabel: 'Tralicci',
    energyIn: 'Energia Elettrica (380 kV)',
    energyOut: 'Trasporto verso città e cabine primarie',
    energyTransformation: 'Energia elettrica ad altissima tensione trasportata sulla rete nazionale',
    summary:
      'I tralicci sostengono le linee elettriche aeree ad altissima tensione (380 kV o 220 kV) che collegano le centrali di produzione alle cabine di trasformazione vicine ai centri abitati e alle industrie.',
    details: [
      'Le grandi torri metalliche a traliccio mantengono i cavi conduttori ben sollevati dal suolo per garantire la massima sicurezza.',
      'Tra la struttura in acciaio del traliccio e i cavi in tensione sono interposti lunghi isolatori in vetro o ceramica a dischi per impedire alla corrente di scaricarsi a terra.',
      'Su questi cavi viaggia l’energia elettrica generata dall’alternatore ed elevata dal trasformatore, pronta per essere poi abbassata fino ai 230 V delle nostre case.'
    ],
    keyMetricLabel: 'Tensione sulla linea',
    accentColor: 'emerald'
  }
};

export interface GridStage {
  id: string;
  stepNumber: string;
  title: string;
  voltage: string;
  location: string;
  description: string;
  role: string;
}

export const GRID_STAGES: GridStage[] = [
  {
    id: 'centrale',
    stepNumber: '01',
    title: 'Produzione ed Elevazione',
    voltage: '20 kV → 380 kV',
    location: 'Centrale elettrica',
    description:
      'L’alternatore genera corrente a circa 20.000 Volt. Il trasformatore elevatore la porta a 380.000 Volt per preparare il viaggio sulle lunghe distanze.',
    role: 'Ridurre l’intensità di corrente per limitare le perdite di calore nei cavi.'
  },
  {
    id: 'trasmissione',
    stepNumber: '02',
    title: 'Rete di Trasmissione (Alta Tensione)',
    voltage: '380 kV / 220 kV',
    location: 'Tralicci e grandi elettrodotti',
    description:
      'L’energia viaggia attraverso cavi in alluminio e acciaio sostenuti da alti tralicci metallici, dotati di isolatori in vetro o ceramica per evitare scariche verso terra.',
    role: 'Trasportare enormi quantità di energia elettrica per centinaia di chilometri.'
  },
  {
    id: 'cabina-primaria',
    stepNumber: '03',
    title: 'Cabina Primaria e Media Tensione',
    voltage: '380 kV → 20 kV',
    location: 'Periferia di città e zone industriali',
    description:
      'Un primo trasformatore abbassatore riduce la tensione a valori intermedi (15–20 kV) adatti alle grandi fabbriche, agli ospedali e alla distribuzione urbana.',
    role: 'Smistare l’energia verso i singoli quartieri e le aree produttive.'
  },
  {
    id: 'cabina-secondaria',
    stepNumber: '04',
    title: 'Cabina Secondaria (Bassa Tensione)',
    voltage: '20 kV → 230 V / 400 V',
    location: 'Cabine di quartiere',
    description:
      'I trasformatori di quartiere portano la corrente al valore sicuro e standardizzato per gli edifici: 230 Volt per le abitazioni domestiche (400 V per uso trifase).',
    role: 'Adattare la tensione agli elettrodomestici di uso quotidiano.'
  },
  {
    id: 'casa',
    stepNumber: '05',
    title: 'Contatore, Quadro e Utilizzo in Casa',
    voltage: '230 V · 50 Hz',
    location: 'Abitazione domestica',
    description:
      'La corrente entra nel contatore (che misura i kWh consumati) e poi nel quadro elettrico con salvavita e interruttori. Da lì alimenta lampade (luce), forni e piastre (calore), motori di lavatrici e frigoriferi (movimento) e dispositivi elettronici.',
    role: 'Fornire energia pronta e protetta in ogni presa della nostra casa.'
  }
];

export interface EnergySourceComparison {
  id: string;
  name: string;
  category: 'non-rinnovabile' | 'rinnovabile';
  co2PerKwh: number;
  efficiencyLabel: string;
  efficiencyPercent: number;
  continuity: string;
  productionMode: string;
  environmentalImpact: string;
  costsAndMaintenance: string;
  homeIntegration: string;
}

export const ENERGY_SOURCES: EnergySourceComparison[] = [
  {
    id: 'termoelettrica-carbone',
    name: 'Termoelettrica a Carbone / Olio',
    category: 'non-rinnovabile',
    co2PerKwh: 820,
    efficiencyLabel: '35% – 42%',
    efficiencyPercent: 39,
    continuity: 'Costante e programmabile 24/7',
    productionMode:
      'Combustione di carbone o derivati del petrolio in caldaia per produrre vapore ad alta pressione, che aziona turbina e alternatore.',
    environmentalImpact:
      'Impatto molto elevato: grandi emissioni di CO₂ (effetto serra), ossidi di zolfo e azoto (piogge acide), polveri sottili ed estrazione invasiva.',
    costsAndMaintenance:
      'Costi iniziali medio-alti; manutenzione continua di caldaie e filtri fumi; costo costante e variabile per l’acquisto del combustibile.',
    homeIntegration:
      'Fornisce energia di base alla rete nazionale, ma è in progressiva dismissione in Europa per essere sostituita da fonti pulite.'
  },
  {
    id: 'termoelettrica-gas',
    name: 'Termoelettrica a Gas (Ciclo Combinato)',
    category: 'non-rinnovabile',
    co2PerKwh: 490,
    efficiencyLabel: '55% – 60%',
    efficiencyPercent: 58,
    continuity: 'Costante e rapida',
    productionMode:
      'Una turbina a gas brucia metano producendo elettricità, e i fumi caldi residui scaldano una caldaia a vapore per una seconda turbina (ciclo combinato).',
    environmentalImpact:
      'Emette circa il 40% di CO₂ in meno rispetto al carbone e quasi zero polveri sottili, ma resta una fonte fossile che genera gas serra.',
    costsAndMaintenance:
      'Costi di costruzione contenuti e avvio rapido; manutenzione regolare delle turbine; forte dipendenza dal prezzo del gas naturale.',
    homeIntegration:
      'Oggi funge da “ponte” flessibile: entra in funzione di sera o senza vento per mantenere stabile la tensione a 230 V nelle nostre case.'
  },
  {
    id: 'solare',
    name: 'Solare Fotovoltaica',
    category: 'rinnovabile',
    co2PerKwh: 45,
    efficiencyLabel: '20% – 23%',
    efficiencyPercent: 22,
    continuity: 'Intermittente (solo diurna)',
    productionMode:
      'Effetto fotovoltaico: le celle al silicio trasformano direttamente i fotoni della luce solare in corrente continua (CC), senza turbine né parti mobili.',
    environmentalImpact:
      'Zero emissioni durante il funzionamento; impatto contenuto legato alla produzione e al riciclo dei pannelli e all’occupazione del suolo nei grandi impianti a terra.',
    costsAndMaintenance:
      'Costi di installazione calati drasticamente negli ultimi 10 anni (accessibili alle famiglie); manutenzione quasi nulla (pulizia pannelli e controllo inverter).',
    homeIntegration:
      'Integrazione diretta sui tetti o balconi: tramite inverter alimenta subito gli elettrodomestici di giorno e ricarica batterie domestiche per la sera.'
  },
  {
    id: 'eolica',
    name: 'Eolica (Terrestre e Offshore)',
    category: 'rinnovabile',
    co2PerKwh: 11,
    efficiencyLabel: '40% – 48%',
    efficiencyPercent: 45,
    continuity: 'Variabile (dipende dal vento)',
    productionMode:
      'L’energia cinetica del vento fa ruotare grandi pale aerodinamiche collegate tramite un moltiplicatore di giri a un alternatore nella navicella.',
    environmentalImpact:
      'Emissioni di CO₂ tra le più basse in assoluto; richiede attenzione per l’impatto visivo sul paesaggio, leggero rumore locale e tutela dell’avifauna.',
    costsAndMaintenance:
      'Investimento iniziale medio-alto (soprattutto in mare aperto/offshore); manutenzione programmata di pale, ingranaggi e cuscinetti; carburante gratuito (vento).',
    homeIntegration:
      'Produce grande quantità di elettricità immessa in rete (specie di notte o d’inverno, completando il solare) e può alimentare reti locali e colonnine auto.'
  },
  {
    id: 'idroelettrica',
    name: 'Idroelettrica (a Bacino / Fluviale)',
    category: 'rinnovabile',
    co2PerKwh: 24,
    efficiencyLabel: '85% – 90%',
    efficiencyPercent: 88,
    continuity: 'Programmabile (con diga)',
    productionMode:
      'L’acqua accumulata in un bacino in quota scende lungo condotte forzate e colpisce le pale di una turbina idraulica collegata all’alternatore.',
    environmentalImpact:
      'Zero emissioni dirette in esercizio; la costruzione di grandi dighe modifica il corso naturale dei fiumi, gli ecosistemi acquatici e il paesaggio vallivo.',
    costsAndMaintenance:
      'Costi iniziali molto elevati per dighe e gallerie, ma vita utile lunghissima (oltre 60–80 anni) e costi operativi e di manutenzione molto bassi.',
    homeIntegration:
      'Grazie agli impianti di pompaggio funziona da batteria nazionale: accumula l’eccesso di sole/vento diurno riportando l’acqua a monte e rilasciandola quando le case chiedono più energia.'
  },
  {
    id: 'geotermica',
    name: 'Geotermica',
    category: 'rinnovabile',
    co2PerKwh: 38,
    efficiencyLabel: '12% – 20% (termico→elettrico)',
    efficiencyPercent: 18,
    continuity: 'Costante 24/7',
    productionMode:
      'Sfrutta il calore naturale delle profondità terrestri: il vapore endogeno estratto dal sottosuolo alimenta direttamente la turbina e l’alternatore.',
    environmentalImpact:
      'Rinnovabile e continua senza combustibili; possibile emissione locale di odori solfurei e alterazione delle falde se i fluidi non vengono reiniettati.',
    costsAndMaintenance:
      'Costi elevati per trivellazioni profonde e tubazioni resistenti alla corrosione; manutenzione specialistica ma produzione costante tutto l’anno.',
    homeIntegration:
      'Oltre all’elettricità in rete, alimenta il teleriscaldamento urbano di interi quartieri e ispira le sonde geotermiche domestiche per pompe di calore.'
  }
];

export interface ApplianceItem {
  id: string;
  name: string;
  shortName: string;
  roomName: string;
  powerWatts: number;
  efficientPowerWatts: number;
  dailyHoursDefault: number;
  maxDailyHours: number;
  annualKwhStandard: number;
  annualKwhEfficient: number;
  efficiencyTip: string;
  detailedTips: string[];
  hourlyProfile: number[]; // 24 values (0..23h) relative load factor 0..1
  category: 'continuo' | 'termico' | 'motore' | 'luce' | 'elettronica';
}

export const APPLIANCES: ApplianceItem[] = [
  {
    id: 'frigorifero',
    name: 'Frigorifero combinato (24h)',
    shortName: 'Frigorifero',
    roomName: 'Cucina',
    powerWatts: 150,
    efficientPowerWatts: 65,
    dailyHoursDefault: 8,
    maxDailyHours: 14,
    annualKwhStandard: 440,
    annualKwhEfficient: 185,
    efficiencyTip: 'Scegliere classe energetica A/B, non appoggiarlo a fonti di calore e sbrinare regolarmente.',
    detailedTips: [
      'Imposta il frigorifero a +4 °C e il congelatore a -18 °C: ogni grado in meno aumenta i consumi di circa il 6%.',
      'Non inserire cibi ancora caldi e non lasciare lo sportello aperto a lungo per evitare che il compressore lavori di più.',
      'Mantieni pulite le serpentine sul retro e verifica che le guarnizioni della porta chiudano perfettamente.'
    ],
    hourlyProfile: [
      0.35, 0.3, 0.3, 0.3, 0.3, 0.35, 0.45, 0.55, 0.45, 0.4, 0.4, 0.5,
      0.65, 0.6, 0.45, 0.4, 0.4, 0.45, 0.55, 0.7, 0.65, 0.5, 0.4, 0.35
    ],
    category: 'continuo'
  },
  {
    id: 'forno',
    name: 'Forno elettrico',
    shortName: 'Forno',
    roomName: 'Cucina',
    powerWatts: 2200,
    efficientPowerWatts: 1500,
    dailyHoursDefault: 0.6,
    maxDailyHours: 2.5,
    annualKwhStandard: 480,
    annualKwhEfficient: 290,
    efficiencyTip: 'Preferire la modalità ventilata (cuoce a temperature più basse) e spegnere 10 minuti prima sfruttando il calore residuo.',
    detailedTips: [
      'Usa la funzione ventilata anziché statica: distribuisce l’aria calda in modo uniforme e riduce tempi e temperatura di 20 °C.',
      'Evita di aprire lo sportello durante la cottura: ogni apertura fa perdere fino al 20% del calore accumulato.',
      'Spegni il forno 10 minuti prima del termine e sfrutta il calore residuo per completare la cottura.'
    ],
    hourlyProfile: [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.25,
      0.85, 0.4, 0, 0, 0, 0.15, 0.45, 1.0, 0.75, 0.1, 0, 0
    ],
    category: 'termico'
  },
  {
    id: 'lavatrice',
    name: 'Lavatrice (4–5 cicli/sett.)',
    shortName: 'Lavatrice',
    roomName: 'Bagno / Lavanderia',
    powerWatts: 1800,
    efficientPowerWatts: 950,
    dailyHoursDefault: 0.7,
    maxDailyHours: 3,
    annualKwhStandard: 320,
    annualKwhEfficient: 150,
    efficiencyTip: 'Usare programmi Eco a 30–40 °C a pieno carico: l’80% dell’energia serve solo a scaldare l’acqua.',
    detailedTips: [
      'Lava a 30 °C o 40 °C invece di 60–90 °C: la maggior parte dell’elettricità serve per la resistenza che scalda l’acqua.',
      'Avvia sempre a pieno carico oppure attiva la funzione mezzo carico se disponibile.',
      'Pulisci periodicamente il filtro e programma il lavaggio nelle ore centrali di sole se hai pannelli fotovoltaici.'
    ],
    hourlyProfile: [
      0, 0, 0, 0, 0, 0, 0, 0.2, 0.75, 0.9, 0.5, 0.2,
      0.1, 0.2, 0.6, 0.85, 0.45, 0.2, 0.3, 0.2, 0.1, 0, 0, 0
    ],
    category: 'motore'
  },
  {
    id: 'illuminazione',
    name: 'Illuminazione domestica (12 punti luce)',
    shortName: 'Luci',
    roomName: 'Tutta la casa',
    powerWatts: 480,
    efficientPowerWatts: 96,
    dailyHoursDefault: 4,
    maxDailyHours: 10,
    annualKwhStandard: 700,
    annualKwhEfficient: 130,
    efficiencyTip: 'Sostituire vecchie lampade alogene/incandescenti con lampade LED riduce il consumo di illuminazione fino all’80%.',
    detailedTips: [
      'Una lampadina LED da 8 W produce la stessa luce di una vecchia lampada a incandescenza da 60 W e dura oltre 15 volte di più.',
      'Sfrutta la luce naturale tenendo libere finestre e scrivanie durante le ore diurne.',
      'Installa sensori di presenza o temporizzatori in corridoi, scale e garage per evitare luci dimenticate accese.'
    ],
    hourlyProfile: [
      0.05, 0.02, 0.02, 0.02, 0.02, 0.05, 0.35, 0.55, 0.25, 0.1, 0.08, 0.08,
      0.08, 0.08, 0.1, 0.15, 0.35, 0.7, 0.95, 1.0, 0.95, 0.85, 0.55, 0.2
    ],
    category: 'luce'
  },
  {
    id: 'elettronica',
    name: 'TV, PC, Router e Stand-by',
    shortName: 'Elettronica e TV',
    roomName: 'Soggiorno e Studio',
    powerWatts: 190,
    efficientPowerWatts: 95,
    dailyHoursDefault: 6,
    maxDailyHours: 16,
    annualKwhStandard: 410,
    annualKwhEfficient: 195,
    efficiencyTip: 'Usare ciabatte con interruttore per spegnere davvero TV, console e caricatori ed eliminare i consumi fantasma (stand-by).',
    detailedTips: [
      'La spia rossa di TV, console e decoder indica lo stand-by: insieme possono consumare fino al 10% della bolletta annua senza fare nulla.',
      'Collega PC, monitor e stampante a una multipresa con interruttore o presa smart da spegnere a fine giornata.',
      'Attiva la modalità risparmio energetico sui dispositivi e scollega i caricabatterie quando telefono o tablet sono al 100%.'
    ],
    hourlyProfile: [
      0.2, 0.18, 0.18, 0.18, 0.18, 0.18, 0.22, 0.3, 0.35, 0.4, 0.45, 0.45,
      0.5, 0.55, 0.65, 0.75, 0.8, 0.85, 0.9, 1.0, 1.0, 0.95, 0.7, 0.35
    ],
    category: 'elettronica'
  }
];

export interface CostAndSavingItem {
  id: string;
  solution: string;
  initialCostRange: string;
  annualSavingRange: string;
  paybackYears: string;
  description: string;
}

export const INNOVATIVE_COSTS_SAVINGS: CostAndSavingItem[] = [
  {
    id: 'led-ciabatte',
    solution: 'Lampade LED + Prese Smart / Ciabatte anti-standby',
    initialCostRange: '80 € – 150 €',
    annualSavingRange: '140 € – 210 €/anno',
    paybackYears: '< 1 anno',
    description:
      'L’intervento più semplice ed economico: sostituire le vecchie lampade e programmare lo spegnimento dei dispositivi in stand-by taglia subito gli sprechi inutili.'
  },
  {
    id: 'classe-a',
    solution: 'Elettrodomestici ad Alta Efficienza (Classe A / B)',
    initialCostRange: '150 € – 300 € extra all’acquisto',
    annualSavingRange: '120 € – 180 €/anno',
    paybackYears: '2 – 3 anni',
    description:
      'Quando si sostituisce un vecchio frigorifero o una lavatrice di oltre 10 anni, scegliere la classe energetica più alta abbatte i kWh per tutta la vita dell’apparecchio.'
  },
  {
    id: 'domotica',
    solution: 'Domotica Energetica e Gestione Carichi',
    initialCostRange: '400 € – 1.200 €',
    annualSavingRange: '180 € – 300 €/anno',
    paybackYears: '3 – 4 anni',
    description:
      'Sensori di presenza, termostati intelligenti e prese Wi-Fi avviano lavatrici e lavastoviglie negli orari più convenienti o quando il sole produce di più.'
  },
  {
    id: 'fv-accumulo',
    solution: 'Impianto Fotovoltaico Domestico (3–4,5 kW + Accumulo)',
    initialCostRange: '6.000 € – 11.000 € (al netto incentivi)',
    annualSavingRange: '900 € – 1.400 €/anno',
    paybackYears: '5 – 8 anni',
    description:
      'Copre fino al 70–80% del fabbisogno elettrico familiare annuo con energia pulita a chilometro zero, garantendo pannelli attivi per oltre 25 anni.'
  }
];

export interface FutureSolution {
  id: string;
  title: string;
  subtitle: string;
  howItWorks: string;
  studentTakeaway: string;
}

export const FUTURE_SOLUTIONS: FutureSolution[] = [
  {
    id: 'smart-grid',
    title: 'Smart Grid (Reti Intelligenti)',
    subtitle: 'Dalla rete a senso unico alla rete digitale bidirezionale',
    howItWorks:
      'Sensori digitali e contatori intelligenti dialogano in tempo reale tra centrali, pannelli solari sui tetti e abitazioni. Quando c’è tanto sole o vento, la rete indirizza automaticamente l’energia verso chi ne ha bisogno o verso i sistemi di accumulo.',
    studentTakeaway: 'Ogni casa diventa un “prosumer”: consumatore e produttore allo stesso tempo.'
  },
  {
    id: 'cer',
    title: 'Comunità Energetiche Rinnovabili (CER)',
    subtitle: 'Energia condivisa a chilometro zero nel quartiere',
    howItWorks:
      'Famiglie, scuole, negozi e comuni si uniscono per installare impianti rinnovabili condivisi. L’energia prodotta dal tetto della scuola di domenica, quando le aule sono chiuse, alimenta subito le case dei vicini riducendo le perdite di trasporto.',
    studentTakeaway: 'Collaborazione locale per abbattere costi in bolletta ed emissioni di CO₂.'
  },
  {
    id: 'accumulo',
    title: 'Sistemi di Accumulo Domestico',
    subtitle: 'Conservare l’energia del giorno per usarla di notte',
    howItWorks:
      'Batterie domestiche sempre più sicure immagazzinano in corrente continua l’elettricità prodotta in eccesso dal fotovoltaico durante le ore centrali, rilasciandola tramite l’inverter la sera quando accendiamo luci e TV.',
    studentTakeaway: 'Supera il limite dell’intermittenza solare rendendo l’abitazione quasi autonoma.'
  },
  {
    id: 'v2g',
    title: 'Vehicle-to-Grid (V2G)',
    subtitle: 'L’auto elettrica come riserva energetica per la casa',
    howItWorks:
      'Le auto elettriche restano parcheggiate per gran parte della giornata. Con colonnine bidirezionali, la batteria dell’auto può ricaricarsi quando l’energia costa poco (o c’è molto sole) e restituire una piccola quota alla casa nelle ore di punta serali.',
    studentTakeaway: 'Mobilità sostenibile ed equilibrio della rete lavorano insieme.'
  },
  {
    id: 'pompe-domotica',
    title: 'Pompe di Calore & Domotica Energetica',
    subtitle: 'Elettrificazione pulita di riscaldamento e consumi',
    howItWorks:
      'Le pompe di calore sostituiscono le vecchie caldaie a gas sfruttando l’energia elettrica per spostare calore dall’aria esterna all’interno con rendimenti altissimi. La domotica avvia lavatrice e lavastoviglie esattamente quando i pannelli producono di più.',
    studentTakeaway: 'Meno combustibili fossili in città e zero sprechi automatici.'
  },
  {
    id: 'fotovoltaico-integrato',
    title: 'Fotovoltaico Architettonico Integrato',
    subtitle: 'Tegole solari e vetri fotovoltaici',
    howItWorks:
      'I nuovi materiali permettono di integrare celle solari direttamente nelle tegole dei tetti o nei vetri semitrasparenti delle finestre, generando energia pulita anche nei centri storici senza alterare l’estetica degli edifici.',
    studentTakeaway: 'Ogni superficie esposta al sole può contribuire alla transizione ecologica.'
  }
];

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Centrale Termoelettrica',
    question:
      'Nella centrale termoelettrica, quale componente trasforma la forza del vapore in movimento rotatorio?',
    options: [
      'Il condensatore, grazie all’acqua fredda',
      'La turbina a vapore, grazie all’accelerazione negli ugelli e alla spinta sulle palette curve',
      'Il trasformatore elevatore',
      'La caldaia, bruciando il combustibile'
    ],
    correctIndex: 1,
    explanation:
      'Esatto! Il vapore ad alta pressione accelera negli ugelli e colpisce le palette inclinate della turbina, trasformando l’energia termica e di pressione in movimento meccanico di rotazione.'
  },
  {
    id: 2,
    topic: 'Centrale Termoelettrica',
    question:
      'Qual è il compito principale del condensatore nel ciclo chiuso della centrale termoelettrica?',
    options: [
      'Raffreddare il vapore esausto per farlo tornare acqua liquida da pompare nuovamente in caldaia',
      'Bruciare il metano ad altissima temperatura',
      'Elevare la tensione da 20 kV a 380 kV',
      'Generare un campo magnetico rotante'
    ],
    correctIndex: 0,
    explanation:
      'Corretto! Il condensatore raffredda il vapore uscito dalla turbina recuperando acqua purissima per la caldaia e creando una depressione che aumenta il rendimento dell’impianto.'
  },
  {
    id: 3,
    topic: 'Centrale Termoelettrica',
    question:
      'Quale trasformazione energetica avviene dentro l’alternatore grazie all’induzione elettromagnetica?',
    options: [
      'Energia chimica → Energia termica',
      'Energia meccanica di rotazione → Energia elettrica (corrente alternata)',
      'Energia elettrica → Energia chimica',
      'Energia solare → Energia termica'
    ],
    correctIndex: 1,
    explanation:
      'Bravissimo! Facendo ruotare un potente elettromagnete (rotore) dentro le bobine di rame fisse (statore), l’alternatore trasforma il movimento meccanico della turbina in corrente elettrica alternata.'
  },
  {
    id: 4,
    topic: 'Trasporto ed Effetto Joule',
    question:
      'Perché prima di inviare la corrente elettrica sui tralicci dell’alta tensione si usa un trasformatore elevatore?',
    options: [
      'Per trasformare la corrente alternata in corrente continua',
      'Per aumentare la frequenza da 50 Hz a 380 Hz',
      'Per alzare la tensione (es. 380 kV), ridurre l’intensità della corrente e limitare le perdite di calore (effetto Joule)',
      'Per far arrivare 380.000 Volt direttamente dentro le prese di casa'
    ],
    correctIndex: 2,
    explanation:
      'Esatto: alzando molto la tensione si abbassa l’intensità di corrente a parità di potenza trasportata. Meno corrente nei cavi significa meno riscaldamento e meno energia sprecata durante il viaggio.'
  },
  {
    id: 5,
    topic: 'Corrente Continua e Alternata',
    question:
      'Quale dispositivo elettronico trasforma la corrente continua (CC) prodotta dai pannelli fotovoltaici in corrente alternata (CA) utilizzabile in casa?',
    options: [
      'Il raddrizzatore',
      'L’interruttore magnetotermico',
      'L’inverter',
      'Il condensatore della centrale'
    ],
    correctIndex: 2,
    explanation:
      'Ottimo! L’inverter converte la corrente continua (CC) di pannelli solari e batterie in corrente alternata (CA) a 230 V e 50 Hz. Il raddrizzatore fa invece l’opposto (da CA a CC, come nei caricabatterie).'
  },
  {
    id: 6,
    topic: 'Sicurezza Domestica',
    question:
      'Nel quadro elettrico di casa, cosa fa scattare immediatamente l’interruttore differenziale ("salvavita")?',
    options: [
      'Una dispersione di corrente verso terra (ad esempio attraverso un guasto d’isolamento o una persona)',
      'Il normale utilizzo di una lampadina LED',
      'L’aumento di produzione dei pannelli solari',
      'Il passaggio della tensione da 20 kV a 380 kV'
    ],
    correctIndex: 0,
    explanation:
      'Perfetto! Il differenziale confronta la corrente in ingresso e in uscita: se rileva anche una minima dispersione verso terra, apre il circuito in pochissimi millisecondi proteggendo le persone.'
  },
  {
    id: 7,
    topic: 'Fonti Rinnovabili',
    question:
      'Confrontando le centrali elettriche, quale fonte rinnovabile offre l’efficienza di conversione più alta (circa 85–90%) e può fungere da "batteria" tramite pompaggio?',
    options: [
      'La centrale a carbone',
      'La centrale idroelettrica a bacino',
      'Il pannello fotovoltaico standard',
      'Il generatore eolico domestico'
    ],
    correctIndex: 1,
    explanation:
      'Corretto! L’idroelettrico ha rendimenti meccanici-elettrici elevatissimi (85–90%) e con i bacini di pompaggio permette di accumulare acqua in quota quando c’è surplus di sole o vento.'
  },
  {
    id: 8,
    topic: 'Efficienza in Casa',
    question:
      'In una lavatrice domestica, dove viene impiegata la maggior parte dell’energia elettrica (circa l’80%) durante un lavaggio?',
    options: [
      'Per illuminare il pannello dei comandi',
      'Per far ruotare il cestello durante la centrifuga',
      'Per scaldare l’acqua tramite la resistenza elettrica',
      'Per aprire lo sportello a fine ciclo'
    ],
    correctIndex: 2,
    explanation:
      'Esatto! Scaldare l’acqua richiede moltissima energia termica: usare programmi Eco a 30–40 °C a pieno carico permette di ridurre drasticamente i kWh consumati.'
  },
  {
    id: 9,
    topic: 'Efficienza in Casa',
    question:
      'In una casa moderna, qual è il metodo più rapido e a minor costo iniziale per abbattere i consumi di illuminazione e gli sprechi notturni?',
    options: [
      'Sostituire le vecchie lampade con LED ed eliminare lo stand-by tramite ciabatte con interruttore o prese smart',
      'Tenere il forno sempre preriscaldato',
      'Impostare sempre il frigorifero al massimo freddo (-2 °C)',
      'Collegare tutti gli elettrodomestici senza messa a terra'
    ],
    correctIndex: 0,
    explanation:
      'Esatto! Passare alle lampade LED riduce fino all’80% i consumi per l’illuminazione e spegnere lo stand-by di TV, PC e decoder evita centinaia di kWh sprecati ogni anno.'
  },
  {
    id: 10,
    topic: 'Sostenibilità Futura',
    question:
      'Che cosa indica il termine "prosumer" nelle Smart Grid e nelle Comunità Energetiche Rinnovabili (CER)?',
    options: [
      'Un cittadino o edificio che consuma energia e allo stesso tempo la produce e condivide con la rete locale',
      'Un nuovo tipo di cavo ad altissima tensione',
      'Un contatore analogico degli anni Ottanta',
      'Una caldaia a carbone ad alto consumo'
    ],
    correctIndex: 0,
    explanation:
      'Bravissimo! "Prosumer" nasce dall’unione di producer (produttore) e consumer (consumatore): grazie a fotovoltaico, batterie, V2G e reti intelligenti la casa produce energia pulita e la condivide nel quartiere.'
  }
];

export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'centrale' | 'elettricita' | 'casa';
  categoryLabel: string;
  simpleDefinition: string;
  analogy: string;
  referenceValue?: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'caldaia',
    term: 'Caldaia',
    category: 'centrale',
    categoryLabel: 'Centrale Elettrica',
    simpleDefinition:
      'Un grande scambiatore di calore in cui il combustibile brucia per scaldare l’acqua chiusa nei tubi e trasformarla in vapore ad altissima pressione e temperatura.',
    analogy:
      'Come una pentola a pressione industriale gigantesca: più scaldi, più il vapore spinge per uscire con forza.',
    referenceValue: 'Fino a 540 °C'
  },
  {
    id: 'turbina',
    term: 'Turbina',
    category: 'centrale',
    categoryLabel: 'Centrale Elettrica',
    simpleDefinition:
      'Una ruota metallica con centinaia di palette curve montate su un albero centrale. Il getto veloce di vapore colpisce le palette e mette in rotazione l’albero.',
    analogy:
      'Funziona come la girandola quando ci soffi sopra o come le pale di un mulino spinte dall’acqua.',
    referenceValue: '3.000 giri/minuto'
  },
  {
    id: 'condensatore',
    term: 'Condensatore',
    category: 'centrale',
    categoryLabel: 'Centrale Elettrica',
    simpleDefinition:
      'Il componente che raffredda il vapore uscito dalla turbina facendolo tornare acqua liquida, così da poterlo pompare di nuovo in caldaia senza sprecarlo.',
    analogy:
      'Come il vapore caldo della doccia che incontra lo specchio freddo del bagno e torna a formare goccioline d’acqua.',
    referenceValue: '24 °C – 38 °C'
  },
  {
    id: 'alternatore',
    term: 'Alternatore',
    category: 'centrale',
    categoryLabel: 'Centrale Elettrica',
    simpleDefinition:
      'La macchina che trasforma il movimento meccanico di rotazione ricevuto dalla turbina in energia elettrica, facendo ruotare un magnete dentro bobine di filo di rame.',
    analogy:
      'È la versione gigantesca della dinamo che accende il fanale di una bicicletta mentre pedali.',
    referenceValue: 'Uscita ~20.000 V (20 kV)'
  },
  {
    id: 'trasformatore',
    term: 'Trasformatore',
    category: 'centrale',
    categoryLabel: 'Centrale Elettrica',
    simpleDefinition:
      'Un dispositivo formato da due avvolgimenti di rame su un nucleo di ferro che alza o abbassa la tensione della corrente alternata senza parti in movimento.',
    analogy:
      'Come un cambio di marcia elettrico: alza la tensione per il viaggio lungo sui tralicci e la riabbassa prima di entrare in casa.',
    referenceValue: '20 kV ↔ 380 kV ↔ 230 V'
  },
  {
    id: 'tensione-volt',
    term: 'Tensione (Volt)',
    category: 'elettricita',
    categoryLabel: 'Grandezze Elettriche',
    simpleDefinition:
      'La "spinta" elettrica che mette in movimento gli elettroni lungo un filo conduttore. Si misura in Volt (V) o kilovolt (kV = 1.000 V).',
    analogy:
      'Come la pressione dell’acqua dentro un tubo: maggiore è la pressione, più forte è la spinta.',
    referenceValue: '230 V nelle prese di casa'
  },
  {
    id: 'corrente-alternata',
    term: 'Corrente Alternata (CA)',
    category: 'elettricita',
    categoryLabel: 'Grandezze Elettriche',
    simpleDefinition:
      'Una corrente elettrica in cui gli elettroni oscillano avanti e indietro invertendo il senso di marcia regolarmente molte volte al secondo.',
    analogy:
      'Come una sega da falegname che va avanti e indietro molto velocemente: anche così compie un lavoro continuo.',
    referenceValue: 'Frequenza 50 Hz (50 cicli/s)'
  },
  {
    id: 'corrente-continua',
    term: 'Corrente Continua (CC)',
    category: 'elettricita',
    categoryLabel: 'Grandezze Elettriche',
    simpleDefinition:
      'Una corrente elettrica in cui gli elettroni scorrono sempre nella stessa direzione con valore costante, dal polo negativo al polo positivo.',
    analogy:
      'Come un fiume che scorre sempre dalla montagna verso il mare senza mai cambiare direzione.',
    referenceValue: 'Pile 1,5 V · USB 5 V'
  },
  {
    id: 'raddrizzatore',
    term: 'Raddrizzatore',
    category: 'elettricita',
    categoryLabel: 'Conversione',
    simpleDefinition:
      'Il circuito elettronico (dentro alimentatori e caricabatterie) che trasforma la corrente alternata della presa di casa in corrente continua per smartphone e computer.',
    analogy:
      'Una valvola a senso unico che raddrizza il movimento avanti-indietro degli elettroni in un flusso ordinato.',
    referenceValue: 'CA 230 V → CC 5 V / 19 V'
  },
  {
    id: 'inverter',
    term: 'Inverter',
    category: 'elettricita',
    categoryLabel: 'Conversione',
    simpleDefinition:
      'Il dispositivo elettronico che trasforma la corrente continua prodotta dai pannelli solari o dalle batterie in corrente alternata compatibile con gli elettrodomestici.',
    analogy:
      'Un "traduttore elettrico" indispensabile per collegare i pannelli sul tetto alle prese di casa.',
    referenceValue: 'CC → CA 230 V · 50 Hz'
  },
  {
    id: 'effetto-joule',
    term: 'Effetto Joule',
    category: 'elettricita',
    categoryLabel: 'Grandezze Elettriche',
    simpleDefinition:
      'Il fenomeno fisico per cui un filo percorso da corrente elettrica si scalda. È utile nel forno o nel tostapane, ma è uno spreco nei cavi dei tralicci.',
    analogy:
      'Come le mani che si scaldano quando le sfreghi velocemente: gli elettroni urtano gli atomi del filo generando calore.',
    referenceValue: 'Ridotto usando alta tensione'
  },
  {
    id: 'salvavita',
    term: 'Salvavita (Differenziale)',
    category: 'casa',
    categoryLabel: 'Casa e Sicurezza',
    simpleDefinition:
      'L’interruttore di sicurezza nel quadro elettrico che stacca subito la corrente se rileva anche una piccola fuga di elettricità verso terra.',
    analogy:
      'Un guardiano attentissimo che controlla che tutta l’acqua che entra in casa esca correttamente senza perdite nascoste.',
    referenceValue: 'Intervento in < 0,03 secondi'
  }
];

export interface StudyPoint {
  id: string;
  label: string;
  text: string;
}

export interface StudyNotebookUnit {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  keyFormula: string;
  points: StudyPoint[];
  rememberBox: string;
}

export const STUDY_NOTEBOOK_UNITS: StudyNotebookUnit[] = [
  {
    id: 'unita-centrale',
    chapterNumber: 'Capitolo 1',
    title: 'La Centrale Termoelettrica e il Ciclo del Vapore',
    subtitle: 'Dalla combustione in caldaia ai tralicci dell’alta tensione',
    keyFormula: 'Energia Chimica → Energia Termica → Energia Meccanica → Energia Elettrica',
    points: [
      {
        id: 'c1-1',
        label: 'Combustibile e Caldaia',
        text: 'Il combustibile (gas metano, carbone o biomasse) brucia liberando energia termica. L’acqua purissima dentro i tubi della caldaia si trasforma in vapore surriscaldato ad alta pressione (fino a 540 °C).'
      },
      {
        id: 'c1-2',
        label: 'Come il vapore crea movimento',
        text: 'Negli ugelli il vapore accelera trasformando la pressione in velocità. Il getto colpisce le palette curve della turbina a vapore facendola ruotare fino a 3.000 giri al minuto.'
      },
      {
        id: 'c1-3',
        label: 'Condensatore (ciclo chiuso)',
        text: 'Il vapore esausto scende nel condensatore, dove tubi percorsi da acqua fredda lo raffreddano riportandolo allo stato liquido per riutilizzarlo in caldaia senza sprechi.'
      },
      {
        id: 'c1-4',
        label: 'Alternatore e Trasformatore',
        text: 'L’albero della turbina fa girare il rotore magnetico dell’alternatore dentro le bobine di rame dello statore (induzione elettromagnetica → CA a 20 kV). Il trasformatore eleva la tensione a 380 kV per i tralicci.'
      }
    ],
    rememberBox:
      'Ricorda per l’interrogazione: la turbina trasforma calore/pressione in movimento; l’alternatore trasforma il movimento in elettricità; il trasformatore modifica solo la tensione (e funziona solo con corrente alternata).'
  },
  {
    id: 'unita-rete-corrente',
    chapterNumber: 'Capitolo 2',
    title: 'Trasporto, CC vs CA e Sicurezza Domestica',
    subtitle: 'Perché usiamo l’alta tensione, come si converte la corrente e come ci proteggiamo in casa',
    keyFormula: '380 kV (Tralicci) → 20 kV (Cabina Primaria) → 230 V · 50 Hz (Casa)',
    points: [
      {
        id: 'c2-1',
        label: 'Perché elevare la tensione',
        text: 'A parità di potenza trasportata, alzare la tensione a 380 kV abbassa l’intensità della corrente nei cavi e riduce al minimo il calore disperso per effetto Joule.'
      },
      {
        id: 'c2-2',
        label: 'Corrente Continua (CC) e Alternata (CA)',
        text: 'Nella CC (pile, batterie, pannelli solari) gli elettroni vanno sempre nello stesso verso. Nella CA (rete di casa a 50 Hz) invertono il verso 50 volte al secondo.'
      },
      {
        id: 'c2-3',
        label: 'Raddrizzatore e Inverter',
        text: 'Il raddrizzatore (caricabatterie) trasforma CA → CC. L’inverter (impianti fotovoltaici e accumuli) trasforma CC → CA a 230 V e 50 Hz.'
      },
      {
        id: 'c2-4',
        label: 'Quadro elettrico e sicurezza',
        text: 'Il salvavita (differenziale) apre il circuito in < 0,03 s se c’è una dispersione verso terra (aiutato dal filo giallo/verde di messa a terra); il magnetotermico protegge da cortocircuiti e sovraccarichi.'
      }
    ],
    rememberBox:
      'Regole pratiche di sicurezza: mai toccare spine o interruttori con le mani bagnate, non tirare il cavo per staccare una spina e non sovraccaricare le multiprese.'
  },
  {
    id: 'unita-ambiente-casa',
    chapterNumber: 'Capitolo 3',
    title: 'Fonti Energetiche, Consumi in Casa e Futuro Sostenibile',
    subtitle: 'Confronto ambientale, risparmio domestico e reti intelligenti',
    keyFormula: 'Efficienza + Rinnovabili + Smart Grid = Casa "Prosumer"',
    points: [
      {
        id: 'c3-1',
        label: 'Termoelettriche vs Rinnovabili',
        text: 'Le centrali fossili sono continue ma emettono CO₂ (carbone ~820 g/kWh, gas ~490 g/kWh). Solare (20–23%), eolico (40–48%), idroelettrico (85–90%) e geotermico abbattono le emissioni lungo l’intero ciclo di vita.'
      },
      {
        id: 'c3-2',
        label: 'Dove consumiamo di più in casa',
        text: 'Gli apparecchi che producono calore (forno, lavatrice ad alte temperature) e le luci tradizionali o i dispositivi lasciati in stand-by incidono di più sulla bolletta annua.'
      },
      {
        id: 'c3-3',
        label: 'Azioni ad alta efficienza',
        text: 'Lampade LED (-80% consumi luce), lavaggi Eco a 30–40 °C, elettrodomestici di classe A/B, ciabatte con interruttore contro lo stand-by e domotica per avviare i carichi nelle ore più convenienti.'
      },
      {
        id: 'c3-4',
        label: 'Soluzioni innovative future',
        text: 'Smart Grid bidirezionali, Comunità Energetiche Rinnovabili (CER), batterie di accumulo domestiche, Vehicle-to-Grid (V2G), pompe di calore e fotovoltaico architettonico integrato.'
      }
    ],
    rememberBox:
      'L’energia più pulita ed economica è quella che non sprechiamo: prima riduciamo i consumi (LED, classe A, zero stand-by), poi produciamo con fonti rinnovabili locali.'
  }
];

export interface StudyFlashcard {
  id: string;
  question: string;
  answer: string;
}

export const STUDY_FLASHCARDS: StudyFlashcard[] = [
  {
    id: 'fc-1',
    question: 'Qual è la differenza tra turbina e alternatore?',
    answer:
      'La turbina trasforma l’energia del vapore in movimento rotatorio; l’alternatore trasforma quel movimento in energia elettrica alternata tramite un campo magnetico rotante.'
  },
  {
    id: 'fc-2',
    question: 'Perché la centrale ha bisogno del condensatore?',
    answer:
      'Per raffreddare il vapore uscito dalla turbina, farlo tornare acqua liquida da riutilizzare in caldaia e creare una depressione che aumenta il rendimento.'
  },
  {
    id: 'fc-3',
    question: 'A cosa serve il trasformatore elevatore prima dei tralicci?',
    answer:
      'Alza la tensione da 20 kV a 380 kV per ridurre l’intensità di corrente nei cavi e limitare le perdite di calore dovute all’effetto Joule.'
  },
  {
    id: 'fc-4',
    question: 'In cosa si distinguono raddrizzatore e inverter?',
    answer:
      'Il raddrizzatore converte la corrente alternata in continua (CA → CC, es. caricabatterie); l’inverter converte la corrente continua in alternata (CC → CA, es. pannelli fotovoltaici).'
  },
  {
    id: 'fc-5',
    question: 'Quali due dispositivi proteggono l’impianto elettrico di casa?',
    answer:
      'L’interruttore differenziale (salvavita), che protegge le persone dalle dispersioni verso terra, e l’interruttore magnetotermico, che protegge i cavi da sovraccarichi e cortocircuiti.'
  },
  {
    id: 'fc-6',
    question: 'Cosa significa che la casa del futuro diventa un "prosumer"?',
    answer:
      'Significa che l’abitazione non si limita a consumare elettricità dalla rete, ma la produce (es. fotovoltaico), la accumula (batterie o V2G) e la condivide nelle Comunità Energetiche.'
  }
];


