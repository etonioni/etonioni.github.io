// The numeric goal of each stake, shown when choosing it and during the game.
import { describe, expect, test } from 'vitest';
import { creaSocieta } from './init.js';
import { giocaPartita } from './simula.js';
import { obiettivoPosta, partenzaPosta, rangoFinale, valutaPartita, verificaPosta } from './bilancio.js';
import { BUNDLE } from '../testi/index.js';
import { CONFIG as C } from './config.js';
import { ORIGINI } from '../data/origini.js';

const stati = ORIGINI.map((o) => giocaPartita({ seme: 'ob', origine: o.id, turni: 8 }));
const POSTE = ['ascesa', 'consacrazione', 'patrimonio', 'radicamento'];

describe('goals', () => {
  test('capital goals: the threshold is exactly what makes the stake reached', () => {
    for (const [id, cap] of [['patrimonio', 'E'], ['radicamento', 'S']]) {
      for (const base of stati) {
        const { soglia } = obiettivoPosta(id, base);
        const s = structuredClone(base);
        const f = s.famiglie[s.giocatore];
        f[cap] = soglia;
        expect(verificaPosta(id, s, 0).raggiunta).toBe(true);
        f[cap] = soglia - 1e-6;
        expect(verificaPosta(id, s, 0).raggiunta).toBe(false);
      }
    }
  });

  test('ascent: the rank to reach is the mean of the control games plus the gap', () => {
    const o = obiettivoPosta('ascesa', stati[0], [0.3, 0.5]);
    expect(o.richiesto).toBeCloseTo(0.4 + C.bilancio.poste.ascesa.scarto);
    expect(obiettivoPosta('ascesa', stati[0]).richiesto).toBeNull();
  });

  test('ascent: never out of reach, and the final verdict asks for what was shown', () => {
    const finale = giocaPartita({ seme: 'ob', origine: 'imprenditori' });
    const primo = structuredClone(finale);
    Object.assign(primo.famiglie[primo.giocatore], { E: 100, K: 100, S: 100 });
    for (const s of [finale, primo]) {
      for (let atteso = 0.02; atteso < 0.998; atteso += 0.02) {
        const o = obiettivoPosta('ascesa', s, [atteso]);
        expect(o.richiesto).toBeLessThan(299.5 / 300);
        expect(o.scarto).toBeLessThanOrEqual(C.bilancio.poste.ascesa.scarto);
        const v = valutaPartita(s, 'ascesa', [atteso]).posta;
        expect(v.richiesto).toBeCloseTo(o.scarto);
        expect(v.raggiunta).toBe(o.raggiunta);
      }
    }
    expect(obiettivoPosta('ascesa', finale, [0.94]).richiesto).toBeCloseTo((0.94 + 299.5 / 300) / 2);
    expect(rangoFinale(primo)).toBeGreaterThan(0.97);
    expect(valutaPartita(primo, 'ascesa', [0.94]).posta.raggiunta).toBe(true);
  });

  test('the starting value is that of the first turn, whatever happened since', () => {
    for (const s of stati) {
      const nuova = creaSocieta({ seme: s.seme, origine: s.origine, variante: s.variante });
      for (const id of POSTE) expect(partenzaPosta(id, s)).toEqual(obiettivoPosta(id, nuova));
    }
  });

  test.each(Object.entries(BUNDLE))('every goal can be written, %s', (_, t) => {
    for (const id of POSTE) {
      expect(t.poste[id].obiettivo(C.bilancio.poste[id], 300)).toMatch(/\d/);
      for (const s of stati) {
        for (const ranghi of [null, [0.4], [0.95]]) {
          const d = obiettivoPosta(id, s, ranghi);
          const o = t.partita.obiettivo[id];
          const testo = `${o.valore(d)} ${o.arrivo(d)}`;
          expect(o.valore(d)).toMatch(/\d/);
          expect(testo).not.toMatch(/undefined|NaN|null/);
        }
      }
    }
  });
});
