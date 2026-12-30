// Regressions found while checking the finished game (30 December 2026).
import { describe, expect, test } from 'vitest';
import { CONFIG as C } from './config.js';
import { creaSocieta } from './init.js';
import { risolviTurno, risolviTurnoInPlace } from './turno.js';
import { giocaPartita } from './simula.js';
import { verificaPosta } from './bilancio.js';
import { calcolaDerivati, redditoStimato } from './derivati.js';
import { livelloPrestigio } from './vista.js';
import { BUNDLE } from '../testi/index.js';
import { ORIGINI } from '../data/origini.js';

const LINGUE = Object.entries(BUNDLE);
const finale = giocaPartita({ seme: 'corr', origine: 'insegnanti' });

describe.each(LINGUE)('sentences, %s', (_, t) => {
  test.each(['ascesa', 'consacrazione', 'patrimonio', 'radicamento'])('the verdict on %s can be written, in every field', (id) => {
    for (let campo = 0; campo < C.campi.length; campo++) {
      const s = structuredClone(finale);
      s.famiglie[s.giocatore].campo = campo;
      expect(t.fine.posta[id](verificaPosta(id, s, 0.02))).not.toMatch(/undefined|NaN/);
    }
  });

  test('the chronicle names the new field', () => {
    const { cronaca } = risolviTurno(creaSocieta({ seme: 1 }), { cambiaCampo: 1 });
    expect(t.frasiCronaca(cronaca).find((r) => r.id === 'campo').testo).toContain(t.campi.istituzioni);
  });

  test('the chronicle gives the prestige its true level', () => {
    const cause = { k: 'cause', reddito: 5, spese: 5, incrementoK: 1, decadimentoK: 1, rare: 6 };
    for (const prestigio of [0.05, 0.15, 0.4]) {
      const righe = t.frasiCronaca([{ ...cause, prestigio }, { k: 'variazione', capitale: 'S', da: 10, a: 12 }], 1);
      expect(righe.find((r) => r.id === 'causa-S').testo).toContain(t.prestigio[livelloPrestigio(prestigio)]);
    }
  });

  test('the handover names the generation that begins, and the turn never exceeds the total', () => {
    expect(t.generazione.testo(2, false)).toContain('2');
    expect(t.generazione.testo(3, false)).toContain('3');
    expect(t.generazione.testo(3, true)).not.toBe(t.generazione.testo(3, false));
    expect(t.partita.turno(30, 30)).toBe(t.partita.turno(29, 30));
  });
});

test('the handover compares the value of the two titles', () => {
  let s = creaSocieta({ seme: 'tit', origine: 'insegnanti' });
  const inizio = calcolaDerivati(s).valT;
  let cronaca;
  for (let i = 0; i < 10; i++) ({ stato: s, cronaca } = risolviTurno(s, {}));
  const g = cronaca.find((c) => c.k === 'generazione');
  expect(g.valoreTitolo.prima).toBeCloseTo(inizio[g.prima.T]);
  expect(g.valoreTitolo.dopo).toBeCloseTo(calcolaDerivati(s).valT[g.dopo.T]);
});

describe('recommendation', () => {
  test('does not count for the consecration', () => {
    const s = structuredClone(finale);
    const senza = verificaPosta('consacrazione', s, 0);
    s.famiglie[s.giocatore].bonusQ = { v: 50, restanti: 2 };
    expect(verificaPosta('consacrazione', s, 0)).toEqual(senza);
  });

  test('is dropped at the end of the game', () => {
    let s = creaSocieta({ seme: 'fine', origine: 'imprenditori' });
    for (let i = 0; i < 29; i++) risolviTurnoInPlace(s, {});
    ({ stato: s } = risolviTurno(s, { riconversioni: ['raccomandazione'] }));
    expect(s.famiglie[s.giocatore].bonusQ).toBeUndefined();
  });

  test('gives at most the capped income when changing field too', () => {
    const tetto = C.riconversioni.raccomandazione.tettoReddito;
    for (const { id } of ORIGINI) {
      const s = giocaPartita({ seme: 6, origine: id, turni: 9 });
      const d = calcolaDerivati(s);
      const f = s.famiglie[s.giocatore];
      for (let k = 0; k < C.campi.length; k++) {
        const con = redditoStimato(s, d, { ...f, bonusQ: { v: 8, restanti: 2 } }, k).reddito;
        expect(con - redditoStimato(s, d, f, k).reddito).toBeLessThanOrEqual(tetto + 1e-9);
      }
    }
  });
});

test('the autopilot meets events only in the control games, always the same ones', () => {
  const gioca = (eventiPilota) => giocaPartita({ seme: 'ev', origine: 'operai', variante: 1, eventiPilota });
  expect(gioca(false).eventi).toHaveLength(0);
  const con = gioca(true);
  expect(con.eventi.length).toBeGreaterThan(3);
  expect(gioca(true)).toEqual(con);
});
