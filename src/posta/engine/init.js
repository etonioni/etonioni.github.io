// Creation of the society (spec 4.2 and 4.5). The society depends only on the
// seed: choosing another origin for the player replaces one family and changes
// nothing else, which is what "replay this society from another origin" needs.
import { CONFIG as C } from './config.js';
import { creaRng } from './rng.js';
import { ORIGINI, FAMIGLIE_PER_ORIGINE } from '../data/origini.js';
import { AMBITI, TIPI } from '../data/pratiche.js';
import { distanza } from './pratiche.js';

const limita = (x) => Math.min(100, Math.max(0, x));

function creaPratiche(seme) {
  const pratiche = [];
  for (let amb = 0; amb < AMBITI.length; amb++) {
    for (let t = 0; t < TIPI.length; t++) {
      const tipo = TIPI[t];
      const attiva = t < C.tipiPerAmbito - 1;
      let pE = tipo.pE;
      let pK = tipo.pK;
      if (attiva) {
        const rng = creaRng(`${seme}|pratica|${amb}|${t}`);
        pE += C.rumorePratiche * rng.n();
        pK += C.rumorePratiche * rng.n();
      }
      pratiche.push({
        ambito: amb,
        tipo: t,
        pE,
        pK,
        c: tipo.c,
        L: attiva ? (tipo.pE + tipo.pK) / 200 : C.avanguardia.legittimita,
        attiva,
      });
    }
  }
  return pratiche;
}

function sceltaCampo(rng, campi) {
  let r = rng.u();
  for (const [campo, p] of campi) {
    r -= p;
    if (r < 0) return campo;
  }
  return campi[campi.length - 1][0];
}

/** Initial practice of a family in each area: the nearest active one (+ small noise). */
function stileIniziale(rng, f, pratiche) {
  const stile = [];
  for (let amb = 0; amb < C.ambiti; amb++) {
    let migliore = 0;
    let minimo = Infinity;
    for (let t = 0; t < C.tipiPerAmbito - 1; t++) {
      const p = pratiche[amb * C.tipiPerAmbito + t];
      const v = distanza(p.pE, p.pK, f.hE, f.hK) + C.rumoreStileIniziale * rng.u();
      if (v < minimo) {
        minimo = v;
        migliore = t;
      }
    }
    stile.push(migliore);
  }
  return stile;
}

/**
 * @param {{ seme: string|number, origine?: string, variante?: number, esperto?: boolean }} opzioni
 *   `variante` changes only the random stream of the player's family (control games).
 *   `esperto`: second game on the device, everything is visible except the hidden practices.
 */
export function creaSocieta({ seme, origine = 'operai', variante = 0, esperto = false }) {
  seme = String(seme);
  const indiceOrigine = ORIGINI.findIndex((o) => o.id === origine);
  if (indiceOrigine < 0) throw new Error('origine-sconosciuta');

  const pratiche = creaPratiche(seme);
  const famiglie = [];
  ORIGINI.forEach((o, io) => {
    for (let k = 0; k < FAMIGLIE_PER_ORIGINE[io]; k++) {
      const id = famiglie.length;
      const rng = creaRng(`${seme}|init|${id}`);
      const E = limita(o.E + C.rumoreCapitali * rng.n());
      const K = limita(o.K + C.rumoreCapitali * rng.n());
      const S = limita(o.S + C.rumoreCapitali * rng.n());
      famiglie.push({
        id,
        origine: o.id,
        E,
        K,
        S,
        T: o.T,
        hE: E,
        hK: K,
        inv: 0,
        campo: sceltaCampo(rng, o.campi),
        stile: [],
        fase: rng.int(10),
      });
    }
  });

  // The player takes the place of the first family of the chosen origin.
  const giocatore = famiglie.findIndex((f) => f.origine === origine);
  const o = ORIGINI[indiceOrigine];
  Object.assign(famiglie[giocatore], {
    E: o.E,
    K: o.K,
    S: o.S,
    T: o.T,
    hE: o.E,
    hK: o.K,
    campo: o.campi[0][0],
    fase: 0,
    ultimoCambioCampo: -99,
  });

  for (const f of famiglie) {
    const chiave = `${seme}|stile|${f.id}` + (f.id === giocatore ? `|v${variante}` : '');
    f.stile = stileIniziale(creaRng(chiave), f, pratiche);
  }

  return {
    versione: 1,
    ritardi: [],
    eventi: [],
    seme,
    variante,
    origine,
    esperto,
    giocatore,
    turno: 0,
    lucidita: 0,
    rivelate: [], // indexes of hidden practices revealed by the Socioanalisi
    storia: [], // storia[k] = diffusion, distinctive values and title values after k turns
    pratiche,
    famiglie,
  };
}
