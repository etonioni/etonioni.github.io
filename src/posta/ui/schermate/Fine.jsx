// End of the game: the balance (trajectory gap, stake), the revelations and the
// comparison with another game on the same society. The words are in testi/.
import { Button, ProgressBar, Select, SelectItem } from '@carbon/react';
import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { usaPartita } from '../../store/partita.js';
import { vistaGiocatore } from '../../engine/vista.js';
import { AMBITI, VOCI } from '../../data/pratiche.js';
import { ORIGINI } from '../../data/origini.js';
import { n1, nomePratica, percentuale, tx } from '../../testi/index.js';
import { EsportaPartita } from '../componenti/FileSalvataggio.jsx';
import Tabella from '../componenti/Tabella.jsx';

// Charts and their styles load only when this screen needs them.
const Mappa = lazy(() => import('../grafici/Mappa.jsx'));
const Linee = lazy(() => import('../grafici/Linee.jsx'));

const nomeOrigine = (id) => tx.origini[id].nome;
const nomeDaIndice = (ambito, tipo) => nomePratica(AMBITI[ambito], VOCI[AMBITI[ambito]][tipo]);

function Calcolo({ bilancio, riprova }) {
  if (bilancio?.stato === 'errore') {
    return (
      <div role="alert" className="posta-aiuto">
        <p>{tx.fine.errore}</p>
        <Button kind="tertiary" size="md" onClick={riprova}>
          {tx.fine.riprova}
        </Button>
      </div>
    );
  }
  const fatte = bilancio?.fatte ?? 0;
  const totale = bilancio?.totale ?? 20;
  return (
    <div>
      <p className="posta-aiuto">{tx.fine.calcolo}</p>
      <ProgressBar label={tx.fine.bilancio} value={fatte} max={totale} helperText={tx.fine.avanzamento(fatte, totale)} />
    </div>
  );
}

function Verdetto({ valutazione }) {
  const { posta, fascia } = valutazione;
  return (
    <section aria-labelledby="fine-bilancio" className="posta-fine-sezione">
      <h3 className="posta-sottotitolo" id="fine-bilancio">
        {tx.fine.bilancio}
      </h3>
      <p className="posta-esito">
        <strong>{tx.fine.fasce[fascia]}</strong>
      </p>
      <p className="prose">{tx.fine.fasceTesto[fascia]}</p>
      <p className="posta-aiuto">{tx.fine.numeri(valutazione)}</p>

      <h3 className="posta-sottotitolo">{tx.fine.postaTitolo}</h3>
      <p className="prose">
        <strong>{tx.poste[posta.id].nome}</strong>: {posta.raggiunta ? tx.fine.postaRaggiunta : tx.fine.postaMancata}.
      </p>
      <p className="posta-aiuto">{tx.fine.posta[posta.id](posta)}</p>
    </section>
  );
}

const VISIBILI = 6; // the longest-hidden practices; the rest sit behind a disclosure

function RigaNascosta({ x }) {
  return (
    <li>
      <strong>{nomeDaIndice(x.ambito, x.tipo)}</strong> ({tx.ambiti[AMBITI[x.ambito]].toLowerCase()}).{' '}
      {tx.fine.nascosta(x, x.perOrigine.map((o) => `${nomeOrigine(o.origine)} ${o.n}`).join(', '))}
    </li>
  );
}

function Nascoste({ nascoste }) {
  const prime = nascoste.slice(0, VISIBILI);
  const altre = nascoste.slice(VISIBILI);
  return (
    <section aria-labelledby="fine-nascoste" className="posta-fine-sezione">
      <h3 className="posta-sottotitolo" id="fine-nascoste">
        {tx.fine.nascosteTitolo}
      </h3>
      <p className="posta-aiuto">{tx.fine.nascosteIntro}</p>
      {nascoste.length === 0 ? (
        <p className="prose">{tx.fine.nascosteNessuna}</p>
      ) : (
        <>
          <ul className="posta-sintesi">
            {prime.map((x) => (
              <RigaNascosta key={x.indice} x={x} />
            ))}
          </ul>
          {altre.length > 0 && (
            <details className="posta-dettagli">
              <summary>{tx.fine.nascosteAltre(altre.length)}</summary>
              <ul className="posta-sintesi">
                {altre.map((x) => (
                  <RigaNascosta key={x.indice} x={x} />
                ))}
              </ul>
            </details>
          )}
        </>
      )}
      <p className="posta-aiuto">{tx.fine.nascosteChiusura}</p>
    </section>
  );
}

