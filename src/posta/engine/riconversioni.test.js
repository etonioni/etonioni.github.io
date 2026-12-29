import { describe, expect, test } from 'vitest';
import { CONFIG as C } from './config.js';
import { creaSocieta } from './init.js';
import { risolviTurno, costoScelte, validaScelte } from './turno.js';
import { calcolaDerivati } from './derivati.js';
import { NOMI_RICONVERSIONI } from './riconversioni.js';
import { vistaGiocatore } from './vista.js';

const giocatore = (s) => s.famiglie[s.giocatore];

function societa(origine = 'imprenditori', seme = 'riconv') {
  return creaSocieta({ seme, origine });
}

/** Plays `n` turns doing nothing but the given choices on the first one. */
function gioca(s, scelteIniziali, n = 1) {
  let stato = s;
  let cronaca;
  for (let i = 0; i < n; i++) {
    ({ stato, cronaca } = risolviTurno(stato, i === 0 ? scelteIniziali : {}));
  }
  return { stato, cronaca };
}

describe('reconversions', () => {
  test('each one costs 1 time and the total counts in the time spent', () => {
    const s = societa();
    expect(costoScelte(s, { riconversioni: ['scuole', 'ospitalita'] })).toBe(2);
    expect(costoScelte(s, { azioni: { lavoro: 1 }, riconversioni: ['corsi'] })).toBe(2);
  });

  test('an unknown, repeated or unaffordable reconversion is refused', () => {
    const s = societa('operai'); // E 15, S 20: cannot pay 6E three times
    const d = calcolaDerivati(s);
    expect(() => validaScelte(s, d, { riconversioni: ['inventata'] })).toThrow('riconversione-sconosciuta');
    expect(() => validaScelte(s, d, { riconversioni: ['scuole', 'scuole'] })).toThrow('riconversione-ripetuta');
    expect(() => validaScelte(s, d, { riconversioni: ['scuole', 'ospitalita', 'corsi'] })).toThrow('capitale-insufficiente');
    expect(() => validaScelte(s, d, { riconversioni: ['scuole', 'ospitalita'] })).not.toThrow();
  });

  test('private lessons: spends 6 E and gives 16 inv at once', () => {
    const s = societa();
    const prima = giocatore(s).inv;
    const dopo = giocatore(gioca(s, { riconversioni: ['scuole'] }).stato).inv;
    expect(dopo - prima).toBeCloseTo(16);
  });

  test('hospitality: 6 E for 4 S at once (the turn adds its own income and costs)', () => {
    const con = gioca(societa(), { riconversioni: ['ospitalita'] }).stato;
    const senza = gioca(societa(), {}).stato;
    expect(giocatore(con).S - giocatore(senza).S).toBeGreaterThan(3.5);
    expect(giocatore(senza).E - giocatore(con).E).toBeGreaterThan(5);
  });

  test('courses: 3 K arrive after 2 turns, not before', () => {
    const base = societa();
    const prima = gioca(base, { riconversioni: ['corsi'] }, 1).stato;
    expect(prima.ritardi).toHaveLength(1);
    expect(prima.ritardi[0].scade).toBe(3);
    const dopo2 = gioca(base, { riconversioni: ['corsi'] }, 2).stato;
    expect(dopo2.ritardi).toHaveLength(1);
    const dopo3 = gioca(base, { riconversioni: ['corsi'] }, 3).stato;
    expect(dopo3.ritardi).toHaveLength(0);
    const senza3 = gioca(base, {}, 3).stato;
    // the same three turns without the reconversion end with less culture
    expect(giocatore(dopo3).K - giocatore(senza3).K).toBeGreaterThan(2);
  });

  test('a favour: 3 E arrive after 1 turn', () => {
    const base = societa();
    const dopo1 = gioca(base, { riconversioni: ['favore'] }, 1).stato;
    expect(dopo1.ritardi).toEqual([{ scade: 2, E: 3 }]);
    expect(gioca(base, { riconversioni: ['favore'] }, 2).stato.ritardi).toHaveLength(0);
  });

  test('recommendation: +8 on Q for the two turns after, then it ends', () => {
    const base = societa('impiegati');
    const t1 = gioca(base, { riconversioni: ['raccomandazione'] }, 1).stato;
    expect(giocatore(t1).bonusQ).toEqual({ v: 8, restanti: 2 });
    const t2 = risolviTurno(t1, {}).stato;
    expect(giocatore(t2).bonusQ?.restanti).toBe(1);
    const t3 = risolviTurno(t2, {}).stato;
    expect(giocatore(t3).bonusQ).toBeUndefined();
    // the derived values see the bonus while it lasts
    const conBonus = calcolaDerivati(t1).Q[t1.giocatore];
    const f = structuredClone(t1);
    delete f.famiglie[f.giocatore].bonusQ;
    expect(conBonus - calcolaDerivati(f).Q[f.giocatore]).toBeCloseTo(8);
  });

  test('consultancy: no capital spent, 3*K/100 E at once', () => {
    const s = societa('insegnanti'); // K = 76
    const con = gioca(s, { riconversioni: ['consulenze'] }).stato;
    const senza = gioca(s, {}).stato;
    // the same turn absorbs part of E (spec 4.9, step 4), so 2.28 arrives as 2.28 * (1 - 0.115)
    expect(giocatore(con).E - giocatore(senza).E).toBeCloseTo(((3 * 76) / 100) * (1 - C.turno.assorbimentoE), 2);
    expect(giocatore(con).K).toBeCloseTo(giocatore(senza).K);
  });

  test('the chronicle lists the reconversions done', () => {
    const { cronaca } = gioca(societa(), { riconversioni: ['scuole', 'favore'] });
    expect(cronaca.filter((c) => c.k === 'riconversione').map((c) => c.id)).toEqual(['scuole', 'favore']);
  });

  test('the view offers all of them and says which ones the family can pay', () => {
    const v = vistaGiocatore(societa('operai'));
    expect(v.riconversioni.map((r) => r.id)).toEqual(NOMI_RICONVERSIONI);
    expect(v.riconversioni.find((r) => r.id === 'raccomandazione').possibile).toBe(true); // S 20 >= 8
    expect(v.riconversioni.find((r) => r.id === 'consulenze').possibile).toBe(true);
  });
});

