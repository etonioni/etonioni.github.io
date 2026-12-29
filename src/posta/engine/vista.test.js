import { describe, expect, test } from 'vitest';
import { creaSocieta } from './init.js';
import { risolviTurno } from './turno.js';
import { calcolaDerivati } from './derivati.js';
import { etichetta } from './pratiche.js';
import { STRATEGIE } from './strategie.js';
import { anteprimaEffetti, praticaDaToken, tokenPratica, vistaGiocatore } from './vista.js';
import { AMBITI, VOCI } from '../data/pratiche.js';
import { BUNDLE } from '../testi/index.js';
import { ORIGINI } from '../data/origini.js';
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


/** Practices the player's family cannot see: out of reach and not adopted. */
function nascoste(stato) {
  const f = stato.famiglie[stato.giocatore];
  return stato.pratiche
    .map((p, i) => ({ p, i }))
    .filter(({ p, i }) => p.attiva && f.stile[p.ambito] !== p.tipo && etichetta(p, f) === 'nascosta')
    .map(({ i }) => i);
}

describe('player view (test 6)', () => {
  test.each(ORIGINI.map((o) => o.id))('never contains a hidden practice, origin %s', (origine) => {
    let stato = creaSocieta({ seme: 21, origine });
    let viste = 0;
    for (let turno = 0; turno < C.turni; turno++) {
      const vista = vistaGiocatore(stato);
      const testo = JSON.stringify(vista);
      const mostrate = coppie(vista);
      for (const i of nascoste(stato)) {
        const p = stato.pratiche[i];
        for (const nome of nomiDi(p)) expect(testo).not.toContain(nome);
        expect(mostrate).not.toContain(`${AMBITI[p.ambito]}:${VOCI[AMBITI[p.ambito]][p.tipo]}`);
        expect(testo).not.toContain(tokenPratica(stato, i));
        viste++;
      }
      stato = risolviTurno(stato, STRATEGIE.equilibrio(stato, calcolaDerivati(stato))).stato;
    }
    // The test is meaningful only if something was actually hidden.
    if (origine === 'operai' || origine === 'impiegati') expect(viste).toBeGreaterThan(0);
  });

  test('exposes neither practice numbers nor types', () => {
    const v = vistaGiocatore(creaSocieta({ seme: 21, origine: 'operai' }));
    const chiavi = JSON.stringify(v);
    expect(chiavi).not.toContain('"tipo"');
    expect(v.offerte.every((lista) => lista.every((o) => /^t[0-9a-z]+$/.test(o.token)))).toBe(true);
  });

  test('a token leads back to its practice', () => {
    const s = creaSocieta({ seme: 21 });
    for (let i = 0; i < s.pratiche.length; i++) expect(praticaDaToken(s, tokenPratica(s, i))).toBe(i);
    expect(praticaDaToken(s, 'inventato')).toBe(-1);
  });

  test('an adopted practice stays visible', () => {
    const s = creaSocieta({ seme: 21, origine: 'imprenditori' });
    const v = vistaGiocatore(s);
    expect(v.stile).toHaveLength(6);
    expect(v.stile.every((x) => x.ambito && typeof x.voce === 'string')).toBe(true);
  });
});

describe('preview', () => {
  test('lists the certain effects of the base actions', () => {
    const s = creaSocieta({ seme: 21, origine: 'operai' });
    const a = anteprimaEffetti(s, { azioni: { lavoro: 2 } });
    expect(a.E).toBeCloseTo(1.6 + 1.6 * 0.8);
    expect(a.tempoSpeso).toBe(2);
    const b = anteprimaEffetti(s, { azioni: { relazioni: 1, figli: 1 } });
    expect(b.E).toBeCloseTo(-0.6);
    expect(b.S).toBeGreaterThan(0);
    expect(b.inv).toBeCloseTo(7);
  });
});
