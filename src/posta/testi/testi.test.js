import { describe, expect, test } from 'vitest';
import { AMBITI, NOMI } from '../data/pratiche.js';
import { fraseDi } from './frasi.js';
import { frasiCronaca } from './it.js';

describe('sentences of the practices', () => {
  test('every practice has a sentence for every label', () => {
    for (const amb of AMBITI) {
      for (const nome of NOMI[amb]) {
        for (const et of ['naturale', 'nonPerNoi', 'sotto']) {
          const f = fraseDi(nome, et);
          expect(f, `${nome} / ${et}`).toBeTruthy();
          expect(f.length).toBeLessThan(90);
        }
      }
    }
  });

  test('the example of the spec for the opera', () => {
    expect(fraseDi('Prima all\u2019opera', 'naturale')).toBe('Ci andiamo da sempre.');
    expect(fraseDi('Prima all\u2019opera', 'nonPerNoi')).toBe('Bella, ma non \u00e8 roba per gente come noi.');
  });

  test('an unknown label or practice gives null', () => {
    expect(fraseDi('Prima all\u2019opera', 'rivelata')).toBeNull();
    expect(fraseDi('inventata', 'naturale')).toBeNull();
  });
});

describe('chronicle', () => {
  const cronaca = [
    { k: 'cause', reddito: 5, spese: 3, incrementoK: 1, decadimentoK: 1, prestigio: 0.3, rare: 2 },
    { k: 'variazione', capitale: 'S', da: 20, a: 22 },
  ];

  test('stays vague without lucidity and gets precise with it', () => {
    const vaga = frasiCronaca(cronaca, 0).map((f) => f.testo).join(' ');
    const precisa = frasiCronaca(cronaca, 1).map((f) => f.testo).join(' ');
    expect(vaga).not.toMatch(/rare/);
    expect(precisa).toMatch(/2 delle tue abitudini sono ancora rare/);
  });

  test('tells what the Socioanalisi found', () => {
    const trovata = frasiCronaca([{ k: 'socioanalisi', ambito: 3, rivelata: 3 * 6 + 4 }]).map((f) => f.testo).join(' ');
    expect(trovata).toContain('Antiquariato e architetto');
    const niente = frasiCronaca([{ k: 'socioanalisi', ambito: 3, rivelata: null }]).map((f) => f.testo).join(' ');
    expect(niente).toMatch(/non scopri nulla di nuovo/);
  });
});
