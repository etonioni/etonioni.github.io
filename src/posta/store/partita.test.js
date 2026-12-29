import { beforeEach, describe, expect, test, vi } from 'vitest';
import { CONFIG as C } from '../engine/config.js';
import { usaPartita } from './partita.js';
import { creaSocieta } from '../engine/init.js';
import { creaSalvataggio, importa, valida, VERSIONE, esporta, leggiStorico } from './salvataggio.js';
import { tempoDisponibile } from '../engine/pratiche.js';
import { eventoDelTurno } from '../engine/eventi.js';

function archivioFinto() {
  const dati = new Map();
  return {
    getItem: (k) => (dati.has(k) ? dati.get(k) : null),
    setItem: (k, v) => dati.set(k, String(v)),
    removeItem: (k) => dati.delete(k),
    dati,
  };
}

const stato = () => usaPartita.getState();

/** Ends the turn like a player: answers the event of the turn, if there is one. */
function concludi() {
  if (eventoDelTurno(stato().partita)) stato().rispondiEvento(0);
  stato().concludiTurno();
}

beforeEach(() => {
  globalThis.localStorage = archivioFinto();
  usaPartita.setState({ schermata: 'inizio', partita: null, cronaca: [], generazione: null, errore: null });
  stato().inizializza();
});

describe('a game from the interface logic', () => {
  test('30 turns from the start to the end screen, for every origin', () => {
    for (const origine of ['operai', 'impiegati', 'commercianti', 'insegnanti', 'imprenditori']) {
      stato().nuovaPartita({ origine, posta: 'ascesa', codice: 'abc' });
      expect(stato().schermata).toBe('partita');
      for (let t = 0; t < 30; t++) {
        const f = stato().partita.famiglie[stato().partita.giocatore];
        const tempo = tempoDisponibile(f.E);
        for (let i = 0; i < tempo; i++) stato().cambiaAzione(['lavoro', 'cultura', 'relazioni', 'figli'][i % 4], 1);
        concludi();
        if (stato().generazione) stato().chiudiGenerazione();
        expect(stato().errore).toBeNull();
      }
      expect(stato().partita.turno).toBe(30);
      expect(stato().schermata).toBe('fine');
    }
  }, 30000); // five full games: slow when the other test files run alongside

  test('a handover is reported at turns 10, 20 and 30', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'x' });
    const turni = [];
    for (let t = 0; t < 30; t++) {
      concludi();
      if (stato().generazione) {
        turni.push(stato().partita.turno);
        stato().chiudiGenerazione();
      }
    }
    expect(turni).toEqual([10, 20, 30]);
  });

  test('time cannot be over-assigned', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'x' });
    for (let i = 0; i < 20; i++) stato().cambiaAzione('lavoro', 1);
    expect(stato().bozza.azioni.lavoro).toBe(4);
    stato().annulla();
    expect(stato().bozza.azioni.lavoro).toBe(0);
    stato().cambiaAzione('lavoro', -1);
    expect(stato().bozza.azioni.lavoro).toBe(0);
  });

  test('the same society code gives the same society', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: ' ab12 ' });
    const a = stato().partita;
    stato().nuovaPartita({ origine: 'operai', posta: 'patrimonio', codice: 'AB12' });
    expect(stato().partita).toEqual(a);
  });
});

