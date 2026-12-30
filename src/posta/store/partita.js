// State of the application: screens, the game in progress and the draft of the
// choices of the turn. The rules live in engine/: this file only connects them
// to the interface and to the save.
import { create } from 'zustand';
import { creaSocieta } from '../engine/init.js';
import { risolviTurno } from '../engine/turno.js';
import { praticaDaToken } from '../engine/vista.js';
import { CONFIG as C, NOMI_AZIONI } from '../engine/config.js';
import { costoScelte } from '../engine/turno.js';
import { tempoDisponibile } from '../engine/pratiche.js';
import { costoCapitali } from '../engine/riconversioni.js';
import { eventoDelTurno } from '../engine/eventi.js';
import { ORIGINI } from '../data/origini.js';
import { riassuntoEsito, valutaPartita } from '../engine/bilancio.js';
import { rivelazioni } from '../engine/rivelazioni.js';
import { avviaControllo, leggiCache, scriviCache } from './controllo.js';
import { POSTE } from '../data/poste.js';
import {
  cancella,
  creaArchivio,
  creaSalvataggio,
  esporta,
  importa,
  leggi,
  leggiEsiti,
  leggiStorico,
  registraConclusa,
  registraEsito,
  scrivi,
} from './salvataggio.js';

let archivio = null;
let fermaControllo = null; // cancels the control games in progress
let fermaAttesa = null; // the same games, played at the start to know the goal of the ascent
let chiaveAttesa = null; // society and origin they refer to

export const bozzaVuota = () => ({
  azioni: Object.fromEntries(NOMI_AZIONI.map((n) => [n, 0])),
  praticaToken: null,
  campo: null,
  socioanalisi: null, // area index
  riconversioni: [], // names, once each
  eventoRisposta: null, // index of the response to the event of the turn
});

/** Draft of the turn -> choices understood by the engine. */
export function scelteDaBozza(stato, bozza) {
  const scelte = { azioni: { ...bozza.azioni } };
  if (bozza.praticaToken) {
    const i = praticaDaToken(stato, bozza.praticaToken);
    if (i >= 0) scelte.cambiaPratica = { ambito: Math.floor(i / C.tipiPerAmbito), tipo: i % C.tipiPerAmbito };
  }
  if (bozza.campo !== null) scelte.cambiaCampo = bozza.campo;
  if (bozza.socioanalisi !== null) scelte.socioanalisi = bozza.socioanalisi;
  if (bozza.riconversioni.length > 0) scelte.riconversioni = [...bozza.riconversioni];
  if (bozza.eventoRisposta !== null) scelte.eventoRisposta = bozza.eventoRisposta;
  return scelte;
}

/** Random society code, such as 'K3F9QZ'. */
export function nuovoCodice() {
  const c = globalThis.crypto;
  const n = c?.getRandomValues ? c.getRandomValues(new Uint32Array(2)) : [Math.random() * 2 ** 32, Math.random() * 2 ** 32];
  return (Number(n[0]).toString(36) + Number(n[1]).toString(36)).slice(0, 6).toUpperCase().padEnd(6, '0');
}

const SCHERMATE_CON_PARTITA = ['partita', 'fine'];
const SCHERMATE_DI_SERVIZIO = ['glossario', 'informazioni'];

