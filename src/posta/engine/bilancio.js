// Final balance (spec 7): the control games, the trajectory gap, the stakes.
// Everything here returns numbers and keys; the words are in testi/.
import { CONFIG as C } from './config.js';
import { calcolaDerivati } from './derivati.js';
import { creaSocieta } from './init.js';
import { giocaPartita } from './simula.js';
import { etichettaGiocatore, tempoDisponibile } from './pratiche.js';

const B = C.bilancio;

/** Final rank of the player's family, 0..1. */
export const rangoFinale = (stato) => calcolaDerivati(stato).r[stato.giocatore];

/**
 * Final rank of one control game: same society and origin, the autopilot in place
 * of the player, which meets events too and answers at random, so that the gap does
 * not reward the mere fact of having had events. Only the random stream of the player's family changes with
 * `variante`.
 */
export function rangoControllo({ seme, origine, variante }) {
  return rangoFinale(giocaPartita({ seme, origine, variante, eventiPilota: true }));
}

/**
 * Plays the control games and returns their final ranks. `avanzamento(fatte,
 * totale)` is called after each one. The variants start after the player's.
 */
export function partiteDiControllo({ seme, origine, variante = 0, n = B.controlli, avanzamento }) {
  const ranghi = [];
  for (let v = 1; v <= n; v++) {
    ranghi.push(rangoControllo({ seme, origine, variante: variante + v }));
    avanzamento?.(v, n);
  }
  return ranghi;
}

/** Key of the band that a gap falls in. */
export function fasciaScarto(scarto) {
  return B.fasce.find((f) => scarto > f.oltre).id;
}

const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Highest rank there is: the first of all the families. */
const rangoMassimo = (stato) => (stato.famiglie.length - 0.5) / stato.famiglie.length;

/**
 * Gap the ascent asks for, given the rank expected from the origin: a fixed one, or
 * half of the room left up to the first place when the origin is already near the top.
 */
export function scartoAscesa(atteso, stato) {
  const { scarto, quotaMargine } = B.poste.ascesa;
  return Math.min(scarto, Math.max(0, rangoMassimo(stato) - atteso) * quotaMargine);
}

/** Does the final state reach the stake? Returns the verdict and the numbers behind it. */
export function verificaPosta(id, stato, scarto) {
  const f = stato.famiglie[stato.giocatore];
  const p = B.poste[id];
  switch (id) {
    case 'ascesa': {
      const richiesto = scartoAscesa(rangoFinale(stato) - scarto, stato);
      return { raggiunta: scarto >= richiesto, scarto, richiesto };
    }
    case 'consacrazione': {
      const campoValido = p.campi.includes(f.campo);
      // Without a recommendation in force: it is a passing help, not a position reached.
      const { bonusQ, ...senza } = f; // eslint-disable-line no-unused-vars
      const rangoCampo = calcolaDerivati({ ...stato, famiglie: stato.famiglie.map((g) => (g.id === f.id ? senza : g)) }).rc[f.id];
      return { raggiunta: campoValido && rangoCampo >= p.rangoCampo, campo: C.campi[f.campo].id, campoValido, rangoCampo, richiesto: p.rangoCampo };
    }
    case 'patrimonio': {
      const posizione = 1 + stato.famiglie.filter((g) => g.E > f.E).length;
      return { raggiunta: posizione <= p.primi, posizione, primi: p.primi };
    }
    case 'radicamento': {
      const posizione = 1 + stato.famiglie.filter((g) => g.S > f.S).length;
      const restato = f.ultimoCambioCampo === -99;
      return { raggiunta: restato && posizione <= p.primi, posizione, primi: p.primi, restato };
    }
    default:
      throw new Error('posta-sconosciuta');
  }
}

/**
 * The stake during the game: what is needed today and where the family stands.
 * @param {string} id stake
 * @param {object} stato
 * @param {number[]|null} [ranghiControllo] control games, for the ascent; without them
 *   the rank to reach is not known yet (`richiesto` null)
 */
export function obiettivoPosta(id, stato, ranghiControllo = null) {
  const f = stato.famiglie[stato.giocatore];
  if (id === 'ascesa') {
    const rango = rangoFinale(stato);
    if (!ranghiControllo) return { rango, atteso: null, richiesto: null };
    const atteso = media(ranghiControllo);
    const scarto = scartoAscesa(atteso, stato);
    return { rango, atteso, scarto, richiesto: atteso + scarto, raggiunta: rango - atteso >= scarto };
  }
  const v = verificaPosta(id, stato, 0);
  if (id === 'consacrazione') return v;
  // Capital that would be enough today: that of the last family inside the group.
  const capitale = id === 'patrimonio' ? 'E' : 'S';
  const altri = stato.famiglie.filter((g) => g.id !== f.id).map((g) => g[capitale]).sort((a, b) => b - a);
  return { ...v, valore: f[capitale], soglia: altri[v.primi - 1] };
}

/** The stake as it was before the first turn: the society is rebuilt from the seed. */
export function partenzaPosta(id, { seme, origine, variante = 0 }) {
  return obiettivoPosta(id, creaSocieta({ seme, origine, variante }));
}

/**
 * The balance of a finished game.
 * @param {object} stato final state
 * @param {string} posta id of the stake chosen at the start
 * @param {number[]} ranghiControllo final ranks of the control games
 */
export function valutaPartita(stato, posta, ranghiControllo) {
  const rango = rangoFinale(stato);
  const mediaControllo = media(ranghiControllo);
  const scarto = rango - mediaControllo;
  return {
    rango,
    controllo: { media: mediaControllo, min: Math.min(...ranghiControllo), max: Math.max(...ranghiControllo), n: ranghiControllo.length },
    scarto,
    fascia: fasciaScarto(scarto),
    posta: { id: posta, ...verificaPosta(posta, stato, scarto) },
  };
}

/**
 * What the player started with, rebuilt from the seed: practices in sight and
 * time available at the first turn. Used to compare two games on one society.
 */
export function inizio(stato) {
  const f0 = stato.famiglie[stato.giocatore];
  const s = creaSocieta({ seme: stato.seme, origine: f0.origine, variante: stato.variante });
  const f = s.famiglie[s.giocatore];
  const visibili = s.pratiche.filter((p, i) => p.attiva && etichettaGiocatore(s, i, f) !== 'nascosta').length;
  return { visibili, tempo: tempoDisponibile(f.E) };
}

/** The record kept for the comparison between two games on the same society. */
export function riassuntoEsito(stato, valutazione) {
  return {
    seme: stato.seme,
    origine: stato.famiglie[stato.giocatore].origine,
    posta: valutazione.posta.id,
    raggiunta: valutazione.posta.raggiunta,
    rango: valutazione.rango,
    scarto: valutazione.scarto,
    fascia: valutazione.fascia,
    ...inizio(stato),
  };
}