describe('saving', () => {
  test('reloading continues from the same turn', () => {
    stato().nuovaPartita({ origine: 'impiegati', posta: 'radicamento', codice: 'r' });
    for (let i = 0; i < 7; i++) concludi();
    const prima = stato().partita;
    usaPartita.setState({ partita: null, schermata: 'inizio' });
    stato().inizializza();
    expect(stato().salvata).toBe(true);
    stato().riprendi();
    expect(stato().partita).toEqual(prima);
    expect(stato().partita.turno).toBe(7);
    expect(stato().posta).toBe('radicamento');
  });

  test('export then import gives back the same game', () => {
    stato().nuovaPartita({ origine: 'insegnanti', posta: 'consacrazione', codice: 'e' });
    for (let i = 0; i < 3; i++) concludi();
    const testo = stato().esporta();
    const prima = stato().partita;
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'altro' });
    expect(stato().importa(testo)).toBe(true);
    expect(stato().partita).toEqual(prima);
  });

  test('an invalid file gives an error and leaves the game alone', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'x' });
    concludi();
    const prima = JSON.stringify(stato().partita);
    for (const brutto of ['non json', '{}', '{"versione":1}', '[]', 'null', '{"versione":99}']) {
      expect(stato().importa(brutto)).toBe(false);
      expect(stato().errore).toBeTruthy();
      expect(JSON.stringify(stato().partita)).toBe(prima);
    }
  });

  test('works, with a warning, when localStorage is not available', () => {
    delete globalThis.localStorage;
    stato().inizializza();
    expect(stato().conservata).toBe(false);
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'x' });
    concludi();
    expect(stato().partita.turno).toBe(1);
  });
});

describe('save file', () => {
  const buono = () => creaSalvataggio({ stato: creaSocieta({ seme: 'k' }), posta: 'ascesa', cronaca: [] });

  test('a save with a gap in the history is accepted (old games)', () => {
    const d = JSON.parse(esporta(buono()));
    d.stato.storia = [null, null];
    expect(() => importa(JSON.stringify(d))).not.toThrow();
  });

  test('a good save is accepted and carries a version', () => {
    expect(buono().versione).toBe(VERSIONE);
    expect(() => valida(buono())).not.toThrow();
  });

  test.each([
    ['wrong number of families', (d) => d.stato.famiglie.pop()],
    ['capital out of range', (d) => (d.stato.famiglie[3].E = 140)],
    ['capital not a number', (d) => (d.stato.famiglie[3].K = 'molto')],
    ['unknown stake', (d) => (d.posta = 'gloria')],
    ['turn out of range', (d) => (d.stato.turno = 31)],
    ['bad practice index', (d) => (d.stato.famiglie[0].stile[2] = 9)],
    ['no chronicle', (d) => delete d.cronaca],
    ['history entry without arrays', (d) => (d.stato.storia[0] = {})],
    ['history entry with a bad position', (d) => (d.stato.storia[0] = { a: Array(36).fill(0), D: Array(36).fill(0), valT: Array(5).fill(0), pos: { x: 'a', V: 1, r: 1 } })],
    ['too long a history', (d) => (d.stato.storia = Array(40).fill(null))],
  ])('a damaged file is refused: %s', (_, guasta) => {
    const d = JSON.parse(esporta(buono()));
    guasta(d);
    expect(() => importa(JSON.stringify(d))).toThrow();
  });
});

describe('second game and old saves', () => {
  test('the second game on the device is an "esperto" game', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'p1' });
    expect(stato().partita.esperto).toBe(false);
    for (let t = 0; t < 30; t++) {
      concludi();
      if (stato().generazione) stato().chiudiGenerazione();
    }
    expect(leggiStorico(globalThis.localStorage).concluse).toBe(1);
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'p2' });
    expect(stato().partita.esperto).toBe(true);
  });

  test('a save of version 1 is migrated', () => {
    const nuovo = JSON.parse(esporta(creaSalvataggio({ stato: creaSocieta({ seme: 'v1' }), posta: 'ascesa', cronaca: [] })));
    const vecchio = { ...nuovo, versione: 1, stato: { ...nuovo.stato } };
    for (const k of ['esperto', 'lucidita', 'rivelate', 'storia']) delete vecchio.stato[k];
    const dati = importa(JSON.stringify(vecchio));
    expect(dati.versione).toBe(VERSIONE);
    expect(dati.stato).toMatchObject({ esperto: false, lucidita: 0, rivelate: [], storia: [] });
    expect(stato().importa(JSON.stringify(vecchio))).toBe(true);
    concludi();
    expect(stato().partita.turno).toBe(1);
  });

  test('Socioanalisi from the interface logic reveals and costs time', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'sa' });
    stato().scegliSocioanalisi(0);
    expect(stato().bozza.socioanalisi).toBe(0);
    for (let i = 0; i < 6; i++) stato().cambiaAzione('lavoro', 1);
    expect(stato().bozza.azioni.lavoro).toBe(2);
    concludi();
    expect(stato().partita.lucidita).toBe(1);
    expect(stato().bozza.socioanalisi).toBeNull();
  });
});

