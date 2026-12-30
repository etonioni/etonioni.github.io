// Resolution of a turn (spec 4.9). `risolviTurno` is pure: it never modifies its
// arguments. `risolviTurnoInPlace` is the same code on a state you own, for
// simulations that play thousands of turns.
import { CONFIG as C, NOMI_AZIONI } from './config.js';
import { creaRng } from './rng.js';
import { calcolaDerivati, redditoStimato, valoreTitolo, volumeHabitus } from './derivati.js';
import {
  acquistabile,
  costoTempoPratica,
  distanza,
  etichetta,
  etichettaGiocatore,
  tempoDisponibile,
} from './pratiche.js';
import { applicaAzione, eseguiPilota, riconsidera } from './azioni.js';
import { passaggioGenerazione } from './generazione.js';
import { applicaRiconversioni, applicaRitardi, validaRiconversioni } from './riconversioni.js';
import { applicaEvento, eventoDelTurno } from './eventi.js';

const limita = (x) => Math.min(100, Math.max(0, x));
const intero = (x, n) => Number.isInteger(x) && x >= 0 && x < n;

/**
 * @typedef {Object} Scelte choices of the player for one turn
 * @property {{lavoro?: number, cultura?: number, relazioni?: number, figli?: number}} [azioni]
 *   time points on each base action
 * @property {{ambito: number, tipo: number}} [cambiaPratica] once per turn
 * @property {number} [cambiaCampo] field index, once every 5 turns
 * @property {number} [socioanalisi] area index: reveals the nearest hidden practice, once per turn
 * @property {string[]} [riconversioni] names of the reconversions, once each per turn, 1 time each
 * @property {number} [eventoRisposta] index of the response to the event of the turn. Without it
 *   the event passes by without effects.
 */

/** Time points a set of choices costs (the player's family, current state). */
export function costoScelte(stato, scelte) {
  const f = stato.famiglie[stato.giocatore];
  let speso = 0;
  for (const nome of NOMI_AZIONI) speso += scelte.azioni?.[nome] ?? 0;
  if (scelte.cambiaCampo !== undefined) speso += C.cambioCampo.tempo;
  if (scelte.socioanalisi !== undefined) speso += C.socioanalisi.tempo;
  speso += (scelte.riconversioni?.length ?? 0) * C.riconversioni.tempo;
  if (scelte.cambiaPratica) {
    const { ambito, tipo } = scelte.cambiaPratica;
    speso += costoTempoPratica(etichettaGiocatore(stato, ambito * C.tipiPerAmbito + tipo, f));
  }
  return speso;
}

/** Checks the choices against the rules, or throws an Error with a key. */
export function validaScelte(stato, d, scelte) {
  const f = stato.famiglie[stato.giocatore];
  const turno = stato.turno + 1;
  for (const nome of NOMI_AZIONI) {
    const n = scelte.azioni?.[nome] ?? 0;
    if (!Number.isInteger(n) || n < 0) throw new Error('azioni-non-valide');
  }
  if (scelte.cambiaCampo !== undefined) {
    if (scelte.cambiaCampo === f.campo || !C.campi[scelte.cambiaCampo]) throw new Error('campo-non-valido');
    if (turno - f.ultimoCambioCampo < C.cambioCampo.ogniTurni) throw new Error('campo-troppo-presto');
  }
  if (scelte.socioanalisi !== undefined && !intero(scelte.socioanalisi, C.ambiti)) throw new Error('ambito-non-valido');
  if (scelte.cambiaPratica) {
    const { ambito, tipo } = scelte.cambiaPratica;
    const p = stato.pratiche[ambito * C.tipiPerAmbito + tipo];
    if (!p || !p.attiva) throw new Error('pratica-non-attiva');
    if (f.stile[ambito] === tipo) throw new Error('pratica-gia-adottata');
    if (etichettaGiocatore(stato, ambito * C.tipiPerAmbito + tipo, f) === 'nascosta') throw new Error('pratica-non-disponibile');
    if (!acquistabile(p, f.E)) throw new Error('pratica-non-acquistabile');
  }
  if (scelte.riconversioni) validaRiconversioni(f, scelte.riconversioni);
  if (scelte.eventoRisposta !== undefined) {
    const evento = eventoDelTurno(stato);
    if (!evento || !intero(scelte.eventoRisposta, evento.risposte.length)) throw new Error('risposta-non-valida');
  }
  const speso = costoScelte(stato, scelte);
  const disponibile = tempoDisponibile(f.E);
  if (speso > disponibile) throw new Error('tempo-superato');
  return { speso, disponibile };
}

