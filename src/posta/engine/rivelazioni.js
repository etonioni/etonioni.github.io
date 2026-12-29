// What the final balance reveals (spec 7, "Rivelazioni"). Numbers and indexes
// only: names and sentences come from data/ and testi/.
import { CONFIG as C } from './config.js';
import { calcolaDerivati, volumeHabitus } from './derivati.js';
import { etichettaGiocatore } from './pratiche.js';
import { ORIGINI } from '../data/origini.js';

const voci = (stato) => stato.storia.map((v, turno) => (v ? { turno, ...v } : null)).filter(Boolean);

/** 1. The practices that stayed out of sight, for how long and who followed them. */
export function nascoste(stato) {
  const f = stato.famiglie[stato.giocatore];
  const registrate = voci(stato).filter((v) => Array.isArray(v.nasc));
  const risultato = [];
  stato.pratiche.forEach((p, i) => {
    if (!p.attiva || stato.rivelate.includes(i)) return;
    const finale = etichettaGiocatore(stato, i, f) === 'nascosta';
    const turni = registrate.filter((v) => v.nasc.includes(i)).length + (finale ? 1 : 0);
    if (turni === 0) return;
    const ambito = Math.floor(i / C.tipiPerAmbito);
    const tipo = i % C.tipiPerAmbito;
    const conteggio = new Map();
    for (const g of stato.famiglie) if (g.stile[ambito] === tipo) conteggio.set(g.origine, (conteggio.get(g.origine) ?? 0) + 1);
    const perOrigine = ORIGINI.map((o) => ({ origine: o.id, n: conteggio.get(o.id) ?? 0 }))
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n);
    risultato.push({
      indice: i,
      ambito,
      tipo,
      turniNascosta: turni,
      turniRegistrati: registrate.length + 1,
      finoAllaFine: finale,
      seguaci: perOrigine.reduce((a, b) => a + b.n, 0),
      perOrigine,
    });
  });
  return risultato.sort((a, b) => b.turniNascosta - a.turniNascosta || a.indice - b.indice);
}

/** 2. The player's path on the social map, with the habitus trailing behind. */
export function mappaFinale(stato) {
  const d = calcolaDerivati(stato);
  const f = stato.famiglie[stato.giocatore];
  const x = (g) => g.E - g.K;
  const traiettoria = [];
  const scia = [];
  for (const v of voci(stato)) {
    if (!v.pos) continue;
    traiettoria.push({ turno: v.turno, x: v.pos.x, V: v.pos.V, rango: v.pos.r });
    if (v.pos.hx !== undefined) scia.push({ turno: v.turno, x: v.pos.hx, V: v.pos.hV });
  }
  const giocatore = { x: x(f), V: d.V[f.id], rango: d.r[f.id] };
  traiettoria.push({ turno: stato.turno, ...giocatore });
  const habitus = { x: f.hE - f.hK, V: volumeHabitus(f, d.valT) };
  if (scia.length > 0) scia.push({ turno: stato.turno, ...habitus });
  const distanze = scia.map((s) => {
    const t = traiettoria.find((p) => p.turno === s.turno);
    return Math.hypot(s.x - t.x, s.V - t.V);
  });
  return {
    famiglie: stato.famiglie.filter((g) => g.id !== f.id).map((g) => ({ x: x(g), V: d.V[g.id] })),
    giocatore,
    traiettoria,
    scia: scia.length > 1 ? scia : [],
    habitus,
    distanzaFinale: Math.hypot(habitus.x - giocatore.x, habitus.V - giocatore.V),
    distanzaMedia: distanze.length > 0 ? distanze.reduce((a, b) => a + b, 0) / distanze.length : null,
  };
}

/** 3. The six avant-gardes: diffusion and distinctive value since they appeared. */
export function avanguardie(stato) {
  const d = calcolaDerivati(stato);
  const av = C.avanguardia;
  const registrate = new Map(voci(stato).map((v) => [v.turno, v]));
  return Array.from({ length: C.ambiti }, (_, ambito) => {
    const indice = ambito * C.tipiPerAmbito + (C.tipiPerAmbito - 1);
    const attivazione = av.primoTurno + av.ogni * ambito;
    const serie = [];
    for (let t = attivazione; t <= stato.turno; t++) {
      const v = t === stato.turno ? { a: d.a, D: d.D } : registrate.get(t);
      if (v) serie.push({ turno: t, diffusione: v.a[indice], distintivo: v.D[indice] });
    }
    return { ambito, tipo: C.tipiPerAmbito - 1, indice, attivazione, serie };
  });
}

/** 4. Value of the titles at the handovers, when given and at the end. */
export function titoli(stato) {
  const d = calcolaDerivati(stato);
  const registrate = new Map(voci(stato).map((v) => [v.turno, v]));
  const righe = [];
  for (const turno of C.bilancio.titoliConsegna) {
    if (turno > stato.turno) continue;
    const v = turno === stato.turno ? null : registrate.get(turno);
    const livello = v ? v.pos?.T : stato.famiglie[stato.giocatore].T;
    if (livello === undefined) continue; // game saved before the history had the title
    righe.push({
      turno,
      livello,
      valoreConsegna: livello === 0 ? 0 : (v ? v.valT[livello] : d.valT[livello]),
      valoreOra: livello === 0 ? 0 : d.valT[livello],
    });
  }
  return righe;
}

/** The four revelations together. */
export function rivelazioni(stato) {
  return { nascoste: nascoste(stato), mappa: mappaFinale(stato), avanguardie: avanguardie(stato), titoli: titoli(stato) };
}