describe('events and reconversions in the interface logic', () => {
  /** Plays on until the turn has an event, without answering it. */
  function finoAEvento() {
    stato().nuovaPartita({ origine: 'impiegati', posta: 'ascesa', codice: 'evento-1' });
    for (let t = 0; t < 29 && !eventoDelTurno(stato().partita); t++) concludi();
    expect(eventoDelTurno(stato().partita)).not.toBeNull();
  }

  test('the turn cannot end before the event is answered', () => {
    finoAEvento();
    const turno = stato().partita.turno;
    stato().concludiTurno();
    expect(stato().errore).toBe('evento-da-risolvere');
    expect(stato().partita.turno).toBe(turno);
    stato().rispondiEvento(0);
    stato().concludiTurno();
    expect(stato().errore).toBeNull();
    expect(stato().partita.turno).toBe(turno + 1);
    expect(stato().partita.eventi.at(-1).turno).toBe(turno + 1);
  });

  test('the dialog of the event opens again on each new turn and closes when answered', () => {
    finoAEvento();
    expect(stato().eventoAperto).toBe(true);
    stato().chiudiEvento();
    expect(stato().eventoAperto).toBe(false);
    stato().apriEvento();
    stato().rispondiEvento(1);
    expect(stato().eventoAperto).toBe(false);
    expect(stato().bozza.eventoRisposta).toBe(1);
    stato().concludiTurno();
    expect(stato().eventoAperto).toBe(true);
    expect(stato().bozza.eventoRisposta).toBeNull();
  });

  test('undoing the choices keeps the answer to the event', () => {
    finoAEvento();
    stato().rispondiEvento(0);
    stato().alternaRiconversione('consulenze');
    stato().annulla();
    expect(stato().bozza.riconversioni).toEqual([]);
    expect(stato().bozza.eventoRisposta).toBe(0);
  });

  test('a reconversion is toggled within time and capital', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'riconv' });
    stato().alternaRiconversione('scuole');
    expect(stato().bozza.riconversioni).toEqual(['scuole']);
    stato().alternaRiconversione('scuole');
    expect(stato().bozza.riconversioni).toEqual([]);
    // E 15: two reconversions of 6 E fit, a third does not
    stato().alternaRiconversione('scuole');
    stato().alternaRiconversione('ospitalita');
    stato().alternaRiconversione('corsi');
    expect(stato().bozza.riconversioni).toEqual(['scuole', 'ospitalita']);
  });

  test('a reconversion chosen in the draft reaches the engine', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'riconv2' });
    const prima = stato().partita.famiglie[stato().partita.giocatore].inv;
    stato().alternaRiconversione('scuole');
    concludi();
    expect(stato().partita.famiglie[stato().partita.giocatore].inv - prima).toBeCloseTo(16);
  });
});

