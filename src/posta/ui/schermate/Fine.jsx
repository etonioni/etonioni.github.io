import { Button } from '@carbon/react';
import { useMemo } from 'react';
import { usaPartita } from '../../store/partita.js';
import { vistaGiocatore } from '../../engine/vista.js';
import { tx, n1, percentuale } from '../../testi/index.js';
import { EsportaPartita } from '../componenti/FileSalvataggio.jsx';

export default function Fine() {
  const { partita, vaiA } = usaPartita();
  const vista = useMemo(() => vistaGiocatore(partita), [partita]);
  const f = vista.famiglia;
  return (
    <div className="posta-fine">
      <h2 className="card__title">{tx.fine.titolo}</h2>
      <p className="prose">{tx.fine.testo}</p>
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
      <p className="posta-aiuto">{tx.fine.provvisorio}</p>
      <div className="posta-azioni">
        <Button kind="primary" onClick={() => vaiA('nuova')}>
          {tx.fine.nuova}
        </Button>
        <EsportaPartita />
      </div>
    </div>
  );
}
