// Version of the game shown at the bottom of its page. Raise it at every publication
// and add its entry at the top of testi/<lingua>/novita.js (a test compares them).
// scripts/pages.js copies it to /versione.json, which an open page reads to know
// whether a newer one has been published.
export const VERSIONE = '1.4';

/** Is version `a` newer than `b`? '1.10' is newer than '1.9'. */
export function piuRecente(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0);
  }
  return false;
}

/** The published version if it is newer than this one, else null. Never throws. */
export async function versioneNuova(leggi = globalThis.fetch) {
  try {
    const risposta = await leggi('/versione.json', { cache: 'no-store', credentials: 'omit' });
    if (!risposta.ok) return null;
    const { versione } = await risposta.json();
    return /^\d+(\.\d+)*$/.test(versione) && piuRecente(versione, VERSIONE) ? versione : null;
  } catch {
    return null; // offline, or the file is not there: nothing to say
  }
}
