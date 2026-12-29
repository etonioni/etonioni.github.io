// Saving, loading, exporting and importing a game (spec 9, "Salvataggio").
// The file is JSON with a `versione`; older versions go through `MIGRAZIONI`.
import { CONFIG as C } from '../engine/config.js';
import { POSTE } from '../data/poste.js';
import { NUMERO_FAMIGLIE } from '../data/origini.js';
import { EVENTI } from '../data/eventi.js';

export const VERSIONE = 3;
export const CHIAVE_STORICO = 'posta:storico';
export const CHIAVE = 'posta:partita';

/** MIGRAZIONI[n] turns a save of version n into one of version n + 1. */
export const MIGRAZIONI = {
  // 1 -> 2: lucidity, revealed practices, "esperto" mode and the history of the trends.
  1: (d) => ({
    ...d,
    versione: 2,
    stato: { ...d.stato, esperto: false, lucidita: 0, rivelate: [], storia: [] },
  }),
  // 2 -> 3: reconversions (delayed effects) and events already seen.
  2: (d) => ({
    ...d,
    versione: 3,
    stato: { ...d.stato, ritardi: [], eventi: [] },
  }),
};

export function migra(dati) {
  let d = dati;
  while (d.versione < VERSIONE) {
    const passo = MIGRAZIONI[d.versione];
    if (!passo) throw new Error('file-non-valido');
    d = passo(d);
  }
  return d;
}

const numero = (x, min, max) => typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max;
const intero = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;

/** Throws Error('file-non-valido') unless `dati` is a usable save. */
export function valida(dati) {
  const no = () => {
    throw new Error('file-non-valido');
  };
  if (!dati || typeof dati !== 'object') no();
  if (!intero(dati.versione, 1, VERSIONE)) no();
  if (!POSTE.some((p) => p.id === dati.posta)) no();
  const s = dati.stato;
  if (!s || typeof s.seme !== 'string' || s.seme === '') no();
  if (!intero(s.turno, 0, C.turni) || !intero(s.variante, 0, 1000)) no();
  if (!Array.isArray(s.famiglie) || s.famiglie.length !== NUMERO_FAMIGLIE) no();
  if (!intero(s.giocatore, 0, NUMERO_FAMIGLIE - 1)) no();
  if (!Array.isArray(s.pratiche) || s.pratiche.length !== C.ambiti * C.tipiPerAmbito) no();
  for (const p of s.pratiche) {
    if (!numero(p.pE, -50, 150) || !numero(p.pK, -50, 150) || !numero(p.c, 0, 10) || !numero(p.L, -1, 2)) no();
    if (typeof p.attiva !== 'boolean' || !intero(p.ambito, 0, C.ambiti - 1) || !intero(p.tipo, 0, C.tipiPerAmbito - 1)) no();
  }
  s.famiglie.forEach((f, i) => {
    if (!f || f.id !== i) no();
    for (const k of ['E', 'K', 'S', 'hE', 'hK']) if (!numero(f[k], 0, 100)) no();
    if (!numero(f.inv, 0, 10000) || !intero(f.T, 0, 4) || !intero(f.campo, 0, C.campi.length - 1)) no();
    if (!intero(f.fase, 0, 9) || !Array.isArray(f.stile) || f.stile.length !== C.ambiti) no();
    if (!f.stile.every((t) => intero(t, 0, C.tipiPerAmbito - 1))) no();
  });
  if (!intero(s.lucidita, 0, C.socioanalisi.massimo) || typeof s.esperto !== 'boolean') no();
  if (!Array.isArray(s.rivelate) || !s.rivelate.every((i) => intero(i, 0, s.pratiche.length - 1))) no();
  if (!Array.isArray(s.storia) || s.storia.length > C.turni + 1) no();
  const serieNumeri = (v, n) => Array.isArray(v) && v.length === n && v.every((x) => numero(x, -1000, 1000));
  for (const voce of s.storia) {
    if (voce === null) continue; // gaps in a game saved before the history existed
    if (!voce || !serieNumeri(voce.a, s.pratiche.length) || !serieNumeri(voce.D, s.pratiche.length) || !serieNumeri(voce.valT, 5)) no();
    if (voce.pos !== undefined && !(numero(voce.pos?.x, -1000, 1000) && numero(voce.pos?.V, -1000, 1000) && numero(voce.pos?.r, 0, 1))) no();
    // fields added for the final balance: absent in older games
    if (voce.pos?.T !== undefined && !intero(voce.pos.T, 0, 4)) no();
    if (voce.pos?.hx !== undefined && !(numero(voce.pos.hx, -1000, 1000) && numero(voce.pos.hV, -1000, 1000))) no();
    if (voce.nasc !== undefined && !(Array.isArray(voce.nasc) && voce.nasc.length <= s.pratiche.length && voce.nasc.every((i) => intero(i, 0, s.pratiche.length - 1)))) no();
  }
  if (!Array.isArray(s.ritardi) || s.ritardi.length > 20) no();
  for (const r of s.ritardi) {
    if (!r || !intero(r.scade, 1, C.turni + 5)) no();
    for (const c of ['E', 'K', 'S']) if (r[c] !== undefined && !numero(r[c], -100, 100)) no();
  }
  if (!Array.isArray(s.eventi) || s.eventi.length > C.turni) no();
  for (const v of s.eventi) {
    if (!v || !EVENTI.some((e) => e.id === v.id) || !intero(v.turno, 1, C.turni)) no();
  }
  for (const f of s.famiglie) {
    if (f.bonusQ !== undefined && !(numero(f.bonusQ?.v, 0, 50) && intero(f.bonusQ?.restanti, 1, 5))) no();
  }
  if (!Array.isArray(dati.cronaca)) no();
  return dati;
}

