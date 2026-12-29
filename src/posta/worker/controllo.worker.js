// Web Worker: plays the control games of the final balance away from the
// interface, and reports the progress after each one.
import { partiteDiControllo } from '../engine/bilancio.js';

self.onmessage = (e) => {
  const { seme, origine, variante, n } = e.data;
  try {
    const ranghi = partiteDiControllo({
      seme,
      origine,
      variante,
      n,
      avanzamento: (fatte, totale) => self.postMessage({ tipo: 'avanzamento', fatte, totale }),
    });
    self.postMessage({ tipo: 'fine', ranghi });
  } catch (errore) {
    self.postMessage({ tipo: 'errore', messaggio: String(errore?.message ?? errore) });
  }
};
