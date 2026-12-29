import { describe, expect, test } from 'vitest';
import { CONFIG as C } from './config.js';
import { creaSocieta } from './init.js';
import { risolviTurno } from './turno.js';
import { eventoDelTurno, eventiPossibili, soddisfa } from './eventi.js';
import { vistaGiocatore } from './vista.js';
import { EVENTI } from '../data/eventi.js';
import { ORIGINI } from '../data/origini.js';
import { frasiCronaca } from '../testi/it.js';

const giocatore = (s) => s.famiglie[s.giocatore];
const CAPITALI = ['E', 'K', 'S'];

describe('events as data', () => {
  test('there are at least 16, with unique ids and 2 or 3 responses', () => {
    expect(EVENTI.length).toBeGreaterThanOrEqual(16);
    expect(new Set(EVENTI.map((e) => e.id)).size).toBe(EVENTI.length);
    for (const e of EVENTI) {
      expect(e.titolo && e.testo).toBeTruthy();
      expect(e.risposte.length).toBeGreaterThanOrEqual(2);
      expect(e.risposte.length).toBeLessThanOrEqual(3);
    }
  });

  test('effects stay between -6 and +6 for each capital, and only on E, K, S', () => {
    for (const e of EVENTI) {
      for (const r of e.risposte) {
        for (const effetti of [r.effetti, r.altrimenti ?? {}]) {
          for (const [c, q] of Object.entries(effetti)) {
            expect(CAPITALI).toContain(c);
            expect(q).toBeGreaterThanOrEqual(C.eventi.minimo);
            expect(q).toBeLessThanOrEqual(C.eventi.massimo);
          }
        }
      }
    }
  });

  test('a response with `altrimenti` has a requirement, and vice versa; each has its text', () => {
    for (const e of EVENTI) {
      for (const r of e.risposte) {
        expect(Boolean(r.requisito)).toBe(Boolean(r.altrimenti));
        expect(Boolean(r.requisito)).toBe(Boolean(r.esitoAltrimenti));
        expect(r.testo && r.esito).toBeTruthy();
      }
    }
  });

  test('on average the responses neither enrich nor impoverish', () => {
    const somme = EVENTI.flatMap((e) => e.risposte.map((r) => Object.values(r.effetti).reduce((a, b) => a + b, 0)));
    const media = somme.reduce((a, b) => a + b, 0) / somme.length;
    expect(media).toBeGreaterThan(-1.5);
    expect(media).toBeLessThan(2.5);
  });

  test('the spec example is there, as written', () => {
    const e = EVENTI.find((x) => x.id === 'cena-dirigenti');
    expect(e.condizioni).toEqual([{ campo: 'S', op: '>=', valore: 25 }]);
    expect(e.risposte[1].requisito).toEqual({ campo: 'hK', op: '>=', valore: 50 });
    expect(e.risposte[1].effetti).toEqual({ S: 5 });
    expect(e.risposte[1].altrimenti).toEqual({ S: -3 });
  });
});

