// The two languages of the game must have the same texts: the same keys, the
// same events, the same practices, and functions that answer alike.
import { describe, expect, test } from 'vitest';
import it from './it/index.js';
import en from './en/index.js';
import { EVENTI } from '../data/eventi.js';
import { AMBITI, VOCI } from '../data/pratiche.js';
import { fraseDi, nomePratica } from './index.js';
import { POSTE } from '../data/poste.js';

/** The shape of an object: its keys, deeply; functions and strings are leaves. */
function forma(x) {
  if (Array.isArray(x)) return x.map(forma);
  if (x && typeof x === 'object') return Object.fromEntries(Object.keys(x).sort().map((k) => [k, forma(x[k])]));
  return typeof x;
}

describe.each([['it', it], ['en', en]])('texts %s', (_, t) => {
  test('every event has title, text and a text per response', () => {
    expect(Object.keys(t.eventi).sort()).toEqual(EVENTI.map((e) => e.id).sort());
    for (const e of EVENTI) {
      const testi = t.eventi[e.id];
      expect(testi.titolo, e.id).toBeTruthy();
      expect(testi.testo, e.id).toBeTruthy();
      expect(testi.risposte.length, e.id).toBe(e.risposte.length);
      e.risposte.forEach((r, i) => {
        expect(testi.risposte[i].testo, `${e.id} ${i}`).toBeTruthy();
        expect(testi.risposte[i].esito, `${e.id} ${i}`).toBeTruthy();
        // A response with a requirement says what happens if it is not met
        expect(Boolean(testi.risposte[i].esitoAltrimenti), `${e.id} ${i}`).toBe(Boolean(r.altrimenti));
      });
    }
  });

  test('every practice has a name and its three sentences', () => {
    for (const a of AMBITI) {
      expect(t.pratiche[a]).toHaveLength(6);
      expect(t.frasi[a]).toHaveLength(6);
      t.frasi[a].forEach((f) => {
        expect(f.n && f.u && f.s).toBeTruthy();
      });
    }
  });

  test('every stake has a name and a description', () => {
    for (const p of POSTE) {
      expect(t.poste[p.id].nome).toBeTruthy();
      expect(t.poste[p.id].descrizione).toBeTruthy();
    }
  });
});

describe('practice identifiers', () => {
  test('six unique identifiers per area, never numbers', () => {
    for (const a of AMBITI) {
      expect(VOCI[a]).toHaveLength(6);
      expect(new Set(VOCI[a]).size).toBe(6);
      VOCI[a].forEach((v) => expect(v).toMatch(/^[a-z][a-z-]+$/));
    }
  });

  test('every identifier leads to a name and a sentence', () => {
    for (const a of AMBITI) {
      for (const v of VOCI[a]) {
        expect(nomePratica(a, v), `${a} ${v}`).toBeTruthy();
        expect(fraseDi(a, v, 'naturale'), `${a} ${v}`).toBeTruthy();
      }
    }
    expect(nomePratica('cibo', 'inventata')).toBeNull();
  });
});

describe('both languages', () => {
  test('same keys, deeply', () => {
    expect(forma(en)).toEqual(forma(it));
  });

  test('the guide has the same sections, with the same number of paragraphs and items', () => {
    const riassunto = (g) => g.sezioni.map((s) => [s.id, s.paragrafi.length, (s.elenco ?? []).length, (s.dopo ?? []).length]);
    expect(riassunto(en.guida)).toEqual(riassunto(it.guida));
  });

  test('numbers are written the local way', () => {
    expect(it.n1(12345.5)).toBe('12.345,5');
    expect(en.n1(12345.5)).toBe('12,345.5');
    expect(it.percentuale(0.5)).toBe('50%');
  });

  test('the chronicle speaks in both languages and never comes out empty', () => {
    for (const t of [it, en]) {
      const frasi = t.frasiCronaca([]);
      expect(frasi).toHaveLength(1);
      expect(frasi[0].testo).toBeTruthy();
    }
    expect(it.frasiCronaca([]).at(0).testo).not.toBe(en.frasiCronaca([]).at(0).testo);
  });
});
