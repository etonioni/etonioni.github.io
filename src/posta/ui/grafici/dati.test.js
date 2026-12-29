import { describe, expect, test } from 'vitest';
import { creaSocieta } from '../../engine/init.js';
import { risolviTurno } from '../../engine/turno.js';
import { vistaGiocatore } from '../../engine/vista.js';
import { datiLinee, datiMappa, GRUPPI, opzioniLinee, opzioniMappa } from './dati.js';
import { mappaFinale } from '../../engine/rivelazioni.js';
import { descriviPesi, descriviSerie, sintesiMappa } from '../../testi/index.js';

function partita(turni, opzioni = {}) {
  let s = creaSocieta({ seme: 'mappa', origine: 'operai', variante: 'normale', ...opzioni });
  for (let i = 0; i < turni; i++) s = risolviTurno(s, { azioni: { lavoro: 2, cultura: 1, relazioni: 1, figli: 0 } }).stato;
  return s;
}

describe('social map', () => {
  test('has 299 other families, one player mark and no trajectory on turn 0', () => {
    const v = vistaGiocatore(partita(0));
    const righe = datiMappa(v.societa);
    expect(righe.filter((r) => r.group === GRUPPI.altre)).toHaveLength(299);
    expect(righe.filter((r) => r.group === GRUPPI.tu)).toHaveLength(1);
    expect(righe.filter((r) => r.group === GRUPPI.traiettoria)).toHaveLength(0);
  });

  test('the trajectory grows by one point per turn and ends on the player', () => {
    const v = vistaGiocatore(partita(4));
    expect(v.societa.traiettoria).toHaveLength(5);
    const ultimo = v.societa.traiettoria.at(-1);
    expect(ultimo.x).toBeCloseTo(v.societa.giocatore.x);
    expect(ultimo.V).toBeCloseTo(v.societa.giocatore.V);
  });

  test('the habitus point appears only with lucidity 3 or in expert mode', () => {
    expect(vistaGiocatore(partita(2)).societa.habitus).toBeUndefined();
    expect(vistaGiocatore(partita(2, { esperto: true })).societa.habitus).toBeDefined();
  });

  test('the map data carries nothing but positions', () => {
    const v = vistaGiocatore(partita(3));
    for (const p of v.societa.famiglie) expect(Object.keys(p).sort()).toEqual(['V', 'x']);
    const testo = JSON.stringify(v.societa);
    expect(testo).not.toMatch(/pratich|nascost|token/i);
  });

  test('options follow the theme and the request for reduced motion', () => {
    expect(opzioniMappa({ tema: 'g100', ridotto: true }).animations).toBe(false);
    expect(opzioniMappa({ tema: 'white', ridotto: false }).animations).toBe(true);
    expect(opzioniMappa({ tema: 'g100', ridotto: false }).theme).toBe('g100');
  });

  test('every group of the map has a colour', () => {
    const o = opzioniMappa({ tema: 'white', ridotto: false });
    for (const g of ['altre', 'tu', 'traiettoria', 'habitus'].map((k) => GRUPPI[k])) expect(o.color.scale[g]).toBeTruthy();
  });
});

describe('text alternative', () => {
  test('the summary of the map mentions position, trajectory and, when seen, the habitus', () => {
    const base = sintesiMappa(vistaGiocatore(partita(3)).societa);
    expect(base.length).toBeGreaterThanOrEqual(3);
    expect(base.join(' ')).toMatch(/Dall.inizio/);
    expect(base.join(' ')).not.toMatch(/abituata/);
    const esperto = sintesiMappa(vistaGiocatore(partita(3, { esperto: true })).societa);
    expect(esperto.join(' ')).toMatch(/abituata/);
  });

  test('without history there is no sentence about the change', () => {
    expect(sintesiMappa(vistaGiocatore(partita(0)).societa).join(' ')).not.toMatch(/Dall.inizio/);
  });

  test('series are described with first value, last value and direction', () => {
    const punti = [{ v: 10 }, { v: 25 }];
    expect(descriviSerie('Prova', punti, 'v')).toMatch(/in salita/);
    expect(descriviSerie('Prova', [...punti].reverse(), 'v')).toMatch(/in calo/);
    expect(descriviSerie('Prova', [{ v: 5 }, { v: 5 }], 'v')).toMatch(/stabile/);
  });
});

describe('trends and fields', () => {
  test('without lucidity the view has no trends, with expert mode it has both', () => {
    expect(vistaGiocatore(partita(2)).andamenti.pratiche).toBeUndefined();
    const e = vistaGiocatore(partita(2, { esperto: true }));
    expect(e.andamenti.pratiche).toHaveLength(6);
    expect(e.andamenti.titoli).toHaveLength(4);
    expect(e.andamenti.pratiche[0].serie).toHaveLength(3);
  });

  test('line data have one row per series and turn', () => {
    const e = vistaGiocatore(partita(3, { esperto: true }));
    const righe = datiLinee(e.andamenti.pratiche, 'diffusione');
    expect(righe).toHaveLength(6 * 4);
    expect(opzioniLinee({ tema: 'white', ridotto: true, titolo: 't', asseY: 'y' }).animations).toBe(false);
  });

  test('every field shows weights that sum to 1 and the player is in exactly one', () => {
    const v = vistaGiocatore(partita(1));
    expect(v.campi).toHaveLength(4);
    expect(v.campi.filter((c) => c.attuale)).toHaveLength(1);
    for (const c of v.campi) {
      const somma = Object.values(c.pesi).reduce((a, b) => a + b, 0);
      expect(somma).toBeCloseTo(1, 5);
      expect(descriviPesi(c.pesi)).toMatch(/%/);
    }
  });
});

describe('final map with the trail of the habit', () => {
  const finale = partita(12);
  const mappa = mappaFinale(finale);

  test('adds the trail as a line only when there is one', () => {
    const righe = datiMappa(mappa);
    expect(righe.filter((r) => r.group === GRUPPI.scia)).toHaveLength(mappa.scia.length);
    expect(righe.filter((r) => r.group === GRUPPI.altre)).toHaveLength(299);
    expect(datiMappa({ ...mappa, scia: [] }).some((r) => r.group === GRUPPI.scia)).toBe(false);
  });

  test('the options draw the trail as a line with its colour', () => {
    const con = opzioniMappa({ tema: 'white', ridotto: false, conScia: true });
    const senza = opzioniMappa({ tema: 'white', ridotto: false });
    expect(con.comboChartTypes).toHaveLength(senza.comboChartTypes.length + 1);
    expect(con.color.scale[GRUPPI.scia]).toBeTruthy();
  });
});

describe('accessibility of the charts', () => {
  test('the toolbar of Carbon Charts is off (it nests focusable controls); text alternatives replace it', () => {
    expect(opzioniMappa({ tema: 'white', ridotto: false }).toolbar.enabled).toBe(false);
    expect(opzioniLinee({ tema: 'white', ridotto: false, titolo: 't', asseY: 'y' }).toolbar.enabled).toBe(false);
  });
});
