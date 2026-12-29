// Every Italian string of the game interface lives here, plus the sentences of
// the chronicle (the engine only returns keys and numbers).
import { AMBITI, NOMI } from '../data/pratiche.js';
import { livelloPrestigio } from '../engine/vista.js';

const num = (x, d = 1) => x.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
export const n1 = (x) => num(x, 1);
export const intero = (x) => num(x, 0);
export const percentuale = (x) => `${Math.round(x * 100)}%`;
export const segno = (x) => `${x >= 0 ? '+' : '\u2212'}${n1(Math.abs(x))}`;

export const it = {
  titolo: 'La posta in gioco',
  capitali: { E: 'Capitale economico', K: 'Capitale culturale', S: 'Capitale sociale' },
  capitaliBrevi: { E: 'Economico', K: 'Culturale', S: 'Sociale' },
  titoli: ['Nessun titolo', 'Scuola dell\u2019obbligo', 'Diploma', 'Laurea', 'Titolo selettivo'],
  campi: {
    impresa: 'Impresa',
    istituzioni: 'Scuola e istituzioni',
    arte: 'Arte e cultura',
    mestieri: 'Mestieri e quartiere',
  },
  ambiti: { cibo: 'Cibo', musica: 'Musica', sport: 'Sport', casa: 'Casa', vacanze: 'Vacanze', cultura: 'Cultura' },
  etichette: { naturale: 'Naturale', nonPerNoi: '\u00abNon per noi\u00bb', sotto: '\u00abSotto di noi\u00bb', rivelata: 'Scoperta' },
  fraseRivelata: 'Non l\u2019avevi mai considerata: ora la vedi.',
  prestigio: { basso: 'basso', medio: 'medio', alto: 'alto' },
  azioni: {
    lavoro: { nome: 'Lavorare di pi\u00f9', testo: 'Aumenta il capitale economico.' },
    cultura: { nome: 'Coltivarsi', testo: 'Aumenta il capitale culturale, di pi\u00f9 se la famiglia \u00e8 abituata alla cultura.' },
    relazioni: { nome: 'Coltivare relazioni', testo: 'Aumenta il capitale sociale, con un piccolo costo economico.' },
    figli: { nome: 'Seguire i figli', testo: 'Prepara il passaggio di generazione, con un piccolo costo economico.' },
  },
  origini: {
    operai: { nome: 'Operai', testo: 'Poco capitale di partenza, una rete di quartiere solida.' },
    impiegati: { nome: 'Impiegati', testo: 'Un po\u2019 di tutto, un diploma e il posto in un\u2019istituzione.' },
    commercianti: { nome: 'Commercianti', testo: 'Pi\u00f9 denaro e relazioni che cultura, tra bottega e impresa.' },
    insegnanti: { nome: 'Insegnanti', testo: 'Molta cultura e un titolo, meno denaro.' },
    imprenditori: { nome: 'Imprenditori', testo: 'Molto capitale economico e sociale.' },
  },
  inizio: {
    intro: 'Guidi una famiglia per tre generazioni in una societ\u00e0 di 300 famiglie. Tutto ci\u00f2 che ottieni vale in rapporto agli altri.',
    nuova: 'Nuova partita',
    riprendi: 'Riprendi la partita',
    importa: 'Importa un file',
    guida: 'Leggi la guida',
  },
  nuova: {
    titolo: 'Nuova partita',
    origine: 'Origine della famiglia',
    posta: 'Posta da inseguire',
    postaAiuto: 'La posta non d\u00e0 vantaggi: il bilancio dir\u00e0 se l\u2019hai raggiunta.',
    codice: 'Codice della societ\u00e0 (facoltativo)',
    codiceAiuto: 'Lo stesso codice d\u00e0 sempre la stessa societ\u00e0. Lascia vuoto per averne una a caso.',
    inizia: 'Inizia',
    indietro: 'Indietro',
  },
  partita: {
    famiglia: 'Famiglia',
    turno: (t, tot) => `Turno ${t + 1} di ${tot}`,
    generazione: (g) => `Generazione ${g} di 3`,
    campo: 'Campo',
    rangoCampo: 'Rango nel campo',
    rangoAiuto: (r) => `${percentuale(r)} delle famiglie del campo sta sotto di te`,
    reddito: 'Reddito per turno',
    prestigio: 'Prestigio dei tuoi gusti',
    titolo: 'Titolo di studio',
    schedaTurno: 'Turno',
    schedaStile: 'Stile di vita',
    cronaca: 'Cronaca',
    cronacaVuota: 'Il primo turno comincia adesso. Qui comparir\u00e0 il racconto di ci\u00f2 che cambia.',
    tempo: 'Tempo',
    tempoRimasto: (r, tot) => `${r} di ${tot} punti tempo da assegnare`,
    azioniTitolo: 'Dove spendi il tempo',
    azioniAiuto: 'Ogni punto costa un\u2019azione. Ripetere la stessa azione nello stesso turno rende sempre meno.',
    piu: (nome) => `Un punto in pi\u00f9: ${nome}`,
    meno: (nome) => `Un punto in meno: ${nome}`,
    altreAzioni: 'Altre azioni',
    socioanalisi: 'Socioanalisi',
    socioanalisiAiuto: (t) =>
      `Ti fermi a riflettere sul tuo modo di vivere e sui tuoi gusti, in un ambito a tua scelta. Costa ${t} punti tempo, una volta per turno.`,
    socioanalisiNessuna: 'Nessuna riflessione in questo turno',
    lucidita: 'Lucidit\u00e0',
    luciditaTesto: (n) => `${n} su 3`,
    valoreTitolo: 'Valore del tuo titolo',
    fuoriVista: (n) => (n === 1 ? '1 pratica fuori dalla tua vista' : `${n} pratiche fuori dalla tua vista`),
    diffusione: (x) => `seguita dal ${percentuale(x)} delle famiglie`,
    distintivo: (x) => `valore distintivo ${num(x, 2)}`,
    andamento: { sale: 'in salita', scende: 'in calo', stabile: 'stabile' },
    cambioCampo: 'Cambiare campo',
    cambioCampoAiuto: (t) => `Costa ${t} punti tempo e si pu\u00f2 fare una volta ogni 5 turni.`,
    restaCampo: (nome) => `Resta in ${nome}`,
    campoStima: (rango, reddito) => `rango stimato ${percentuale(rango)}, reddito circa ${n1(reddito)}`,
    campoAttesa: (n) => `disponibile tra ${n} turni`,
    stileTitolo: 'Le tue abitudini',
    stileAiuto: 'Puoi cambiare una sola abitudine per turno. Costa 1 punto tempo, 2 se non \u00e8 nelle tue corde.',
    resta: (nome) => `Resta con \u00ab${nome}\u00bb`,
    troppoCostosa: 'troppo costosa',
    costo: (c) => `${c} ${c === 1 ? 'punto' : 'punti'} tempo`,
    anteprima: 'Effetto certo delle azioni',
    anteprimaVuota: 'Nessuna azione scelta.',
    annulla: 'Annulla le scelte',
    concludi: 'Concludi il turno',
    esci: 'Esci',
    esporta: 'Esporta la partita',
    senzaSalvataggio: 'Questo browser non permette di conservare la partita: se chiudi la pagina andr\u00e0 persa. Puoi esportarla in un file.',
  },
  generazione: {
    titolo: 'Passa la mano',
    testo: (g) => (g < 3 ? `Comincia la generazione ${g + 1}.` : 'Questa \u00e8 l\u2019ultima generazione.'),
    trasmesso: 'Che cosa si trasmette',
    colonne: ['', 'Prima', 'Dopo'],
    titoloPrima: 'Titolo del genitore',
    titoloDopo: 'Titolo dell\u2019erede',
    continua: 'Continua',
  },
  fine: {
    titolo: 'Partita conclusa',
    testo: 'Hai guidato la famiglia per tre generazioni. Ecco dove si trova.',
    provvisorio: 'Il bilancio finale, con lo scarto di traiettoria e le rivelazioni, non \u00e8 ancora disponibile.',
    nuova: 'Nuova partita',
  },
  salvataggio: {
    scelta: 'Scegli un file di partita',
    errori: {
      'file-non-valido': 'Il file non \u00e8 una partita valida. La partita in corso non \u00e8 stata toccata.',
      'file-troppo-recente': 'Il file viene da una versione pi\u00f9 recente del gioco.',
      'salvataggio-non-valido': 'Il salvataggio non si pu\u00f2 leggere.',
      'tempo-superato': 'Hai assegnato pi\u00f9 tempo di quello disponibile.',
    },
  },
};