// Validated by validaScelte before the turn starts.
function applicaScelte(stato, f, scelte, d, redditi, cronaca) {
  if (scelte.socioanalisi !== undefined) socioanalisi(stato, f, scelte.socioanalisi, cronaca);
  if (scelte.riconversioni?.length) applicaRiconversioni(stato, f, scelte.riconversioni, stato.turno, cronaca);
  if (scelte.cambiaCampo !== undefined) {
    redditi[f.id] = redditoStimato(stato, d, f, scelte.cambiaCampo).reddito;
    f.campo = scelte.cambiaCampo;
    f.ultimoCambioCampo = stato.turno;
    cronaca?.push({ k: 'cambioCampo', campo: C.campi[f.campo].id });
  }
  if (scelte.cambiaPratica) {
    const { ambito, tipo } = scelte.cambiaPratica;
    f.stile[ambito] = tipo;
    cronaca?.push({ k: 'cambioPratica', ambito, tipo });
  }
  for (const nome of NOMI_AZIONI) {
    const n = scelte.azioni?.[nome] ?? 0;
    for (let i = 0; i < n; i++) applicaAzione(f, nome, i);
  }
}

/**
 * Socioanalisi: reveals the hidden practice of the area that is nearest to the
 * habitus (if there is none, it only adds the lucidity point).
 */
function socioanalisi(stato, f, ambito, cronaca) {
  let rivelata = null;
  let minimo = Infinity;
  for (let t = 0; t < C.tipiPerAmbito; t++) {
    const i = ambito * C.tipiPerAmbito + t;
    const p = stato.pratiche[i];
    if (!p.attiva || f.stile[ambito] === t || stato.rivelate.includes(i)) continue;
    if (etichetta(p, f) !== 'nascosta') continue;
    const dist = distanza(p.pE, p.pK, f.hE, f.hK);
    if (dist < minimo) {
      minimo = dist;
      rivelata = i;
    }
  }
  if (rivelata !== null) stato.rivelate.push(rivelata);
  stato.lucidita = Math.min(C.socioanalisi.massimo, stato.lucidita + C.socioanalisi.lucidita);
  cronaca?.push({ k: 'socioanalisi', ambito, rivelata });
}

function attivaAvanguardie(stato, d, cronaca) {
  const av = C.avanguardia;
  for (let amb = 0; amb < C.ambiti; amb++) {
    if (stato.turno !== av.primoTurno + av.ogni * amb) continue;
    const p = stato.pratiche[amb * C.tipiPerAmbito + (C.tipiPerAmbito - 1)];
    p.attiva = true;
    const vicine = stato.famiglie
      .filter((f) => f.id !== stato.giocatore && d.r[f.id] > av.rangoMin)
      .map((f) => ({ id: f.id, dist: distanza(p.pE, p.pK, f.hE, f.hK) }))
      .sort((x, y) => x.dist - y.dist || x.id - y.id)
      .slice(0, av.famiglie);
    for (const { id } of vicine) stato.famiglie[id].stile[amb] = C.tipiPerAmbito - 1;
    cronaca?.push({ k: 'avanguardia', ambito: amb });
  }
}

function chiave(stato, f, parte) {
  const base = `${stato.seme}|t${stato.turno}|f${f.id}|${parte}`;
  return f.id === stato.giocatore ? `${base}|v${stato.variante}` : base;
}

/**
 * Resolves one turn on `stato`, which is modified. `scelte` are the player's
 * choices; without them the player's family follows the autopilot.
 * @param {{ eventiPilota?: boolean }} [opzioni] `eventiPilota`: the autopilot meets the events
 *   too and answers at random (control games of the final balance).
 */
