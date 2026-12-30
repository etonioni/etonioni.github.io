// What the player is allowed to see (spec 4.5, 4.7). The interface reads only from
// here. Practices that are out of reach for the family's habitus are not listed
// anywhere, and every practice has an opaque token instead of its number, so
// that neither a name, nor a number, nor a gap reveals a hidden one.
//
// Lucidity opens more information, never advantages:
//   0 capitals, income, labels, prestige as low/medium/high
//   1 diffusion and distinctive value of each visible practice, with trend
//   2 current value of the titles, with trend
//   3 the habitus point on the social map
// In an "esperto" game (second game on the device) all of it is visible from the
// start, and the practices out of sight are only counted.
import { CONFIG as C } from './config.js';
import { creaRng } from './rng.js';
import { calcolaDerivati, redditoStimato, volumeHabitus } from './derivati.js';
import { acquistabile, costoTempoPratica, etichetta, etichettaGiocatore, tempoDisponibile } from './pratiche.js';
import { applicaAzione } from './azioni.js';
import { costoScelte } from './turno.js';
import { NOMI_RICONVERSIONI, costoCapitali, ottieneDi } from './riconversioni.js';
import { eventoDelTurno } from './eventi.js';
import { AMBITI, VOCI } from '../data/pratiche.js';
import { ORIGINI } from '../data/origini.js';
import { creaSocieta } from './init.js';

export const tokenPratica = (stato, i) =>
  `t${Math.floor(creaRng(`${stato.seme}|token|${i}`).u() * 2 ** 30).toString(36)}`;

/** Index of the practice with that token, or -1. */
export function praticaDaToken(stato, token) {
  for (let i = 0; i < stato.pratiche.length; i++) if (tokenPratica(stato, i) === token) return i;
  return -1;
}

/** Prestige as shown without lucidity: 'basso' | 'medio' | 'alto'. */
export function livelloPrestigio(x) {
  if (x < C.prestigio.medio) return 'basso';
  return x < C.prestigio.alto ? 'medio' : 'alto';
}

/** 'sale' | 'scende' | 'stabile', or null when there is nothing to compare with. */
function andamento(ora, prima, soglia) {
  if (prima === undefined || prima === null) return null;
  const delta = ora - prima;
  if (delta > soglia) return 'sale';
  return delta < -soglia ? 'scende' : 'stabile';
}

/** Which levels of knowledge the player has. */
export function conoscenza(stato) {
  const e = stato.esperto;
  return {
    diffusione: e || stato.lucidita >= 1,
    titoli: e || stato.lucidita >= 2,
    habitus: e || stato.lucidita >= 3,
  };
}

