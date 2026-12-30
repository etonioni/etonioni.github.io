// Plays whole games with the engine: balance script, control games and tests.
import { creaSocieta } from './init.js';
import { risolviTurnoInPlace } from './turno.js';
import { calcolaDerivati } from './derivati.js';
import { STRATEGIE } from './strategie.js';
import { CONFIG as C } from './config.js';

/**
 * Plays a game from the start and returns the final state.
 * @param {{ seme: string|number, origine?: string, variante?: number,
 *   strategia?: string, turni?: number,
 *   dopoTurno?: (stato: object, d: object) => void }} opzioni
 *   `eventiPilota`: the autopilot meets the events and answers at random.
 *   `dopoTurno` is called after each turn with the state and its derived values
 *   (computed only when a callback is given).
 */
export function giocaPartita({ seme, origine = 'operai', variante = 0, strategia = 'pilota', turni = C.turni, dopoTurno, eventiPilota = false }) {
  const stato = creaSocieta({ seme, origine, variante });
  const scegli = STRATEGIE[strategia];
  if (!scegli) throw new Error('strategia-sconosciuta');
  for (let i = 0; i < turni; i++) {
    const scelte = scegli(stato, calcolaDerivati(stato));
    risolviTurnoInPlace(stato, scelte, null, { eventiPilota });
    if (dopoTurno) dopoTurno(stato, calcolaDerivati(stato));
  }
  return stato;
}
