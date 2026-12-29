// Reconversions (spec 4.6): exchanges between capitals, with loss and often a
// delay. The player's family only; the autopilot never uses them.
import { CONFIG as C } from './config.js';

export const NOMI_RICONVERSIONI = Object.keys(C.riconversioni).filter((k) => k !== 'tempo');

/** What a reconversion yields now: for consultancy it depends on K. */
export function ottieneDi(nome, f) {
  const r = C.riconversioni[nome];
  const ottiene = { ...r.ottiene };
  if (r.daK) ottiene.E = (ottiene.E * f.K) / 100;
  return ottiene;
}

/** Capital that a set of reconversions costs, summed by capital. */
export function costoCapitali(nomi) {
  const costo = { E: 0, K: 0, S: 0 };
  for (const nome of nomi) for (const [c, q] of Object.entries(C.riconversioni[nome].spende)) costo[c] += q;
  return costo;
}

/** Throws an Error with a key unless the family can afford all of them, once each. */
export function validaRiconversioni(f, nomi) {
  if (new Set(nomi).size !== nomi.length) throw new Error('riconversione-ripetuta');
  for (const nome of nomi) if (!NOMI_RICONVERSIONI.includes(nome)) throw new Error('riconversione-sconosciuta');
  const costo = costoCapitali(nomi);
  for (const c of ['E', 'K', 'S']) if (costo[c] > f[c]) throw new Error('capitale-insufficiente');
}

/**
 * Applies the reconversions on the family: spends, adds what is immediate and
 * queues what is delayed in `stato.ritardi`. `turno` is the turn being played.
 */
export function applicaRiconversioni(stato, f, nomi, turno, cronaca) {
  for (const nome of nomi) {
    const r = C.riconversioni[nome];
    for (const [c, q] of Object.entries(r.spende)) f[c] -= q;
    const ottiene = ottieneDi(nome, f);
    if (ottiene.Q !== undefined) {
      f.bonusQ = { v: ottiene.Q, restanti: r.durata };
    } else if (r.dopo > 0) {
      stato.ritardi.push({ scade: turno + r.dopo, ...ottiene });
    } else {
      for (const [c, q] of Object.entries(ottiene)) f[c] += q;
    }
    cronaca?.push({ k: 'riconversione', id: nome });
  }
}

/** Applies the delayed effects that fall due on `turno`, and drops them. */
export function applicaRitardi(stato, f, turno) {
  const restanti = [];
  for (const r of stato.ritardi) {
    if (r.scade > turno) {
      restanti.push(r);
      continue;
    }
    for (const c of ['E', 'K', 'S']) if (r[c]) f[c] += r[c];
  }
  stato.ritardi = restanti;
}
