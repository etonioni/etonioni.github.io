// Guide page (/guida), loaded with React.lazy from src/App.jsx.
import { Column, Grid } from '@carbon/react';
import { tx } from './testi/index.js';

function Testo({ sezione: s }) {
  return (
    <div className="prose">
      {s.paragrafi.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {s.elenco && (
        <ul>
          {s.elenco.map((voce) => (
            <li key={voce}>{voce}</li>
          ))}
        </ul>
      )}
      {s.dopo?.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

export default function Guida() {
  const guida = tx.guida;
  return (
    <section className="page" aria-labelledby="page-title">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <h1 id="page-title" className="page__title">
            {guida.titolo}
          </h1>
        </Column>
        <Column sm={4} md={8} lg={12}>
          <p className="prose note">{guida.avviso}</p>

          <nav aria-label={guida.indice} className="note">
            <ul className="prose">
              {guida.sezioni.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.titolo}</a>
                </li>
              ))}
            </ul>
          </nav>

          {guida.sezioni.map((s) => (
            <section key={s.id} id={s.id} className="note" aria-labelledby={`${s.id}-t`}>
              <h2 id={`${s.id}-t`} className="card__title">
                {s.titolo}
              </h2>
              {s.anticipazione ? (
                <>
                  <p className="prose">{s.anticipazione}</p>
                  <details>
                    <summary style={{ marginBlock: '1rem', cursor: 'pointer' }}>{s.apri}</summary>
                    <Testo sezione={s} />
                  </details>
                </>
              ) : (
                <Testo sezione={s} />
              )}
            </section>
          ))}
        </Column>
      </Grid>
    </section>
  );
}
