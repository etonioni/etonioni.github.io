// Every Italian string of the game interface lives here, plus the sentences of
// the chronicle (the engine only returns keys and numbers). The English bundle,
// en/index.js, has the same keys; testi/index.js picks one by the page language.
import { AMBITI } from '../../data/pratiche.js';
import { livelloPrestigio } from '../../engine/vista.js';
import eventi from './eventi.js';
import frasi from './frasi.js';
import guida from './guida.js';
import novita from './novita.js';
import glossario from './glossario.js';

const num = (x, d = 1) => x.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
const n1 = (x) => num(x, 1);
const intero = (x) => num(x, 0);
const percentuale = (x) => `${Math.round(x * 100)}%`;
// Goals are rounded up and results down, so that a result never looks enough when it is not.
const perEccesso = (x) => `${n1(Math.ceil(x * 1000 - 1e-6) / 10)}%`;
const perDifetto = (x) => `${n1(Math.floor(x * 1000 + 1e-6) / 10)}%`;
const eccesso1 = (x) => n1(Math.ceil(x * 10 - 1e-6) / 10);
// The ascent compares two ranks of the same kind: equal ranks have to read the same.
const rango1 = (x) => `${n1(x * 100)}%`;
const ordinale = (n) => ['prima', 'seconda', 'terza', 'quarta', 'quinta'][n - 1];
const difetto1 = (x) => n1(Math.floor(x * 10 + 1e-6) / 10);
const segno = (x) => `${x >= 0 ? '+' : '\u2212'}${n1(Math.abs(x))}`;