// Test 7 of the spec: no chain of reconversions that spend capital returns more
// capital than was spent (consultancy excluded: its limit is time).
describe('test 7: no chain of reconversions returns more than it spends', () => {
  /** Mean and worst E gained in the two turns of a recommendation, over many states. */
  let memo = null;
  function rendimentoRaccomandazione() {
    if (memo !== null) return memo;
    let somma = 0;
    let massimo = 0;
    let n = 0;
    for (const origine of ['operai', 'impiegati', 'commercianti', 'insegnanti', 'imprenditori']) {
      for (let seme = 0; seme < 4; seme++) {
        let s = creaSocieta({ seme: `racc${seme}`, origine });
        for (let t = 0; t < 30; t++) {
          if (t % 3 === 0) {
            const f = giocatore(s);
            const base = calcolaDerivati(s).reddito[s.giocatore];
            f.bonusQ = { v: C.riconversioni.raccomandazione.ottiene.Q, restanti: 2 };
            const guadagno = 2 * (calcolaDerivati(s).reddito[s.giocatore] - base);
            somma += guadagno;
            massimo = Math.max(massimo, guadagno);
            delete f.bonusQ;
            n++;
          }
          s = risolviTurno(s, null).stato;
        }
      }
    }
    memo = { medio: somma / n, massimo };
    return memo;
  }

  test('every step loses: the capital it yields is less than what it spends', () => {
    const r = C.riconversioni;
    const kDaInv = C.generazione.KInv * r.scuole.ottiene.inv * (C.generazione.KInvBase + C.generazione.KInvK); // at most
    expect(kDaInv).toBeLessThan(r.scuole.spende.E);
    expect(r.ospitalita.ottiene.S).toBeLessThan(r.ospitalita.spende.E);
    expect(r.corsi.ottiene.K).toBeLessThan(r.corsi.spende.E);
    expect(r.favore.ottiene.E).toBeLessThan(r.favore.spende.S);
    // the recommendation gives income, not capital: it returns less than it costs, on average and in the worst case
    const { medio, massimo } = rendimentoRaccomandazione();
    expect(medio).toBeGreaterThan(0);
    expect(medio).toBeLessThan(0.6 * r.raccomandazione.spende.S);
    expect(massimo).toBeLessThanOrEqual(r.raccomandazione.durata * r.raccomandazione.tettoReddito + 1e-9);
    expect(massimo).toBeLessThan(r.raccomandazione.spende.S);
  }, 60000);

  test('no sequence of up to 8 steps ends with more capital than it started with', () => {
    const r = C.riconversioni;
    const kDaInv = C.generazione.KInv * r.scuole.ottiene.inv * (C.generazione.KInvBase + C.generazione.KInvK);
    const racc = rendimentoRaccomandazione().massimo; // the worst case, not the mean
    const passi = [
      { spende: ['E', r.scuole.spende.E], ottiene: ['K', kDaInv] },
      { spende: ['E', r.ospitalita.spende.E], ottiene: ['S', r.ospitalita.ottiene.S] },
      { spende: ['E', r.corsi.spende.E], ottiene: ['K', r.corsi.ottiene.K] },
      { spende: ['S', r.favore.spende.S], ottiene: ['E', r.favore.ottiene.E] },
      { spende: ['S', r.raccomandazione.spende.S], ottiene: ['E', racc] },
    ];
    const totale = (c) => c.E + c.K + c.S;
    const inizio = { E: 100, K: 0, S: 100 };
    let massimo = 0;
    const visita = (c, profondita) => {
      massimo = Math.max(massimo, totale(c));
      if (profondita === 8) return;
      for (const p of passi) {
        if (c[p.spende[0]] < p.spende[1]) continue;
        const n = { ...c };
        n[p.spende[0]] -= p.spende[1];
        n[p.ottiene[0]] += p.ottiene[1];
        visita(n, profondita + 1);
      }
    };
    visita(inizio, 0);
    expect(massimo).toBeLessThanOrEqual(totale(inizio));
  }, 60000);
});
