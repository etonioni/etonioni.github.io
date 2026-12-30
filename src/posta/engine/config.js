// Every coefficient of the rules lives here (spec 4). They are game choices, not
// empirical data. After changing one, run `npm run bilanciamento` and note why
// at the bottom of this file ("Registro delle modifiche").

export const CONFIG = {
  turni: 30,
  ogniGenerazione: 10,
  rumoreCapitali: 5, // iniziale, per le famiglie simulate: 5 * n
  rumorePratiche: 4, // posizione delle pratiche A-E: 4 * n
  tipiPerAmbito: 6,
  ambiti: 6,

  // Volume sociale V = E, K, S e valore del titolo (4.3)
  volume: { E: 0.35, K: 0.3, S: 0.2, T: 0.15 },

  // Campi: pesi della forza Q e reddito (4.4)
  campi: [
    { id: 'impresa', E: 0.5, K: 0.05, T: 0.15, S: 0.3, redMin: 3, redMax: 24 },
    { id: 'istituzioni', E: 0.05, K: 0.35, T: 0.45, S: 0.15, redMin: 4, redMax: 12 },
    { id: 'arte', E: 0.15, K: 0.5, T: 0.1, S: 0.25, redMin: 1, redMax: 11 },
    { id: 'mestieri', E: 0.25, K: 0.1, T: 0.15, S: 0.5, redMin: 3, redMax: 9 },
  ],
  esponenteReddito: 1.5,

  // Percezione delle pratiche (4.5)
  distanza: { naturale: 0.22, nonPerNoi: 0.42 },
  costoTempo: { naturale: 1, nonPerNoi: 2, sotto: 2, rivelata: 2 },
  acquistabile: { base: 0.25, perE: 1 / 40 },
  sogliaDiffusione: 0.25, // oltre questa quota una pratica non distingue piu
  avanguardia: { primoTurno: 4, ogni: 4, famiglie: 6, rangoMin: 0.8, legittimita: 0.6 },
  rumoreStileIniziale: 0.1,

  // Azioni (4.6)
  tempo: { base: 4, perE: 34 },
  rendimento: [1, 0.8, 0.6, 0.45, 0.35, 0.25, 0.25],
  azioni: {
    lavoro: 1.6,
    cultura: 1.4,
    culturaBase: 0.5,
    relazioni: 1.8,
    relazioniBaseS: 0.6,
    relazioniDivisoreS: 125,
    figli: 7,
    costoE: 0.3, // relazioni e figli
  },
  cambioCampo: { tempo: 3, ogniTurni: 5 },

  // Prestigio mostrato come basso / medio / alto (media dei valori distintivi)
  prestigio: { medio: 0.1, alto: 0.25 },

  // Socioanalisi e lucidita (4.6, 4.7)
  socioanalisi: { tempo: 2, lucidita: 1, massimo: 3 },
  // Variazione minima perche un andamento risulti "sale" o "scende"
  andamento: { diffusione: 0.01, distintivo: 0.02, titolo: 1 },

  // Famiglie simulate (4.8)
  pilota: {
    pesoCulturaExtra: 0.1,
    pesoFigli: 0.3,
    probRiconsidera: 0.35,
    kDistanza: 6,
    kDistintivo: 8,
  },

  // Risoluzione del turno (4.9)
  turno: {
    speseFisse: 1.5,
    assorbimentoE: 0.115,
    costoPratiche: 0.35,
    guadagnoK: 0.7,
    baseK: 0.4,
    pesoHabitusK: 0.6,
    decadimentoK: 0.045,
    prestigioS: 6,
    baseS: 0.8,
    decadimentoS: 0.06,
    habitus: 0.06,
    aggLegittimita: 0.2,
    aggPosizione: 0.1,
  },

  // Riconversioni (4.6): ognuna costa 1 tempo ed e possibile una volta per turno.
  // `spende`: capitale e quantita. `ottiene`: capitale (o inv / Q) e quantita.
  // `dopo`: turni di ritardo (0 = subito). `durata`: turni di un bonus.
  riconversioni: {
    tempo: 1,
    scuole: { spende: { E: 6 }, ottiene: { inv: 16 }, dopo: 0 },
    ospitalita: { spende: { E: 6 }, ottiene: { S: 4 }, dopo: 0 },
    corsi: { spende: { E: 6 }, ottiene: { K: 3 }, dopo: 2 },
    favore: { spende: { S: 6 }, ottiene: { E: 3 }, dopo: 1 },
    // `tettoReddito`: at most this much extra income per turn comes from the bonus, so that two
    // turns return at most 6 E for 8 S spent (test 7, worst case, not only on average).
    raccomandazione: { spende: { S: 8 }, ottiene: { Q: 8 }, durata: 2, tettoReddito: 3 },
    consulenze: { spende: {}, ottiene: { E: 3 }, daK: true, dopo: 0 }, // 3 * K / 100
  },

  // Eventi (5)
  eventi: { dalTurno: 2, probabilita: 0.35, minimo: -6, massimo: 6 },

  // Bilancio finale (7): partite di controllo, fasce dello scarto e poste.
  // Le fasce sono ordinate dall'alto: lo scarto cade nella prima il cui `oltre` e superato.
  bilancio: {
    controlli: 20,
    fasce: [
      { id: 'improbabile', oltre: 0.15 },
      { id: 'ascesa', oltre: 0.05 - 1e-9 },
      { id: 'probabile', oltre: -0.05 - 1e-9 },
      { id: 'declino', oltre: -0.15 - 1e-9 },
      { id: 'caduta', oltre: -Infinity },
    ],
    poste: {
      // As good as the third best control game. A fixed gap over the mean (it was 10 points) is
      // out of reach for origins whose games all end close to one another, such as impiegati.
      ascesa: { miglioreNumero: 3 },
      consacrazione: { rangoCampo: 0.9, campi: [1, 2] }, // istituzioni, arte
      patrimonio: { primi: 30 },
      radicamento: { primi: 60 },
    },
    titoliConsegna: [0, 10, 20, 30],
  },

  // Passaggio di generazione (4.10)
  generazione: {
    pesoK: 0.55,
    pesoE: 0.15,
    pesoInv: 0.3,
    rumore: 8,
    soglie: [34, 50, 66, 82],
    riduzionePerTurno: 0.3,
    E: 0.85,
    K: 0.6,
    KInv: 0.25,
    KInvBase: 0.4,
    KInvK: 0.6,
    S: 0.7,
    habitusVecchio: 0.8,
    habitusNuovo: 0.2,
  },
};

export const NOMI_AZIONI = ['lavoro', 'cultura', 'relazioni', 'figli'];

/*
 * Registro delle modifiche ai coefficienti
 * (nessuna per ora: valori della specifica, versione 1.1; i blocchi `riconversioni` e
 * `eventi` della tappa 6 riportano i numeri della specifica senza ritocchi)
 */
