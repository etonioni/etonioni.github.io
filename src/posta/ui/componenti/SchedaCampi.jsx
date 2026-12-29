import { descriviPesi, tx, n1, percentuale } from '../../testi/index.js';

/** The four fields side by side, with the player's estimated place in each. */
export default function SchedaCampi({ vista }) {
  return (
    <div className="posta-scheda">
      <p className="posta-aiuto">{tx.campi_scheda.intro}</p>
      <div className="posta-scorrevole" role="region" aria-label={tx.campi_scheda.tabella} tabIndex={0}>
        <table className="posta-tabella posta-tabella-campi">
        <caption className="visually-hidden">{tx.campi_scheda.tabella}</caption>
        <thead>
          <tr>
            <th scope="col">{tx.partita.campo}</th>
            <th scope="col">{tx.campi_scheda.conta}</th>
            <th scope="col">{tx.campi_scheda.reddito}</th>
            <th scope="col">{tx.campi_scheda.famiglie}</th>
            <th scope="col">{tx.campi_scheda.stima}</th>
          </tr>
        </thead>
        <tbody>
          {vista.campi.map((c) => (
            <tr key={c.id} className={c.attuale ? 'posta-riga-attuale' : undefined}>
              <th scope="row">
                {tx.campi[c.id]}
                {c.attuale && <span className="posta-aiuto">{tx.campi_scheda.qui}</span>}
              </th>
              <td>{descriviPesi(c.pesi)}</td>
              <td>
                {c.reddito.min}&ndash;{c.reddito.max}
              </td>
              <td>{c.famiglie}</td>
              <td>
                {c.attuale
                  ? `${tx.campi_scheda.rango} ${percentuale(c.rangoStimato)}, ${n1(c.redditoStimato)}`
                  : `${tx.campi_scheda.rango} ${percentuale(c.rangoStimato)}, ${n1(c.redditoStimato)}${c.attesa > 0 ? ` (${tx.partita.campoAttesa(c.attesa)})` : ''}`}
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
}
