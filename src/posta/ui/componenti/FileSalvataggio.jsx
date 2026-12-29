// Export and import of the game as a JSON file.
import { useRef } from 'react';
import { Button } from '@carbon/react';
import { Download, Upload } from '@carbon/icons-react';
import { usaPartita } from '../../store/partita.js';
import { tx } from '../../testi/index.js';

export function EsportaPartita() {
  const partita = usaPartita((s) => s.partita);
  if (!partita) return null;
  const scarica = () => {
    const testo = usaPartita.getState().esporta();
    const url = URL.createObjectURL(new Blob([testo], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `posta-${partita.seme}-turno${partita.turno}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <Button kind="tertiary" size="md" renderIcon={Download} onClick={scarica}>
      {tx.partita.esporta}
    </Button>
  );
}

export function ImportaPartita() {
  const campo = useRef(null);
  const leggi = async (evento) => {
    const file = evento.target.files?.[0];
    evento.target.value = '';
    if (!file) return;
    usaPartita.getState().importa(await file.text());
  };
  return (
    <>
      <input ref={campo} type="file" accept="application/json,.json" hidden onChange={leggi} aria-label={tx.salvataggio.scelta} />
      <Button kind="tertiary" size="md" renderIcon={Upload} onClick={() => campo.current?.click()}>
        {tx.inizio.importa}
      </Button>
    </>
  );
}
