import { beforeEach, describe, expect, test } from 'vitest';
import { usaPartita } from './partita.js';
import { creaSocieta } from '../engine/init.js';
import { creaSalvataggio, importa, valida, VERSIONE, esporta } from './salvataggio.js';
import { tempoDisponibile } from '../engine/pratiche.js';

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
        stato().concludiTurno();
        if (stato().generazione) stato().chiudiGenerazione();
        expect(stato().errore).toBeNull();
      }
      expect(stato().partita.turno).toBe(30);
      expect(stato().schermata).toBe('fine');
    }
  });

  test('a handover is reported at turns 10, 20 and 30', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'x' });
    const turni = [];
    for (let t = 0; t < 30; t++) {
      stato().concludiTurno();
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
    for (let i = 0; i < 7; i++) stato().concludiTurno();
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
    for (let i = 0; i < 3; i++) stato().concludiTurno();
    const testo = stato().esporta();
    const prima = stato().partita;
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'altro' });
    expect(stato().importa(testo)).toBe(true);
    expect(stato().partita).toEqual(prima);
  });

  test('an invalid file gives an error and leaves the game alone', () => {
    stato().nuovaPartita({ origine: 'operai', posta: 'ascesa', codice: 'x' });
    stato().concludiTurno();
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
    stato().concludiTurno();
    expect(stato().partita.turno).toBe(1);
  });
});

describe('save file', () => {
  const buono = () => creaSalvataggio({ stato: creaSocieta({ seme: 'k' }), posta: 'ascesa', cronaca: [] });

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
  ])('a damaged file is refused: %s', (_, guasta) => {
    const d = JSON.parse(esporta(buono()));
    guasta(d);
    expect(() => importa(JSON.stringify(d))).toThrow();
  });
});
