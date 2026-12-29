// Base actions and the autopilot behaviour (spec 4.6 and 4.8).
import { CONFIG as C, NOMI_AZIONI } from './config.js';
import { distanza, etichetta, acquistabile, tempoDisponibile } from './pratiche.js';

/** Applies one base action; `ripetizione` counts earlier uses in the same turn. */
export function applicaAzione(f, azione, ripetizione) {
  const y = C.rendimento[Math.min(ripetizione, C.rendimento.length - 1)];
  const a = C.azioni;
  switch (azione) {
    case 'lavoro':
      f.E += a.lavoro * y;
      break;
    case 'cultura':
      f.K += a.cultura * y * (a.culturaBase + f.hK / 100);
      break;
    case 'relazioni':
      f.E -= a.costoE;
      f.S += a.relazioni * y * (a.relazioniBaseS + f.S / a.relazioniDivisoreS);
      break;
    case 'figli':
      f.E -= a.costoE;
      f.inv += a.figli * y;
      break;
    default:
      throw new Error('azione-sconosciuta');
  }
}

/** Autopilot: spends all the time on base actions drawn at random. */
export function eseguiPilota(f, rng) {
  const k = C.campi[f.campo];
  const pesi = [k.E, k.K + C.pilota.pesoCulturaExtra, k.S, C.pilota.pesoFigli];
  const ripetizioni = [0, 0, 0, 0];
  const tempo = tempoDisponibile(f.E);
  for (let i = 0; i < tempo; i++) {
    const j = rng.pesata(pesi);
    applicaAzione(f, NOMI_AZIONI[j], ripetizioni[j]++);
  }
}

/**
 * Autopilot: with probability 0.35 reconsiders one area, choosing among active,
 * affordable, non-hidden practices with weight exp(-6 d + 8 D).
 */
export function riconsidera(f, stato, d, rng) {
  if (rng.u() >= C.pilota.probRiconsidera) return;
  const amb = rng.int(C.ambiti);
  const candidati = [];
  const pesi = [];
  for (let t = 0; t < C.tipiPerAmbito; t++) {
    const i = amb * C.tipiPerAmbito + t;
    const p = stato.pratiche[i];
    if (!p.attiva || !acquistabile(p, f.E) || etichetta(p, f) === 'nascosta') continue;
    const dist = distanza(p.pE, p.pK, f.hE, f.hK);
    candidati.push(t);
    pesi.push(Math.exp(-C.pilota.kDistanza * dist + C.pilota.kDistintivo * d.D[i]));
  }
  if (candidati.length === 0) return;
  f.stile[amb] = candidati[rng.pesata(pesi)];
}