/** The state of the game as the player may see it. */
export function vistaGiocatore(stato) {
  const d = calcolaDerivati(stato);
  const f = stato.famiglie[stato.giocatore];
  const turno = stato.turno + 1;
  const sa = conoscenza(stato);
  const prima = stato.turno > 0 ? stato.storia[stato.turno - 1] : null;

  /** Extra data on a practice, when the player has the lucidity to see it. */
  const dettagli = (i) =>
    sa.diffusione
      ? {
          diffusione: d.a[i],
          distintivo: d.D[i],
          andamento: andamento(d.D[i], prima?.D[i], C.andamento.distintivo),
        }
      : {};

  const stile = f.stile.map((tipo, amb) => {
    const i = amb * C.tipiPerAmbito + tipo;
    const p = stato.pratiche[i];
    const et = etichetta(p, f);
    // An adopted practice stays visible even if the habitus drifted away from it.
    return {
      ambito: AMBITI[amb],
      voce: VOCI[AMBITI[amb]][tipo],
      etichetta: et === 'nascosta' ? null : et,
      token: tokenPratica(stato, i),
      ...dettagli(i),
    };
  });

  const offerte = AMBITI.map((_, amb) => {
    const lista = [];
    for (let t = 0; t < C.tipiPerAmbito; t++) {
      if (t === f.stile[amb]) continue;
      const i = amb * C.tipiPerAmbito + t;
      const p = stato.pratiche[i];
      if (!p.attiva) continue;
      const et = etichettaGiocatore(stato, i, f);
      if (et === 'nascosta') continue;
      lista.push({
        token: tokenPratica(stato, i),
        ambito: AMBITI[amb],
        voce: VOCI[AMBITI[amb]][t],
        etichetta: et,
        costoTempo: costoTempoPratica(et),
        acquistabile: acquistabile(p, f.E),
        ...dettagli(i),
      });
    }
    return lista;
  });

  const campi = C.campi.map((k, indice) => {
    const stima = indice === f.campo ? null : redditoStimato(stato, d, f, indice);
    const attesa = Math.max(0, C.cambioCampo.ogniTurni - (turno - f.ultimoCambioCampo));
    return {
      indice,
      id: k.id,
      pesi: { E: k.E, K: k.K, T: k.T, S: k.S },
      reddito: { min: k.redMin, max: k.redMax },
      famiglie: d.membri[indice].length,
      attuale: indice === f.campo,
      rangoStimato: stima?.rc ?? d.rc[f.id],
      redditoStimato: stima?.reddito ?? d.reddito[f.id],
      attesa,
    };
  });

  let prestigio = 0;
  f.stile.forEach((t, amb) => {
    prestigio += d.D[amb * C.tipiPerAmbito + t];
  });

  const vista = {
    turno: stato.turno,
    turniRimasti: C.turni - stato.turno,
    generazione: Math.min(3, Math.floor(stato.turno / C.ogniGenerazione) + 1),
    finita: stato.turno >= C.turni,
    lucidita: stato.lucidita,
    esperto: stato.esperto,
    seme: stato.seme,
    famiglia: {
      origine: f.origine,
      E: f.E,
      K: f.K,
      S: f.S,
      T: f.T,
      campo: C.campi[f.campo].id,
      rangoCampo: d.rc[f.id],
      reddito: d.reddito[f.id],
      prestigio: livelloPrestigio(prestigio / C.ambiti),
      tempo: tempoDisponibile(f.E),
    },
    stile,
    offerte,
    campi,
  };

  vista.societa = vistaSocieta(stato, d, f, sa);

  // The event of the turn: which one and how many responses. The words come from
  // the texts of the language; requirements and effects never leave the engine.
  const evento = eventoDelTurno(stato);
  vista.evento = evento ? { id: evento.id, numeroRisposte: evento.risposte.length } : null;

  // Reconversions on offer, what is on its way and the recommendation in force.
  vista.riconversioni = NOMI_RICONVERSIONI.map((id) => {
    const r = C.riconversioni[id];
    const costo = costoCapitali([id]);
    return {
      id,
      spende: r.spende,
      ottiene: ottieneDi(id, f),
      dopo: r.dopo ?? 0,
      durata: r.durata ?? 0,
      possibile: costo.E <= f.E && costo.K <= f.K && costo.S <= f.S,
    };
  });
  vista.inArrivo = stato.ritardi
    .map((r) => ({ tra: r.scade - turno + 1, E: r.E ?? 0, K: r.K ?? 0, S: r.S ?? 0 }))
    .sort((a, b) => a.tra - b.tra);
  vista.raccomandazione = f.bonusQ ? { restanti: f.bonusQ.restanti } : null;

  const andamenti = {};
  if (sa.diffusione) {
    andamenti.pratiche = f.stile.map((tipo, amb) => {
      const i = amb * C.tipiPerAmbito + tipo;
      return {
        ambito: AMBITI[amb],
        voce: VOCI[AMBITI[amb]][tipo],
        serie: serie(stato, d, (voce) => ({ diffusione: voce.a[i], distintivo: voce.D[i] })),
      };
    });
  }
  if (sa.titoli) {
    andamenti.titoli = [1, 2, 3, 4].map((livello) => ({
      livello,
      serie: serie(stato, d, (voce) => ({ valore: voce.valT[livello] })),
    }));
  }
  vista.andamenti = andamenti;

  if (sa.titoli) {
    vista.titoli = [1, 2, 3, 4].map((livello) => ({
      livello,
      valore: d.valT[livello],
      andamento: andamento(d.valT[livello], prima?.valT[livello], C.andamento.titolo),
    }));
  }
  if (sa.habitus) vista.habitus = { E: f.hE, K: f.hK };

  if (stato.esperto) {
    // Only a count: no name, no token, no position.
    vista.fuoriVista = stato.pratiche.filter(
      (p, i) => p.attiva && f.stile[p.ambito] !== p.tipo && etichettaGiocatore(stato, i, f) === 'nascosta'
    ).length;
  }
  return vista;
}

