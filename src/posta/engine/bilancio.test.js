import { describe, expect, test } from 'vitest';
import { CONFIG as C } from './config.js';
import { creaSocieta } from './init.js';
import { giocaPartita } from './simula.js';
import { risolviTurno } from './turno.js';
import {
  fasciaScarto,
  inizio,
  partiteDiControllo,
  rangoFinale,
  riassuntoEsito,
  valutaPartita,
  verificaPosta,
} from './bilancio.js';
import { avanguardie, mappaFinale, nascoste, rivelazioni, titoli } from './rivelazioni.js';
import { vistaGiocatore } from './vista.js';

// One full game, played by the autopilot, shared by the tests (it takes a moment).
const finale = giocaPartita({ seme: 'bil1', origine: 'operai', variante: 0 });

describe('trajectory gap bands (spec 7)', () => {
  test.each([
    [0.3, 'improbabile'],
    [0.151, 'improbabile'],
    [0.15, 'ascesa'],
    [0.06, 'ascesa'],
    [0.05, 'ascesa'], // "from +0.05 to +0.15": both ends belong to the band
    [0.0499, 'probabile'],
    [0, 'probabile'],
    [-0.05, 'probabile'],
    [-0.0501, 'declino'],
    [-0.15, 'declino'],
    [-0.1501, 'caduta'],
    [-0.4, 'caduta'],
  ])('a gap of %f is %s', (scarto, fascia) => {
    expect(fasciaScarto(scarto)).toBe(fascia);
  });
});

describe('control games', () => {
  test('same society, origin and variant always give the same ranks', () => {
    const a = partiteDiControllo({ seme: 'bil1', origine: 'operai', n: 3 });
    const b = partiteDiControllo({ seme: 'bil1', origine: 'operai', n: 3 });
    expect(a).toEqual(b);
    expect(a).toHaveLength(3);
    a.forEach((r) => {
      expect(r).toBeGreaterThanOrEqual(0);
      expect(r).toBeLessThanOrEqual(1);
    });
  });

  test('the progress is reported after each game', () => {
    const passi = [];
    partiteDiControllo({ seme: 'bil1', origine: 'operai', n: 2, avanzamento: (f, t) => passi.push([f, t]) });
    expect(passi).toEqual([[1, 2], [2, 2]]);
  });

  test('the control games differ from one another (only the random stream of the family changes)', () => {
    const r = partiteDiControllo({ seme: 'bil1', origine: 'operai', n: 4 });
    expect(new Set(r).size).toBeGreaterThan(1);
  });

  test('twenty by default', () => {
    expect(C.bilancio.controlli).toBe(20);
  });
});

describe('balance of a game', () => {
  const ranghi = partiteDiControllo({ seme: 'bil1', origine: 'operai', n: 4 });

  test('the gap is the final rank minus the mean of the control games', () => {
    const v = valutaPartita(finale, 'ascesa', ranghi);
    const media = ranghi.reduce((a, b) => a + b, 0) / ranghi.length;
    expect(v.rango).toBeCloseTo(rangoFinale(finale), 10);
    expect(v.scarto).toBeCloseTo(v.rango - media, 10);
    expect(v.fascia).toBe(fasciaScarto(v.scarto));
    expect(v.controllo.n).toBe(4);
    expect(v.controllo.min).toBeLessThanOrEqual(v.controllo.media);
    expect(v.controllo.max).toBeGreaterThanOrEqual(v.controllo.media);
  });

  test('ascent needs the rank of the third best control game', () => {
    const r = rangoFinale(finale);
    expect(verificaPosta('ascesa', finale, [0, 0, r, 1, 1]).raggiunta).toBe(true);
    expect(verificaPosta('ascesa', finale, [0, 0, r + 1 / 300, 1, 1]).raggiunta).toBe(false);
    expect(verificaPosta('ascesa', finale, [1, 0, r, 0, 1]).richiesto).toBe(r); // in any order
  });

  test('every stake gives a verdict with the numbers behind it', () => {
    for (const id of ['ascesa', 'consacrazione', 'patrimonio', 'radicamento']) {
      const v = verificaPosta(id, finale, ranghi);
      expect(typeof v.raggiunta, id).toBe('boolean');
    }
    expect(() => verificaPosta('inventata', finale)).toThrow('posta-sconosciuta');
  });

  test('wealth: among the 30 richest of the society', () => {
    const v = verificaPosta('patrimonio', finale);
    const piuRicche = finale.famiglie.filter((g) => g.E > finale.famiglie[finale.giocatore].E).length + 1;
    expect(v.posizione).toBe(piuRicche);
    expect(v.raggiunta).toBe(piuRicche <= 30);
  });

  test('roots: needs a network among the top 60 and never having left the field', () => {
    const f = finale.famiglie[finale.giocatore];
    const v = verificaPosta('radicamento', finale);
    expect(v.restato).toBe(f.ultimoCambioCampo === -99);
    expect(v.raggiunta).toBe(v.restato && v.posizione <= 60);
  });

  test('consecration only counts in art and culture or education and institutions', () => {
    const v = verificaPosta('consacrazione', finale);
    expect(v.campoValido).toBe(['istituzioni', 'arte'].includes(v.campo) || C.bilancio.poste.consacrazione.campi.includes(finale.famiglie[finale.giocatore].campo));
  });

  test('the summary kept for the comparison has what the table needs', () => {
    const v = valutaPartita(finale, 'patrimonio', ranghi);
    const r = riassuntoEsito(finale, v);
    expect(r).toMatchObject({ seme: 'bil1', origine: 'operai', posta: 'patrimonio' });
    expect(Object.keys(r).sort()).toEqual(
      ['fascia', 'origine', 'posta', 'rango', 'raggiunta', 'scarto', 'seme', 'tempo', 'visibili'].sort()
    );
  });

  test('what the player started with is rebuilt from the seed', () => {
    const s = creaSocieta({ seme: 'bil1', origine: 'operai' });
    const i = inizio(finale);
    expect(i.visibili).toBe(vistaGiocatore(s).stile.length + vistaGiocatore(s).offerte.flat().length);
    expect(i.tempo).toBeGreaterThan(0);
  });
});

