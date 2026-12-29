import { Button, Checkbox, Select, SelectItem } from '@carbon/react';
import { Add, Subtract } from '@carbon/icons-react';
import { NOMI_AZIONI, CONFIG as C } from '../../engine/config.js';
import { AMBITI } from '../../data/pratiche.js';
import { usaPartita } from '../../store/partita.js';
import { tx, segno } from '../../testi/index.js';

export default function SchedaTurno({ vista, rimasto }) {
  const { bozza, cambiaAzione, scegliCampo, scegliSocioanalisi, alternaRiconversione, apriEvento } = usaPartita();
  const altri = vista.campi.filter((c) => !c.attuale);
  return (
    <div className="posta-scheda">
      {vista.evento && (
        <section className="posta-evento" aria-labelledby="evento-titolo">
          <h3 className="posta-sottotitolo" id="evento-titolo">
            {tx.eventi[vista.evento.id].titolo}
          </h3>
          <p className="prose">{tx.eventi[vista.evento.id].testo}</p>
          {bozza.eventoRisposta === null ? (
            <>
              <p className="posta-aiuto">{tx.evento.aiuto}</p>
              <Button kind="primary" size="md" onClick={apriEvento}>
                {tx.evento.rispondi}
              </Button>
            </>
          ) : (
            <>
              <p>
                <strong>{tx.evento.risposta}:</strong> {tx.eventi[vista.evento.id].risposte[bozza.eventoRisposta].testo}
              </p>
              <Button kind="ghost" size="sm" onClick={apriEvento}>
                {tx.evento.cambia}
              </Button>
            </>
          )}
        </section>
      )}
      <h3 className="posta-sottotitolo">{tx.partita.azioniTitolo}</h3>
      <p className="posta-aiuto">{tx.partita.azioniAiuto}</p>
      <ul className="posta-lista-azioni">
        {NOMI_AZIONI.map((nome) => (
          <li key={nome} className="posta-azione">
            <div>
              <strong>{tx.azioni[nome].nome}</strong>
              <span className="posta-aiuto">{tx.azioni[nome].testo}</span>
            </div>
            <div className="posta-contatore">
              <Button
                kind="tertiary"
                size="sm"
                hasIconOnly
                renderIcon={Subtract}
                iconDescription={tx.partita.meno(tx.azioni[nome].nome)}
                disabled={bozza.azioni[nome] === 0}
                onClick={() => cambiaAzione(nome, -1)}
              />
              <output aria-label={tx.azioni[nome].nome}>{bozza.azioni[nome]}</output>
              <Button
                kind="tertiary"
                size="sm"
                hasIconOnly
                renderIcon={Add}
                iconDescription={tx.partita.piu(tx.azioni[nome].nome)}
                disabled={rimasto <= 0}
                onClick={() => cambiaAzione(nome, 1)}
              />
            </div>
          </li>
        ))}
      </ul>

      <h3 className="posta-sottotitolo">{tx.riconversioni.titolo}</h3>
      <p className="posta-aiuto">{tx.riconversioni.aiuto}</p>
      {vista.raccomandazione && <p className="posta-aiuto">{tx.riconversioni.raccomandazione(vista.raccomandazione.restanti)}</p>}
      {vista.inArrivo.length > 0 && (
        <p className="posta-aiuto">
          {tx.riconversioni.inArrivo}:{' '}
          {vista.inArrivo
            .map((r) => {
              const parti = ['E', 'K', 'S'].filter((c) => r[c]).map((c) => `${segno(r[c])} ${tx.capitaliBrevi[c].toLowerCase()}`);
              return `${parti.join(', ')} ${tx.riconversioni.tra(r.tra)}`;
            })
            .join(' \u00b7 ')}
        </p>
      )}
      <ul className="posta-lista-azioni">
        {vista.riconversioni.map((r) => {
          const scelta = bozza.riconversioni.includes(r.id);
          const impedita = !scelta && (!r.possibile || rimasto <= 0);
          return (
            <li key={r.id} className="posta-riconversione">
              <Checkbox
                id={`riconversione-${r.id}`}
                labelText={tx.riconversioni.nomi[r.id]}
                checked={scelta}
                disabled={impedita}
                onChange={() => alternaRiconversione(r.id)}
              />
              <span className="posta-aiuto posta-riconversione-testo">
                {tx.riconversioni.spende(r)}; {tx.riconversioni.ottiene(r)}.{!r.possibile && !scelta ? ` ${tx.riconversioni.manca}.` : ''}
              </span>
            </li>
          );
        })}
      </ul>

      <h3 className="posta-sottotitolo">{tx.partita.altreAzioni}</h3>
      <Select
        id="cambio-campo"
        labelText={tx.partita.cambioCampo}
        helperText={tx.partita.cambioCampoAiuto(C.cambioCampo.tempo)}
        value={bozza.campo === null ? '' : String(bozza.campo)}
        onChange={(e) => scegliCampo(e.target.value === '' ? null : Number(e.target.value))}
      >
        <SelectItem value="" text={tx.partita.restaCampo(tx.campi[vista.famiglia.campo])} />
        {altri.map((c) => (
          <SelectItem
            key={c.id}
            value={String(c.indice)}
            disabled={c.attesa > 0}
            text={`${tx.campi[c.id]}: ${c.attesa > 0 ? tx.partita.campoAttesa(c.attesa) : tx.partita.campoStima(c.rangoStimato, c.redditoStimato)}`}
          />
        ))}
      </Select>

      <Select
        id="socioanalisi"
        labelText={tx.partita.socioanalisi}
        helperText={tx.partita.socioanalisiAiuto(C.socioanalisi.tempo)}
        value={bozza.socioanalisi === null ? '' : String(bozza.socioanalisi)}
        onChange={(e) => scegliSocioanalisi(e.target.value === '' ? null : Number(e.target.value))}
      >
        <SelectItem value="" text={tx.partita.socioanalisiNessuna} />
        {AMBITI.map((amb, i) => (
          <SelectItem key={amb} value={String(i)} text={tx.ambiti[amb]} />
        ))}
      </Select>
    </div>
  );
}
