// Version of the game, list of the changes and notice of a newer version.
import { useEffect, useRef, useState } from 'react';
import { Button, Modal } from '@carbon/react';
import { VERSIONE, versioneNuova } from '../../versione.js';
import { tx } from '../../testi/index.js';

const PAUSA = 10 * 60 * 1000; // ms: at most one check every 10 minutes
const OGNI = 30 * 60 * 1000; // ms: for a page left open and in view

export function AvvisoVersione({ inPartita }) {
  const [nuova, setNuova] = useState(null);
  const [rimandata, setRimandata] = useState(null); // version the player put off

  useEffect(() => {
    let ultimo = -Infinity;
    let attivo = true;
    const controlla = async () => {
      if (document.visibilityState !== 'visible' || performance.now() - ultimo < PAUSA) return;
      ultimo = performance.now();
      const v = await versioneNuova();
      if (attivo && v) setNuova(v);
    };
    controlla();
    document.addEventListener('visibilitychange', controlla);
    const timer = setInterval(controlla, OGNI);
    return () => {
      attivo = false;
      document.removeEventListener('visibilitychange', controlla);
      clearInterval(timer);
    };
  }, []);

  const t = tx.novita;
  const visibile = nuova && nuova !== rimandata;
  return (
    <div role="status" className={visibile ? 'posta-avviso-versione' : undefined}>
      {visibile && (
        <>
          <p>
            <strong>{t.avviso(nuova)}</strong>
            {inPartita && ` ${t.avvisoDettaglio}`}
          </p>
          <div className="posta-azioni">
            <Button size="sm" onClick={() => window.location.reload()}>
              {t.ricarica}
            </Button>
            <Button size="sm" kind="ghost" onClick={() => setRimandata(nuova)}>
              {t.dopo}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export function RigaVersione() {
  const [aperta, setAperta] = useState(false);
  const pulsante = useRef(null);
  const t = tx.novita;
  const chiudi = () => {
    setAperta(false);
    pulsante.current?.focus();
  };
  return (
    <div className="posta-versione">
      <span>{t.versione(VERSIONE)}</span>
      <button ref={pulsante} type="button" className="posta-link" onClick={() => setAperta(true)}>
        {t.apri}
      </button>
      {aperta && (
        <Modal open passiveModal size="sm" modalHeading={t.titolo} closeButtonLabel={tx.chiudi} onRequestClose={chiudi}>
          {t.versioni.map((v, i) => (
            <section key={v.versione}>
              <h3 className="posta-sottotitolo" {...(i === 0 ? { tabIndex: -1, 'data-modal-primary-focus': true } : {})}>
                {t.versione(v.versione)}
              </h3>
              <ul className="posta-sintesi">
                {v.voci.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          ))}
        </Modal>
      )}
    </div>
  );
}