describe('save with delayed effects and events', () => {
  test('a game with both survives export and import unchanged', () => {
    stato().nuovaPartita({ origine: 'impiegati', posta: 'ascesa', codice: 'salva3' });
    stato().alternaRiconversione('corsi');
    stato().alternaRiconversione('raccomandazione');
    concludi();
    for (let t = 0; t < 8; t++) concludi();
    const partita = stato().partita;
    expect(partita.eventi.length).toBeGreaterThan(0);
    const letto = importa(stato().esporta());
    expect(letto.stato).toEqual(partita);
  });

  test('a version 2 save is brought to version 3', () => {
    const s = creaSocieta({ seme: 'v2', origine: 'operai' });
    const { ritardi, eventi, ...vecchio } = s; // eslint-disable-line no-unused-vars
    const dati = { versione: 2, posta: 'ascesa', stato: { ...vecchio, esperto: false, lucidita: 0, rivelate: [], storia: [] }, cronaca: [] };
    const letto = importa(JSON.stringify(dati));
    expect(letto.versione).toBe(3);
    expect(letto.stato.ritardi).toEqual([]);
    expect(letto.stato.eventi).toEqual([]);
  });

  test.each([
    ['an event that does not exist', (d) => (d.stato.eventi = [{ id: 'inventato', turno: 3 }])],
    ['a delayed effect without a turn', (d) => (d.stato.ritardi = [{ E: 3 }])],
    ['a delayed effect that is not a number', (d) => (d.stato.ritardi = [{ scade: 3, E: 'molto' }])],
    ['a recommendation without turns left', (d) => (d.stato.famiglie[0].bonusQ = { v: 8, restanti: 0 })],
    ['too many delayed effects', (d) => (d.stato.ritardi = Array(50).fill({ scade: 3, E: 1 }))],
  ])('a save with %s is refused', (_, rovina) => {
    const d = JSON.parse(esporta(creaSalvataggio({ stato: creaSocieta({ seme: 'x', origine: 'operai' }), posta: 'ascesa', cronaca: [] })));
    rovina(d);
    expect(() => importa(JSON.stringify(d))).toThrow('file-non-valido');
  });
});

describe('final balance in the store', () => {
  const finita = (codice = 'FINE01') => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice });
    for (let t = 0; t < C.turni; t++) {
      concludi();
      if (stato().generazione) stato().chiudiGenerazione();
    }
    expect(stato().schermata).toBe('fine');
  };

  test('the balance is worked out once, with progress, and kept for the comparison', async () => {
    finita();
    const passi = [];
    const smetti = usaPartita.subscribe((s) => s.bilancio && passi.push(`${s.bilancio.stato}${s.bilancio.fatte ?? ''}`));
    stato().calcolaBilancio();
    expect(stato().bilancio.stato).toBe('calcolo');
    await vi.waitFor(() => expect(stato().bilancio.stato).toBe('pronto'), { timeout: 60000 });
    smetti();
    const { valutazione, rivelazioni } = stato().bilancio;
    expect(valutazione.controllo.n).toBe(C.bilancio.controlli);
    expect(valutazione.posta.id).toBe('ascesa');
    expect(Object.keys(rivelazioni).sort()).toEqual(['avanguardie', 'mappa', 'nascoste', 'titoli']);
    expect(passi.some((p) => p.startsWith('calcolo') && p !== 'calcolo0')).toBe(true);
    expect(stato().esiti).toHaveLength(1);
    expect(stato().esiti[0]).toMatchObject({ seme: 'FINE01', origine: 'operai', posta: 'ascesa' });
  }, 70000);

  test('a second request while the first is running does nothing; cancelling clears it', () => {
    finita();
    stato().calcolaBilancio();
    const prima = stato().bilancio;
    stato().calcolaBilancio();
    expect(stato().bilancio).toBe(prima);
    stato().annullaBilancio();
    expect(stato().bilancio).toBeNull();
  });

  test('starting a new game cancels the balance of the old one', () => {
    finita();
    stato().calcolaBilancio();
    stato().nuovaPartita({ origine: 'impiegati', posta: 'patrimonio' });
    expect(stato().bilancio).toBeNull();
  });

  test('replaying from another origin keeps the society code and the stake', () => {
    finita();
    stato().rigioca('imprenditori');
    const s = stato();
    expect(s.partita.seme).toBe('FINE01');
    expect(s.partita.famiglie[s.partita.giocatore].origine).toBe('imprenditori');
    expect(s.posta).toBe('ascesa');
    expect(s.partita.turno).toBe(0);
    expect(s.schermata).toBe('partita');
  });

  test('an unknown origin is ignored', () => {
    finita();
    stato().rigioca('inventata');
    expect(stato().schermata).toBe('fine');
  });
});