export function risolviTurnoInPlace(stato, scelte = null, cronaca = null, { eventiPilota = false } = {}) {
  const { famiglie, pratiche } = stato;
  const T = C.turno;

  // Values of the previous turn, used by every family during this one.
  const d = calcolaDerivati(stato);
  const hE0 = famiglie.map((f) => f.hE);
  const hK0 = famiglie.map((f) => f.hK);
  const redditi = d.reddito.slice();
  // History for the trends shown to a lucid player (also read by the final balance).
  stato.storia[stato.turno] = {
    a: d.a,
    D: d.D,
    valT: d.valT,
    pos: {
      x: famiglie[stato.giocatore].E - famiglie[stato.giocatore].K,
      V: d.V[stato.giocatore],
      r: d.r[stato.giocatore],
      T: famiglie[stato.giocatore].T,
      // the point the habitus stands for, for the final balance
      hx: famiglie[stato.giocatore].hE - famiglie[stato.giocatore].hK,
      hV: volumeHabitus(famiglie[stato.giocatore], d.valT),
    },
    // practices out of the player's sight at the start of the turn, for the final balance
    nasc: pratiche.flatMap((p, i) =>
      p.attiva && etichettaGiocatore(stato, i, famiglie[stato.giocatore]) === 'nascosta' ? [i] : []
    ),
  };
  const giocatore = famiglie[stato.giocatore];
  const prima = cronaca ? { E: giocatore.E, K: giocatore.K, S: giocatore.S } : null;

  // Invalid choices are refused before anything changes.
  if (scelte) validaScelte(stato, d, scelte);

  // The event of the turn, decided before anything changes. The autopilot meets none,
  // except in the control games.
  const evento = scelte || eventiPilota ? eventoDelTurno(stato) : null;
  // A recommendation counts on the turns after the one it was asked in.
  for (const f of famiglie) {
    if (f.bonusQ && --f.bonusQ.restanti <= 0) delete f.bonusQ;
  }

  // 1. Turn and avant-gardes.
  stato.turno += 1;
  attivaAvanguardie(stato, d, cronaca);

  // 2. Delayed effects that fall due, and the event.
  applicaRitardi(stato, giocatore, stato.turno);
  const risposta = scelte
    ? scelte.eventoRisposta
    : evento && creaRng(chiave(stato, giocatore, 'e')).int(evento.risposte.length);
  if (evento && risposta !== undefined) {
    const esito = applicaEvento(stato, giocatore, evento, risposta, stato.turno);
    cronaca?.push(esito);
  }

  // 3. Actions of every family.
  for (const f of famiglie) {
    if (f.id === stato.giocatore && scelte) {
      applicaScelte(stato, f, scelte, d, redditi, cronaca);
    } else {
      const rng = creaRng(chiave(stato, f, 'a'));
      eseguiPilota(f, rng);
      riconsidera(f, stato, d, rng);
    }
  }

  // 4. Income, culture, prestige and habitus.
  let cause = null;
  for (const f of famiglie) {
    const Eprima = f.E;
    const Kprima = f.K;
    let costi = 0;
    let incrementoK = 0;
    let prestigio = 0;
    let rare = 0;
    for (let amb = 0; amb < C.ambiti; amb++) {
      const i = amb * C.tipiPerAmbito + f.stile[amb];
      const p = pratiche[i];
      costi += p.c;
      if (d.a[i] < C.sogliaDiffusione) rare++;
      const dist = distanza(p.pE, p.pK, f.hE, f.hK);
      incrementoK += T.guadagnoK * (p.pK / 100) * (T.baseK + T.pesoHabitusK * Math.max(0, 1 - dist / C.distanza.nonPerNoi));
      prestigio += d.D[i];
    }
    prestigio /= C.ambiti;
    f.E += redditi[f.id] - T.speseFisse - T.assorbimentoE * f.E - T.costoPratiche * costi;
    f.K += incrementoK - T.decadimentoK * f.K;
    f.S += T.prestigioS * prestigio + T.baseS - T.decadimentoS * f.S;
    if (cronaca && f.id === stato.giocatore) {
      cause = {
        k: 'cause',
        reddito: redditi[f.id],
        spese: T.speseFisse + T.assorbimentoE * Eprima + T.costoPratiche * costi,
        incrementoK,
        decadimentoK: T.decadimentoK * Kprima,
        prestigio,
        rare,
      };
    }
    f.E = limita(f.E);
    f.K = limita(f.K);
    f.S = limita(f.S);
    f.hE += T.habitus * (f.E - f.hE);
    f.hK += T.habitus * (f.K - f.hK);
  }

  // 5. Generational handover.
  for (const f of famiglie) {
    if ((stato.turno + f.fase) % C.ogniGenerazione !== 0) continue;
    const esito = passaggioGenerazione(f, stato.turno, creaRng(chiave(stato, f, 'g')));
    if (f.id === stato.giocatore) cronaca?.push({ k: 'generazione', ...esito });
  }

  // At the end of the game no recommendation is left to count in the balance.
  if (stato.turno >= C.turni) delete giocatore.bonusQ;

  // 6. Practices drift toward the families that follow them (averages of the
  //    end of the previous turn).
  const somme = pratiche.map(() => ({ n: 0, V: 0, hE: 0, hK: 0 }));
  for (const f of famiglie) {
    for (let amb = 0; amb < C.ambiti; amb++) {
      const s = somme[amb * C.tipiPerAmbito + f.stile[amb]];
      s.n++;
      s.V += d.V[f.id] / 100;
      s.hE += hE0[f.id];
      s.hK += hK0[f.id];
    }
  }
  pratiche.forEach((p, i) => {
    const s = somme[i];
    if (s.n === 0) return;
    p.L += T.aggLegittimita * (s.V / s.n - p.L);
    p.pE += T.aggPosizione * (s.hE / s.n - p.pE);
    p.pK += T.aggPosizione * (s.hK / s.n - p.pK);
  });

  if (cronaca) {
    // Handover: the parent's title when it was given against the heir's today (spec 4.10).
    const passaggio = cronaca.find((c) => c.k === 'generazione');
    if (passaggio) {
      const allora = stato.storia[stato.turno - C.ogniGenerazione]?.valT;
      passaggio.valoreTitolo = {
        prima: allora ? allora[passaggio.prima.T] : null,
        dopo: valoreTitolo(famiglie, passaggio.dopo.T),
      };
    }
    if (cause) cronaca.push(cause);
    for (const c of ['E', 'K', 'S']) cronaca.push({ k: 'variazione', capitale: c, da: prima[c], a: giocatore[c] });
  }
}

/**
 * Pure version: returns a new state and the chronicle, leaving `stato` untouched.
 * @param {object} stato
 * @param {Scelte|null} [scelte]
 */
export function risolviTurno(stato, scelte = null) {
  const nuovo = structuredClone(stato);
  const cronaca = [];
  risolviTurnoInPlace(nuovo, scelte, cronaca);
  return { stato: nuovo, cronaca };
}
