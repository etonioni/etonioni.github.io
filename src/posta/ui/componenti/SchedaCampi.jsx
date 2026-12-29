import { descriviPesi, it, n1, percentuale } from '../../testi/it.js';

/** The four fields side by side, with the player's estimated place in each. */
export default function SchedaCampi({ vista }) {
  return (
    <div className="posta-scheda">
      <p className="posta-aiuto">{it.campi_scheda.intro}</p>
      <div className="posta-scorrevole" role="region" aria-label={it.campi_scheda.tabella} tabIndex={0}>
        <table className="posta-tabella posta-tabella-campi">
        <caption className="visually-hidden">{it.campi_scheda.tabella}</caption>
        <thead>
          <tr>
            <th scope="col">{it.partita.campo}</th>
            <th scope="col">{it.campi_scheda.conta}</th>
            <th scope="col">{it.campi_scheda.reddito}</th>
            <th scope="col">{it.campi_scheda.famiglie}</th>
            <th scope="col">{it.campi_scheda.stima}</th>
          </tr>
        </thead>
        <tbody>
          {vista.campi.map((c) => (
            <tr key={c.id} className={c.attuale ? 'posta-riga-attuale' : undefined}>
              <th scope="row">
                {it.campi[c.id]}
                {c.attuale && <span className="posta-aiuto">{it.campi_scheda.qui}</span>}
              </th>
              <td>{descriviPesi(c.pesi)}</td>
              <td>
                {c.reddito.min}&ndash;{c.reddito.max}
              </td>
              <td>{c.famiglie}</td>
              <td>
                {c.attuale
                  ? `${it.campi_scheda.rango} ${percentuale(c.rangoStimato)}, ${n1(c.redditoStimato)}`
                  : `${it.campi_scheda.rango} ${percentuale(c.rangoStimato)}, ${n1(c.redditoStimato)}${c.attesa > 0 ? ` (${it.partita.campoAttesa(c.attesa)})` : ''}`}
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
}
