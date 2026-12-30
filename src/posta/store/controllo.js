// Runs the control games of the final balance. In a Web Worker when the browser
// has one, otherwise on the page in small steps so that it does not freeze.
import { partiteDiControllo, rangoControllo } from '../engine/bilancio.js';
import { CONFIG as C } from '../engine/config.js';

const CHIAVE_CACHE = 'posta:controllo';

/** The same society, origin and variant always give the same control games. */
// `e1`: control games with events. Change it when their rules change.
const chiaveDi = ({ seme, origine, variante }) => `e1|${seme}|${origine}|${variante}`;

export function leggiCache(archivio, parametri) {
  try {
    const d = JSON.parse(archivio?.getItem(CHIAVE_CACHE) ?? 'null');
    if (d?.chiave !== chiaveDi(parametri) || !Array.isArray(d.ranghi) || d.ranghi.length !== (parametri.n ?? C.bilancio.controlli)) return null;
    return d.ranghi.every((x) => typeof x === 'number' && x >= 0 && x <= 1) ? d.ranghi : null;
  } catch {
    return null;
  }
}

export function scriviCache(archivio, parametri, ranghi) {
  try {
    archivio?.setItem(CHIAVE_CACHE, JSON.stringify({ chiave: chiaveDi(parametri), ranghi }));
  } catch {
    /* nothing to do */
  }
}

function inWorker(parametri, avanzamento, risolvi, rifiuta) {
  const worker = new Worker(new URL('../worker/controllo.worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => {
    if (e.data.tipo === 'avanzamento') avanzamento(e.data.fatte, e.data.totale);
    else if (e.data.tipo === 'fine') {
      worker.terminate();
      risolvi(e.data.ranghi);
    } else {
      worker.terminate();
      rifiuta(new Error(e.data.messaggio));
    }
  };
  worker.onerror = (e) => {
    worker.terminate();
    rifiuta(new Error(e.message || 'worker-non-disponibile'));
  };
  worker.postMessage(parametri);
  return () => worker.terminate();
}

function sullaPagina(parametri, avanzamento, risolvi, rifiuta) {
  let annullata = false;
  const ranghi = [];
  const passo = () => {
    if (annullata) return;
    try {
      const v = ranghi.length + 1;
      ranghi.push(rangoControllo({ seme: parametri.seme, origine: parametri.origine, variante: parametri.variante + v }));
      avanzamento(v, parametri.n);
      if (v < parametri.n) setTimeout(passo, 0);
      else risolvi(ranghi);
    } catch (e) {
      rifiuta(e);
    }
  };
  setTimeout(passo, 0);
  return () => {
    annullata = true;
  };
}

/**
 * Starts the control games.
 * @param {{seme: string, origine: string, variante: number, n?: number}} parametri
 * @param {(fatte: number, totale: number) => void} avanzamento
 * @returns {{ promessa: Promise<number[]>, annulla: () => void }}
 */
export function avviaControllo(parametri, avanzamento) {
  const p = { ...parametri, n: parametri.n ?? C.bilancio.controlli };
  let annulla = () => {};
  const promessa = new Promise((risolvi, rifiuta) => {
    const sulla = () => {
      annulla = sullaPagina(p, avanzamento, risolvi, rifiuta);
    };
    if (typeof Worker === 'undefined') return sulla();
    try {
      annulla = inWorker(p, avanzamento, risolvi, () => sulla());
    } catch {
      sulla();
    }
  });
  return { promessa, annulla: () => annulla() };
}

// Re-exported for tests that want the whole batch without the worker.
export { partiteDiControllo };
