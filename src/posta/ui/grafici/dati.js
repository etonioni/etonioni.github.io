// Data and options for the charts, as plain functions (no React), so that they
// can be tested. The charts only draw what the player view contains.
import { tx } from '../../testi/index.js';

const COLORI = {
  white: { altre: '#8d8d8d', tu: '#8a3ffc', habitus: '#007d79' },
  g100: { altre: '#6f6f6f', tu: '#be95ff', habitus: '#3ddbd9' },
};

/** Names of the series of the map, in the language of the page. */
export const GRUPPI = new Proxy({}, { get: (_, chiave) => tx.societa.gruppi[chiave] });

/** Rows {group, x, y} of the social map. */
export function datiMappa(societa) {
  const righe = societa.famiglie.map((p) => ({ group: GRUPPI.altre, x: p.x, y: p.V }));
  if (societa.traiettoria.length > 1) {
    for (const p of societa.traiettoria) righe.push({ group: GRUPPI.traiettoria, x: p.x, y: p.V });
  }
  righe.push({ group: GRUPPI.tu, x: societa.giocatore.x, y: societa.giocatore.V });
  if (societa.habitus) righe.push({ group: GRUPPI.habitus, x: societa.habitus.x, y: societa.habitus.V });
  for (const p of societa.scia ?? []) righe.push({ group: GRUPPI.scia, x: p.x, y: p.V });
  return righe;
}

export function opzioniMappa({ tema, ridotto, conScia = false }) {
  const c = COLORI[tema];
  return {
    title: tx.societa.mappaTitolo,
    height: '440px',
    theme: tema,
    animations: !ridotto,
    toolbar: { enabled: false }, // its buttons nest focusable controls; the text alternative is below the chart
    axes: {
      bottom: { mapsTo: 'x', scaleType: 'linear', title: tx.societa.asseX, domain: [-100, 100] },
      left: { mapsTo: 'y', scaleType: 'linear', title: tx.societa.asseY, domain: [0, 100] },
    },
    comboChartTypes: [
      { type: 'scatter', options: { points: { radius: 2.5 } }, correspondingDatasets: [GRUPPI.altre] },
      { type: 'line', options: { points: { enabled: false } }, correspondingDatasets: [GRUPPI.traiettoria] },
      ...(conScia ? [{ type: 'line', options: { points: { enabled: false } }, correspondingDatasets: [GRUPPI.scia] }] : []),
      { type: 'scatter', options: { points: { radius: 7 } }, correspondingDatasets: [GRUPPI.tu, GRUPPI.habitus] },
    ],
    color: {
      scale: {
        [GRUPPI.altre]: c.altre,
        [GRUPPI.tu]: c.tu,
        [GRUPPI.traiettoria]: c.tu,
        [GRUPPI.habitus]: c.habitus,
        [GRUPPI.scia]: c.habitus,
      },
    },
    tooltip: { enabled: true },
  };
}

/** Rows {group, key, value} of a set of time series, for a line chart. */
export function datiLinee(serie, campo) {
  return serie.flatMap((s) => s.serie.map((p) => ({ group: s.nome, key: p.turno, value: p[campo] })));
}

export function opzioniLinee({ tema, ridotto, titolo, asseY, dominio = [0, 100] }) {
  return {
    title: titolo,
    height: '320px',
    theme: tema,
    animations: !ridotto,
    toolbar: { enabled: false },
    axes: {
      bottom: { mapsTo: 'key', scaleType: 'linear', title: tx.societa.asseTurni },
      left: { mapsTo: 'value', scaleType: 'linear', title: asseY, domain: dominio },
    },
    points: { enabled: true, radius: 3 },
  };
}