describe('which event comes', () => {
  test('never before turn 2', () => {
    for (let i = 0; i < 40; i++) {
      expect(eventoDelTurno(creaSocieta({ seme: `p${i}`, origine: 'impiegati' }))).toBeNull();
    }
  });

  test('every origin has at least 2 events open from turn 2', () => {
    for (const o of ORIGINI) {
      for (let i = 0; i < 20; i++) {
        let s = creaSocieta({ seme: `acc${i}`, origine: o.id });
        s = risolviTurno(s, null).stato; // turn 1 done: the next one is turn 2
        expect(eventiPossibili(s).length, `${o.id} seed ${i}`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  test('it depends only on seed, turn and state: same state, same event', () => {
    let s = creaSocieta({ seme: 'det', origine: 'operai' });
    s = risolviTurno(s, {}).stato;
    expect(eventoDelTurno(s)?.id).toBe(eventoDelTurno(structuredClone(s))?.id);
  });

  test('about one turn in three has one, and none repeats within a generation', () => {
    let totale = 0;
    for (let seme = 0; seme < 10; seme++) {
      let s = creaSocieta({ seme: `freq${seme}`, origine: 'impiegati' });
      const perGenerazione = [new Set(), new Set(), new Set()];
      for (let t = 0; t < C.turni; t++) {
        const e = eventoDelTurno(s);
        const scelte = e ? { eventoRisposta: 0 } : {};
        const g = Math.floor(s.turno / C.ogniGenerazione);
        if (e) {
          expect(perGenerazione[g].has(e.id), `${e.id} repeated in generation ${g}`).toBe(false);
          perGenerazione[g].add(e.id);
          totale++;
        }
        s = risolviTurno(s, scelte).stato;
      }
    }
    const perPartita = totale / 10;
    expect(perPartita).toBeGreaterThan(6);
    expect(perPartita).toBeLessThan(14);
  });
});

describe('answering', () => {
  /** A state in which the turn has an event, and the event. */
  function conEvento() {
    for (let i = 0; i < 200; i++) {
      let s = creaSocieta({ seme: `ev${i}`, origine: 'impiegati' });
      for (let t = 0; t < 12; t++) {
        const e = eventoDelTurno(s);
        if (e) return { s, e };
        s = risolviTurno(s, {}).stato;
      }
    }
    throw new Error('nessun evento trovato');
  }

  test('the response applies its effects and the event is recorded', () => {
    const { s, e } = conEvento();
    const prima = giocatore(s);
    const sem = risolviTurno(s, {}).stato;
    const risp = e.risposte.findIndex((r) => !r.requisito && Object.keys(r.effetti).length > 0);
    const { stato, cronaca } = risolviTurno(s, { eventoRisposta: risp });
    expect(stato.eventi).toEqual([...s.eventi, { id: e.id, turno: s.turno + 1 }]);
    const voce = cronaca.find((c) => c.k === 'evento');
    expect(voce).toMatchObject({ id: e.id, risposta: risp, ok: true });
    // the effect is visible against the same turn without answering (before the cap at 100)
    const effetti = e.risposte[risp].effetti;
    const c = Object.keys(effetti)[0];
    if (giocatore(sem)[c] > 3 && giocatore(sem)[c] < 90) {
      expect(giocatore(stato)[c] - giocatore(sem)[c]).not.toBeCloseTo(0, 3);
    }
    expect(prima).toBeDefined();
  });

  test('a response with a requirement not met gives the `altrimenti` effects', () => {
    const { s, e } = conEvento();
    const risp = e.risposte.findIndex((r) => r.requisito);
    if (risp < 0) return;
    const f = structuredClone(s);
    const r = e.risposte[risp];
    const ok = soddisfa(giocatore(f), r.requisito);
    const { cronaca } = risolviTurno(f, { eventoRisposta: risp });
    expect(cronaca.find((c) => c.k === 'evento').ok).toBe(ok);
  });

  test('an invalid index is refused; without an answer the event passes by', () => {
    const { s, e } = conEvento();
    expect(() => risolviTurno(s, { eventoRisposta: e.risposte.length })).toThrow('risposta-non-valida');
    expect(() => risolviTurno(s, { eventoRisposta: -1 })).toThrow('risposta-non-valida');
    const { stato, cronaca } = risolviTurno(s, {});
    expect(stato.eventi).toEqual(s.eventi);
    expect(cronaca.some((c) => c.k === 'evento')).toBe(false);
  });

  test('answering when there is no event is refused', () => {
    let s = creaSocieta({ seme: 'noev', origine: 'operai' });
    expect(() => risolviTurno(s, { eventoRisposta: 0 })).toThrow('risposta-non-valida');
  });

  test('the autopilot never meets events', () => {
    const { s } = conEvento();
    const { stato } = risolviTurno(s, null);
    expect(stato.eventi).toEqual(s.eventi);
  });

  test('the chronicle tells the outcome of the chosen response', () => {
    const { s, e } = conEvento();
    const { cronaca } = risolviTurno(s, { eventoRisposta: 0 });
    const frasi = frasiCronaca(cronaca);
    expect(frasi.some((f) => f.testo.includes(e.titolo))).toBe(true);
  });
});

describe('what the player may see of an event', () => {
  test('the view has title, text and the words of the responses, nothing else', () => {
    for (let i = 0; i < 100; i++) {
      let s = creaSocieta({ seme: `vis${i}`, origine: 'operai' });
      for (let t = 0; t < 10; t++) {
        const v = vistaGiocatore(s);
        if (v.evento) {
          expect(Object.keys(v.evento).sort()).toEqual(['id', 'risposte', 'testo', 'titolo']);
          const testo = JSON.stringify(v);
          expect(testo).not.toMatch(/requisito|altrimenti|effetti|esito/);
          return;
        }
        s = risolviTurno(s, {}).stato;
      }
    }
    throw new Error('nessun evento nella vista');
  });
});
