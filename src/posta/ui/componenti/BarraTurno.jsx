// Fixed bar: time left, certain effects of the chosen actions, confirm / undo.
import { Button } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { it, segno } from '../../testi/it.js';

export default function BarraTurno({ anteprima, tempo, speso, vuota }) {
  const { concludiTurno, annulla, errore } = usaPartita();
  const effetti = ['E', 'K', 'S'].filter((c) => Math.abs(anteprima[c]) >= 0.05);
  return (
    <div className="posta-barra-turno" role="region" aria-label={it.partita.tempo}>
      <p className="posta-tempo">
        <strong>{it.partita.tempoRimasto(tempo - speso, tempo)}</strong>
      </p>
      <p className="posta-anteprima">
        {it.partita.anteprima}:{' '}
        {effetti.length === 0 && anteprima.inv < 0.05
          ? it.partita.anteprimaVuota
          : [
              ...effetti.map((c) => `${it.capitaliBrevi[c]} ${segno(anteprima[c])}`),
              ...(anteprima.inv >= 0.05 ? [`Figli ${segno(anteprima.inv)}`] : []),
            ].join(' \u00b7 ')}
      </p>
      {errore && <p role="alert">{it.salvataggio.errori[errore] ?? errore}</p>}
      <div className="posta-azioni">
        <Button kind="secondary" size="md" disabled={vuota} onClick={annulla}>
          {it.partita.annulla}
        </Button>
        <Button kind="primary" size="md" onClick={concludiTurno}>
          {it.partita.concludi}
        </Button>
      </div>
    </div>
  );
}
