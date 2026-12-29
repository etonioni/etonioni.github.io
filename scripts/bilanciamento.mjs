// Reproduces the two tables of spec section 10:
//   1. a society with autopilot only (means over 20 societies at turn 30);
//   2. final rank of the player under five ways of playing (40 societies).
// Usage: npm run bilanciamento [-- --rapido]   (--rapido: fewer societies)
import { giocaPartita } from '../src/posta/engine/simula.js';
import { creaSocieta } from '../src/posta/engine/init.js';
import { calcolaDerivati } from '../src/posta/engine/derivati.js';
import { etichetta } from '../src/posta/engine/pratiche.js';
import { CONFIG as C } from '../src/posta/engine/config.js';
import { ORIGINI } from '../src/posta/data/origini.js';

const rapido = process.argv.includes('--rapido');
const SOCIETA_1 = rapido ? 6 : 20;
const SOCIETA_2 = rapido ? 8 : 40;

const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const f2 = (x) => x.toFixed(2).replace('.', ',');
const f1 = (x) => x.toFixed(1).replace('.', ',');

function correlazione(x, y) {
  const mx = media(x);
  const my = media(y);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < x.length; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
    syy += (y[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

const tabella = (intestazione, righe) =>
  [`| ${intestazione.join(' | ')} |`, `|${intestazione.map(() => '---').join('|')}|`, ...righe.map((r) => `| ${r.join(' | ')} |`)].join('\n');

// ---- Table 1 ---------------------------------------------------------------
const t0 = performance.now();
const perOrigine = Object.fromEntries(ORIGINI.map((o) => [o.id, { E: [], K: [], S: [], T: [], r0: [], r1: [], nasc: [] }]));
const correlazioni = [];
const titoli0 = [[], [], [], []];
const titoli1 = [[], [], [], []];
const avan = { a5: [], a30: [], D5: [], D30: [] };

for (let seme = 1; seme <= SOCIETA_1; seme++) {
  const iniziale = creaSocieta({ seme });
  const d0 = calcolaDerivati(iniziale);
  const nascoste = iniziale.famiglie.map((f) => {
    let n = 0;
    for (const p of iniziale.pratiche) if (p.tipo < 5 && etichetta(p, f) === 'nascosta') n++;
    return n;
  });
  for (let t = 1; t <= 4; t++) titoli0[t - 1].push(d0.valT[t]);

  const finale = giocaPartita({
    seme,
    dopoTurno: (s, d) => {
      if (s.turno === 5) {
        avan.a5.push(d.a[5]);
        avan.D5.push(d.D[5]);
      }
    },
  });
  const d1 = calcolaDerivati(finale);
  avan.a30.push(d1.a[5]);
  avan.D30.push(d1.D[5]);
  for (let t = 1; t <= 4; t++) titoli1[t - 1].push(d1.valT[t]);
  correlazioni.push(correlazione(d0.r, d1.r));
  finale.famiglie.forEach((f) => {
    const o = perOrigine[f.origine];
    o.E.push(f.E);
    o.K.push(f.K);
    o.S.push(f.S);
    o.T.push(f.T);
    o.r0.push(d0.r[f.id]);
    o.r1.push(d1.r[f.id]);
    o.nasc.push(nascoste[f.id]);
  });
}

console.log(`## Societ\u00e0 con il solo pilota automatico (${SOCIETA_1} societ\u00e0, turno 30)\n`);
console.log(
  tabella(
    ['Origine', 'E', 'K', 'S', 'T', 'Rango iniziale', 'Rango finale', 'Pratiche nascoste all\u2019inizio, su 30'],
    ORIGINI.map((o) => {
      const x = perOrigine[o.id];
      return [o.id, Math.round(media(x.E)), Math.round(media(x.K)), Math.round(media(x.S)), f1(media(x.T)), f2(media(x.r0)), f2(media(x.r1)), f1(media(x.nasc))];
    })
  )
);
console.log(`\n- Correlazione tra rango iniziale e finale: ${f2(media(correlazioni))}.`);
console.log(`- Valore finale dei titoli di livello 1-4: ${titoli1.map((x) => Math.round(media(x))).join(', ')}. All'inizio: ${titoli0.map((x) => Math.round(media(x))).join(', ')}.`);
console.log(
  `- Prima avanguardia, diffusione dal ${f1(media(avan.a5) * 100)}% (turno 5) al ${f1(media(avan.a30) * 100)}% (turno 30); valore distintivo da ${f2(media(avan.D5))} a ${f2(media(avan.D30))}.`
);

// ---- Table 2 ---------------------------------------------------------------
const STRATEGIE = [
  ['pilota', 'Pilota automatico'],
  ['equilibrio', 'Equilibrio tra le quattro azioni'],
  ['culturaFigli', 'Tutto su cultura e figli'],
  ['distinzione', 'Inseguire la distinzione'],
  ['lavoro', 'Solo lavoro'],
];
const righe = [];
for (const o of ORIGINI) {
  const riga = [o.id];
  for (const [id] of STRATEGIE) {
    const ranghi = [];
    for (let seme = 1; seme <= SOCIETA_2; seme++) {
      const s = giocaPartita({ seme, origine: o.id, strategia: id });
      ranghi.push(calcolaDerivati(s).r[s.giocatore]);
    }
    riga.push(f2(media(ranghi)));
  }
  righe.push(riga);
}
console.log(`\n## Rango finale medio del giocatore (${SOCIETA_2} societ\u00e0)\n`);
console.log(tabella(['Origine', ...STRATEGIE.map((s) => s[1])], righe));
console.log(`\n(${((performance.now() - t0) / 1000).toFixed(1)} s, ${C.turni} turni a partita)`);
