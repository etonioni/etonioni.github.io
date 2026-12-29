import { Select, SelectItem } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { AMBITI } from '../../data/pratiche.js';
import { fraseDi, nomePratica, tx } from '../../testi/index.js';

export default function SchedaStile({ vista }) {
  const { bozza, scegliPratica } = usaPartita();
  return (
    <div className="posta-scheda">
      <h3 className="posta-sottotitolo">{tx.partita.stileTitolo}</h3>
      <p className="posta-aiuto">{tx.partita.stileAiuto}</p>
      {vista.fuoriVista !== undefined && <p className="posta-aiuto">{tx.partita.fuoriVista(vista.fuoriVista)}</p>}
      <ul className="posta-lista-azioni">
        {AMBITI.map((amb, i) => {
          const attuale = vista.stile[i];
          const offerte = vista.offerte[i];
          const scelta = offerte.find((o) => o.token === bozza.praticaToken);
          const mostrata = scelta ?? attuale;
          const frase = mostrata.etichetta === 'rivelata' ? tx.fraseRivelata : fraseDi(mostrata.ambito, mostrata.voce, mostrata.etichetta);
          return (
            <li key={amb} className="posta-ambito">
              <Select
                id={`stile-${amb}`}
                labelText={tx.ambiti[amb]}
                helperText={
                  <>
                    {`${tx.virgolette[0]}${nomePratica(mostrata.ambito, mostrata.voce)}${tx.virgolette[1]}`}
                    {mostrata.etichetta ? ` \u00b7 ${tx.etichette[mostrata.etichetta]}` : ''}
                    {frase && <span className="posta-frase">{frase}</span>}
                    {mostrata.diffusione !== undefined && (
                      <span className="posta-frase">
                        {`${tx.partita.diffusione(mostrata.diffusione)}, ${tx.partita.distintivo(mostrata.distintivo)}`}
                        {mostrata.andamento ? ` (${tx.partita.andamento[mostrata.andamento]})` : ''}
                      </span>
                    )}
                  </>
                }
                value={scelta ? scelta.token : ''}
                onChange={(e) => scegliPratica(e.target.value === '' ? null : e.target.value)}
              >
                <SelectItem value="" text={tx.partita.resta(nomePratica(attuale.ambito, attuale.voce))} />
                {offerte.map((o) => (
                  <SelectItem
                    key={o.token}
                    value={o.token}
                    disabled={!o.acquistabile}
                    text={`${nomePratica(o.ambito, o.voce)} \u00b7 ${tx.etichette[o.etichetta]} \u00b7 ${o.acquistabile ? tx.partita.costo(o.costoTempo) : tx.partita.troppoCostosa}`}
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
