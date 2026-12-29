import { it, n1, percentuale, segno } from '../../testi/it.js';

const CAPITALI = ['E', 'K', 'S'];

/** Capitals with the change of the last turn, title, field and rank in the field. */
export default function PannelloFamiglia({ vista, cronaca }) {
  const f = vista.famiglia;
  const variazione = (cap) => {
    const v = cronaca.find((c) => c.k === 'variazione' && c.capitale === cap);
    return v ? v.a - v.da : null;
  };
  return (
    <aside className="posta-pannello" aria-label={it.partita.famiglia}>
      <h2 className="card__title">{it.partita.famiglia}</h2>
      <p className="posta-meta">
        {it.partita.turno(vista.turno, 30)}
        <br />
        {it.partita.generazione(vista.generazione)}
      </p>
      <dl className="posta-capitali">
        {CAPITALI.map((cap) => {
          const delta = variazione(cap);
          return (
            <div key={cap} className={`posta-capitale posta-capitale--${cap}`}>
              <dt>
                <span className="posta-pallino" aria-hidden="true" />
                {it.capitali[cap]}
              </dt>
              <dd>
                <strong>{n1(f[cap])}</strong>
                {delta !== null && Math.abs(delta) >= 0.05 && (
                  <span className="posta-delta"> ({segno(delta)} nell&rsquo;ultimo turno)</span>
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
        <dt>{it.partita.titolo}</dt>
        <dd>
          {it.titoli[f.T]}
          {vista.titoli && f.T > 0 && (
            <span className="posta-aiuto">
              {it.partita.valoreTitolo}: {n1(vista.titoli[f.T - 1].valore)}
              {vista.titoli[f.T - 1].andamento ? ` (${it.partita.andamento[vista.titoli[f.T - 1].andamento]})` : ''}
            </span>
          )}
        </dd>
        <dt>{it.partita.campo}</dt>
        <dd>{it.campi[f.campo]}</dd>
        <dt>{it.partita.rangoCampo}</dt>
        <dd>
          {percentuale(f.rangoCampo)}
          <span className="posta-aiuto">{it.partita.rangoAiuto(f.rangoCampo)}</span>
        </dd>
        <dt>{it.partita.reddito}</dt>
        <dd>{n1(f.reddito)}</dd>
        <dt>{it.partita.prestigio}</dt>
        <dd>{it.prestigio[f.prestigio]}</dd>
        <dt>{it.partita.lucidita}</dt>
        <dd>{it.partita.luciditaTesto(vista.lucidita)}</dd>
      </dl>
    </aside>
  );
}
