import { Suspense, lazy } from 'react';
import { descriviSerie, it, n1, percentuale, sintesiMappa } from '../../testi/it.js';

// Charts and their styles load only when this tab is opened.
const Mappa = lazy(() => import('../grafici/Mappa.jsx'));
const Linee = lazy(() => import('../grafici/Linee.jsx'));

function Tabella({ titolo, colonne, righe }) {
  return (
    <details className="posta-dettagli">
      <summary>{titolo}</summary>
      <div className="posta-scorrevole" role="region" aria-label={titolo} tabIndex={0}>
        <table className="posta-tabella">
        <thead>
          <tr>
            {colonne.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {righe.map((r) => (
            <tr key={r[0]}>
              {r.map((cella, i) => (i === 0 ? <th key={i} scope="row">{cella}</th> : <td key={i}>{cella}</td>))}
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </details>
  );
}

export default function SchedaSocieta({ vista }) {
  const { societa, andamenti } = vista;
  const pratiche = andamenti.pratiche;
  const titoli = andamenti.titoli;
  const serieTitoli = titoli?.map((t) => ({ nome: it.titoli[t.livello], serie: t.serie }));

  return (
    <div className="posta-scheda">
      <p className="posta-aiuto">{it.societa.intro}</p>

      <figure className="posta-grafico" aria-label={it.societa.mappaTitolo}>
        <Suspense fallback={<p className="posta-aiuto">{it.societa.caricamento}</p>}>
          <Mappa societa={societa} />
        </Suspense>
        <figcaption className="posta-aiuto">{it.societa.legenda}</figcaption>
      </figure>

      <h3 className="posta-sottotitolo">{it.societa.sintesi}</h3>
      <ul className="posta-sintesi">
        {sintesiMappa(societa).map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <Tabella
        titolo={it.societa.traiettoria}
        colonne={it.societa.colonne}
        righe={societa.traiettoria.map((p) => [p.turno, n1(p.x), n1(p.V), percentuale(p.rango)])}
      />

      <h3 className="posta-sottotitolo">{it.societa.andamenti}</h3>
      {!pratiche && !titoli && <p className="posta-aiuto">{it.societa.andamentiVuoto}</p>}

      {pratiche && pratiche[0].serie.length > 1 && (
        <section aria-label={it.societa.pratiche} className="posta-grafico">
          <Suspense fallback={<p className="posta-aiuto">{it.societa.caricamento}</p>}>
            <Linee
              serie={pratiche.map((p) => ({ nome: p.nome, serie: p.serie.map((x) => ({ ...x, diffusione: x.diffusione * 100 })) }))}
              campo="diffusione"
              titolo={it.societa.pratiche}
              asseY={it.societa.praticheAsse}
              dominio={[0, 100]}
            />
          </Suspense>
          <ul className="posta-sintesi">
            {pratiche.map((p) => (
              <li key={p.nome}>
                {descriviSerie(p.nome, p.serie.map((x) => ({ ...x, diffusione: x.diffusione * 100 })), 'diffusione', (x) => `${Math.round(x)}%`)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {serieTitoli && serieTitoli[0].serie.length > 1 && (
        <section aria-label={it.societa.titoli} className="posta-grafico">
          <Suspense fallback={<p className="posta-aiuto">{it.societa.caricamento}</p>}>
            <Linee serie={serieTitoli} campo="valore" titolo={it.societa.titoli} asseY={it.societa.titoliAsse} dominio={[0, 100]} />
          </Suspense>
          <ul className="posta-sintesi">
            {serieTitoli.map((t) => (
              <li key={t.nome}>{descriviSerie(t.nome, t.serie, 'valore')}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