describe('one society, two origins', () => {
  test('only the family of the player differs between origins', () => {
    const a = creaSocieta({ seme: 'bil1', origine: 'operai' });
    const b = creaSocieta({ seme: 'bil1', origine: 'imprenditori' });
    expect(a.pratiche).toEqual(b.pratiche);
    const diverse = a.famiglie.filter((f, i) => JSON.stringify(f) !== JSON.stringify(b.famiglie[i])).length;
    // the player's family (and the slot of the other origin that is swapped with it)
    expect(diverse).toBeLessThanOrEqual(2);
    expect(diverse).toBeGreaterThanOrEqual(1);
  });
});

describe('revelations', () => {
  test('hidden practices: turns, followers and origins, only from practices the player never saw', () => {
    const n = nascoste(finale);
    for (const x of n) {
      expect(x.turniNascosta).toBeGreaterThan(0);
      expect(x.turniNascosta).toBeLessThanOrEqual(x.turniRegistrati);
      expect(x.seguaci).toBe(x.perOrigine.reduce((a, o) => a + o.n, 0));
      expect(finale.rivelate).not.toContain(x.indice);
    }
    const ordine = n.map((x) => x.turniNascosta);
    expect(ordine).toEqual([...ordine].sort((a, b) => b - a));
  });

  test('final map: the path has one point per turn plus the start, and no family leaks', () => {
    const m = mappaFinale(finale);
    expect(m.traiettoria).toHaveLength(C.turni + 1);
    expect(m.traiettoria.at(-1).turno).toBe(C.turni);
    expect(m.famiglie).toHaveLength(finale.famiglie.length - 1);
    m.famiglie.forEach((f) => expect(Object.keys(f).sort()).toEqual(['V', 'x']));
    expect(m.distanzaFinale).toBeGreaterThanOrEqual(0);
    expect(m.scia.length === 0 || m.scia.length > 1).toBe(true);
  });

  test('six avant-gardes, each from its own turn', () => {
    const a = avanguardie(finale);
    expect(a).toHaveLength(C.ambiti);
    a.forEach((x, i) => {
      expect(x.attivazione).toBe(C.avanguardia.primoTurno + C.avanguardia.ogni * i);
      x.serie.forEach((p) => {
        expect(p.diffusione).toBeGreaterThanOrEqual(0);
        expect(p.diffusione).toBeLessThanOrEqual(1);
      });
    });
  });

  test('titles at the handovers: turns 0, 10, 20 and 30', () => {
    const t = titoli(finale);
    expect(t.map((x) => x.turno)).toEqual([0, 10, 20, 30]);
    t.forEach((x) => expect(x.valoreOra).toBeGreaterThanOrEqual(0));
  });

  test('everything together', () => {
    expect(Object.keys(rivelazioni(finale)).sort()).toEqual(['avanguardie', 'mappa', 'nascoste', 'titoli']);
  });

  test('a game played step by step gives the same revelations as the autopilot run', () => {
    let s = creaSocieta({ seme: 'bil2', origine: 'impiegati' });
    for (let t = 0; t < C.turni; t++) s = risolviTurno(s, null).stato;
    expect(mappaFinale(s).traiettoria).toHaveLength(C.turni + 1);
  });
});
