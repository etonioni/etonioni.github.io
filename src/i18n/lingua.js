// The language of the page. It comes from the address (/it, /en); when there is
// none, from the last choice or from the browser. The game texts read it through
// src/posta/testi/index.js.
import { LINGUE, analizza } from './pagine.js';

const CHIAVE = 'lingua';
let corrente = 'it'; // also what tests and scripts get, where there is no window

/** The language the person prefers: the last one chosen, else the browser's. */
export function linguaPreferita() {
  try {
    const salvata = globalThis.localStorage?.getItem(CHIAVE);
    if (LINGUE.includes(salvata)) return salvata;
  } catch {
    /* storage blocked: go on with the browser's language */
  }
  const lingue = globalThis.navigator?.languages ?? [globalThis.navigator?.language ?? ''];
  for (const l of lingue) {
    const base = String(l).slice(0, 2).toLowerCase();
    if (LINGUE.includes(base)) return base;
  }
  return 'en';
}

export const linguaCorrente = () => corrente;

/**
 * Sets the language of the page. `ricorda` stores it as the person's choice:
 * only when they pick it, not when an address happens to be in that language.
 */
export function impostaLingua(lingua, { ricorda = false } = {}) {
  if (!LINGUE.includes(lingua)) return;
  corrente = lingua;
  if (typeof document !== 'undefined') document.documentElement.lang = lingua;
  if (ricorda) {
    try {
      globalThis.localStorage?.setItem(CHIAVE, lingua);
    } catch {
      /* nothing to do */
    }
  }
}

// Open on an address in a language: the first render already uses it.
if (typeof window !== 'undefined') {
  const { lingua } = analizza(window.location.pathname);
  if (lingua) impostaLingua(lingua);
}
