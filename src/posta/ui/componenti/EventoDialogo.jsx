// Dialog of the event of the turn. The requirements and the effects of the
// responses are not shown: the player chooses by what the response says.
import { Button, Modal } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { tx } from '../../testi/index.js';

export default function EventoDialogo({ evento }) {
  const { eventoAperto, rispondiEvento, chiudiEvento } = usaPartita();
  if (!evento) return null;
  const testi = tx.eventi[evento.id];
  return (
    <Modal
      open={eventoAperto}
      passiveModal
      preventCloseOnClickOutside // the second click of a double click must not close it
      modalLabel={tx.evento.titolo}
      closeButtonLabel={tx.chiudi}
      modalHeading={testi.titolo}
      onRequestClose={chiudiEvento}
      size="sm"
    >
      <p className="prose">{testi.testo}</p>
      <p className="posta-aiuto">{tx.evento.istruzione}</p>
      <ul className="posta-risposte">
        {testi.risposte.map(({ testo }, i) => (
          <li key={testo}>
            <Button kind="tertiary" size="lg" className="posta-risposta" onClick={() => rispondiEvento(i)}>
              {testo}
            </Button>
          </li>
        ))}
      </ul>
      <p className="posta-aiuto">
        <button type="button" className="posta-link" onClick={chiudiEvento}>
          {tx.evento.dopo}
        </button>
      </p>
    </Modal>
  );
}