export function creaSalvataggio({ stato, posta, cronaca }) {
  return { versione: VERSIONE, posta, stato, cronaca };
}

export const esporta = (dati) => JSON.stringify(dati);

/** Parses and checks a file. Never touches the game in progress. */
export function importa(testo) {
  let dati;
  try {
    dati = JSON.parse(testo);
  } catch {
    throw new Error('file-non-valido');
  }
  if (!dati || typeof dati !== 'object' || !Number.isInteger(dati.versione)) throw new Error('file-non-valido');
  if (dati.versione > VERSIONE) throw new Error('file-troppo-recente');
  return valida(migra(dati));
}

/** localStorage, or null when it is not available (private mode, blocked). */
export function creaArchivio() {
  try {
    const s = globalThis.localStorage;
    if (!s) return null;
    s.setItem('posta:prova', '1');
    s.removeItem('posta:prova');
    return s;
  } catch {
    return null;
  }
}

export function scrivi(archivio, dati) {
  if (!archivio) return false;
  try {
    archivio.setItem(CHIAVE, esporta(dati));
    return true;
  } catch {
    return false;
  }
}

/** The saved game, or null when there is none or it cannot be used. */
export function leggi(archivio) {
  if (!archivio) return null;
  try {
    const testo = archivio.getItem(CHIAVE);
    return testo ? importa(testo) : null;
  } catch {
    return null;
  }
}

export function cancella(archivio) {
  try {
    archivio?.removeItem(CHIAVE);
  } catch {
    /* nothing to do */
  }
}

/** How many games the player has finished on this device. */
export function leggiStorico(archivio) {
  try {
    const dati = JSON.parse(archivio?.getItem(CHIAVE_STORICO) ?? 'null');
    return { concluse: Number.isInteger(dati?.concluse) && dati.concluse > 0 ? dati.concluse : 0 };
  } catch {
    return { concluse: 0 };
  }
}

export const CHIAVE_ESITI = 'posta:esiti';
const MASSIMO_ESITI = 30;

const esitoValido = (e) =>
  e &&
  typeof e.seme === 'string' &&
  typeof e.origine === 'string' &&
  POSTE.some((p) => p.id === e.posta) &&
  typeof e.raggiunta === 'boolean' &&
  numero(e.rango, 0, 1) &&
  numero(e.scarto, -1, 1) &&
  typeof e.fascia === 'string' &&
  intero(e.visibili, 0, 36) &&
  intero(e.tempo, 0, 20);

/** Summaries of the finished games, kept to compare two games on one society. */
export function leggiEsiti(archivio) {
  try {
    const dati = JSON.parse(archivio?.getItem(CHIAVE_ESITI) ?? '[]');
    return Array.isArray(dati) ? dati.filter(esitoValido) : [];
  } catch {
    return [];
  }
}

/** Keeps one summary per society and origin (the latest), the last 30 in all. */
export function registraEsito(archivio, esito) {
  if (!archivio || !esitoValido(esito)) return;
  try {
    const altri = leggiEsiti(archivio).filter((e) => !(e.seme === esito.seme && e.origine === esito.origine));
    archivio.setItem(CHIAVE_ESITI, JSON.stringify([...altri, esito].slice(-MASSIMO_ESITI)));
  } catch {
    /* nothing to do */
  }
}

export function registraConclusa(archivio) {
  if (!archivio) return;
  try {
    archivio.setItem(CHIAVE_STORICO, JSON.stringify({ concluse: leggiStorico(archivio).concluse + 1 }));
  } catch {
    /* nothing to do */
  }
}
