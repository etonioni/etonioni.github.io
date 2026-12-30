// Quantities computed from the state: title value, volume, rank, field rank,
// income, diffusion and distinctive value of the practices (spec 4.3-4.5).
// All of them are functions of the state, so nothing derived is stored.
import { CONFIG as C } from './config.js';

/** Value of a title of level t >= 1: 100 * (1 - share of families with T >= t). */
export function valoreTitolo(famiglie, t) {
  if (t <= 0) return 0;
  let conta = 0;
  for (const f of famiglie) if (f.T >= t) conta++;
  return 100 * (1 - conta / famiglie.length);
}

/** Distinctive value of a practice: L * max(0, 1 - a / 0.25). */
export function valoreDistintivo(L, a) {
  return L * Math.max(0, 1 - a / C.sogliaDiffusione);
}

/** Income from the rank in the field. */
export function reddito(campo, rc) {
  const k = C.campi[campo];
  return k.redMin + (k.redMax - k.redMin) * Math.pow(rc, C.esponenteReddito);
}

/** Strength in a field: weighted sum of E, K, title value and S. */
export function forza(campo, f, valT) {
  const k = C.campi[campo];
  return k.E * f.E + k.K * f.K + k.T * valT[f.T] + k.S * f.S + (f.bonusQ?.v ?? 0);
}

/** Ids sorted by value ascending, ties broken by id. */
function ordina(ids, valori) {
  return ids.slice().sort((x, y) => valori[x] - valori[y] || x - y);
}

/**
 * @returns {{ valT: number[], V: number[], r: number[], Q: number[], rc: number[],
 *   reddito: number[], membri: number[][], a: number[], D: number[] }}
 */
export function calcolaDerivati(stato) {
  const { famiglie, pratiche } = stato;
  const n = famiglie.length;

  const valT = [0, 1, 2, 3, 4].map((t) => valoreTitolo(famiglie, t));

  const V = famiglie.map(
    (f) => C.volume.E * f.E + C.volume.K * f.K + C.volume.S * f.S + C.volume.T * valT[f.T]
  );
  const tutti = famiglie.map((f) => f.id);
  const r = new Array(n);
  ordina(tutti, V).forEach((id, i) => {
    r[id] = (i + 0.5) / n;
  });

  const Q = famiglie.map((f) => forza(f.campo, f, valT));
  const membri = C.campi.map((_, c) =>
    ordina(
      tutti.filter((id) => famiglie[id].campo === c),
      Q
    )
  );
  const rc = new Array(n);
  const red = new Array(n);
  membri.forEach((ids, c) => {
    ids.forEach((id, i) => {
      rc[id] = (i + 0.5) / ids.length;
      red[id] = reddito(c, rc[id]);
    });
  });

  // A recommendation raises the strength used for the rank, but the extra income it
  // gives is capped: rank jumps can be large where many families are close in strength.
  for (const f of famiglie) {
    if (!f.bonusQ) continue;
    const altri = membri[f.campo].filter((id) => id !== f.id);
    const senza = Q[f.id] - f.bonusQ.v;
    const sotto = altri.filter((id) => Q[id] < senza).length;
    const redSenza = reddito(f.campo, (sotto + 0.5) / (altri.length + 1));
    red[f.id] = Math.min(red[f.id], redSenza + C.riconversioni.raccomandazione.tettoReddito);
  }

  const seguaci = new Array(pratiche.length).fill(0);
  for (const f of famiglie) {
    for (let amb = 0; amb < C.ambiti; amb++) seguaci[amb * C.tipiPerAmbito + f.stile[amb]]++;
  }
  const a = seguaci.map((x) => x / n);
  const D = pratiche.map((p, i) => valoreDistintivo(p.L, a[i]));

  return { valT, V, r, Q, rc, reddito: red, membri, a, D };
}

/** Volume of the point the habitus stands for: the habitus in place of E and K. */
export function volumeHabitus(f, valT) {
  return C.volume.E * f.hE + C.volume.K * f.hK + C.volume.S * f.S + C.volume.T * valT[f.T];
}

/**
 * Estimated income if family `f` moved to `campo`: its rank among the current
 * members of that field. Used when the player changes field.
 */
export function redditoStimato(stato, d, f, campo) {
  const q = forza(campo, f, d.valT);
  const ids = d.membri[campo].filter((id) => id !== f.id);
  let sotto = 0;
  for (const id of ids) if (d.Q[id] < q) sotto++;
  const rc = (sotto + 0.5) / (ids.length + 1);
  let red = reddito(campo, rc);
  if (f.bonusQ) {
    // same cap as in calcolaDerivati: changing field must not get around it
    const senza = q - f.bonusQ.v;
    const sottoSenza = ids.filter((id) => d.Q[id] < senza).length;
    const redSenza = reddito(campo, (sottoSenza + 0.5) / (ids.length + 1));
    red = Math.min(red, redSenza + C.riconversioni.raccomandazione.tettoReddito);
  }
  return { rc, reddito: red };
}
