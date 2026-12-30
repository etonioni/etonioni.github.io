import { Modal } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { tx, n1 } from '../../testi/index.js';

/** Dialog shown after a generational handover: what is passed on, what is lost. */
export default function Generazione({ esito, generazione, finita }) {
  const chiudi = usaPartita((s) => s.chiudiGenerazione);
  if (!esito) return null;
  const { prima, dopo, valoreTitolo } = esito;
  return (
    <Modal
      open
      passiveModal
      preventCloseOnClickOutside // the second click of a double click must not close it
      modalHeading={tx.generazione.titolo}
      closeButtonLabel={tx.chiudi}
      modalLabel={tx.generazione.testo(generazione, finita)}
      onRequestClose={chiudi}
    >
      <h3 className="posta-sottotitolo">{tx.generazione.trasmesso}</h3>
      <table className="posta-tabella">
        <thead>
          <tr>
            {tx.generazione.colonne.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {['E', 'K', 'S'].map((cap) => (
            <tr key={cap}>
              <th scope="row">{tx.capitali[cap]}</th>
              <td>{n1(prima[cap])}</td>
              <td>{n1(dopo[cap])}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">{tx.partita.titolo}</th>
            <td>{tx.titoli[prima.T]}</td>
            <td>{tx.titoli[dopo.T]}</td>
          </tr>
          {valoreTitolo && (
            <tr>
              <th scope="row">{tx.generazione.valoreTitolo}</th>
              <td>{valoreTitolo.prima === null ? '\u2013' : n1(valoreTitolo.prima)}</td>
              <td>{n1(valoreTitolo.dopo)}</td>
            </tr>
          )}
        </tbody>
      </table>
      <p className="posta-aiuto">
        <button type="button" className="posta-link" onClick={chiudi}>
          {tx.generazione.continua}
        </button>
      </p>
    </Modal>
  );
}
