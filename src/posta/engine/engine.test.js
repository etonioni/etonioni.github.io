import { describe, expect, test } from 'vitest';
import { creaSocieta } from './init.js';
import { risolviTurno, validaScelte } from './turno.js';
import { calcolaDerivati, valoreDistintivo, valoreTitolo } from './derivati.js';
import { giocaPartita } from './simula.js';
import { STRATEGIE } from './strategie.js';
import { creaRng } from './rng.js';
import { ORIGINI } from '../data/origini.js';
import { CONFIG as C } from './config.js';

const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

function correlazione(x, y) {
  const mx = media(x);
  const my = media(y);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  x.forEach((_, i) => {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
    syy += (y[i] - my) ** 2;
  });
  return sxy / Math.sqrt(sxx * syy);
}

/** Plays with the pure function, one turn at a time. */
function gioca(stato, turni, strategia = 'pilota') {
  for (let i = 0; i < turni; i++) {
    const scelte = STRATEGIE[strategia](stato, calcolaDerivati(stato));
    stato = risolviTurno(stato, scelte).stato;
  }
  return stato;
}

describe('random numbers', () => {
  test('the same key gives the same stream, another key another one', () => {
    const a = creaRng('x');
    const b = creaRng('x');
    const c = creaRng('y');
    const va = [a.u(), a.u(), a.u()];
    expect([b.u(), b.u(), b.u()]).toEqual(va);
    expect([c.u(), c.u(), c.u()]).not.toEqual(va);
  });
});

describe('society', () => {
  test('has 300 families and 36 practices, of which 30 active', () => {
    const s = creaSocieta({ seme: 7 });
    expect(s.famiglie).toHaveLength(300);
    expect(s.pratiche).toHaveLength(36);
    expect(s.pratiche.filter((p) => p.attiva)).toHaveLength(30);
  });

  test('the player has the exact values of the origin, in the first field', () => {
    for (const o of ORIGINI) {
      const s = creaSocieta({ seme: 7, origine: o.id });
      const g = s.famiglie[s.giocatore];
      expect([g.E, g.K, g.S, g.T, g.campo, g.fase]).toEqual([o.E, o.K, o.S, o.T, o.campi[0][0], 0]);
    }
  });

  test('another origin changes only the family that the player replaces', () => {
    const a = creaSocieta({ seme: 7, origine: 'operai' });
    const b = creaSocieta({ seme: 7, origine: 'imprenditori' });
    const diverse = a.famiglie.filter((f, i) => JSON.stringify(f) !== JSON.stringify(b.famiglie[i]));
    expect(diverse.map((f) => f.id).sort()).toEqual([a.giocatore, b.giocatore].sort());
    expect(a.pratiche).toEqual(b.pratiche);
  });
});

describe('determinism (test 1 and 2)', () => {
  test('same seed and same choices give the same final state', () => {
    const a = gioca(creaSocieta({ seme: 3, origine: 'impiegati' }), 12, 'equilibrio');
    const b = gioca(creaSocieta({ seme: 3, origine: 'impiegati' }), 12, 'equilibrio');
    expect(b).toEqual(a);
  });

  test('saving and reloading halfway does not change the result', () => {
    const inizio = creaSocieta({ seme: 5, origine: 'insegnanti' });
    const intero = gioca(inizio, 20, 'distinzione');
    const meta = gioca(inizio, 9, 'distinzione');
    const ricaricato = JSON.parse(JSON.stringify(meta));
    expect(gioca(ricaricato, 11, 'distinzione')).toEqual(intero);
  });

  test('risolviTurno does not modify its argument', () => {
    const s = creaSocieta({ seme: 2 });
    const copia = JSON.stringify(s);
    risolviTurno(s);
    expect(JSON.stringify(s)).toBe(copia);
  });

  test("the player's choices do not move the numbers drawn by the other families", () => {
    const base = creaSocieta({ seme: 4, origine: 'operai' });
    const a = risolviTurno(base, { azioni: { lavoro: 4 } }).stato;
    const b = risolviTurno(base, { azioni: { cultura: 4 } }).stato;
    // Same draws: the families far from the player in rank differ only through
    // the shared society, so their fase and the generation noise are identical.
    expect(a.famiglie.map((f) => f.fase)).toEqual(b.famiglie.map((f) => f.fase));
    expect(a.famiglie[10].stile).toEqual(b.famiglie[10].stile);
  });
});

