// Fixed bar: time left, certain effects of the chosen actions, confirm / undo.
import { useRef, useState } from 'react';
import { Button, Modal } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { tx, segno } from '../../testi/index.js';

// A second click this soon after the first is a double click, not a choice.
const PAUSA_DOPPIO_CLIC = 700; // ms

export default function BarraTurno({ anteprima, tempo, speso, vuota, evento }) {
  const { concludiTurno, annulla, errore, bozza } = usaPartita();
  const [conferma, setConferma] = useState(false); // ending the turn without spending time
  const pulsante = useRef(null);
  const ultimoClic = useRef(-Infinity);
  const doppio = () => {
    const ora = performance.now();
    const troppoPresto = ora - ultimoClic.current < PAUSA_DOPPIO_CLIC;
    if (!troppoPresto) ultimoClic.current = ora;
    return troppoPresto;
  };
  const concludi = () => {
    if (doppio()) return;
    // An event still open comes first: the store asks to answer it.
    if (speso === 0 && !(evento && bozza.eventoRisposta === null)) setConferma(true);
    else concludiTurno();
  };
  const chiudiConferma = () => {
    setConferma(false);
    pulsante.current?.focus();
  };
  const concludiComunque = () => {
    if (doppio()) return;
    chiudiConferma();
    concludiTurno();
  };
  const effetti = ['E', 'K', 'S'].filter((c) => Math.abs(anteprima[c]) >= 0.05);
  return (
    <div className="posta-barra-turno" role="region" aria-label={tx.partita.tempo}>
      <p className="posta-tempo">
        <strong>{tx.partita.tempoRimasto(tempo - speso, tempo)}</strong>
      </p>
      <p className="posta-anteprima">
        {tx.partita.anteprima}:{' '}
        {effetti.length === 0 && anteprima.inv < 0.05
          ? tx.partita.anteprimaVuota
          : [
              ...effetti.map((c) => `${tx.capitaliBrevi[c]} ${segno(anteprima[c])}`),
              ...(anteprima.inv >= 0.05 ? [`${tx.partita.anteprimaFigli} ${segno(anteprima.inv)}`] : []),
            ].join(' \u00b7 ')}
      </p>
      {errore && <p role="alert">{tx.salvataggio.errori[errore] ?? errore}</p>}
      <div className="posta-azioni">
        <Button kind="secondary" size="md" disabled={vuota} onClick={annulla}>
          {tx.partita.annulla}
        </Button>
        <Button ref={pulsante} kind="primary" size="md" onClick={concludi}>
          {tx.partita.concludi}
        </Button>
      </div>
      {conferma && (
        <Modal
          open
          size="sm"
          modalHeading={tx.partita.turnoVuoto.titolo}
          primaryButtonText={tx.partita.turnoVuoto.conferma}
          secondaryButtonText={tx.partita.turnoVuoto.torna}
          closeButtonLabel={tx.chiudi}
          selectorPrimaryFocus=".cds--modal-footer .cds--btn--secondary"
          onRequestSubmit={concludiComunque}
          onRequestClose={chiudiConferma}
        >
          <p>{tx.partita.turnoVuoto.testo(tempo)}</p>
        </Modal>
      )}
    </div>
  );
}