/** Time series: one point for each turn recorded, plus the present. */
function serie(stato, d, leggi) {
  const punti = [];
  for (let k = 0; k < stato.turno; k++) {
    const voce = stato.storia[k];
    if (voce) punti.push({ turno: k, ...leggi(voce) });
  }
  punti.push({ turno: stato.turno, ...leggi({ a: d.a, D: d.D, valT: d.valT }) });
  return punti;
}

/**
 * Social map: every family at (E - K, volume), the player's path and, with
 * enough lucidity, the habitus point (volume computed with the habitus in place
 * of the capitals).
 */
function vistaSocieta(stato, d, f, sa) {
  const x = (g) => g.E - g.K;
  const posizioni = stato.famiglie.filter((g) => g.id !== f.id).map((g) => ({ x: x(g), V: d.V[g.id] }));
  const sotto = posizioni.filter((p) => p.x < x(f)).length;
  const societa = {
    famiglie: posizioni,
    giocatore: { x: x(f), V: d.V[f.id], rango: d.r[f.id] },
    // share of the other families that are more oriented to culture than the player
    quotaPiuCultura: sotto / posizioni.length,
    traiettoria: [],
  };
  for (let k = 0; k < stato.turno; k++) {
    const voce = stato.storia[k];
    if (voce?.pos) societa.traiettoria.push({ turno: k, x: voce.pos.x, V: voce.pos.V, rango: voce.pos.r });
  }
  societa.traiettoria.push({ turno: stato.turno, ...societa.giocatore });
  if (sa.habitus) {
    societa.habitus = { x: f.hE - f.hK, V: volumeHabitus(f, d.valT) };
  }
  return societa;
}

/** Certain effects of the chosen base actions, as capital differences. */
export function anteprimaEffetti(stato, scelte) {
  const f = structuredClone(stato.famiglie[stato.giocatore]);
  const prima = { E: f.E, K: f.K, S: f.S, inv: f.inv };
  // Reconversions: only what comes at once (what is delayed shows under "in arrivo").
  for (const nome of scelte.riconversioni ?? []) {
    const r = C.riconversioni[nome];
    for (const [c, q] of Object.entries(r.spende)) f[c] -= q;
    if (!r.dopo && r.ottiene.Q === undefined) for (const [c, q] of Object.entries(ottieneDi(nome, f))) f[c] += q;
  }
  for (const nome of ['lavoro', 'cultura', 'relazioni', 'figli']) {
    const n = scelte.azioni?.[nome] ?? 0;
    for (let i = 0; i < n; i++) applicaAzione(f, nome, i);
  }
  return { E: f.E - prima.E, K: f.K - prima.K, S: f.S - prima.S, inv: f.inv - prima.inv, tempoSpeso: costoScelte(stato, scelte) };
}

const CAPITALI = ['E', 'K', 'S'];
const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

/**
 * Figures of the whole society, at the start and now, for the player who asks for
 * them. Only families, capitals and fields: nothing about practices or about the
 * value of titles, which the player discovers in other ways.
 */
export function datiSocieta(stato) {
  const f = stato.famiglie[stato.giocatore];
  const inizio = creaSocieta({ seme: stato.seme, origine: stato.origine, variante: stato.variante });
  const medie = (famiglie) => Object.fromEntries(CAPITALI.map((c) => [c, media(famiglie.map((g) => g[c]))]));
  return {
    seme: stato.seme,
    turno: stato.turno,
    famiglie: stato.famiglie.length,
    origini: ORIGINI.map(({ id }) => {
      const di = (s) => s.famiglie.filter((g) => g.origine === id);
      return { id, tua: f.origine === id, famiglie: di(stato).length, inizio: medie(di(inizio)), ora: medie(di(stato)) };
    }),
    capitali: CAPITALI.map((c) => {
      const v = stato.famiglie.map((g) => g[c]).sort((a, b) => a - b);
      const n = v.length;
      return { id: c, minimo: v[0], mediana: (v[Math.floor((n - 1) / 2)] + v[Math.floor(n / 2)]) / 2, decimo: v[n - Math.ceil(n / 10)], massimo: v[n - 1], tuo: f[c] };
    }),
    campi: C.campi.map((k, i) => ({
      id: k.id,
      tuo: f.campo === i,
      inizio: inizio.famiglie.filter((g) => g.campo === i).length,
      ora: stato.famiglie.filter((g) => g.campo === i).length,
    })),
  };
}
