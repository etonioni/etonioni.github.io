// Perception of the practices from the point of view of a family (spec 4.5).
import { CONFIG as C } from './config.js';

export const indicePratica = (ambito, tipo) => ambito * C.tipiPerAmbito + tipo;

/** Distance between a practice and a habitus, 0..~1.4. */
export function distanza(pE, pK, hE, hK) {
  return Math.hypot(pE - hE, pK - hK) / 100;
}

/**
 * 'naturale' | 'nonPerNoi' | 'sotto' | 'nascosta'.
 * 'nonPerNoi' and 'nascosta' are upwards (pE + pK above the habitus).
 */
export function etichetta(pratica, f) {
  const d = distanza(pratica.pE, pratica.pK, f.hE, f.hK);
  if (d <= C.distanza.naturale) return 'naturale';
  const versoAlto = pratica.pE + pratica.pK > f.hE + f.hK;
  if (!versoAlto) return 'sotto';
  return d <= C.distanza.nonPerNoi ? 'nonPerNoi' : 'nascosta';
}

export const costoTempoPratica = (et) => C.costoTempo[et];

/** A practice can be bought if c <= 0.25 + E / 40. */
export const acquistabile = (pratica, E) => pratica.c <= C.acquistabile.base + E * C.acquistabile.perE;

/** Time available at the start of a turn. */
export const tempoDisponibile = (E) => C.tempo.base + Math.floor(E / C.tempo.perE);
