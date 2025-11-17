// Timeline predefinite per i diversi tipi di lavoro

export const WORK_TYPES = {
  PROGETTAZIONE_COMPLETA: 'progettazione_completa',
  PROGETTAZIONE_CALCOLI: 'progettazione_calcoli',
  PROGETTAZIONE_FONDAZIONI: 'progettazione_fondazioni',
  PROGETTAZIONE_GEOTECNICA: 'progettazione_geotecnica',
  VALUTAZIONE_SICUREZZA: 'valutazione_sicurezza',
  VALUTAZIONE_SANATORIA: 'valutazione_sanatoria',
  VARIANTE_SOSTANZIALE: 'variante_sostanziale',
  VARIANTE_NON_SOSTANZIALE: 'variante_non_sostanziale',
  DL_STRUTTURALE: 'dl_strutturale',
  COLLAUDO: 'collaudo',
  INTEGRAZIONI_ENTI: 'integrazioni_enti',
};

export const WORK_TYPE_LABELS = {
  [WORK_TYPES.PROGETTAZIONE_COMPLETA]: 'Progettazione Strutturale Completa',
  [WORK_TYPES.PROGETTAZIONE_CALCOLI]: 'Progettazione Strutturale (solo calcoli)',
  [WORK_TYPES.PROGETTAZIONE_FONDAZIONI]: 'Progettazione Strutturale (solo fondazioni)',
  [WORK_TYPES.PROGETTAZIONE_GEOTECNICA]: 'Progettazione Geotecnica',
  [WORK_TYPES.VALUTAZIONE_SICUREZZA]: 'Valutazione della Sicurezza',
  [WORK_TYPES.VALUTAZIONE_SANATORIA]: 'Valutazione Sicurezza per Sanatoria',
  [WORK_TYPES.VARIANTE_SOSTANZIALE]: 'Variante Sostanziale',
  [WORK_TYPES.VARIANTE_NON_SOSTANZIALE]: 'Variante non Sostanziale',
  [WORK_TYPES.DL_STRUTTURALE]: 'D.L. Strutturale',
  [WORK_TYPES.COLLAUDO]: 'Collaudo',
  [WORK_TYPES.INTEGRAZIONI_ENTI]: 'Richiesta Integrazioni da Enti',
};

