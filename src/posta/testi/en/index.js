// Every English string of the game interface lives here, plus the sentences of
// the chronicle (the engine only returns keys and numbers). Same keys as
// it/index.js: a test compares them. testi/index.js picks the bundle by the
// language of the page.
import { AMBITI } from '../../data/pratiche.js';
import { livelloPrestigio } from '../../engine/vista.js';
import eventi from './eventi.js';
import frasi from './frasi.js';
import guida from './guida.js';
import novita from './novita.js';
import glossario from './glossario.js';

const num = (x, d = 1) => x.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
const n1 = (x) => num(x, 1);
const intero = (x) => num(x, 0);
const percentuale = (x) => `${Math.round(x * 100)}%`;
// Goals are rounded up and results down, so that a result never looks enough when it is not.
const perEccesso = (x) => `${n1(Math.ceil(x * 1000 - 1e-6) / 10)}%`;
const perDifetto = (x) => `${n1(Math.floor(x * 1000 + 1e-6) / 10)}%`;
const eccesso1 = (x) => n1(Math.ceil(x * 10 - 1e-6) / 10);
// The ascent compares two ranks of the same kind: equal ranks have to read the same.
const rango1 = (x) => `${n1(x * 100)}%`;
const ordinale = (n) => ['first', 'second', 'third', 'fourth', 'fifth'][n - 1];
const difetto1 = (x) => n1(Math.floor(x * 10 + 1e-6) / 10);
const segno = (x) => `${x >= 0 ? '+' : '\u2212'}${n1(Math.abs(x))}`;
const plurale = (n, uno, molti) => (n === 1 ? uno : molti);

