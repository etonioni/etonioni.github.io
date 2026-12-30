// The numeric goal of each stake, shown when choosing it and during the game.
import { describe, expect, test } from 'vitest';
import { creaSocieta } from './init.js';
import { giocaPartita } from './simula.js';
import { obiettivoPosta, partenzaPosta, partiteDiControllo, valutaPartita, verificaPosta } from './bilancio.js';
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
        expect(verificaPosta(id, s).raggiunta).toBe(true);
        f[cap] = soglia - 1e-6;
        expect(verificaPosta(id, s).raggiunta).toBe(false);
      }
    }
  });

  test('ascent: the rank to reach is known only with the control games, and the verdict asks for the same', () => {
    expect(obiettivoPosta('ascesa', stati[0]).richiesto).toBeNull();
    for (const s of stati) {
      const ranghi = partiteDiControllo({ seme: 'ob', origine: s.origine, n: 6 });
      const o = obiettivoPosta('ascesa', s, ranghi);
      expect(ranghi.filter((r) => r >= o.richiesto).length).toBeGreaterThanOrEqual(3);
      expect(ranghi.filter((r) => r > o.richiesto).length).toBeLessThan(3);
      const v = valutaPartita(s, 'ascesa', ranghi).posta;
      expect([v.richiesto, v.raggiunta]).toEqual([o.richiesto, o.raggiunta]);
    }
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
