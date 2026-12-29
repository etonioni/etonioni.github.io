// Starting values of the five origins (spec 4.2). The player takes the place of
// the first family of the chosen origin, with these exact values and the first
// field listed.

export const NUMERO_FAMIGLIE = 300;

/**
 * @typedef {{ id: string, quota: number, E: number, K: number, S: number, T: number,
 *   campi: [number, number][] }} Origine
 * `campi` lists [field index, probability]; the first one is the player's field.
 * Field indexes: 0 impresa, 1 istituzioni, 2 arte, 3 mestieri (see CONFIG.campi).
 */

/** @type {Origine[]} */
export const ORIGINI = [
  { id: 'operai', quota: 0.45, E: 15, K: 12, S: 20, T: 0, campi: [[3, 0.9], [1, 0.1]] },
  { id: 'impiegati', quota: 0.25, E: 30, K: 34, S: 25, T: 1, campi: [[1, 0.7], [3, 0.2], [0, 0.1]] },
  { id: 'commercianti', quota: 0.12, E: 45, K: 20, S: 35, T: 1, campi: [[3, 0.5], [0, 0.5]] },
  { id: 'insegnanti', quota: 0.08, E: 46, K: 76, S: 48, T: 3, campi: [[1, 0.7], [2, 0.3]] },
  { id: 'imprenditori', quota: 0.1, E: 82, K: 44, S: 66, T: 2, campi: [[0, 0.9], [2, 0.1]] },
];

/** Number of simulated families per origin: 135, 75, 36, 24, 30 (sum 300). */
export const FAMIGLIE_PER_ORIGINE = ORIGINI.map((o) => Math.round(o.quota * NUMERO_FAMIGLIE));
