import { describe, expect, test } from 'vitest';
import { creaSocieta } from './init.js';
import { risolviTurno, validaScelte } from './turno.js';
import { calcolaDerivati } from './derivati.js';
import { distanza, etichetta } from './pratiche.js';
import { tokenPratica, vistaGiocatore } from './vista.js';
import { AMBITI, VOCI } from '../data/pratiche.js';
import { BUNDLE } from '../testi/index.js';
import { CONFIG as C } from './config.js';

/** Every name a practice has, in every language: none may appear in the view. */
const nomiDi = (p) => Object.values(BUNDLE).map((b) => b.pratiche[AMBITI[p.ambito]][p.tipo]);

/** Every {ambito, tipo} pair that the view mentions, wherever it is. */
function coppie(x, trovate = []) {
  if (Array.isArray(x)) x.forEach((y) => coppie(y, trovate));
  else if (x && typeof x === 'object') {
    if ('ambito' in x && 'voce' in x) trovate.push(`${x.ambito}:${x.voce}`);
    Object.values(x).forEach((y) => coppie(y, trovate));
  }
  return trovate;
}


/** Indexes of the practices out of sight of the player's family. */
function nascoste(stato) {
  const f = stato.famiglie[stato.giocatore];
  return stato.pratiche
    .map((p, i) => ({ p, i }))
    .filter(({ p, i }) => p.attiva && f.stile[p.ambito] !== p.tipo && !stato.rivelate.includes(i) && etichetta(p, f) === 'nascosta')
    .map(({ i }) => i);
}

const primaAmbitoConNascoste = (stato) => AMBITI.findIndex((_, a) => nascoste(stato).some((i) => Math.floor(i / 6) === a));

describe('Socioanalisi', () => {
  const inizio = () => creaSocieta({ seme: 31, origine: 'operai' });

  test('reveals the nearest hidden practice of the area and adds a lucidity point', () => {
    const s = inizio();
    const amb = primaAmbitoConNascoste(s);
    expect(amb).toBeGreaterThanOrEqual(0);
    const f = s.famiglie[s.giocatore];
    const attesa = nascoste(s)
      .filter((i) => Math.floor(i / 6) === amb)
      .sort((x, y) => distanza(s.pratiche[x].pE, s.pratiche[x].pK, f.hE, f.hK) - distanza(s.pratiche[y].pE, s.pratiche[y].pK, f.hE, f.hK))[0];
    const { stato, cronaca } = risolviTurno(s, { socioanalisi: amb });
    expect(stato.rivelate).toEqual([attesa]);
    expect(stato.lucidita).toBe(1);
    expect(cronaca.find((c) => c.k === 'socioanalisi')).toMatchObject({ ambito: amb, rivelata: attesa });
  });

  test('costs 2 time points and is refused when there is not enough time', () => {
    const s = inizio();
    const d = calcolaDerivati(s);
    expect(() => validaScelte(s, d, { socioanalisi: 0, azioni: { lavoro: 2 } })).not.toThrow();
    expect(() => validaScelte(s, d, { socioanalisi: 0, azioni: { lavoro: 3 } })).toThrow('tempo-superato');
    expect(() => validaScelte(s, d, { socioanalisi: 9 })).toThrow('ambito-non-valido');
  });

  test('in an area with nothing hidden it only adds lucidity', () => {
    const s = creaSocieta({ seme: 31, origine: 'imprenditori' });
    const amb = AMBITI.findIndex((_, a) => !nascoste(s).some((i) => Math.floor(i / 6) === a));
    expect(amb).toBeGreaterThanOrEqual(0);
    const { stato, cronaca } = risolviTurno(s, { socioanalisi: amb });
    expect(stato.rivelate).toEqual([]);
    expect(stato.lucidita).toBe(1);
    expect(cronaca.find((c) => c.k === 'socioanalisi').rivelata).toBeNull();
  });

  test('a revealed practice stays visible and can be adopted for 2 time points', () => {
    const s = inizio();
    const amb = primaAmbitoConNascoste(s);
    let { stato } = risolviTurno(s, { socioanalisi: amb });
    const i = stato.rivelate[0];
    const v = vistaGiocatore(stato);
    const voce = v.offerte[amb].find((o) => o.token === tokenPratica(stato, i));
    expect(voce).toMatchObject({ etichetta: 'rivelata', costoTempo: 2 });
    // adoptable if affordable; otherwise refused for cost, not because hidden
    const scelta = { cambiaPratica: { ambito: amb, tipo: i % 6 } };
    const d = calcolaDerivati(stato);
    try {
      validaScelte(stato, d, scelta);
    } catch (e) {
      expect(e.message).toBe('pratica-non-acquistabile');
    }
    ({ stato } = risolviTurno(stato));
    expect(vistaGiocatore(stato).offerte[amb].some((o) => o.token === tokenPratica(stato, i))).toBe(true);
  });

  test('a hidden practice that was not revealed cannot be adopted', () => {
    const s = inizio();
    const i = nascoste(s)[0];
    const d = calcolaDerivati(s);
    expect(() => validaScelte(s, d, { cambiaPratica: { ambito: Math.floor(i / 6), tipo: i % 6 } })).toThrow('pratica-non-disponibile');
  });

  test('lucidity stops at 3', () => {
    let s = inizio();
    for (let t = 0; t < 5; t++) s = risolviTurno(s, { socioanalisi: t % 6 }).stato;
    expect(s.lucidita).toBe(C.socioanalisi.massimo);
  });
});

