// Events (spec 5): the rules only, the same in every language. Titles, texts and
// responses are in testi/<lingua>/eventi.js, under the same id; the responses are
// in the same order. Effects stay between -6 and +6 per capital. A response with
// a `requisito` that is not met produces `altrimenti`: the interface never shows
// the requirement beforehand.
//
// Fields usable in conditions and requirements: E, K, S, hE, hK, T, campo.
// Operators: '>=', '<=', '>', '<', '=='.

/** @type {Array<{id:string, condizioni?:object[], risposte: Array<{requisito?:object,
 *   effetti:object, altrimenti?:object}>}>} */
export const EVENTI = [
  {
    id: "cena-dirigenti",
    condizioni: [{ campo: "S", op: ">=", valore: 25 }],
    risposte: [
      { effetti: { S: 2 } },
      { requisito: { campo: "hK", op: ">=", valore: 50 }, effetti: { S: 5 }, altrimenti: { S: -3 } },
      { effetti: { E: 1 } },
    ],
  },
  {
    id: "consiglio-insegnante",
    condizioni: [{ campo: "T", op: "<=", valore: 2 }],
    risposte: [
      { effetti: { E: 3, K: -2 } },
      { requisito: { campo: "hK", op: ">=", valore: 40 }, effetti: { K: 4, E: -3 }, altrimenti: { K: 1, E: -4, S: -1 } },
      { requisito: { campo: "S", op: ">=", valore: 30 }, effetti: { K: 2 }, altrimenti: { S: -2 } },
    ],
  },
  {
    id: "eredita-zia",
    risposte: [
      { effetti: { E: 2, S: 3 } },
      { effetti: { E: 5, S: -1 } },
      { effetti: { K: 4, E: -1 } },
    ],
  },
  {
    id: "collega-raccomandato",
    condizioni: [{ campo: "T", op: ">=", valore: 1 }],
    risposte: [
      { requisito: { campo: "K", op: ">=", valore: 40 }, effetti: { E: 3, S: 1 }, altrimenti: { E: -1, S: -2 } },
      { effetti: { S: 3, E: 1 } },
      { effetti: { S: -1 } },
    ],
  },
  {
    id: "quartiere-cambia",
    condizioni: [{ campo: "E", op: "<=", valore: 60 }],
    risposte: [
      { effetti: { E: 3, S: -1 } },
      { effetti: { S: 3, E: -1 } },
      { effetti: { E: -2, K: 2 } },
    ],
  },
  {
    id: "colletta",
    condizioni: [{ campo: "E", op: ">=", valore: 10 }],
    risposte: [
      { effetti: { E: -3, S: 4 } },
      { effetti: { E: -1, S: 1 } },
      { effetti: { E: 1, S: -3 } },
    ],
  },
  {
    id: "stage-non-pagato",
    risposte: [
      { requisito: { campo: "E", op: ">=", valore: 35 }, effetti: { K: 4, S: 2 }, altrimenti: { K: 2, E: -4 } },
      { effetti: { E: 3, K: -1 } },
      { requisito: { campo: "S", op: ">=", valore: 30 }, effetti: { E: 1, K: 2, S: -1 }, altrimenti: { S: -3 } },
    ],
  },
  {
    id: "festa-laurea",
    condizioni: [{ campo: "T", op: ">=", valore: 1 }],
    risposte: [
      { effetti: { E: -3, S: 4 } },
      { effetti: { E: 1, S: 1 } },
      { effetti: { K: 3, E: -2 } },
    ],
  },
  {
    id: "riunione-scuola",
    risposte: [
      { requisito: { campo: "hK", op: ">=", valore: 40 }, effetti: { K: 2, S: 3 }, altrimenti: { K: 1, S: -1 } },
      { effetti: { K: 1 } },
      { effetti: { E: 2, S: -1 } },
    ],
  },
  {
    id: "inaugurazione",
    condizioni: [{ campo: "K", op: ">=", valore: 30 }],
    risposte: [
      { effetti: { S: 3, K: 1 } },
      { requisito: { campo: "hK", op: ">=", valore: 45 }, effetti: { K: 3, S: 2 }, altrimenti: { K: 1 } },
      { effetti: { E: 2 } },
    ],
  },
  {
    id: "straordinari",
    condizioni: [{ campo: "E", op: "<=", valore: 70 }],
    risposte: [
      { effetti: { E: 5, S: -2, K: -1 } },
      { effetti: { E: 2 } },
      { effetti: { S: 2, E: -1 } },
    ],
  },
  {
    id: "prestito-amico",
    condizioni: [{ campo: "E", op: ">=", valore: 20 }],
    risposte: [
      { effetti: { E: -4, S: 5 } },
      { effetti: { E: -1, S: 3 } },
      { effetti: { S: -1 } },
    ],
  },
  {
    id: "corso-serale",
    risposte: [
      { effetti: { K: 4, E: -3 } },
      { requisito: { campo: "S", op: ">=", valore: 30 }, effetti: { K: 3, S: 1 }, altrimenti: { K: 1, S: -1 } },
      { effetti: { E: 1 } },
    ],
  },
  {
    id: "compito-nuovo",
    condizioni: [{ campo: "S", op: ">=", valore: 30 }],
    risposte: [
      { requisito: { campo: "hE", op: ">=", valore: 40 }, effetti: { E: 3, S: 3 }, altrimenti: { E: 1, S: -3 } },
      { effetti: { E: 1, S: 2 } },
      { effetti: { K: 1 } },
    ],
  },
  {
    id: "vecchia-amicizia",
    risposte: [
      { effetti: { S: 3, K: 1, E: -1 } },
      { effetti: { S: 1 } },
      { effetti: {} },
    ],
  },
  {
    id: "regalo-libri",
    condizioni: [{ campo: "K", op: "<=", valore: 60 }],
    risposte: [
      { effetti: { K: 3, E: -1 } },
      { effetti: { S: 3 } },
      { effetti: { E: 2, K: 1 } },
    ],
  },
];
