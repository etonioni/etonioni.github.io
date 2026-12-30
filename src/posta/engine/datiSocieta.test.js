// The figures of the society that the player can open during the game.
import { describe, expect, test } from 'vitest';
import { creaSocieta } from './init.js';
import { giocaPartita } from './simula.js';
import { datiSocieta } from './vista.js';
import { BUNDLE } from '../testi/index.js';

describe('society figures', () => {
  const nuova = creaSocieta({ seme: 'ds', origine: 'impiegati' });
  const dopo = giocaPartita({ seme: 'ds', origine: 'impiegati', turni: 12 });

  test('at the first turn start and present are the same; later the start does not move', () => {
    const a = datiSocieta(nuova);
    const b = datiSocieta(dopo);
    for (const o of a.origini) expect(o.ora).toEqual(o.inizio);
    for (const c of a.campi) expect(c.ora).toBe(c.inizio);
    expect(b.origini.map((o) => o.inizio)).toEqual(a.origini.map((o) => o.inizio));
    expect(b.origini.map((o) => o.ora)).not.toEqual(a.origini.map((o) => o.ora));
  });

  test('every family is counted once, and the capitals are in order', () => {
    for (const s of [nuova, dopo]) {
      const d = datiSocieta(s);
      const somma = (xs) => xs.reduce((x, y) => x + y, 0);
      expect(somma(d.origini.map((o) => o.famiglie))).toBe(300);
      expect(somma(d.campi.map((c) => c.ora))).toBe(300);
      expect(somma(d.campi.map((c) => c.inizio))).toBe(300);
      expect(d.origini.filter((o) => o.tua).map((o) => o.id)).toEqual(['impiegati']);
      for (const c of d.capitali) {
        expect(c.minimo).toBeLessThanOrEqual(c.mediana);
        expect(c.mediana).toBeLessThanOrEqual(c.decimo);
        expect(c.decimo).toBeLessThanOrEqual(c.massimo);
        expect(s.famiglie.filter((f) => f[c.id] >= c.decimo).length).toBeGreaterThanOrEqual(30);
      }
    }
  });

  test('it says nothing about practices or titles', () => {
    expect(Object.keys(datiSocieta(dopo)).sort()).toEqual(['campi', 'capitali', 'famiglie', 'origini', 'seme', 'turno']);
    for (const t of Object.values(BUNDLE)) for (const o of datiSocieta(dopo).origini) expect(t.origini[o.id].nome).toBeTruthy();
  });
});
