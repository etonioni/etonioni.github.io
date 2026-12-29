import { Button, Checkbox, Select, SelectItem } from '@carbon/react';
import { Add, Subtract } from '@carbon/icons-react';
import { NOMI_AZIONI, CONFIG as C } from '../../engine/config.js';
import { AMBITI } from '../../data/pratiche.js';
import { usaPartita } from '../../store/partita.js';
import { it, segno } from '../../testi/it.js';

export default function SchedaTurno({ vista, rimasto }) {
  const { bozza, cambiaAzione, scegliCampo, scegliSocioanalisi, alternaRiconversione, apriEvento } = usaPartita();
  const altri = vista.campi.filter((c) => !c.attuale);
  return (
    <div className="posta-scheda">
      {vista.evento && (
        <section className="posta-evento" aria-labelledby="evento-titolo">
          <h3 className="posta-sottotitolo" id="evento-titolo">
            {vista.evento.titolo}
          </h3>
          <p className="prose">{vista.evento.testo}</p>
          {bozza.eventoRisposta === null ? (
            <>
              <p className="posta-aiuto">{it.evento.aiuto}</p>
              <Button kind="primary" size="md" onClick={apriEvento}>
                {it.evento.rispondi}
              </Button>
            </>
          ) : (
            <>
              <p>
                <strong>{it.evento.risposta}:</strong> {vista.evento.risposte[bozza.eventoRisposta]}
              </p>
              <Button kind="ghost" size="sm" onClick={apriEvento}>
                {it.evento.cambia}
              </Button>
            </>
          )}
        </section>
      )}
      <h3 className="posta-sottotitolo">{it.partita.azioniTitolo}</h3>
      <p className="posta-aiuto">{it.partita.azioniAiuto}</p>
      <ul className="posta-lista-azioni">
        {NOMI_AZIONI.map((nome) => (
          <li key={nome} className="posta-azione">
            <div>
              <strong>{it.azioni[nome].nome}</strong>
              <span className="posta-aiuto">{it.azioni[nome].testo}</span>
            </div>
            <div className="posta-contatore">
              <Button
                kind="tertiary"
                size="sm"
                hasIconOnly
                renderIcon={Subtract}
                iconDescription={it.partita.meno(it.azioni[nome].nome)}
                disabled={bozza.azioni[nome] === 0}
                onClick={() => cambiaAzione(nome, -1)}
              />
              <output aria-label={it.azioni[nome].nome}>{bozza.azioni[nome]}</output>
              <Button
                kind="tertiary"
                size="sm"
                hasIconOnly
                renderIcon={Add}
                iconDescription={it.partita.piu(it.azioni[nome].nome)}
                disabled={rimasto <= 0}
                onClick={() => cambiaAzione(nome, 1)}
              />
            </div>
          </li>
        ))}
      </ul>

      <h3 className="posta-sottotitolo">{it.riconversioni.titolo}</h3>
      <p className="posta-aiuto">{it.riconversioni.aiuto}</p>
      {vista.raccomandazione && <p className="posta-aiuto">{it.riconversioni.raccomandazione(vista.raccomandazione.restanti)}</p>}
      {vista.inArrivo.length > 0 && (
        <p className="posta-aiuto">
          {it.riconversioni.inArrivo}:{' '}
          {vista.inArrivo
            .map((r) => {
              const parti = ['E', 'K', 'S'].filter((c) => r[c]).map((c) => `${segno(r[c])} ${it.capitaliBrevi[c].toLowerCase()}`);
              return `${parti.join(', ')} ${it.riconversioni.tra(r.tra)}`;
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
                labelText={it.riconversioni.nomi[r.id]}
                checked={scelta}
                disabled={impedita}
                onChange={() => alternaRiconversione(r.id)}
              />
              <span className="posta-aiuto posta-riconversione-testo">
                {it.riconversioni.spende(r)}; {it.riconversioni.ottiene(r)}.{!r.possibile && !scelta ? ` ${it.riconversioni.manca}.` : ''}
              </span>
            </li>
          );
        })}
      </ul>

      <h3 className="posta-sottotitolo">{it.partita.altreAzioni}</h3>
      <Select
        id="cambio-campo"
        labelText={it.partita.cambioCampo}
        helperText={it.partita.cambioCampoAiuto(C.cambioCampo.tempo)}
        value={bozza.campo === null ? '' : String(bozza.campo)}
        onChange={(e) => scegliCampo(e.target.value === '' ? null : Number(e.target.value))}
      >
        <SelectItem value="" text={it.partita.restaCampo(it.campi[vista.famiglia.campo])} />
        {altri.map((c) => (
          <SelectItem
            key={c.id}
            value={String(c.indice)}
            disabled={c.attesa > 0}
            text={`${it.campi[c.id]}: ${c.attesa > 0 ? it.partita.campoAttesa(c.attesa) : it.partita.campoStima(c.rangoStimato, c.redditoStimato)}`}
          />
        ))}
      </Select>

      <Select
        id="socioanalisi"
        labelText={it.partita.socioanalisi}
        helperText={it.partita.socioanalisiAiuto(C.socioanalisi.tempo)}
        value={bozza.socioanalisi === null ? '' : String(bozza.socioanalisi)}
        onChange={(e) => scegliSocioanalisi(e.target.value === '' ? null : Number(e.target.value))}
      >
        <SelectItem value="" text={it.partita.socioanalisiNessuna} />
        {AMBITI.map((amb, i) => (
          <SelectItem key={amb} value={String(i)} text={it.ambiti[amb]} />
        ))}
      </Select>
    </div>
  );
}
