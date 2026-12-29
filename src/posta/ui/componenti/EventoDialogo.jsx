// Dialog of the event of the turn. The requirements and the effects of the
// responses are not shown: the player chooses by what the response says.
import { Button, Modal } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { it } from '../../testi/it.js';

export default function EventoDialogo({ evento }) {
  const { eventoAperto, rispondiEvento, chiudiEvento } = usaPartita();
  if (!evento) return null;
  return (
    <Modal
      open={eventoAperto}
      passiveModal
      modalLabel={it.evento.titolo}
      closeButtonLabel={it.chiudi}
      modalHeading={evento.titolo}
      onRequestClose={chiudiEvento}
      size="sm"
    >
      <p className="prose">{evento.testo}</p>
      <p className="posta-aiuto">{it.evento.istruzione}</p>
      <ul className="posta-risposte">
        {evento.risposte.map((testo, i) => (
          <li key={testo}>
            <Button kind="tertiary" size="lg" className="posta-risposta" onClick={() => rispondiEvento(i)}>
              {testo}
            </Button>
          </li>
        ))}
      </ul>
      <p className="posta-aiuto">
        <button type="button" className="posta-link" onClick={chiudiEvento}>
          {it.evento.dopo}
        </button>
      </p>
    </Modal>
  );
}