describe('invariants (test 3)', () => {
  test.each(ORIGINI.map((o) => o.id))('capitals stay finite and within 0-100, origin %s', (origine) => {
    const s = creaSocieta({ seme: 11, origine });
    let stato = s;
    for (let i = 0; i < C.turni; i++) {
      stato = risolviTurno(stato, STRATEGIE.equilibrio(stato)).stato;
      for (const f of stato.famiglie) {
        for (const x of [f.E, f.K, f.S, f.hE, f.hK]) {
          expect(Number.isFinite(x)).toBe(true);
          expect(x).toBeGreaterThanOrEqual(0);
          expect(x).toBeLessThanOrEqual(100);
        }
      }
    }
    expect(stato.turno).toBe(C.turni);
  });
});

describe('titles and distinction (test 4 and 5)', () => {
  const con = (livelli) => livelli.map((T, id) => ({ id, T }));

  test('title value drops as more families hold it', () => {
    const poche = con([0, 0, 0, 0, 3, 0, 0, 0, 0, 0]);
    const molte = con([3, 3, 3, 3, 3, 0, 0, 0, 0, 0]);
    expect(valoreTitolo(molte, 3)).toBeLessThan(valoreTitolo(poche, 3));
    expect(valoreTitolo(poche, 3)).toBe(90);
    expect(valoreTitolo(poche, 0)).toBe(0);
  });

  test('a practice followed by more than 25% has no distinctive value', () => {
    expect(valoreDistintivo(0.6, 0.26)).toBe(0);
    expect(valoreDistintivo(0.6, 0.5)).toBe(0);
    expect(valoreDistintivo(0.6, 0)).toBeCloseTo(0.6);
    expect(valoreDistintivo(0.6, 0.125)).toBeCloseTo(0.3);
  });
});

describe('time (test 8)', () => {
  test('spending more time than available is refused', () => {
    const s = creaSocieta({ seme: 1, origine: 'operai' });
    const d = calcolaDerivati(s);
    expect(() => validaScelte(s, d, { azioni: { lavoro: 4 } })).not.toThrow();
    expect(() => validaScelte(s, d, { azioni: { lavoro: 5 } })).toThrow('tempo-superato');
    expect(() => validaScelte(s, d, { azioni: { lavoro: 2 }, cambiaCampo: 1 })).toThrow('tempo-superato');
  });

  test('the scripted strategies never spend more than the available time', () => {
    for (const strategia of Object.keys(STRATEGIE)) {
      for (const origine of ['operai', 'imprenditori']) {
        // risolviTurno throws if the choices exceed the time
        expect(() => gioca(creaSocieta({ seme: 8, origine }), 12, strategia)).not.toThrow();
      }
    }
  });

  test('the field can be changed once every 5 turns', () => {
    let s = creaSocieta({ seme: 1, origine: 'imprenditori' });
    s = risolviTurno(s, { cambiaCampo: 1 }).stato;
    expect(() => risolviTurno(s, { cambiaCampo: 0 })).toThrow('campo-troppo-presto');
    s = gioca(s, 4);
    expect(() => risolviTurno(s, { cambiaCampo: 0 })).not.toThrow();
  });
});

describe('autopilot society (test 9 and 10)', () => {
  const SEMI = Array.from({ length: 20 }, (_, i) => i + 1);
  const risultati = SEMI.map((seme) => {
    const iniziale = creaSocieta({ seme });
    const d0 = calcolaDerivati(iniziale);
    let D5 = null;
    const finale = giocaPartita({
      seme,
      dopoTurno: (s, d) => {
        if (s.turno === 5) D5 = d.D[5];
      },
    });
    const d1 = calcolaDerivati(finale);
    return { finale, d0, d1, D5, D30: d1.D[5] };
  });

  test('ranks are inherited: correlation between initial and final rank', () => {
    const c = media(risultati.map((x) => correlazione(x.d0.r, x.d1.r)));
    expect(c).toBeGreaterThan(0.72);
    expect(c).toBeLessThan(0.88);
  });

  test('workers end low and entrepreneurs high', () => {
    const finali = (origine) =>
      risultati.flatMap((x) => x.finale.famiglie.filter((f) => f.origine === origine).map((f) => x.d1.r[f.id]));
    expect(media(finali('operai'))).toBeLessThan(0.35);
    expect(media(finali('imprenditori'))).toBeGreaterThan(0.78);
  });

  test('the first avant-garde loses distinctive value between turn 5 and 30', () => {
    expect(media(risultati.map((x) => x.D30))).toBeLessThan(media(risultati.map((x) => x.D5)));
  });
});
