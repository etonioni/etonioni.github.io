// Generational handover (spec 4.10).
import { CONFIG as C } from './config.js';

/**
 * Mutates family `f` and returns what happened, for the chronicle.
 * @param {number} turno turn number after the increment
 */
export function passaggioGenerazione(f, turno, rng) {
  const g = C.generazione;
  const prima = { E: f.E, K: f.K, S: f.S, T: f.T, inv: f.inv };
  const inv = Math.min(100, f.inv);

  const punteggio = g.pesoK * f.K + g.pesoE * f.E + g.pesoInv * inv + (rng.u() * 2 - 1) * g.rumore;
  let T = 0;
  for (const soglia of g.soglie) if (punteggio >= soglia - g.riduzionePerTurno * turno) T++;

  const Kvecchio = f.K;
  f.T = T;
  f.E *= g.E;
  f.K = g.K * Kvecchio + g.KInv * inv * (g.KInvBase + (g.KInvK * Kvecchio) / 100);
  f.S *= g.S;
  f.inv = 0;
  f.hE = g.habitusVecchio * f.hE + g.habitusNuovo * f.E;
  f.hK = g.habitusVecchio * f.hK + g.habitusNuovo * f.K;
  return { prima, dopo: { E: f.E, K: f.K, S: f.S, T: f.T }, punteggio };
}
