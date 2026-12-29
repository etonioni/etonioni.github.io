import { Button } from '@carbon/react';
import { useMemo } from 'react';
import { usaPartita } from '../../store/partita.js';
import { vistaGiocatore } from '../../engine/vista.js';
import { it, n1, percentuale } from '../../testi/it.js';
import { EsportaPartita } from '../componenti/FileSalvataggio.jsx';

export default function Fine() {
  const { partita, vaiA } = usaPartita();
  const vista = useMemo(() => vistaGiocatore(partita), [partita]);
  const f = vista.famiglia;
  return (
    <div className="posta-fine">
      <h2 className="card__title">{it.fine.titolo}</h2>
      <p className="prose">{it.fine.testo}</p>
      <dl className="posta-dati">
        {['E', 'K', 'S'].map((cap) => (
          <div key={cap}>
            <dt>{it.capitali[cap]}</dt>
            <dd>{n1(f[cap])}</dd>
          </div>
        ))}
        <div>
          <dt>{it.partita.titolo}</dt>
          <dd>{it.titoli[f.T]}</dd>
        </div>
        <div>
          <dt>{it.partita.rangoCampo}</dt>
          <dd>
            {it.campi[f.campo]}: {percentuale(f.rangoCampo)}
          </dd>
        </div>
      </dl>
      <p className="posta-aiuto">{it.fine.provvisorio}</p>
      <div className="posta-azioni">
        <Button kind="primary" onClick={() => vaiA('nuova')}>
          {it.fine.nuova}
        </Button>
        <EsportaPartita />
      </div>
    </div>
  );
}
