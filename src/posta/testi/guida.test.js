// The guide states some numbers of the rules: they have to be those of the game.
import { describe, expect, test } from 'vitest';
import { BUNDLE } from './index.js';
import { CONFIG as C } from '../engine/config.js';
import { NUMERO_FAMIGLIE } from '../data/origini.js';

describe.each(Object.entries(BUNDLE))('guide, %s', (_, t) => {
  const sezione = (id) => t.guida.sezioni.find((s) => s.id === id);

  test('goals of the stakes', () => {
    const { ascesa, consacrazione, patrimonio, radicamento } = C.bilancio.poste;
    const [a, c, p, r] = sezione('fine').elenco;
    expect(ascesa.miglioreNumero).toBe(3); // "third best", here and in index.js
    expect(a).toMatch(new RegExp(`(terza|third) .*\\b${C.bilancio.controlli} `));
    expect(c).toContain(`${consacrazione.rangoCampo * 100}%`);
    expect(p).toMatch(new RegExp(`\\b${patrimonio.primi} fam.*\\b${NUMERO_FAMIGLIE}\\b`));
    expect(r).toMatch(new RegExp(`\\b${radicamento.primi} fam.*\\b${NUMERO_FAMIGLIE}\\b`));
  });

  test('cost of socioanalysis', () => {
    const testo = sezione('azioni').dopo.join(' ');
    expect(testo).toMatch(new RegExp(`\\b${C.socioanalisi.tempo} (punti tempo|time points)`));
    expect(testo).toMatch(new RegExp(`(fino a|up to) ${C.socioanalisi.massimo}\\b`));
  });

  test('hidden practices are mentioned only in the section kept closed', () => {
    for (const s of t.guida.sezioni) {
      const testo = JSON.stringify([s.paragrafi, s.elenco, s.dopo]);
      expect(/nascost|hidden/i.test(testo)).toBe(Boolean(s.anticipazione));
    }
  });
});