const en = {
  eventi,
  frasi,
  guida,
  novita,
  ...glossario,
  titolo: 'What\u2019s at Stake',
  chiudi: 'Close',
  sezioni: 'Sections',
  nellUltimoTurno: 'since last turn',
  virgolette: ['\u201c', '\u201d'],
  capitali: { E: 'Economic capital', K: 'Cultural capital', S: 'Social capital' },
  capitaliBrevi: { E: 'Economic', K: 'Cultural', S: 'Social' },
  titoli: ['No qualification', 'Compulsory schooling', 'Diploma', 'Degree', 'Selective degree'],
  campi: {
    impresa: 'Business',
    istituzioni: 'Education and institutions',
    arte: 'Art and culture',
    mestieri: 'Trades and neighbourhood',
  },
  pratiche: {
    cibo: ['Big family Sunday lunch', 'Takeaway and Saturday pizza', 'Barbecue with lots of guests', 'Home-cooked world cuisine', 'Acclaimed restaurant', 'Fermentation and natural wines'],
    musica: ['Songs on the radio', 'Festivals on TV', 'Big stadium concerts', 'Jazz and chamber music', 'Opera opening night', 'Experimental electronics'],
    sport: ['Five-a-side with friends', 'Neighbourhood gym', 'Motorbikes and engines', 'Hiking', 'Sailing and golf', 'Climbing remote routes'],
    casa: ['Solid, practical furniture', 'Matching flat-pack furnishing', 'Grand living room and big screen', 'Books everywhere and second-hand furniture', 'Antiques and an architect', 'Near-empty spaces, designer pieces'],
    vacanze: ['Visiting relatives', 'Seaside camping', 'All-inclusive resort', 'Art cities by train', 'Own mountain house', 'Home in an abandoned village'],
    cultura: ['Weeklies and crosswords', 'Bestsellers', 'Theme parks and big events', 'Essays and arthouse cinema', 'Invitation-only exhibitions', 'Performances in squatted spaces'],
  },
  poste: {
    ascesa: { nome: 'Ascent', descrizione: 'Rise higher than this origin could have expected.',
      obiettivo: (p) => `Goal: to end up at least as high as the ${ordinale(p.miglioreNumero)} best of 20 games played automatically from the same origin.` },
    consacrazione: { nome: 'Consecration', descrizione: 'Reach the top of art and culture, or of education and institutions.',
      obiettivo: (p) => `Goal: a rank in the field of at least ${percentuale(p.rangoCampo)}, in Art and culture or in Education and institutions.` },
    patrimonio: { nome: 'Wealth', descrizione: 'End up among the richest families in the society.',
      obiettivo: (p, tot) => `Goal: to be among the first ${p.primi} families out of ${tot} for economic capital.` },
    radicamento: { nome: 'Roots', descrizione: 'Have one of the widest networks of relationships, without leaving the field you started in.',
      obiettivo: (p, tot) => `Goal: to be among the first ${p.primi} families out of ${tot} for social capital, without ever changing field.` },
  },
  ambiti: { cibo: 'Food', musica: 'Music', sport: 'Sport', casa: 'Home', vacanze: 'Holidays', cultura: 'Culture' },
  etichette: { naturale: 'Natural', nonPerNoi: '\u201cNot for us\u201d', sotto: '\u201cBeneath us\u201d', rivelata: 'Discovered' },
  fraseRivelata: 'You had never considered it: now you can see it.',
  prestigio: { basso: 'low', medio: 'medium', alto: 'high' },
  azioni: {
    lavoro: { nome: 'Work more', testo: 'Raises economic capital.' },
    cultura: { nome: 'Cultivate yourself', testo: 'Raises cultural capital, more if the family is used to culture.' },
    relazioni: { nome: 'Cultivate relationships', testo: 'Raises social capital, at a small economic cost.' },
    figli: { nome: 'Look after the children', testo: 'Prepares the handover to the next generation, at a small economic cost.' },
  },
  riconversioni: {
    titolo: 'Conversions',
    aiuto: 'Exchanges from one capital to another: something is always lost and you often have to wait. Each costs 1 time point and can be done once per turn.',
    nomi: {
      scuole: 'Schools and private lessons',
      ospitalita: 'Hospitality and donations',
      corsi: 'Courses, trips, collections',
      favore: 'Ask for a favour',
      raccomandazione: 'Get a recommendation',
      consulenze: 'Consultancy',
    },
    // The sentence is built from the numbers of the rules, so it cannot drift from them.
    spende: (r) => {
      const nome = { E: 'economic', K: 'cultural', S: 'social' };
      const parti = Object.entries(r.spende).map(([c, q]) => `${q} of ${nome[c]} capital`);
      return parti.length === 0 ? 'No capital: you use the culture you have' : `You spend ${parti.join(' and ')}`;
    },
    ottiene: (r) => {
      const quando = r.dopo === 0 ? 'at once' : r.dopo === 1 ? 'after 1 turn' : `after ${r.dopo} turns`;
      const nome = { E: 'economic capital', K: 'cultural capital', S: 'social capital' };
      if (r.ottiene.inv !== undefined) return `you get ${intero(r.ottiene.inv)} points of preparation for the children, ${quando}`;
      if (r.ottiene.Q !== undefined) return `for the next ${r.durata} turns you count for more in your field (+${intero(r.ottiene.Q)} strength)`;
      const [c, q] = Object.entries(r.ottiene)[0];
      return `you get ${n1(q)} of ${nome[c]}, ${quando}`;
    },
    manca: 'You do not have enough capital',
    inArrivo: 'On the way',
    tra: (n) => (n <= 1 ? 'next turn' : `in ${n} turns`),
    raccomandazione: (n) => `You are recommended for ${n} more ${plurale(n, 'turn', 'turns')}.`,
  },
  evento: {
    titolo: 'An event',
    aiuto: 'An event is waiting: decide how to respond before ending the turn.',
    rispondi: 'Respond',
    risposta: 'Your response',
    cambia: 'Change response',
    istruzione: 'How do you respond?',
    dopo: 'Decide later',
  },
  origini: {
    operai: { nome: 'Workers', testo: 'Little starting capital, a solid neighbourhood network.' },
    impiegati: { nome: 'Office workers', testo: 'A bit of everything: a diploma and a post in an institution.' },
    commercianti: { nome: 'Shopkeepers', testo: 'More money and relationships than culture, between shop and business.' },
    insegnanti: { nome: 'Teachers', testo: 'Plenty of culture and a degree, less money.' },
    imprenditori: { nome: 'Entrepreneurs', testo: 'A lot of economic and social capital.' },
  },
  societa: {
    dati: {
      apri: 'Society figures',
      titolo: (seme) => `Society ${seme}`,
      intro: (n) => `The society is built from the code: the same code always gives the same ${n} families at the start. Then it changes every turn.`,
      cambio: (da, a, primo) => (primo ? n1(a) : `${n1(da)} \u2192 ${n1(a)}`),
      cambioFamiglie: (da, a, primo) => (primo ? `${a}` : `${da} \u2192 ${a}`),
      frecce: 'The arrow goes from the starting value to the present one.',
      tua: 'yours',
      tuo: 'yours',
      origini: 'Families by origin, with their average capitals',
      colonneOrigini: ['Origin', 'Families', 'Economic', 'Cultural', 'Social'],
      capitali: 'How capitals are distributed now',
      colonneCapitali: ['Capital', 'Lowest', 'Middle', 'To be in the top 10%', 'Highest', 'Yours'],
      campi: 'Families by field',
      colonneCampi: ['Field', 'Families'],
    },
    scheda: 'Society',
    intro: 'Each dot is a family. Horizontally, how much economy weighs against culture; vertically, the overall volume of capitals and qualification.',
    mappaTitolo: 'Social map',
    asseX: 'Culture \u2190 \u2192 Economy',
    asseY: 'Overall volume',
    asseTurni: 'Turn',
    caricamento: 'Loading the chart\u2026',
    sintesi: 'The map in words',
    traiettoria: 'Your trajectory, turn by turn',
    colonne: ['Turn', 'Culture \u2190 \u2192 Economy', 'Volume', 'Rank'],
    andamenti: 'Trends',
    andamentiVuoto: 'With more lucidity you will see here how habits and the value of qualifications change over time.',
    pratiche: 'Spread of your habits',
    praticheAsse: 'Families that follow it (%)',
    titoli: 'Value of the qualifications',
    titoliAsse: 'Value',
    ultimo: 'Now',
    primo: 'At the start',
    serie: 'Series',
    gruppi: { altre: 'Other families', tu: 'Your family', traiettoria: 'Trajectory', habitus: 'The family\u2019s habit', scia: 'Trail of the habit' },
    legenda: 'Key: the large dot is your family, the small dots are the others; the line is your trajectory.',
  },
  campi_scheda: {
    scheda: 'Fields',
    intro: 'The field is the environment the family works in. Each weighs the capitals and the qualification differently, and income depends on the rank you hold there, not on the absolute value.',
    conta: 'What counts',
    reddito: 'Income per turn',
    famiglie: 'Families',
    stima: 'If you moved there',
    qui: 'You are here',
    rango: 'rank',
    pesi: { E: 'economic', K: 'cultural', T: 'qualification', S: 'social' },
    tabella: 'Comparison of the four fields',
  },
  errore: {
    titolo: 'Something went wrong',
    testo: 'The game ran into a problem and cannot go on from here. The saved game has not been touched.',
    torna: 'Back to the start',
  },
  inizio: {
    intro: 'You lead a family for three generations in a society of 300 families. Everything you achieve counts in relation to the others.',
    nuova: 'New game',
    riprendi: 'Resume the game',
    importa: 'Import a file',
    guida: 'Read the guide',
    glossario: 'Glossary',
    informazioni: 'About',
  },
  nuova: {
    titolo: 'New game',
    origine: 'Origin of the family',
    posta: 'Stake to pursue',
    postaAiuto: 'The stake gives no advantages: the balance will say whether you reached it. Choose the origin to see, for each stake, where you start and what you have to reach.',
    codice: 'Society code (optional)',
    codiceAiuto: 'The same code always gives the same society. Leave empty to get a random one.',
    inizia: 'Start',
    mancaOrigine: 'Choose the origin of the family to start.',
    mancaPosta: 'Choose the stake to pursue to start.',
    indietro: 'Back',
  },
  partita: {
    famiglia: 'Family',
    origine: 'Origin',
    posta: 'Your stake',
    codice: 'Society code',
    obiettivo: {
      partenza: 'Start',
      ora: 'Now',
      arrivo: 'To reach',
      nota: 'What counts is the situation at the end, after the last handover.',
      ascesa: {
        arrivo: (d) =>
          d.richiesto === null
            ? 'working it out\u2026'
            : `a rank in society of at least ${rango1(d.richiesto)}, as in the third best of the 20 control games (the average is ${rango1(d.atteso)})`,
        valore: (d) => `rank in society ${rango1(d.rango)}`,
      },
      consacrazione: {
        arrivo: (d) => `a rank in the field of at least ${perEccesso(d.richiesto)}, in Art and culture or in Education and institutions`,
        valore: (d) => `rank ${perDifetto(d.rangoCampo)} in ${en.campi[d.campo]}${d.campoValido ? '' : ', which is not one of the two required fields'}`,
      },
      patrimonio: {
        arrivo: (d) => `among the first ${d.primi} families for economic capital; right now it takes ${eccesso1(d.soglia)} points`,
        valore: (d) => `position ${d.posizione}, with ${difetto1(d.valore)} points`,
      },
      radicamento: {
        arrivo: (d) => `among the first ${d.primi} families for social capital, without changing field; right now it takes ${eccesso1(d.soglia)} points`,
        valore: (d) => `position ${d.posizione}, with ${difetto1(d.valore)} points${d.restato ? '' : '. You changed field: the stake can no longer be reached'}`,
      },
    },
    turno: (t, tot) => `Turn ${Math.min(t + 1, tot)} of ${tot}`,
    generazione: (g) => `Generation ${g} of 3`,
    campo: 'Field',
    rangoCampo: 'Rank in the field',
    rangoAiuto: (r) => `${percentuale(r)} of the families in the field are below you`,
    reddito: 'Income per turn',
    prestigio: 'Prestige of your tastes',
    titolo: 'Qualification',
    schedaTurno: 'Turn',
    schedaStile: 'Way of life',
    schedaSocieta: 'Society',
    schedaCampi: 'Fields',
    cronaca: 'Chronicle',
    cronacaVuota: 'The first turn starts now. The story of what changes will appear here.',
    tempo: 'Time',
    tempoRimasto: (r, tot) => `${r} of ${tot} time points to assign`,
    azioniTitolo: 'Where you spend your time',
    azioniAiuto: 'Each point buys an action. Repeating the same action in the same turn always gives less.',
    piu: (nome) => `One more point: ${nome}`,
    meno: (nome) => `One point less: ${nome}`,
    altreAzioni: 'Other actions',
    socioanalisi: 'Socioanalysis',
    socioanalisiAiuto: (t) =>
      `You stop to reflect on your way of life and your tastes, in an area of your choice. It costs ${t} time points, once per turn.`,
    socioanalisiNessuna: 'No reflection this turn',
    lucidita: 'Lucidity',
    luciditaTesto: (n) => `${n} of 3`,
    valoreTitolo: 'Value of your qualification',
    fuoriVista: (n) => (n === 1 ? '1 practice out of your sight' : `${n} practices out of your sight`),
    diffusione: (x) => `followed by ${percentuale(x)} of the families`,
    distintivo: (x) => `distinctive value ${num(x, 2)}`,
    andamento: { sale: 'rising', scende: 'falling', stabile: 'steady' },
    cambioCampo: 'Change field',
    cambioCampoAiuto: (t) => `It costs ${t} time points and can be done once every 5 turns.`,
    restaCampo: (nome) => `Stay in ${nome}`,
    campoStima: (rango, reddito) => `estimated rank ${percentuale(rango)}, income about ${n1(reddito)}`,
    campoAttesa: (n) => `available in ${n} turns`,
    stileTitolo: 'Your habits',
    stileAiuto: 'You can change only one habit per turn. It costs 1 time point, 2 if it is not your kind of thing.',
    resta: (nome) => `Keep \u201c${nome}\u201d`,
    troppoCostosa: 'too expensive',
    costo: (c) => `${c} time ${plurale(c, 'point', 'points')}`,
    anteprima: 'Certain effect of the actions',
    anteprimaVuota: 'No action chosen.',
    anteprimaFigli: 'Children',
    annulla: 'Undo the choices',
    concludi: 'End the turn',
    turnoVuoto: {
      titolo: 'End the turn without spending any time?',
      testo: (n) => `You still have all ${n} time points of this turn. If you end it now they are lost.`,
      conferma: 'End it anyway',
      torna: 'Back to the turn',
    },
    esci: 'Leave',
    esporta: 'Export the game',
    senzaSalvataggio: 'This browser does not let the game be kept: if you close the page it will be lost. You can export it to a file.',
  },
  generazione: {
    titolo: 'Passing the baton',
    testo: (g, finita) => (finita ? 'The third generation has completed its course.' : `Generation ${g} begins.`),
    valoreTitolo: 'Value of the qualification when obtained',
    trasmesso: 'What is passed on',
    colonne: ['', 'Before', 'After'],
    titoloPrima: 'Parent\u2019s qualification',
    titoloDopo: 'Heir\u2019s qualification',
    continua: 'Continue',
  },
  fine: {
    titolo: 'Game over',
    testo: 'You have led the family for three generations. Here is what it leaves behind, and what you could not see.',
    codice: (c) => `Society code: ${c}`,
    calcolo: 'The balance is worked out by playing the same family in 20 control games, in the same society and without you.',
    avanzamento: (f, t) => `Control game ${f} of ${t}`,
    errore: 'The balance could not be worked out.',
    riprova: 'Try again',
    bilancio: 'The balance',
    fasce: {
      improbabile: 'Unlikely trajectory',
      ascesa: 'Rising',
      probabile: 'Probable destiny',
      declino: 'Declining',
      caduta: 'Fall',
    },
    fasceTesto: {
      improbabile: 'From that origin it was very unlikely to end up where you did.',
      ascesa: 'You ended up a little higher than could be expected from that origin.',
      probabile: 'You ended up more or less where could be expected from that origin.',
      declino: 'You ended up a little lower than could be expected from that origin.',
      caduta: 'You ended up much lower than could be expected from that origin.',
    },
    numeri: (v) =>
      `The family is ahead of ${percentuale(v.rango)} of the others. In the ${v.controllo.n} control games the average is ${percentuale(v.controllo.media)}, from ${percentuale(v.controllo.min)} to ${percentuale(v.controllo.max)}. The gap is ${segno(v.scarto * 100)} points.`,
    postaTitolo: 'Your stake',
    postaRaggiunta: 'Reached',
    postaMancata: 'Not reached',
    posta: {
      ascesa: (d) =>
        `It needed a rank of at least ${rango1(d.richiesto)}, as in the third best of the 20 control games: ${d.raggiunta ? 'you reached' : 'you stopped at'} ${rango1(d.rango)}.`,
      consacrazione: (d) =>
        d.campoValido
          ? `You ended in ${en.campi[d.campo].toLowerCase()} with a rank of ${percentuale(d.rangoCampo)} in the field; at least ${percentuale(d.richiesto)} was needed.`
          : `You ended in ${en.campi[d.campo].toLowerCase()}: consecration is earned in Art and culture or in Education and institutions.`,
      patrimonio: (d) => `By economic capital the family is number ${d.posizione}; the stake required being among the first ${d.primi}.`,
      radicamento: (d) =>
        d.restato
          ? `You never left your starting field, and by social capital you are number ${d.posizione}; the first ${d.primi} were needed.`
          : 'You left your starting field, and the stake asked you to stay in it.',
    },
    rivelazioni: 'The revelations',
    nascosteTitolo: 'What you could not see',
    nascosteIntro:
      'Some practices in the society were out of your sight: they were not offered to you and you did not know they existed. These stayed hidden the longest.',
    nascosteNessuna: 'No practice stayed hidden: you saw them all.',
    nascosta: (x, origini) =>
      `${x.turniNascosta} turns out of ${x.turniRegistrati}${x.finoAllaFine ? ', still hidden at the end' : ''}. Followed by ${x.seguaci} ${x.seguaci === 1 ? 'family' : 'families'}${origini ? `: ${origini}` : ''}.`,
    nascosteChiusura:
      'What you see depends on where you stand: some practices do not reach those who start from certain origins, and nobody decides that.',
    mappaTitolo: 'Your trajectory',
    mappaIntro: 'The path of the family on the social map, from its origin to the end. The trail shows the family\u2019s habit, which arrives late on the position.',
    mappaSintesi: (m) => [
      `At the end the family\u2019s habit is ${n1(m.distanzaFinale)} away from its real position.`,
      ...(m.distanzaMedia === null ? [] : [`During the game the average distance was ${n1(m.distanzaMedia)}.`]),
    ],
    mappaTabella: 'The trajectory, turn by turn',
    mode: 'The fashions that passed',
    modeIntro:
      'In each area, at some point, a new practice appears. The chart shows how many families follow it: when it spreads, it stops setting people apart.',
    modeAsse: 'Families that follow it (%)',
    modeColonne: ['Practice', 'From turn', 'Final spread', 'Distinctive value (start to end)'],
    titoliTitolo: 'The value of qualifications',
    titoliIntro:
      'A qualification is worth less as more people obtain it. For each generation: the qualification it started with, what it was worth then and what it is worth now.',
    titoliColonne: ['Turn', 'Qualification', 'Value at handover', 'Value now'],
    rigioca: 'Play this society again from another origin',
    rigiocaTesto:
      'Same code, same society, same fashions: only the family you start from changes. At the end a comparison puts the two games side by side.',
    rigiocaScelta: 'Origin',
    rigiocaPulsante: (nome) => `Play from: ${nome}`,
    confronto: 'The two games compared',
    confrontoColonne: ['Origin', 'Stake', 'Practices in sight at the start', 'Time at the start', 'Final rank', 'Gap', 'Outcome'],
    confrontoNota: 'The final rank starts from different positions: to compare the two games, the gap is what counts.',
    si: 'yes',
    no: 'no',
    nuova: 'New game',
    nascosteAltre: (n) => `Show the other ${n}`,
  },
  salvataggio: {
    scelta: 'Choose a game file',
    errori: {
      'file-non-valido': 'The file is not a valid game. The game in progress has not been touched.',
      'file-troppo-recente': 'The file comes from a newer version of the game.',
      'salvataggio-non-valido': 'The saved game cannot be read.',
      'tempo-superato': 'You have assigned more time than is available.',
      'evento-da-risolvere': 'An event is waiting for your response.',
      'capitale-insufficiente': 'You do not have enough capital for these conversions.',
      'riconversione-ripetuta': 'Each conversion can be done only once per turn.',
    },
  },
};