export const usaPartita = create((set, get) => {
  const salva = () => {
    const { partita, posta, cronaca } = get();
    if (!partita) return;
    const ok = scrivi(archivio, creaSalvataggio({ stato: partita, posta, cronaca }));
    set({ conservata: ok });
  };

  /**
   * The goal of the ascent depends on the control games: they run in the background
   * as soon as society and origin are known, and the final balance finds them done.
   */
  const preparaObiettivo = ({ seme, origine, variante = 0 }) => {
    const chiave = `${seme}|${origine}|${variante}`;
    if (chiaveAttesa === chiave && (fermaAttesa || get().ranghiAttesi)) return; // running or done
    fermaAttesa?.();
    fermaAttesa = null;
    chiaveAttesa = chiave;
    const parametri = { seme, origine, variante, n: C.bilancio.controlli };
    const inCache = leggiCache(archivio, parametri);
    set({ ranghiAttesi: inCache });
    if (inCache) return;
    const { promessa, annulla } = avviaControllo(parametri, () => {});
    fermaAttesa = annulla;
    promessa
      .then((ranghi) => {
        if (fermaAttesa !== annulla) return; // another society or origin meanwhile
        fermaAttesa = null;
        scriviCache(archivio, parametri, ranghi);
        set({ ranghiAttesi: ranghi });
      })
      .catch(() => {
        if (fermaAttesa === annulla) fermaAttesa = null; // the balance will try again
      });
  };
  const preparaPartita = () => {
    const { partita, posta } = get();
    if (posta === 'ascesa' && partita.turno < C.turni) preparaObiettivo(partita);
  };

  return {
    schermata: 'inizio',
    ritorno: null, // screen to go back to from glossary / information
    partita: null,
    posta: null,
    bozza: bozzaVuota(),
    cronaca: [],
    generazione: null, // outcome of a handover waiting to be shown
    bilancio: null, // final balance: {stato: 'calcolo'|'pronto'|'errore', ...}
    ranghiAttesi: null, // control games of the origin chosen, for the goal of the ascent
    esiti: [], // balances of the games finished on this device
    errore: null,
    eventoAperto: true, // dialog of the event of the turn
    conservata: true, // false: the game cannot be saved on this device
    salvata: false, // a saved game exists

    inizializza() {
      archivio = creaArchivio();
      set({ conservata: archivio !== null, salvata: leggi(archivio) !== null, esiti: leggiEsiti(archivio) });
    },

    vaiA: (schermata) => {
      if (schermata !== 'fine') get().annullaBilancio();
      // Glossary and information remember where to go back to.
      const da = get().schermata;
      set({ schermata, errore: null, ...(SCHERMATE_DI_SERVIZIO.includes(schermata) && !SCHERMATE_DI_SERVIZIO.includes(da) ? { ritorno: da } : {}) });
    },

    /** Choice screen: works out the goal of the ascent for the origin being looked at. */
    prevediObiettivo: (scelta) => preparaObiettivo(scelta),

    indietro: () => set({ schermata: get().ritorno ?? 'inizio', errore: null }),

    nuovaPartita({ origine, posta, codice }) {
      if (!ORIGINI.some((o) => o.id === origine) || !POSTE.some((p) => p.id === posta)) return;
      get().annullaBilancio();
      const seme = (codice ?? '').trim().toUpperCase() || nuovoCodice();
      set({
        partita: creaSocieta({ seme, origine, esperto: leggiStorico(archivio).concluse >= 1 }),
        posta,
        bozza: bozzaVuota(),
        cronaca: [],
        generazione: null,
        bilancio: null,
        errore: null,
        eventoAperto: true,
        schermata: 'partita',
      });
      salva();
      set({ salvata: archivio !== null });
      preparaPartita();
    },

    riprendi() {
      get().annullaBilancio();
      const dati = leggi(archivio);
      if (!dati) {
        set({ errore: 'salvataggio-non-valido', salvata: false });
        return;
      }
      set({
        partita: dati.stato,
        posta: dati.posta,
        cronaca: dati.cronaca,
        bozza: bozzaVuota(),
        generazione: null,
        bilancio: null,
        errore: null,
        eventoAperto: true,
        schermata: dati.stato.turno >= C.turni ? 'fine' : 'partita',
      });
      preparaPartita();
    },

    /** Imports a file. On error the game in progress is left as it is. */
    importa(testo) {
      try {
        const dati = importa(testo);
        set({
          partita: dati.stato,
          posta: dati.posta,
          cronaca: dati.cronaca,
          bozza: bozzaVuota(),
          generazione: null,
          bilancio: null,
          errore: null,
          eventoAperto: true,
          schermata: dati.stato.turno >= C.turni ? 'fine' : 'partita',
        });
        salva();
        set({ salvata: archivio !== null });
        preparaPartita();
        return true;
      } catch (e) {
        set({ errore: e.message });
        return false;
      }
    },

    esporta() {
      const { partita, posta, cronaca } = get();
      return esporta(creaSalvataggio({ stato: partita, posta, cronaca }));
    },

    /** Adds `delta` (+1 / -1) to a base action, within the available time. */
    cambiaAzione(nome, delta) {
      const { partita, bozza } = get();
      const n = bozza.azioni[nome] + delta;
      if (n < 0) return;
      const prova = { ...bozza, azioni: { ...bozza.azioni, [nome]: n } };
      const f = partita.famiglie[partita.giocatore];
      if (costoScelte(partita, scelteDaBozza(partita, prova)) > tempoDisponibile(f.E)) return;
      set({ bozza: prova });
    },

    /** Chooses the practice to adopt this turn (null to give it up). */
    scegliPratica(token) {
      const { partita, bozza } = get();
      const prova = { ...bozza, praticaToken: token };
      const f = partita.famiglie[partita.giocatore];
      if (costoScelte(partita, scelteDaBozza(partita, prova)) > tempoDisponibile(f.E)) return;
      set({ bozza: prova });
    },

    scegliCampo(indice) {
      const { partita, bozza } = get();
      const prova = { ...bozza, campo: indice };
      const f = partita.famiglie[partita.giocatore];
      if (costoScelte(partita, scelteDaBozza(partita, prova)) > tempoDisponibile(f.E)) return;
      set({ bozza: prova });
    },

    scegliSocioanalisi(ambito) {
      const { partita, bozza } = get();
      const prova = { ...bozza, socioanalisi: ambito };
      const f = partita.famiglie[partita.giocatore];
      if (costoScelte(partita, scelteDaBozza(partita, prova)) > tempoDisponibile(f.E)) return;
      set({ bozza: prova });
    },

    /** Chooses or drops a reconversion for this turn. */
    alternaRiconversione(nome) {
      const { partita, bozza } = get();
      const ce = bozza.riconversioni.includes(nome)
        ? bozza.riconversioni.filter((n) => n !== nome)
        : [...bozza.riconversioni, nome];
      const prova = { ...bozza, riconversioni: ce };
      const f = partita.famiglie[partita.giocatore];
      if (costoScelte(partita, scelteDaBozza(partita, prova)) > tempoDisponibile(f.E)) return;
      const costo = costoCapitali(ce);
      if (costo.E > f.E || costo.K > f.K || costo.S > f.S) return;
      set({ bozza: prova });
    },

    rispondiEvento(indice) {
      set({ bozza: { ...get().bozza, eventoRisposta: indice }, eventoAperto: false, errore: null });
    },
    apriEvento: () => set({ eventoAperto: true }),
    chiudiEvento: () => set({ eventoAperto: false }),

    annulla: () => set({ bozza: { ...bozzaVuota(), eventoRisposta: get().bozza.eventoRisposta } }),

    concludiTurno() {
      const { partita, bozza } = get();
      if (partita.turno >= C.turni) return;
      if (eventoDelTurno(partita) && bozza.eventoRisposta === null) {
        set({ errore: 'evento-da-risolvere' });
        return;
      }
      try {
        const { stato, cronaca } = risolviTurno(partita, scelteDaBozza(partita, bozza));
        const passaggio = cronaca.find((c) => c.k === 'generazione') ?? null;
        set({ partita: stato, cronaca, bozza: bozzaVuota(), generazione: passaggio, errore: null, eventoAperto: true });
        if (stato.turno >= C.turni) registraConclusa(archivio);
        if (stato.turno >= C.turni && !passaggio) set({ schermata: 'fine' });
        salva();
        set({ salvata: archivio !== null });
      } catch (e) {
        set({ errore: e.message });
      }
    },

    /** Closes the handover dialog; after the last turn goes to the end screen. */
    chiudiGenerazione() {
      const { partita } = get();
      set({ generazione: null, schermata: partita.turno >= C.turni ? 'fine' : 'partita' });
    },

    /**
     * Computes the final balance: the control games run away from the interface,
     * with progress. The result is kept for the comparison between two games.
     */
    calcolaBilancio() {
      const { partita, posta, bilancio } = get();
      if (!partita || partita.turno < C.turni || bilancio?.stato === 'calcolo' || bilancio?.stato === 'pronto') return;
      const origine = partita.famiglie[partita.giocatore].origine;
      const parametri = { seme: partita.seme, origine, variante: partita.variante ?? 0, n: C.bilancio.controlli };
      const finito = (ranghi) => {
        if (get().partita !== partita) return; // another game was started meanwhile
        const valutazione = valutaPartita(partita, posta, ranghi);
        registraEsito(archivio, riassuntoEsito(partita, valutazione));
        set({
          bilancio: { stato: 'pronto', valutazione, rivelazioni: rivelazioni(partita) },
          esiti: leggiEsiti(archivio),
        });
      };
      const inCache = leggiCache(archivio, parametri);
      if (inCache) return finito(inCache);
      set({ bilancio: { stato: 'calcolo', fatte: 0, totale: parametri.n } });
      const { promessa, annulla } = avviaControllo(parametri, (fatte, totale) => {
        if (get().partita === partita) set({ bilancio: { stato: 'calcolo', fatte, totale } });
      });
      fermaControllo = annulla;
      promessa
        .then((ranghi) => {
          fermaControllo = null;
          scriviCache(archivio, parametri, ranghi);
          finito(ranghi);
        })
        .catch((e) => {
          fermaControllo = null;
          if (get().partita !== partita) return;
          set({ bilancio: { stato: 'errore', messaggio: String(e?.message ?? e) } });
        });
    },

    annullaBilancio() {
      fermaControllo?.();
      fermaControllo = null;
      if (get().bilancio?.stato !== 'pronto') set({ bilancio: null });
    },

    /** Plays the same society again, with the same stake, from another origin. */
    rigioca(origine) {
      const { partita, posta } = get();
      if (!partita || !ORIGINI.some((o) => o.id === origine)) return;
      get().nuovaPartita({ origine, posta, codice: partita.seme });
    },

    esci() {
      get().annullaBilancio();
      set({ schermata: 'inizio', errore: null });
    },

    dimentica() {
      cancella(archivio);
      set({ salvata: false });
    },

    haPartita: () => SCHERMATE_CON_PARTITA.includes(get().schermata) && get().partita !== null,
  };
});