describe('levels of lucidity', () => {
  const origine = 'operai';

  test('at 0 only capitals, labels and prestige: no diffusion, titles or habitus', () => {
    const v = vistaGiocatore(creaSocieta({ seme: 31, origine }));
    expect(v.lucidita).toBe(0);
    expect(v.titoli).toBeUndefined();
    expect(v.habitus).toBeUndefined();
    expect(v.fuoriVista).toBeUndefined();
    expect(JSON.stringify(v)).not.toContain('diffusione');
  });

  test('1 opens diffusion and distinctive value, 2 the titles, 3 the habitus', () => {
    let s = creaSocieta({ seme: 31, origine });
    s = risolviTurno(s, { socioanalisi: 0 }).stato;
    let v = vistaGiocatore(s);
    expect(v.lucidita).toBe(1);
    expect(v.stile[0].diffusione).toBeGreaterThan(0);
    expect(v.stile[0]).toHaveProperty('distintivo');
    expect(v.titoli).toBeUndefined();

    s = risolviTurno(s, { socioanalisi: 1 }).stato;
    v = vistaGiocatore(s);
    expect(v.titoli).toHaveLength(4);
    expect(v.habitus).toBeUndefined();

    s = risolviTurno(s, { socioanalisi: 2 }).stato;
    v = vistaGiocatore(s);
    expect(v.habitus.E).toBeGreaterThanOrEqual(0);
  });

  test('trends compare with the previous turn', () => {
    let s = creaSocieta({ seme: 31, origine });
    s = risolviTurno(s, { socioanalisi: 0 }).stato;
    expect(vistaGiocatore(s).stile[0].andamento).toMatch(/sale|scende|stabile/);
    expect(s.storia[0].a).toHaveLength(36);
  });
});

describe('second game on the device (esperto)', () => {
  test.each(['operai', 'impiegati', 'imprenditori'])('everything is visible but the hidden practices are only counted, %s', (origine) => {
    let s = creaSocieta({ seme: 31, origine, esperto: true });
    for (let t = 0; t < 12; t++) {
      const v = vistaGiocatore(s);
      expect(v.titoli).toHaveLength(4);
      expect(v.habitus).toBeDefined();
      expect(v.stile[0]).toHaveProperty('diffusione');
      expect(v.fuoriVista).toBe(nascoste(s).length);
      const testo = JSON.stringify(v);
      const mostrate = coppie(v);
      for (const i of nascoste(s)) {
        const p = s.pratiche[i];
        for (const nome of nomiDi(p)) expect(testo).not.toContain(nome);
        expect(mostrate).not.toContain(`${AMBITI[p.ambito]}:${VOCI[AMBITI[p.ambito]][p.tipo]}`);
        expect(testo).not.toContain(tokenPratica(s, i));
      }
      s = risolviTurno(s).stato;
    }
  });

  test('the count goes down when a practice is revealed', () => {
    const s = creaSocieta({ seme: 31, origine: 'operai', esperto: true });
    const prima = vistaGiocatore(s).fuoriVista;
    const dopo = vistaGiocatore(risolviTurno(s, { socioanalisi: primaAmbitoConNascoste(s) }).stato).fuoriVista;
    expect(dopo).toBe(prima - 1);
  });
});
