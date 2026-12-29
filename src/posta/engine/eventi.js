// Events (spec 5). Which event, if any, comes in a turn is decided only by the
// seed, the turn and the state of the player's family, so the interface can show
// it before the player chooses. The effects are applied in step 2 of the turn.
import { CONFIG as C } from './config.js';
import { creaRng } from './rng.js';
import { EVENTI } from '../data/eventi.js';

const confronta = (valore, op, soglia) => {
  switch (op) {
    case '>=':
      return valore >= soglia;
    case '<=':
      return valore <= soglia;
    case '>':
      return valore > soglia;
    case '<':
      return valore < soglia;
    case '==':
      return valore === soglia;
    default:
      throw new Error('operatore-sconosciuto');
  }
};

/** True if the family satisfies a condition or requirement {campo, op, valore}. */
export const soddisfa = (f, { campo, op, valore }) => confronta(f[campo], op, valore);

export const eventoPerId = (id) => EVENTI.find((e) => e.id === id) ?? null;

/** Generation of the turn about to be played (0, 1, 2). */
const generazioneDi = (turno) => Math.floor(turno / C.ogniGenerazione);

/** Events that can come to `f` now: conditions met, not yet seen in this generation. */
export function eventiPossibili(stato, f = stato.famiglie[stato.giocatore]) {
  const generazione = generazioneDi(stato.turno);
  const visti = new Set(stato.eventi.filter((v) => generazioneDi(v.turno - 1) === generazione).map((v) => v.id));
  return EVENTI.filter((e) => !visti.has(e.id) && (e.condizioni ?? []).every((c) => soddisfa(f, c)));
}

/** The event of the turn about to be played, or null. */
export function eventoDelTurno(stato) {
  const turno = stato.turno + 1;
  if (turno < C.eventi.dalTurno) return null;
  const rng = creaRng(`${stato.seme}|t${turno}|evento|v${stato.variante}`);
  if (rng.u() >= C.eventi.probabilita) return null;
  const possibili = eventiPossibili(stato);
  return possibili.length === 0 ? null : possibili[rng.int(possibili.length)];
}

/**
 * Applies the chosen response to `f` and records the event. Returns the
 * outcome for the chronicle. `risposta` is the index of the response.
 */
export function applicaEvento(stato, f, evento, risposta, turno) {
  const r = evento.risposte[risposta];
  const ok = !r.requisito || soddisfa(f, r.requisito);
  const effetti = ok ? r.effetti : (r.altrimenti ?? r.effetti);
  for (const [c, q] of Object.entries(effetti)) f[c] += q;
  stato.eventi.push({ id: evento.id, turno });
  return { k: 'evento', id: evento.id, risposta, ok, effetti };
}