/** Sentences of the chronicle, from the keys and numbers returned by the engine. */
function frasiCronaca(cronaca, lucidita = 0, esperto = false) {
  const lucido = esperto || lucidita >= 1;
  const righe = [];
  const nome = { E: 'economic', K: 'cultural', S: 'social' };
  for (const c of cronaca) {
    if (c.k === 'cambioCampo') {
      righe.push({ id: 'campo', testo: `You changed field: you now work in ${en.campi[c.campo] ?? ''}.` });
    }
    if (c.k === 'socioanalisi') {
      const amb = AMBITI[c.ambito];
      righe.push({
        id: 'socioanalisi',
        testo:
          c.rivelata === null
            ? `Socioanalysis (${en.ambiti[amb].toLowerCase()}): you find nothing new, but you see your situation better.`
            : `Socioanalysis (${en.ambiti[amb].toLowerCase()}): you discover \u201c${en.pratiche[amb][c.rivelata % 6]}\u201d: a habit you had never considered.`,
      });
    }
    if (c.k === 'cambioPratica') {
      const amb = AMBITI[c.ambito];
      righe.push({ id: 'pratica', testo: `${en.ambiti[amb]}: you now follow \u201c${en.pratiche[amb][c.tipo]}\u201d.` });
    }
  }
  for (const c of cronaca) {
    if (c.k === 'riconversione') righe.push({ id: `riconv-${c.id}`, testo: `${en.riconversioni.nomi[c.id]}: done.` });
    if (c.k === 'evento') {
      const ev = en.eventi[c.id];
      const r = ev?.risposte[c.risposta];
      if (r) righe.push({ id: `evento-${c.id}`, testo: `${ev.titolo}. ${c.ok ? r.esito : (r.esitoAltrimenti ?? r.esito)}` });
    }
  }
  const cause = cronaca.find((c) => c.k === 'cause');
  const variazione = (cap) => cronaca.find((c) => c.k === 'variazione' && c.capitale === cap);
  for (const cap of ['E', 'K', 'S']) {
    const v = variazione(cap);
    if (!v || Math.abs(v.a - v.da) < 0.5) continue;
    const verbo = v.a > v.da ? 'rises' : 'falls';
    righe.push({ id: `var-${cap}`, testo: `${nome[cap][0].toUpperCase()}${nome[cap].slice(1)} capital ${verbo} by ${n1(Math.abs(v.a - v.da))}.`, tono: v.a > v.da ? 'su' : 'giu' });
    if (!cause) continue;
    if (cap === 'E') {
      righe.push({ id: 'causa-E', causa: true, testo: `The income of your field is ${n1(cause.reddito)}; expenses and habits take ${n1(cause.spese)} off it.` });
    } else if (cap === 'K') {
      righe.push({ id: 'causa-K', causa: true, testo: `Your habits add ${n1(cause.incrementoK)} to culture, forgetting takes ${n1(cause.decadimentoK)} away.` });
    } else {
      const livello = livelloPrestigio(cause.prestigio);
      const testo = lucido
        ? `The prestige of your tastes is ${en.prestigio[livello]}: ${cause.rare} of your habits ${cause.rare === 1 ? 'is still rare' : 'are still rare'}.`
        : livello === 'alto'
          ? 'Your tastes still make an impression.'
          : livello === 'medio'
            ? 'Your tastes pass without being noticed.'
            : 'Something in your tastes no longer makes an impression.';
      righe.push({ id: 'causa-S', causa: true, testo });
    }
  }
  if (righe.length === 0) righe.push({ id: 'calma', testo: 'A quiet turn: nothing has changed in any significant way.' });
  return righe;
}