const it = {
  eventi,
  frasi,
  guida,
  novita,
  ...glossario,
  titolo: 'La posta in gioco',
  chiudi: 'Chiudi',
  sezioni: 'Sezioni',
  nellUltimoTurno: 'nell\u2019ultimo turno',
  virgolette: ['\u00ab', '\u00bb'],
  capitali: { E: 'Capitale economico', K: 'Capitale culturale', S: 'Capitale sociale' },
  capitaliBrevi: { E: 'Economico', K: 'Culturale', S: 'Sociale' },
  titoli: ['Nessun titolo', 'Scuola dell\u2019obbligo', 'Diploma', 'Laurea', 'Titolo selettivo'],
  campi: {
    impresa: 'Impresa',
    istituzioni: 'Scuola e istituzioni',
    arte: 'Arte e cultura',
    mestieri: 'Mestieri e quartiere',
  },
  pratiche: {
    cibo: ["Pranzo abbondante in famiglia", "Piatti pronti e pizza del sabato", "Grigliata con molti invitati", "Cucina etnica fatta in casa", "Ristorante rinomato", "Fermentazioni e vini naturali"],
    musica: ["Canzoni alla radio", "Festival in televisione", "Grandi concerti negli stadi", "Jazz e musica da camera", "Prima all\u2019opera", "Elettronica sperimentale"],
    sport: ["Calcetto con gli amici", "Palestra di zona", "Moto e motori", "Escursionismo", "Vela e golf", "Arrampicata su vie remote"],
    casa: ["Mobili solidi e pratici", "Arredo in serie coordinato", "Salotto importante e grande schermo", "Libri ovunque e mobili usati", "Antiquariato e architetto", "Spazi quasi vuoti, pezzi d\u2019autore"],
    vacanze: ["Dai parenti", "Campeggio al mare", "Villaggio tutto incluso", "Citt\u00e0 d\u2019arte in treno", "Casa di propriet\u00e0 in montagna", "Residenza in un borgo abbandonato"],
    cultura: ["Settimanali e cruciverba", "Bestseller", "Parchi a tema e grandi eventi", "Saggi e cinema d\u2019autore", "Mostre su invito", "Performance in spazi occupati"],
  },
  poste: {
    ascesa: { nome: "Ascesa", descrizione: "Salire oltre quanto ci si poteva aspettare da questa origine.",
      obiettivo: (p) => `Obiettivo: arrivare almeno in alto quanto la ${ordinale(p.miglioreNumero)} migliore di 20 partite giocate in automatico dalla stessa origine.` },
    consacrazione: { nome: "Consacrazione", descrizione: "Arrivare ai vertici dell\u2019arte e della cultura, o della scuola e delle istituzioni.",
      obiettivo: (p) => `Obiettivo: un rango nel campo di almeno il ${percentuale(p.rangoCampo)}, in Arte e cultura o in Scuola e istituzioni.` },
    patrimonio: { nome: "Patrimonio", descrizione: "Finire tra le famiglie pi\u00f9 ricche della societ\u00e0.",
      obiettivo: (p, tot) => `Obiettivo: essere tra le prime ${p.primi} famiglie su ${tot} per capitale economico.` },
    radicamento: { nome: "Radicamento", descrizione: "Avere una rete di relazioni tra le pi\u00f9 estese, senza lasciare il campo di partenza.",
      obiettivo: (p, tot) => `Obiettivo: essere tra le prime ${p.primi} famiglie su ${tot} per capitale sociale, senza mai cambiare campo.` },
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
  riconversioni: {
    titolo: 'Riconversioni',
    aiuto: 'Scambi tra un capitale e l\u2019altro: si perde sempre qualcosa e spesso bisogna aspettare. Ognuna costa 1 punto tempo ed \u00e8 possibile una volta per turno.',
    nomi: {
      scuole: 'Scuole e lezioni private',
      ospitalita: 'Ospitalit\u00e0 e donazioni',
      corsi: 'Corsi, viaggi, collezioni',
      favore: 'Chiedere un favore',
      raccomandazione: 'Farsi raccomandare',
      consulenze: 'Consulenze',
    },
    // The sentence is built from the numbers of the rules, so it cannot drift from them.
    spende: (r) => {
      const parti = Object.entries(r.spende).map(([c, q]) => `${q} di capitale ${{ E: 'economico', K: 'culturale', S: 'sociale' }[c]}`);
      return parti.length === 0 ? 'Nessun capitale: si usa la cultura che hai' : `Spendi ${parti.join(' e ')}`;
    },
    ottiene: (r) => {
      const quando = r.dopo === 0 ? 'subito' : r.dopo === 1 ? 'dopo 1 turno' : `dopo ${r.dopo} turni`;
      const nome = { E: 'capitale economico', K: 'capitale culturale', S: 'capitale sociale' };
      if (r.ottiene.inv !== undefined) return `ottieni ${intero(r.ottiene.inv)} punti di preparazione dei figli, ${quando}`;
      if (r.ottiene.Q !== undefined) return `i prossimi ${r.durata} turni conti di pi\u00f9 nel tuo campo (+${intero(r.ottiene.Q)} di forza)`;
      const [c, q] = Object.entries(r.ottiene)[0];
      return `ottieni ${n1(q)} di ${nome[c]}, ${quando}`;
    },
    manca: 'Non hai abbastanza capitale',
    inArrivo: 'In arrivo',
    tra: (n) => (n <= 1 ? 'al prossimo turno' : `tra ${n} turni`),
    raccomandazione: (n) => `Sei raccomandato per ancora ${n} ${n === 1 ? 'turno' : 'turni'}.`,
  },
  evento: {
    titolo: 'Un evento',
    aiuto: 'Un evento ti aspetta: decidi come rispondere prima di concludere il turno.',
    rispondi: 'Rispondi',
    risposta: 'La tua risposta',
    cambia: 'Cambia risposta',
    istruzione: 'Come rispondi?',
    dopo: 'Decidi dopo',
  },
  origini: {
    operai: { nome: 'Operai', testo: 'Poco capitale di partenza, una rete di quartiere solida.' },
    impiegati: { nome: 'Impiegati', testo: 'Un po\u2019 di tutto, un diploma e il posto in un\u2019istituzione.' },
    commercianti: { nome: 'Commercianti', testo: 'Pi\u00f9 denaro e relazioni che cultura, tra bottega e impresa.' },
    insegnanti: { nome: 'Insegnanti', testo: 'Molta cultura e un titolo, meno denaro.' },
    imprenditori: { nome: 'Imprenditori', testo: 'Molto capitale economico e sociale.' },
  },
  societa: {
    dati: {
      apri: 'Dati della societ\u00e0',
      titolo: (seme) => `Societ\u00e0 ${seme}`,
      intro: (n) => `La societ\u00e0 nasce dal codice: lo stesso codice d\u00e0 sempre le stesse ${n} famiglie di partenza. Poi cambia a ogni turno.`,
      cambio: (da, a, primo) => (primo ? n1(a) : `${n1(da)} \u2192 ${n1(a)}`),
      cambioFamiglie: (da, a, primo) => (primo ? `${a}` : `${da} \u2192 ${a}`),
      frecce: 'La freccia va dal valore di partenza a quello di adesso.',
      tua: 'la tua',
      tuo: 'il tuo',
      origini: 'Famiglie per origine, con la media dei capitali',
      colonneOrigini: ['Origine', 'Famiglie', 'Economico', 'Culturale', 'Sociale'],
      capitali: 'Come sono distribuiti i capitali adesso',
      colonneCapitali: ['Capitale', 'Il pi\u00f9 basso', 'A met\u00e0', 'Per stare nel 10% pi\u00f9 alto', 'Il pi\u00f9 alto', 'Il tuo'],
      campi: 'Famiglie per campo',
      colonneCampi: ['Campo', 'Famiglie'],
    },
    scheda: 'Societ\u00e0',
    intro: 'Ogni punto \u00e8 una famiglia. In orizzontale conta quanto pesa l\u2019economia rispetto alla cultura, in verticale il volume complessivo dei capitali e del titolo.',
    mappaTitolo: 'Mappa sociale',
    asseX: 'Cultura \u2190 \u2192 Economia',
    asseY: 'Volume complessivo',
    asseTurni: 'Turno',
    caricamento: 'Carico il grafico\u2026',
    sintesi: 'La mappa in parole',
    traiettoria: 'La tua traiettoria, turno per turno',
    colonne: ['Turno', 'Cultura \u2190 \u2192 Economia', 'Volume', 'Rango'],
    andamenti: 'Andamenti',
    andamentiVuoto: 'Con pi\u00f9 lucidit\u00e0 vedrai qui come cambiano nel tempo le abitudini e il valore dei titoli.',
    pratiche: 'Diffusione delle tue abitudini',
    praticheAsse: 'Famiglie che la seguono (%)',
    titoli: 'Valore dei titoli di studio',
    titoliAsse: 'Valore',
    ultimo: 'Ora',
    primo: 'All\u2019inizio',
    serie: 'Serie',
    gruppi: { altre: 'Altre famiglie', tu: 'La tua famiglia', traiettoria: 'Traiettoria', habitus: 'Abitudine della famiglia', scia: 'Scia dell\u2019abitudine' },
    legenda: 'Legenda: il punto grande \u00e8 la tua famiglia, i punti piccoli le altre; la linea \u00e8 la tua traiettoria.',
  },
  campi_scheda: {
    scheda: 'Campi',
    intro: 'Il campo \u00e8 l\u2019ambiente in cui lavora la famiglia. Ognuno pesa in modo diverso i capitali e il titolo, e il reddito dipende dal rango che hai l\u00ec, non dal valore assoluto.',
    conta: 'Che cosa conta',
    reddito: 'Reddito per turno',
    famiglie: 'Famiglie',
    stima: 'Se ci passassi',
    qui: 'Sei qui',
    rango: 'rango',
    pesi: { E: 'economico', K: 'culturale', T: 'titolo', S: 'sociale' },
    tabella: 'Confronto tra i quattro campi',
  },
  errore: {
    titolo: 'Qualcosa \u00e8 andato storto',
    testo: 'Il gioco ha incontrato un problema e non pu\u00f2 continuare da qui. La partita salvata non \u00e8 stata toccata.',
    torna: 'Torna all\u2019inizio',
  },
  inizio: {
    intro: 'Guidi una famiglia per tre generazioni in una societ\u00e0 di 300 famiglie. Tutto ci\u00f2 che ottieni vale in rapporto agli altri.',
    nuova: 'Nuova partita',
    riprendi: 'Riprendi la partita',
    importa: 'Importa un file',
    guida: 'Leggi la guida',
    glossario: 'Glossario',
    informazioni: 'Informazioni',
  },
  nuova: {
    titolo: 'Nuova partita',
    origine: 'Origine della famiglia',
    posta: 'Posta da inseguire',
    postaAiuto: 'La posta non d\u00e0 vantaggi: il bilancio dir\u00e0 se l\u2019hai raggiunta. Scegli l\u2019origine per vedere, per ogni posta, da dove parti e dove devi arrivare.',
    codice: 'Codice della societ\u00e0 (facoltativo)',
    codiceAiuto: 'Lo stesso codice d\u00e0 sempre la stessa societ\u00e0. Lascia vuoto per averne una a caso.',
    inizia: 'Inizia',
    mancaOrigine: 'Scegli l\u2019origine della famiglia per iniziare.',
    mancaPosta: 'Scegli la posta da inseguire per iniziare.',
    indietro: 'Indietro',
  },
  partita: {
    famiglia: 'Famiglia',
    origine: 'Origine',
    posta: 'La tua posta',
    codice: 'Codice della societ\u00e0',
    obiettivo: {
      partenza: 'Partenza',
      ora: 'Ora',
      arrivo: 'Da raggiungere',
      nota: 'Conta la situazione alla fine, dopo l\u2019ultimo passaggio di generazione.',
      ascesa: {
        arrivo: (d) =>
          d.richiesto === null
            ? 'calcolo in corso\u2026'
            : `rango nella societ\u00e0 di almeno ${rango1(d.richiesto)}, come nella terza migliore delle 20 partite di controllo (la media \u00e8 ${rango1(d.atteso)})`,
        valore: (d) => `rango nella societ\u00e0 ${rango1(d.rango)}`,
      },
      consacrazione: {
        arrivo: (d) => `rango nel campo di almeno ${perEccesso(d.richiesto)}, in Arte e cultura o in Scuola e istituzioni`,
        valore: (d) => `rango ${perDifetto(d.rangoCampo)} in ${it.campi[d.campo]}${d.campoValido ? '' : ', che non \u00e8 uno dei due campi richiesti'}`,
      },
      patrimonio: {
        arrivo: (d) => `tra le prime ${d.primi} famiglie per capitale economico; in questo momento servono ${eccesso1(d.soglia)} punti`,
        valore: (d) => `posizione ${d.posizione}, con ${difetto1(d.valore)} punti`,
      },
      radicamento: {
        arrivo: (d) => `tra le prime ${d.primi} famiglie per capitale sociale, senza cambiare campo; in questo momento servono ${eccesso1(d.soglia)} punti`,
        valore: (d) => `posizione ${d.posizione}, con ${difetto1(d.valore)} punti${d.restato ? '' : '. Hai cambiato campo: la posta non si pu\u00f2 pi\u00f9 raggiungere'}`,
      },
    },
    turno: (t, tot) => `Turno ${Math.min(t + 1, tot)} di ${tot}`,
    generazione: (g) => `Generazione ${g} di 3`,
    campo: 'Campo',
    rangoCampo: 'Rango nel campo',
    rangoAiuto: (r) => `${percentuale(r)} delle famiglie del campo sta sotto di te`,
    reddito: 'Reddito per turno',
    prestigio: 'Prestigio dei tuoi gusti',
    titolo: 'Titolo di studio',
    schedaTurno: 'Turno',
    schedaStile: 'Stile di vita',
    schedaSocieta: 'Societ\u00e0',
    schedaCampi: 'Campi',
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
    anteprimaFigli: 'Figli',
    annulla: 'Annulla le scelte',
    concludi: 'Concludi il turno',
    turnoVuoto: {
      titolo: 'Concludere senza aver speso tempo?',
      testo: (n) => `In questo turno hai ancora tutti i ${n} punti tempo. Se concludi adesso vanno persi.`,
      conferma: 'Concludi lo stesso',
      torna: 'Torna al turno',
    },
    esci: 'Esci',
    esporta: 'Esporta la partita',
    senzaSalvataggio: 'Questo browser non permette di conservare la partita: se chiudi la pagina andr\u00e0 persa. Puoi esportarla in un file.',
  },
  generazione: {
    titolo: 'Passa la mano',
    testo: (g, finita) => (finita ? 'La terza generazione ha finito il suo percorso.' : `Comincia la generazione ${g}.`),
    valoreTitolo: 'Valore del titolo quando \u00e8 stato ottenuto',
    trasmesso: 'Che cosa si trasmette',
    colonne: ['', 'Prima', 'Dopo'],
    titoloPrima: 'Titolo del genitore',
    titoloDopo: 'Titolo dell\u2019erede',
    continua: 'Continua',
  },
  fine: {
    titolo: 'Partita conclusa',
    testo: 'Hai guidato la famiglia per tre generazioni. Ecco che cosa lascia e che cosa non vedevi.',
    codice: (c) => `Codice della societ\u00e0: ${c}`,
    calcolo: 'Il bilancio si calcola facendo giocare la stessa famiglia in 20 partite di controllo, nella stessa societ\u00e0 e senza di te.',
    avanzamento: (f, t) => `Partita di controllo ${f} di ${t}`,
    errore: 'Il calcolo del bilancio non \u00e8 riuscito.',
    riprova: 'Riprova',
    bilancio: 'Il bilancio',
    fasce: {
      improbabile: 'Traiettoria improbabile',
      ascesa: 'In ascesa',
      probabile: 'Destino probabile',
      declino: 'In declino',
      caduta: 'Caduta',
    },
    fasceTesto: {
      improbabile: 'Da quell\u2019origine era molto improbabile arrivare dove sei arrivato.',
      ascesa: 'Sei arrivato un po\u2019 pi\u00f9 in alto di quanto ci si potesse aspettare da quell\u2019origine.',
      probabile: 'Sei arrivato pi\u00f9 o meno dove ci si poteva aspettare da quell\u2019origine.',
      declino: 'Sei arrivato un po\u2019 pi\u00f9 in basso di quanto ci si potesse aspettare da quell\u2019origine.',
      caduta: 'Sei arrivato molto pi\u00f9 in basso di quanto ci si potesse aspettare da quell\u2019origine.',
    },
    numeri: (v) =>
      `La famiglia supera il ${percentuale(v.rango)} delle altre. Nelle ${v.controllo.n} partite di controllo la media \u00e8 ${percentuale(v.controllo.media)}, da ${percentuale(v.controllo.min)} a ${percentuale(v.controllo.max)}. Lo scarto \u00e8 di ${segno(v.scarto * 100)} punti.`,
    postaTitolo: 'La tua posta',
    postaRaggiunta: 'Raggiunta',
    postaMancata: 'Non raggiunta',
    posta: {
      ascesa: (d) =>
        `Serviva un rango di almeno ${rango1(d.richiesto)}, come nella terza migliore delle 20 partite di controllo: ${d.raggiunta ? 'sei arrivato a' : 'ti sei fermato a'} ${rango1(d.rango)}.`,
      consacrazione: (d) =>
        d.campoValido
          ? `Hai finito in ${it.campi[d.campo].toLowerCase()} con un rango del ${percentuale(d.rangoCampo)} nel campo; ne servivano almeno ${percentuale(d.richiesto)}.`
          : `Hai finito in ${it.campi[d.campo].toLowerCase()}: la consacrazione si ottiene in Arte e cultura o in Scuola e istituzioni.`,
      patrimonio: (d) => `Per capitale economico la famiglia \u00e8 la numero ${d.posizione}; per la posta bisognava stare tra le prime ${d.primi}.`,
      radicamento: (d) =>
        d.restato
          ? `Non hai mai lasciato il campo di partenza e per capitale sociale sei la numero ${d.posizione}; ne servivano le prime ${d.primi}.`
          : 'Hai lasciato il campo di partenza, e la posta chiedeva di restarci.',
    },
    rivelazioni: 'Le rivelazioni',
    nascosteTitolo: 'Ci\u00f2 che non vedevi',
    nascosteIntro:
      'Alcune pratiche della societ\u00e0 erano fuori dalla tua vista: non ti venivano offerte e non sapevi che esistessero. Queste sono rimaste nascoste pi\u00f9 a lungo.',
    nascosteNessuna: 'Non \u00e8 rimasta nascosta nessuna pratica: le hai viste tutte.',
    nascosta: (x, origini) =>
      `${x.turniNascosta} turni su ${x.turniRegistrati}${x.finoAllaFine ? ', ancora nascosta alla fine' : ''}. Seguita da ${x.seguaci} ${x.seguaci === 1 ? 'famiglia' : 'famiglie'}${origini ? `: ${origini}` : ''}.`,
    nascosteChiusura:
      'Che cosa si vede dipende da dove si sta: alcune pratiche non arrivano a chi parte da certe origini, senza che nessuno lo decida.',
    mappaTitolo: 'La tua traiettoria',
    mappaIntro: 'Il percorso della famiglia sulla mappa sociale, dall\u2019origine alla fine. La scia mostra l\u2019abitudine della famiglia, che arriva in ritardo sulla posizione.',
    mappaSintesi: (m) => [
      `Alla fine l\u2019abitudine della famiglia dista ${n1(m.distanzaFinale)} dalla posizione reale.`,
      ...(m.distanzaMedia === null ? [] : [`Durante la partita la distanza media \u00e8 stata di ${n1(m.distanzaMedia)}.`]),
    ],
    mappaTabella: 'La traiettoria, turno per turno',
    mode: 'Le mode che sono passate',
    modeIntro:
      'In ogni ambito, a un certo punto, compare una pratica nuova. Il grafico mostra quante famiglie la seguono: quando si diffonde, smette di distinguere.',
    modeAsse: 'Famiglie che la seguono (%)',
    modeColonne: ['Pratica', 'Dal turno', 'Diffusione finale', 'Valore distintivo (dall\u2019inizio alla fine)'],
    titoliTitolo: 'Il valore dei titoli',
    titoliIntro:
      'Un titolo vale meno man mano che molti lo ottengono. Per ogni generazione: il titolo con cui \u00e8 partita, quanto valeva allora e quanto vale oggi.',
    titoliColonne: ['Turno', 'Titolo', 'Valore alla consegna', 'Valore oggi'],
    rigioca: 'Rigioca questa societ\u00e0 da un\u2019altra origine',
    rigiocaTesto:
      'Stesso codice, stessa societ\u00e0, stesse mode: cambia solo la famiglia da cui parti. Alla fine un confronto affianca le due partite.',
    rigiocaScelta: 'Origine',
    rigiocaPulsante: (nome) => `Gioca da: ${nome}`,
    confronto: 'Le due partite a confronto',
    confrontoColonne: ['Origine', 'Posta', 'Pratiche visibili all\u2019inizio', 'Tempo all\u2019inizio', 'Rango finale', 'Scarto', 'Esito'],
    confrontoNota: 'Il rango finale parte da posizioni diverse: per confrontare le due partite conta lo scarto.',
    si: 's\u00ec',
    no: 'no',
    nuova: 'Nuova partita',
    nascosteAltre: (n) => `Mostra le altre ${n}`,
  },
  salvataggio: {
    scelta: 'Scegli un file di partita',
    errori: {
      'file-non-valido': 'Il file non \u00e8 una partita valida. La partita in corso non \u00e8 stata toccata.',
      'file-troppo-recente': 'Il file viene da una versione pi\u00f9 recente del gioco.',
      'salvataggio-non-valido': 'Il salvataggio non si pu\u00f2 leggere.',
      'tempo-superato': 'Hai assegnato pi\u00f9 tempo di quello disponibile.',
      'evento-da-risolvere': 'Un evento aspetta una tua risposta.',
      'capitale-insufficiente': 'Non hai abbastanza capitale per queste riconversioni.',
      'riconversione-ripetuta': 'Ogni riconversione si pu\u00f2 fare una sola volta per turno.',
    },
  },
};

/** Sentences of the chronicle, from the keys and numbers returned by the engine. */
function frasiCronaca(cronaca, lucidita = 0, esperto = false) {
  const lucido = esperto || lucidita >= 1;
  const righe = [];
  const nome = { E: 'economico', K: 'culturale', S: 'sociale' };
  for (const c of cronaca) {
    if (c.k === 'cambioCampo') {
      righe.push({ id: 'campo', testo: `Hai cambiato campo: ora lavori in ${it.campi[c.campo] ?? ''}.` });
    }
    if (c.k === 'socioanalisi') {
      const amb = AMBITI[c.ambito];
      righe.push({
        id: 'socioanalisi',
        testo:
          c.rivelata === null
            ? `Socioanalisi (${it.ambiti[amb].toLowerCase()}): non scopri nulla di nuovo, ma vedi meglio la tua situazione.`
            : `Socioanalisi (${it.ambiti[amb].toLowerCase()}): scopri \u00ab${it.pratiche[amb][c.rivelata % 6]}\u00bb: un\u2019abitudine che non avevi mai considerata.`,
      });
    }
    if (c.k === 'cambioPratica') {
      const amb = AMBITI[c.ambito];
      righe.push({ id: 'pratica', testo: `${it.ambiti[amb]}: ora segui \u00ab${it.pratiche[amb][c.tipo]}\u00bb.` });
    }
  }
  for (const c of cronaca) {
    if (c.k === 'riconversione') righe.push({ id: `riconv-${c.id}`, testo: `${it.riconversioni.nomi[c.id]}: fatto.` });
    if (c.k === 'evento') {
      const ev = it.eventi[c.id];
      const r = ev?.risposte[c.risposta];
      if (r) righe.push({ id: `evento-${c.id}`, testo: `${ev.titolo}. ${c.ok ? r.esito : (r.esitoAltrimenti ?? r.esito)}` });
    }
  }
  const cause = cronaca.find((c) => c.k === 'cause');
  const variazione = (cap) => cronaca.find((c) => c.k === 'variazione' && c.capitale === cap);
  for (const cap of ['E', 'K', 'S']) {
    const v = variazione(cap);
    if (!v || Math.abs(v.a - v.da) < 0.5) continue;
    const verbo = v.a > v.da ? 'sale' : 'scende';
    righe.push({ id: `var-${cap}`, testo: `Il capitale ${nome[cap]} ${verbo} di ${n1(Math.abs(v.a - v.da))}.`, tono: v.a > v.da ? 'su' : 'giu' });
    if (!cause) continue;
    if (cap === 'E') {
      righe.push({ id: 'causa-E', causa: true, testo: `Il reddito del tuo campo vale ${n1(cause.reddito)}; spese e abitudini ne tolgono ${n1(cause.spese)}.` });
    } else if (cap === 'K') {
      righe.push({ id: 'causa-K', causa: true, testo: `Le tue abitudini aggiungono ${n1(cause.incrementoK)} alla cultura, la dimenticanza ne toglie ${n1(cause.decadimentoK)}.` });
    } else {
      const livello = livelloPrestigio(cause.prestigio);
      const testo = lucido
        ? `Il prestigio dei tuoi gusti \u00e8 ${livello}: ${cause.rare} delle tue abitudini ${cause.rare === 1 ? '\u00e8 ancora rara' : 'sono ancora rare'}.`
        : livello === 'alto'
          ? 'I tuoi gusti fanno ancora colpo.'
          : livello === 'medio'
            ? 'I tuoi gusti passano senza farsi notare.'
            : 'Qualcosa nei tuoi gusti non fa pi\u00f9 colpo.';
      righe.push({ id: 'causa-S', causa: true, testo });
    }
  }
  if (righe.length === 0) righe.push({ id: 'calma', testo: 'Un turno tranquillo: nulla \u00e8 cambiato in modo rilevante.' });
  return righe;
}

/** The social map in words: the text alternative of the chart. */
function sintesiMappa(societa) {
  const g = societa.giocatore;
  const righe = [
    `Il volume complessivo della famiglia \u00e8 ${n1(g.V)} su 100: ${percentuale(g.rango)} delle famiglie sta sotto di te.`,
    `Sul piano cultura-economia pesa di pi\u00f9 il capitale ${g.x >= 0 ? 'economico' : 'culturale'} (scarto ${n1(Math.abs(g.x))}). ${percentuale(societa.quotaPiuCultura)} delle altre famiglie \u00e8 pi\u00f9 orientato alla cultura di te.`,
  ];
  const t = societa.traiettoria;
  if (t.length > 1) {
    const dx = t[t.length - 1].x - t[0].x;
    const dV = t[t.length - 1].V - t[0].V;
    righe.push(
      `Dall\u2019inizio la posizione \u00e8 cambiata di ${segno(dx)} sull\u2019asse cultura-economia e di ${segno(dV)} nel volume.`
    );
  }
  if (societa.habitus) {
    const h = societa.habitus;
    const scarto = Math.hypot(h.x - g.x, h.V - g.V);
    righe.push(
      `Il punto a cui la famiglia \u00e8 abituata \u00e8 a ${n1(h.x)} sull\u2019asse e a ${n1(h.V)} di volume: tra questo e la posizione reale c\u2019\u00e8 uno scarto di ${n1(scarto)}.`
    );
  }
  return righe;
}

/** Short description of the weights of a field, from the largest. */
function descriviPesi(pesi) {
  return Object.entries(pesi)
    .sort((a, b) => b[1] - a[1])
    .map(([c, p]) => `${it.campi_scheda.pesi[c]} ${percentuale(p)}`)
    .join(', ');
}

/** Series of a time chart in words: first value, last value, direction. */
function descriviSerie(nome, punti, campo, formato = n1) {
  const primo = punti[0][campo];
  const ultimo = punti[punti.length - 1][campo];
  const verso = Math.abs(ultimo - primo) < 0.01 ? 'stabile' : ultimo > primo ? 'in salita' : 'in calo';
  return `${nome}: ${formato(primo)} \u2192 ${formato(ultimo)} (${verso})`;
}

export default { ...it, num, n1, intero, percentuale, segno, frasiCronaca, sintesiMappa, descriviPesi, descriviSerie };
