import { tx, n1, percentuale, segno } from '../../testi/index.js';
import DatiSocieta from './DatiSocieta.jsx';
import Traguardo from './Traguardo.jsx';

const CAPITALI = ['E', 'K', 'S'];

/** What was chosen at the start (origin, stake with its numbers, society code), capitals with the change of the last turn, title, field and rank in the field. */
export default function PannelloFamiglia({ vista, cronaca, posta, partenza, obiettivo }) {
  const f = vista.famiglia;
  const variazione = (cap) => {
    const v = cronaca.find((c) => c.k === 'variazione' && c.capitale === cap);
    return v ? v.a - v.da : null;
  };
  return (
    <aside className="posta-pannello" aria-label={tx.partita.famiglia}>
      <h2 className="card__title">{tx.partita.famiglia}</h2>
      <p className="posta-meta">
        {tx.partita.turno(vista.turno, 30)}
        <br />
        {tx.partita.generazione(vista.generazione)}
      </p>
      <dl className="posta-dati posta-scelte">
        <dt>{tx.partita.origine}</dt>
        <dd>{tx.origini[f.origine].nome}</dd>
        <dt>{tx.partita.posta}</dt>
        <dd>
          {tx.poste[posta].nome}
          <span className="posta-aiuto">{tx.poste[posta].descrizione}</span>
          <Traguardo posta={posta} partenza={partenza} ora={obiettivo} />
          <span className="posta-aiuto">{tx.partita.obiettivo.nota}</span>
        </dd>
        <dt>{tx.partita.codice}</dt>
        <dd>{vista.seme}</dd>
      </dl>
      <DatiSocieta />
      <dl className="posta-capitali">
        {CAPITALI.map((cap) => {
          const delta = variazione(cap);
          return (
            <div key={cap} className={`posta-capitale posta-capitale--${cap}`}>
              <dt>
                <span className="posta-pallino" aria-hidden="true" />
                {tx.capitali[cap]}
              </dt>
              <dd>
                <strong>{n1(f[cap])}</strong>
                {delta !== null && Math.abs(delta) >= 0.05 && (
                  <span className="posta-delta"> ({segno(delta)} {tx.nellUltimoTurno})</span>
                )}
                <span className="posta-barra" role="presentation">
                  <span style={{ width: `${Math.min(100, Math.max(0, f[cap]))}%` }} />
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
      <dl className="posta-dati">
        <dt>{tx.partita.titolo}</dt>
        <dd>
          {tx.titoli[f.T]}
          {vista.titoli && f.T > 0 && (
            <span className="posta-aiuto">
              {tx.partita.valoreTitolo}: {n1(vista.titoli[f.T - 1].valore)}
              {vista.titoli[f.T - 1].andamento ? ` (${tx.partita.andamento[vista.titoli[f.T - 1].andamento]})` : ''}
            </span>
          )}
        </dd>
        <dt>{tx.partita.campo}</dt>
        <dd>{tx.campi[f.campo]}</dd>
        <dt>{tx.partita.rangoCampo}</dt>
        <dd>
          {percentuale(f.rangoCampo)}
          <span className="posta-aiuto">{tx.partita.rangoAiuto(f.rangoCampo)}</span>
        </dd>
        <dt>{tx.partita.reddito}</dt>
        <dd>{n1(f.reddito)}</dd>
        <dt>{tx.partita.prestigio}</dt>
        <dd>{tx.prestigio[f.prestigio]}</dd>
        <dt>{tx.partita.lucidita}</dt>
        <dd>{tx.partita.luciditaTesto(vista.lucidita)}</dd>
      </dl>
    </aside>
  );
}
