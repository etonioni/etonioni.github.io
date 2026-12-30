// Button that opens the figures of the society being played: who is in it, how the
// capitals are spread, where the families work. Computed only when opened.
import { useMemo, useRef, useState } from 'react';
import { Button, Modal } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { datiSocieta } from '../../engine/vista.js';
import { n1, tx } from '../../testi/index.js';

function Tavola({ titolo, colonne, righe }) {
  return (
    <>
      <h3 className="posta-sottotitolo">{titolo}</h3>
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
            {righe.map(({ id, nota, celle: [nome, ...valori] }) => (
              <tr key={id} className={nota ? 'posta-riga-attuale' : undefined}>
                <th scope="row">{nota ? `${nome} (${nota})` : nome}</th>
                {valori.map((v, i) => (
                  <td key={colonne[i + 1]}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Contenuto({ partita }) {
  const t = tx.societa.dati;
  const d = useMemo(() => datiSocieta(partita), [partita]);
  const primo = d.turno === 0; // nothing has changed yet: one value, no arrows
  return (
    <>
      <p tabIndex={-1} data-modal-primary-focus>
        {t.intro(d.famiglie)}
      </p>
      <p className="posta-aiuto">
        {tx.partita.turno(d.turno, 30)}.{primo ? '' : ` ${t.frecce}`}
      </p>
      <Tavola
        titolo={t.origini}
        colonne={t.colonneOrigini}
        righe={d.origini.map((o) => ({
          id: o.id,
          nota: o.tua && t.tua,
          celle: [tx.origini[o.id].nome, o.famiglie, ...['E', 'K', 'S'].map((c) => t.cambio(o.inizio[c], o.ora[c], primo))],
        }))}
      />
      <Tavola
        titolo={t.capitali}
        colonne={t.colonneCapitali}
        righe={d.capitali.map((c) => ({ id: c.id, celle: [tx.capitaliBrevi[c.id], ...[c.minimo, c.mediana, c.decimo, c.massimo, c.tuo].map(n1)] }))}
      />
      <Tavola
        titolo={t.campi}
        colonne={t.colonneCampi}
        righe={d.campi.map((c) => ({ id: c.id, nota: c.tuo && t.tuo, celle: [tx.campi[c.id], t.cambioFamiglie(c.inizio, c.ora, primo)] }))}
      />
    </>
  );
}

export default function DatiSocieta() {
  const partita = usaPartita((s) => s.partita);
  const [aperta, setAperta] = useState(false);
  const pulsante = useRef(null);
  const chiudi = () => {
    setAperta(false);
    pulsante.current?.focus();
  };
  return (
    <>
      <Button ref={pulsante} kind="tertiary" size="sm" className="posta-apri-dati" onClick={() => setAperta(true)}>
        {tx.societa.dati.apri}
      </Button>
      {aperta && (
        <Modal open passiveModal className="posta-dati-societa" modalHeading={tx.societa.dati.titolo(partita.seme)} closeButtonLabel={tx.chiudi} onRequestClose={chiudi}>
          <Contenuto partita={partita} />
        </Modal>
      )}
    </>
  );
}
