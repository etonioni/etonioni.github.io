import { Modal } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { it, n1 } from '../../testi/it.js';

/** Dialog shown after a generational handover: what is passed on, what is lost. */
export default function Generazione({ esito, generazione }) {
  const chiudi = usaPartita((s) => s.chiudiGenerazione);
  if (!esito) return null;
  const { prima, dopo } = esito;
  return (
    <Modal
      open
      passiveModal
      modalHeading={it.generazione.titolo}
      closeButtonLabel={it.chiudi}
      modalLabel={it.generazione.testo(generazione)}
      onRequestClose={chiudi}
    >
      <h3 className="posta-sottotitolo">{it.generazione.trasmesso}</h3>
      <table className="posta-tabella">
        <thead>
          <tr>
            {it.generazione.colonne.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {['E', 'K', 'S'].map((cap) => (
            <tr key={cap}>
              <th scope="row">{it.capitali[cap]}</th>
              <td>{n1(prima[cap])}</td>
              <td>{n1(dopo[cap])}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">{it.partita.titolo}</th>
            <td>{it.titoli[prima.T]}</td>
            <td>{it.titoli[dopo.T]}</td>
          </tr>
        </tbody>
      </table>
      <p className="posta-aiuto">
        <button type="button" className="posta-link" onClick={chiudi}>
          {it.generazione.continua}
        </button>
      </p>
    </Modal>
  );
}