function Traiettoria({ mappa }) {
  const colonne = tx.societa.colonne;
  return (
    <section aria-labelledby="fine-mappa" className="posta-fine-sezione">
      <h3 className="posta-sottotitolo" id="fine-mappa">
        {tx.fine.mappaTitolo}
      </h3>
      <p className="posta-aiuto">{tx.fine.mappaIntro}</p>
      <figure className="posta-grafico" aria-label={tx.fine.mappaTitolo}>
        <Suspense fallback={<p className="posta-aiuto">{tx.societa.caricamento}</p>}>
          <Mappa societa={mappa} />
        </Suspense>
        <figcaption className="posta-aiuto">{tx.societa.legenda}</figcaption>
      </figure>
      <ul className="posta-sintesi">
        {tx.fine.mappaSintesi(mappa).map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <Tabella
        titolo={tx.fine.mappaTabella}
        colonne={colonne}
        righe={mappa.traiettoria.map((p) => [p.turno, n1(p.x), n1(p.V), percentuale(p.rango)])}
      />
    </section>
  );
}

function Mode({ avanguardie }) {
  const serie = avanguardie
    .filter((a) => a.serie.length > 1)
    .map((a) => ({
      nome: nomeDaIndice(a.ambito, a.tipo),
      serie: a.serie.map((p) => ({ ...p, diffusione: p.diffusione * 100 })),
    }));
  const righe = avanguardie
    .filter((a) => a.serie.length > 0)
    .map((a) => {
      const primo = a.serie[0];
      const ultimo = a.serie[a.serie.length - 1];
      return [
        nomeDaIndice(a.ambito, a.tipo),
        a.attivazione,
        percentuale(ultimo.diffusione),
        `${n1(primo.distintivo)} \u2192 ${n1(ultimo.distintivo)}`,
      ];
    });
  return (
    <section aria-labelledby="fine-mode" className="posta-fine-sezione">
      <h3 className="posta-sottotitolo" id="fine-mode">
        {tx.fine.mode}
      </h3>
      <p className="posta-aiuto">{tx.fine.modeIntro}</p>
      {serie.length > 0 && (
        <figure className="posta-grafico" aria-label={tx.fine.mode}>
          <Suspense fallback={<p className="posta-aiuto">{tx.societa.caricamento}</p>}>
            <Linee serie={serie} campo="diffusione" titolo={tx.fine.mode} asseY={tx.fine.modeAsse} dominio={[0, 100]} />
          </Suspense>
        </figure>
      )}
      <Tabella titolo={tx.fine.mode} colonne={tx.fine.modeColonne} righe={righe} />
    </section>
  );
}

function Titoli({ titoli }) {
  return (
    <section aria-labelledby="fine-titoli" className="posta-fine-sezione">
      <h3 className="posta-sottotitolo" id="fine-titoli">
        {tx.fine.titoliTitolo}
      </h3>
      <p className="posta-aiuto">{tx.fine.titoliIntro}</p>
      <Tabella
        titolo={tx.fine.titoliTitolo}
        colonne={tx.fine.titoliColonne}
        righe={titoli.map((t) => [t.turno, tx.titoli[t.livello], n1(t.valoreConsegna), n1(t.valoreOra)])}
      />
    </section>
  );
}

function Rigioca({ seme, origine, esiti }) {
  const { rigioca } = usaPartita();
  const altre = ORIGINI.filter((o) => o.id !== origine);
  const [scelta, setScelta] = useState(altre[0].id);
  const confronto = esiti
    .filter((e) => e.seme === seme)
    .sort((a, b) => (a.origine === origine ? -1 : b.origine === origine ? 1 : 0));
  return (
    <section aria-labelledby="fine-rigioca" className="posta-fine-sezione">
      <h3 className="posta-sottotitolo" id="fine-rigioca">
        {tx.fine.rigioca}
      </h3>
      <p className="posta-aiuto">{tx.fine.rigiocaTesto}</p>
      <Select id="fine-origine" labelText={tx.fine.rigiocaScelta} value={scelta} onChange={(e) => setScelta(e.target.value)}>
        {altre.map((o) => (
          <SelectItem key={o.id} value={o.id} text={nomeOrigine(o.id)} />
        ))}
      </Select>
      <div className="posta-azioni">
        <Button kind="secondary" onClick={() => rigioca(scelta)}>
          {tx.fine.rigiocaPulsante(nomeOrigine(scelta))}
        </Button>
      </div>
      {confronto.length > 1 && (
        <>
          <h4 className="posta-sottotitolo">{tx.fine.confronto}</h4>
          <Tabella
            titolo={tx.fine.confronto}
            colonne={tx.fine.confrontoColonne}
            righe={confronto.map((e) => [
              nomeOrigine(e.origine),
              `${tx.poste[e.posta].nome} (${e.raggiunta ? tx.fine.si : tx.fine.no})`,
              e.visibili,
              e.tempo,
              percentuale(e.rango),
              `${e.scarto >= 0 ? '+' : '\u2212'}${n1(Math.abs(e.scarto * 100))}`,
              tx.fine.fasce[e.fascia],
            ])}
          />
          <p className="posta-aiuto">{tx.fine.confrontoNota}</p>
        </>
      )}
    </section>
  );
}

export default function Fine() {
  const { partita, bilancio, esiti, calcolaBilancio, annullaBilancio, vaiA } = usaPartita();
  const vista = useMemo(() => vistaGiocatore(partita), [partita]);
  const f = vista.famiglia;
  const origine = partita.famiglie[partita.giocatore].origine;

  useEffect(() => {
    calcolaBilancio();
    return () => annullaBilancio();
  }, [partita, calcolaBilancio, annullaBilancio]);

  const pronto = bilancio?.stato === 'pronto';
  return (
    <div className="posta-fine">
      <h2 className="card__title">{tx.fine.titolo}</h2>
      <p className="prose">{tx.fine.testo}</p>
      <p className="posta-aiuto">{tx.fine.codice(partita.seme)}</p>
      <dl className="posta-dati">
        {['E', 'K', 'S'].map((cap) => (
          <div key={cap}>
            <dt>{tx.capitali[cap]}</dt>
            <dd>{n1(f[cap])}</dd>
          </div>
        ))}
        <div>
          <dt>{tx.partita.titolo}</dt>
          <dd>{tx.titoli[f.T]}</dd>
        </div>
        <div>
          <dt>{tx.partita.rangoCampo}</dt>
          <dd>
            {tx.campi[f.campo]}: {percentuale(f.rangoCampo)}
          </dd>
        </div>
      </dl>

      {!pronto && <Calcolo bilancio={bilancio} riprova={() => calcolaBilancio()} />}
      {pronto && (
        <>
          <Verdetto valutazione={bilancio.valutazione} />
          <h3 className="posta-sottotitolo">{tx.fine.rivelazioni}</h3>
          <Nascoste nascoste={bilancio.rivelazioni.nascoste} />
          <Traiettoria mappa={bilancio.rivelazioni.mappa} />
          <Mode avanguardie={bilancio.rivelazioni.avanguardie} />
          <Titoli titoli={bilancio.rivelazioni.titoli} />
          <Rigioca seme={partita.seme} origine={origine} esiti={esiti} />
        </>
      )}

      <div className="posta-azioni">
        <Button kind="primary" onClick={() => vaiA('nuova')}>
          {tx.fine.nuova}
        </Button>
        <EsportaPartita />
      </div>
    </div>
  );
}
