import { Suspense, lazy } from 'react';
import Tabella from './Tabella.jsx';
import { descriviSerie, n1, nomePratica, percentuale, sintesiMappa, tx } from '../../testi/index.js';

// Charts and their styles load only when this tab is opened.
const Mappa = lazy(() => import('../grafici/Mappa.jsx'));
const Linee = lazy(() => import('../grafici/Linee.jsx'));

export default function SchedaSocieta({ vista }) {
  const { societa, andamenti } = vista;
  const pratiche = andamenti.pratiche;
  const titoli = andamenti.titoli;
  const serieTitoli = titoli?.map((t) => ({ nome: tx.titoli[t.livello], serie: t.serie }));

  return (
    <div className="posta-scheda">
      <p className="posta-aiuto">{tx.societa.intro}</p>

      <figure className="posta-grafico" aria-label={tx.societa.mappaTitolo}>
        <Suspense fallback={<p className="posta-aiuto">{tx.societa.caricamento}</p>}>
          <Mappa societa={societa} />
        </Suspense>
        <figcaption className="posta-aiuto">{tx.societa.legenda}</figcaption>
      </figure>

      <h3 className="posta-sottotitolo">{tx.societa.sintesi}</h3>
      <ul className="posta-sintesi">
        {sintesiMappa(societa).map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <Tabella
        titolo={tx.societa.traiettoria}
        colonne={tx.societa.colonne}
        righe={societa.traiettoria.map((p) => [p.turno, n1(p.x), n1(p.V), percentuale(p.rango)])}
      />

      <h3 className="posta-sottotitolo">{tx.societa.andamenti}</h3>
      {!pratiche && !titoli && <p className="posta-aiuto">{tx.societa.andamentiVuoto}</p>}

      {pratiche && pratiche[0].serie.length > 1 && (
        <section aria-label={tx.societa.pratiche} className="posta-grafico">
          <Suspense fallback={<p className="posta-aiuto">{tx.societa.caricamento}</p>}>
            <Linee
              serie={pratiche.map((p) => ({ nome: nomePratica(p.ambito, p.voce), serie: p.serie.map((x) => ({ ...x, diffusione: x.diffusione * 100 })) }))}
              campo="diffusione"
              titolo={tx.societa.pratiche}
              asseY={tx.societa.praticheAsse}
              dominio={[0, 100]}
            />
          </Suspense>
          <ul className="posta-sintesi">
            {pratiche.map((p) => (
              <li key={p.ambito}>
                {descriviSerie(nomePratica(p.ambito, p.voce), p.serie.map((x) => ({ ...x, diffusione: x.diffusione * 100 })), 'diffusione', (x) => `${Math.round(x)}%`)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {serieTitoli && serieTitoli[0].serie.length > 1 && (
        <section aria-label={tx.societa.titoli} className="posta-grafico">
          <Suspense fallback={<p className="posta-aiuto">{tx.societa.caricamento}</p>}>
            <Linee serie={serieTitoli} campo="valore" titolo={tx.societa.titoli} asseY={tx.societa.titoliAsse} dominio={[0, 100]} />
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