export const TIMELINES = {
  [WORK_TYPES.PROGETTAZIONE_COMPLETA]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 5 },
    { id: 2, name: 'Acquisizione documentazione e rilievo', percentage: 10 },
    { id: 3, name: 'Predimensionamento strutturale', percentage: 20 },
    { id: 4, name: 'Invio preliminare grafici al cliente', percentage: 30 },
    { id: 5, name: 'Modellazione e analisi strutturale', percentage: 45 },
    { id: 6, name: 'Verifiche SLU/SLE e sismica', percentage: 55 },
    { id: 7, name: 'Progettazione fondazioni', percentage: 65 },
    { id: 8, name: 'Elaborati grafici esecutivi', percentage: 80 },
    { id: 9, name: 'Relazioni tecniche e computo', percentage: 90 },
    { id: 10, name: 'Invio definitivo al cliente', percentage: 95 },
    { id: 11, name: 'Deposito pratica sismica', percentage: 100 },
  ],

  [WORK_TYPES.PROGETTAZIONE_CALCOLI]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 10 },
    { id: 2, name: 'Acquisizione dati progetto', percentage: 20 },
    { id: 3, name: 'Predimensionamento', percentage: 35 },
    { id: 4, name: 'Invio preliminare al cliente', percentage: 45 },
    { id: 5, name: 'Modellazione numerica', percentage: 60 },
    { id: 6, name: 'Analisi e verifiche', percentage: 75 },
    { id: 7, name: 'Relazione di calcolo e tabulati', percentage: 90 },
    { id: 8, name: 'Invio definitivo al cliente', percentage: 100 },
  ],

  [WORK_TYPES.PROGETTAZIONE_FONDAZIONI]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 10 },
    { id: 2, name: 'Acquisizione relazione geologica', percentage: 20 },
    { id: 3, name: 'Predimensionamento fondazioni', percentage: 35 },
    { id: 4, name: 'Invio preliminare al cliente', percentage: 45 },
    { id: 5, name: 'Dimensionamento definitivo', percentage: 60 },
    { id: 6, name: 'Verifiche geotecniche e strutturali', percentage: 75 },
    { id: 7, name: 'Elaborati e relazione fondazioni', percentage: 90 },
    { id: 8, name: 'Invio definitivo al cliente', percentage: 100 },
  ],

  [WORK_TYPES.PROGETTAZIONE_GEOTECNICA]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 10 },
    { id: 2, name: 'Analisi documentazione geologica', percentage: 20 },
    { id: 3, name: 'Predimensionamento opere', percentage: 35 },
    { id: 4, name: 'Invio preliminare al cliente', percentage: 45 },
    { id: 5, name: 'Verifiche portanza e cedimenti', percentage: 60 },
    { id: 6, name: 'Progettazione opere di sostegno', percentage: 75 },
    { id: 7, name: 'Relazione geotecnica ed elaborati', percentage: 90 },
    { id: 8, name: 'Invio definitivo al cliente', percentage: 100 },
  ],

  [WORK_TYPES.VALUTAZIONE_SICUREZZA]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 10 },
    { id: 2, name: 'Rilievo e indagini materiali', percentage: 30 },
    { id: 3, name: 'Definizione LC e modellazione', percentage: 50 },
    { id: 4, name: 'Analisi vulnerabilità sismica', percentage: 70 },
    { id: 5, name: 'Calcolo indicatori di rischio', percentage: 85 },
    { id: 6, name: 'Relazione finale e proposte interventi', percentage: 100 },
  ],

  [WORK_TYPES.VALUTAZIONE_SANATORIA]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 15 },
    { id: 2, name: 'Rilievo opere realizzate', percentage: 35 },
    { id: 3, name: 'Verifiche strutturali', percentage: 60 },
    { id: 4, name: 'Certificato idoneità statica', percentage: 85 },
    { id: 5, name: 'Pratica sismica in sanatoria', percentage: 100 },
  ],

  [WORK_TYPES.VARIANTE_SOSTANZIALE]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 20 },
    { id: 2, name: 'Analisi modifiche progetto', percentage: 40 },
    { id: 3, name: 'Aggiornamento calcoli', percentage: 60 },
    { id: 4, name: 'Elaborati comparativi', percentage: 80 },
    { id: 5, name: 'Deposito variante', percentage: 100 },
  ],

  [WORK_TYPES.VARIANTE_NON_SOSTANZIALE]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 20 },
    { id: 2, name: 'Documentazione modifiche', percentage: 50 },
    { id: 3, name: 'Relazione asseverata', percentage: 80 },
    { id: 4, name: 'Deposito/comunicazione', percentage: 100 },
  ],

  [WORK_TYPES.DL_STRUTTURALE]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 10 },
    { id: 2, name: 'Controllo materiali e impresa', percentage: 25 },
    { id: 3, name: 'Ispezioni e controlli (per SAL)', percentage: 50 },
    { id: 4, name: 'Prove materiali', percentage: 70 },
    { id: 5, name: 'Relazione a struttura ultimata', percentage: 90 },
    { id: 6, name: 'Assistenza collaudo', percentage: 100 },
  ],

  [WORK_TYPES.COLLAUDO]: [
    { id: 1, name: 'Preventivo e acquisizione incarico', percentage: 15 },
    { id: 2, name: 'Esame progetto e documentazione', percentage: 30 },
    { id: 3, name: 'Ispezioni in corso d\'opera', percentage: 50 },
    { id: 4, name: 'Prove di carico', percentage: 70 },
    { id: 5, name: 'Certificato di collaudo', percentage: 90 },
    { id: 6, name: 'Deposito genio civile', percentage: 100 },
  ],

  [WORK_TYPES.INTEGRAZIONI_ENTI]: [
    { id: 1, name: 'Ricezione richiesta integrazioni', percentage: 10 },
    { id: 2, name: 'Analisi documentazione richiesta', percentage: 20 },
    { id: 3, name: 'Comunicazione al cliente e richiesta eventuali dati', percentage: 30 },
    { id: 4, name: 'Elaborazione documentazione integrativa', percentage: 55 },
    { id: 5, name: 'Invio bozza al cliente per verifica', percentage: 70 },
    { id: 6, name: 'Revisione e finalizzazione documenti', percentage: 80 },
    { id: 7, name: 'Protocollazione/invio all\'ente', percentage: 90 },
    { id: 8, name: 'Verifica ricezione e completezza', percentage: 95 },
    { id: 9, name: 'Monitoraggio esito pratica', percentage: 100 },
  ],
};

// Funzione helper per ottenere la timeline di un tipo di lavoro
export const getTimelineForWorkType = (workType) => {
  return TIMELINES[workType] || [];
};

// Funzione per calcolare la percentuale di avanzamento basata sulle fasi completate
export const calculateProgress = (timeline, completedPhases) => {
  if (!timeline || timeline.length === 0) return 0;

  const completedPhaseIds = new Set(completedPhases);
  let maxCompletedPercentage = 0;

  timeline.forEach(phase => {
    if (completedPhaseIds.has(phase.id)) {
      maxCompletedPercentage = Math.max(maxCompletedPercentage, phase.percentage);
    }
  });

  return maxCompletedPercentage;
};