/** Sentences of the chronicle, from the keys and numbers returned by the engine. */
export function frasiCronaca(cronaca, lucidita = 0, esperto = false) {
  const lucido = esperto || lucidita >= 1;
  const frasi = [];
  const nome = { E: 'economico', K: 'culturale', S: 'sociale' };
  for (const c of cronaca) {
    if (c.k === 'cambioCampo') {
      frasi.push({ id: 'campo', testo: `Hai cambiato campo: ora lavori in ${it.campi[c.campo] ?? ''}.` });
    }
    if (c.k === 'socioanalisi') {
      const amb = AMBITI[c.ambito];
      frasi.push({
        id: 'socioanalisi',
        testo:
          c.rivelata === null
            ? `Socioanalisi (${it.ambiti[amb].toLowerCase()}): non scopri nulla di nuovo, ma vedi meglio la tua situazione.`
            : `Socioanalisi (${it.ambiti[amb].toLowerCase()}): scopri \u00ab${NOMI[amb][c.rivelata % 6]}\u00bb: un\u2019abitudine che non avevi mai considerata.`,
      });
    }
    if (c.k === 'cambioPratica') {
      const amb = AMBITI[c.ambito];
      frasi.push({ id: 'pratica', testo: `${it.ambiti[amb]}: ora segui \u00ab${NOMI[amb][c.tipo]}\u00bb.` });
    }
  }
  const cause = cronaca.find((c) => c.k === 'cause');
  const variazione = (cap) => cronaca.find((c) => c.k === 'variazione' && c.capitale === cap);
  for (const cap of ['E', 'K', 'S']) {
    const v = variazione(cap);
    if (!v || Math.abs(v.a - v.da) < 0.5) continue;
    const verbo = v.a > v.da ? 'sale' : 'scende';
    frasi.push({ id: `var-${cap}`, testo: `Il capitale ${nome[cap]} ${verbo} di ${n1(Math.abs(v.a - v.da))}.`, tono: v.a > v.da ? 'su' : 'giu' });
    if (!cause) continue;
    if (cap === 'E') {
      frasi.push({ id: 'causa-E', causa: true, testo: `Il reddito del tuo campo vale ${n1(cause.reddito)}; spese e abitudini ne tolgono ${n1(cause.spese)}.` });
    } else if (cap === 'K') {
      frasi.push({ id: 'causa-K', causa: true, testo: `Le tue abitudini aggiungono ${n1(cause.incrementoK)} alla cultura, la dimenticanza ne toglie ${n1(cause.decadimentoK)}.` });
    } else {
      const livello = livelloPrestigio(cause.prestigio / 6);
      const testo = lucido
        ? `Il prestigio dei tuoi gusti \u00e8 ${livello}: ${cause.rare} delle tue abitudini ${cause.rare === 1 ? '\u00e8 ancora rara' : 'sono ancora rare'}.`
        : livello === 'alto'
          ? 'I tuoi gusti fanno ancora colpo.'
          : livello === 'medio'
            ? 'I tuoi gusti passano senza farsi notare.'
            : 'Qualcosa nei tuoi gusti non fa pi\u00f9 colpo.';
      frasi.push({ id: 'causa-S', causa: true, testo });
    }
  }
  if (frasi.length === 0) frasi.push({ id: 'calma', testo: 'Un turno tranquillo: nulla \u00e8 cambiato in modo rilevante.' });
  return frasi;
}
