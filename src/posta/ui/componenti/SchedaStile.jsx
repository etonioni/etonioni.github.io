import { Select, SelectItem } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { AMBITI } from '../../data/pratiche.js';
import { it } from '../../testi/it.js';

export default function SchedaStile({ vista }) {
  const { bozza, scegliPratica } = usaPartita();
  return (
    <div className="posta-scheda">
      <h3 className="posta-sottotitolo">{it.partita.stileTitolo}</h3>
      <p className="posta-aiuto">{it.partita.stileAiuto}</p>
      <ul className="posta-lista-azioni">
        {AMBITI.map((amb, i) => {
          const attuale = vista.stile[i];
          const offerte = vista.offerte[i];
          const scelta = offerte.find((o) => o.token === bozza.praticaToken);
          return (
            <li key={amb} className="posta-ambito">
              <Select
                id={`stile-${amb}`}
                labelText={it.ambiti[amb]}
                helperText={
                  attuale.etichetta
                    ? `\u00ab${attuale.nome}\u00bb \u00b7 ${it.etichette[attuale.etichetta]}`
                    : `\u00ab${attuale.nome}\u00bb`
                }
                value={scelta ? scelta.token : ''}
                onChange={(e) => scegliPratica(e.target.value === '' ? null : e.target.value)}
              >
                <SelectItem value="" text={it.partita.resta(attuale.nome)} />
                {offerte.map((o) => (
                  <SelectItem
                    key={o.token}
                    value={o.token}
                    disabled={!o.acquistabile}
                    text={`${o.nome} \u00b7 ${it.etichette[o.etichetta]} \u00b7 ${o.acquistabile ? it.partita.costo(o.costoTempo) : it.partita.troppoCostosa}`}
                  />
                ))}
              </Select>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
