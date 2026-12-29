import { Select, SelectItem } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { AMBITI } from '../../data/pratiche.js';
import { it } from '../../testi/it.js';
import { fraseDi } from '../../testi/frasi.js';

export default function SchedaStile({ vista }) {
  const { bozza, scegliPratica } = usaPartita();
  return (
    <div className="posta-scheda">
      <h3 className="posta-sottotitolo">{it.partita.stileTitolo}</h3>
      <p className="posta-aiuto">{it.partita.stileAiuto}</p>
      {vista.fuoriVista !== undefined && <p className="posta-aiuto">{it.partita.fuoriVista(vista.fuoriVista)}</p>}
      <ul className="posta-lista-azioni">
        {AMBITI.map((amb, i) => {
          const attuale = vista.stile[i];
          const offerte = vista.offerte[i];
          const scelta = offerte.find((o) => o.token === bozza.praticaToken);
          const mostrata = scelta ?? attuale;
          const frase = mostrata.etichetta === 'rivelata' ? it.fraseRivelata : fraseDi(mostrata.nome, mostrata.etichetta);
          return (
            <li key={amb} className="posta-ambito">
              <Select
                id={`stile-${amb}`}
                labelText={it.ambiti[amb]}
                helperText={
                  <>
                    {`\u00ab${mostrata.nome}\u00bb`}
                    {mostrata.etichetta ? ` \u00b7 ${it.etichette[mostrata.etichetta]}` : ''}
                    {frase && <span className="posta-frase">{frase}</span>}
                    {mostrata.diffusione !== undefined && (
                      <span className="posta-frase">
                        {`${it.partita.diffusione(mostrata.diffusione)}, ${it.partita.distintivo(mostrata.distintivo)}`}
                        {mostrata.andamento ? ` (${it.partita.andamento[mostrata.andamento]})` : ''}
                      </span>
                    )}
                  </>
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