/** The social map in words: the text alternative of the chart. */
function sintesiMappa(societa) {
  const g = societa.giocatore;
  const righe = [
    `The overall volume of the family is ${n1(g.V)} out of 100: ${percentuale(g.rango)} of the families are below you.`,
    `On the culture-economy axis ${g.x >= 0 ? 'economic' : 'cultural'} capital weighs more (gap ${n1(Math.abs(g.x))}). ${percentuale(societa.quotaPiuCultura)} of the other families lean more towards culture than you.`,
  ];
  const t = societa.traiettoria;
  if (t.length > 1) {
    const dx = t[t.length - 1].x - t[0].x;
    const dV = t[t.length - 1].V - t[0].V;
    righe.push(`Since the start your position has moved by ${segno(dx)} on the culture-economy axis and by ${segno(dV)} in volume.`);
  }
  if (societa.habitus) {
    const h = societa.habitus;
    const scarto = Math.hypot(h.x - g.x, h.V - g.V);
    righe.push(
      `The point the family is used to is at ${n1(h.x)} on the axis and ${n1(h.V)} in volume: between it and the real position there is a gap of ${n1(scarto)}.`
    );
  }
  return righe;
}

/** Short description of the weights of a field, from the largest. */
function descriviPesi(pesi) {
  return Object.entries(pesi)
    .sort((a, b) => b[1] - a[1])
    .map(([c, p]) => `${en.campi_scheda.pesi[c]} ${percentuale(p)}`)
    .join(', ');
}

/** Series of a time chart in words: first value, last value, direction. */
function descriviSerie(nome, punti, campo, formato = n1) {
  const primo = punti[0][campo];
  const ultimo = punti[punti.length - 1][campo];
  const verso = Math.abs(ultimo - primo) < 0.01 ? 'steady' : ultimo > primo ? 'rising' : 'falling';
  return `${nome}: ${formato(primo)} \u2192 ${formato(ultimo)} (${verso})`;
}

export default { ...en, num, n1, intero, percentuale, segno, frasiCronaca, sintesiMappa, descriviPesi, descriviSerie };
