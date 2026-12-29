import { Button, InlineNotification } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { linkTo } from '../../../router.js';
import { percorso } from '../../../i18n/pagine.js';
import { linguaCorrente } from '../../../i18n/lingua.js';
import { tx } from '../../testi/index.js';
import Errore from '../componenti/Errore.jsx';
import { ImportaPartita } from '../componenti/FileSalvataggio.jsx';

export default function Inizio() {
  const { salvata, conservata, errore, vaiA, riprendi } = usaPartita();
  return (
    <div className="posta-inizio">
      <p className="prose posta-intro">{tx.inizio.intro}</p>
      {!conservata && (
        <InlineNotification kind="warning" lowContrast hideCloseButton title={tx.partita.senzaSalvataggio} />
      )}
      <Errore chiave={errore} />
      <div className="posta-azioni">
        {salvata && (
          <Button kind="primary" onClick={riprendi}>
            {tx.inizio.riprendi}
          </Button>
        )}
        <Button kind={salvata ? 'secondary' : 'primary'} onClick={() => vaiA('nuova')}>
          {tx.inizio.nuova}
        </Button>
        <ImportaPartita />
      </div>
      <p className="prose">
        <a href={percorso('guida', linguaCorrente())} onClick={linkTo(percorso('guida', linguaCorrente()))}>
          {tx.inizio.guida}
        </a>
      </p>
      <div className="posta-azioni">
        <Button kind="ghost" size="md" onClick={() => vaiA('glossario')}>
          {tx.inizio.glossario}
        </Button>
        <Button kind="ghost" size="md" onClick={() => vaiA('informazioni')}>
          {tx.inizio.informazioni}
        </Button>
      </div>
    </div>
  );
}
