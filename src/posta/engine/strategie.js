// Scripted ways of playing, used by the balance script and by the tests. They
// stand for a player who sees everything the interface shows and decides by a
// simple rule. Each strategy returns the player's choices for the turn, or null
// to leave the family on autopilot.
import { CONFIG as C, NOMI_AZIONI } from './config.js';
import { acquistabile, costoTempoPratica, etichetta, tempoDisponibile } from './pratiche.js';

/** Splits `tempo` time points among `azioni`, one at a time in turn. */
function ripartisci(tempo, azioni) {
  const out = {};
  for (let i = 0; i < tempo; i++) {
    const nome = azioni[i % azioni.length];
    out[nome] = (out[nome] ?? 0) + 1;
  }
  return out;
}

const famigliaGiocatore = (stato) => stato.famiglie[stato.giocatore];

export const STRATEGIE = {
  /** The family behaves like any simulated one. */
  pilota: () => null,

  /** Time shared evenly among the four base actions. */
  equilibrio(stato) {
    const f = famigliaGiocatore(stato);
    return { azioni: ripartisci(tempoDisponibile(f.E), NOMI_AZIONI) };
  },

  /** Every point of time on work. */
  lavoro(stato) {
    const f = famigliaGiocatore(stato);
    return { azioni: { lavoro: tempoDisponibile(f.E) } };
  },

  /** Moves to the school field at the first turn, then culture and children. */
  culturaFigli(stato) {
    const f = famigliaGiocatore(stato);
    let tempo = tempoDisponibile(f.E);
    const scelte = {};
    if (stato.turno === 0 && f.campo !== 1) {
      scelte.cambiaCampo = 1;
      tempo -= C.cambioCampo.tempo;
    }
    scelte.azioni = ripartisci(Math.max(0, tempo), ['cultura', 'figli']);
    return scelte;
  },

  /**
   * Each turn adopts the visible practice with the highest distinctive value, if
   * it beats the current one by a margin; the rest of the time is balanced.
   */
  distinzione(stato, d) {
    const f = famigliaGiocatore(stato);
    let tempo = tempoDisponibile(f.E);
    const scelte = {};
    let migliore = null;
    let guadagno = 0.05;
    for (let amb = 0; amb < C.ambiti; amb++) {
      const attuale = d.D[amb * C.tipiPerAmbito + f.stile[amb]];
      for (let t = 0; t < C.tipiPerAmbito; t++) {
        if (t === f.stile[amb]) continue;
        const i = amb * C.tipiPerAmbito + t;
        const p = stato.pratiche[i];
        if (!p.attiva || !acquistabile(p, f.E)) continue;
        const et = etichetta(p, f);
        if (et === 'nascosta' || costoTempoPratica(et) >= tempo) continue;
        if (d.D[i] - attuale > guadagno) {
          guadagno = d.D[i] - attuale;
          migliore = { ambito: amb, tipo: t, costo: costoTempoPratica(et) };
        }
      }
    }
    if (migliore) {
      scelte.cambiaPratica = { ambito: migliore.ambito, tipo: migliore.tipo };
      tempo -= migliore.costo;
    }
    scelte.azioni = ripartisci(tempo, NOMI_AZIONI);
    return scelte;
  },
};
