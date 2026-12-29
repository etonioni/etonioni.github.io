// The texts of the game in the language of the page. Every component reads them
// from here (`tx`), never from a language file, so that adding or changing a
// language touches only testi/<lingua>/. Both languages have the same keys; a
// test checks it.
import { linguaCorrente } from '../../i18n/lingua.js';
import { VOCI } from '../data/pratiche.js';
import it from './it/index.js';
import en from './en/index.js';

export const BUNDLE = { it, en };
const corrente = () => BUNDLE[linguaCorrente()];

/** The texts of the current language. A Proxy, so that it follows a language change. */
export const tx = new Proxy({}, { get: (_, chiave) => corrente()[chiave] });

// Formatting and sentences built from numbers: they depend on the language too.
export const num = (x, d) => corrente().num(x, d);
export const n1 = (x) => corrente().n1(x);
export const intero = (x) => corrente().intero(x);
export const percentuale = (x) => corrente().percentuale(x);
export const segno = (x) => corrente().segno(x);
export const frasiCronaca = (...a) => corrente().frasiCronaca(...a);
export const sintesiMappa = (...a) => corrente().sintesiMappa(...a);
export const descriviPesi = (...a) => corrente().descriviPesi(...a);
export const descriviSerie = (...a) => corrente().descriviSerie(...a);

const CHIAVI = { naturale: 'n', nonPerNoi: 'u', sotto: 's' };

const posizione = (ambito, voce) => VOCI[ambito]?.indexOf(voce) ?? -1;

/** Sentence of a practice (area and `voce` of the view) for a label, or null. */
export function fraseDi(ambito, voce, etichetta) {
  const chiave = CHIAVI[etichetta];
  return (chiave && corrente().frasi[ambito]?.[posizione(ambito, voce)]?.[chiave]) || null;
}

/** Name of a practice (area and `voce` of the view). */
export const nomePratica = (ambito, voce) => corrente().pratiche[ambito]?.[posizione(ambito, voce)] ?? null;
