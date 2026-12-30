// New game: origin and stake start empty, because each is a choice the player has to
// make. Starting without one shows what is missing. The society code is optional.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, RadioButton, RadioButtonGroup, TextInput } from '@carbon/react';
import { nuovoCodice, usaPartita } from '../../store/partita.js';
import { NUMERO_FAMIGLIE, ORIGINI } from '../../data/origini.js';
import { POSTE } from '../../data/poste.js';
import { CONFIG as C } from '../../engine/config.js';
import { creaSocieta } from '../../engine/init.js';
import { obiettivoPosta } from '../../engine/bilancio.js';
import Traguardo from '../componenti/Traguardo.jsx';
import { tx } from '../../testi/index.js';

export default function NuovaPartita() {
  const { nuovaPartita, vaiA, prevediObiettivo, ranghiAttesi } = usaPartita();
  const [origine, setOrigine] = useState('');
  const [posta, setPosta] = useState('');
  const [codice, setCodice] = useState('');
  const [provato, setProvato] = useState(false); // tried to start: show what is missing
  const modulo = useRef(null);

  // The numbers of each stake depend on the society: with no code typed, the random
  // one is drawn now, so that the numbers shown are those of the game that starts.
  const [codiceCasuale] = useState(nuovoCodice);
  const seme = codice.trim().toUpperCase() || codiceCasuale;
  const societa = useMemo(() => (origine === '' ? null : creaSocieta({ seme, origine })), [seme, origine]);
  useEffect(() => {
    if (origine !== '') prevediObiettivo({ seme, origine });
  }, [seme, origine, prevediObiettivo]);

  const mancaOrigine = provato && origine === '';
  const mancaPosta = provato && posta === '';
  const errore = (id, testo) => (
    <span id={id} role="alert">
      {testo}
    </span>
  );

  return (
    <form
      ref={modulo}
      className="posta-modulo"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (origine === '' || posta === '') {
          setProvato(true);
          const gruppo = origine === '' ? 'origine' : 'posta';
          modulo.current.querySelector(`input[name="${gruppo}"]`)?.focus();
          return;
        }
        nuovaPartita({ origine, posta, codice: seme });
      }}
    >
      <h2 className="card__title">{tx.nuova.titolo}</h2>

      <RadioButtonGroup
        legendText={tx.nuova.origine}
        name="origine"
        valueSelected={origine}
        onChange={setOrigine}
        orientation="vertical"
        required
        invalid={mancaOrigine}
        invalidText={errore('manca-origine', tx.nuova.mancaOrigine)}
        {...(mancaOrigine ? { 'aria-describedby': 'manca-origine' } : {})}
      >
        {ORIGINI.map((o) => (
          <RadioButton key={o.id} id={`origine-${o.id}`} value={o.id} labelText={`${tx.origini[o.id].nome}. ${tx.origini[o.id].testo}`} />
        ))}
      </RadioButtonGroup>

      <RadioButtonGroup
        legendText={tx.nuova.posta}
        helperText={tx.nuova.postaAiuto}
        name="posta"
        valueSelected={posta}
        onChange={setPosta}
        orientation="vertical"
        required
        invalid={mancaPosta}
        invalidText={errore('manca-posta', tx.nuova.mancaPosta)}
        {...(mancaPosta ? { 'aria-describedby': 'manca-posta' } : {})}
      >
        {POSTE.map((p) => (
          <RadioButton
            key={p.id}
            id={`posta-${p.id}`}
            value={p.id}
            labelText={
              <>
                {`${tx.poste[p.id].nome}. ${tx.poste[p.id].descrizione}`}
                {societa ? (
                  <Traguardo posta={p.id} partenza={obiettivoPosta(p.id, societa, ranghiAttesi)} />
                ) : (
                  <span className="posta-aiuto">{tx.poste[p.id].obiettivo(C.bilancio.poste[p.id], NUMERO_FAMIGLIE)}</span>
                )}
              </>
            }
          />
        ))}
      </RadioButtonGroup>

      <TextInput
        id="codice-societa"
        labelText={tx.nuova.codice}
        helperText={tx.nuova.codiceAiuto}
        value={codice}
        maxLength={12}
        onChange={(e) => setCodice(e.target.value)}
      />

      <div className="posta-azioni">
        <Button type="submit" kind="primary">
          {tx.nuova.inizia}
        </Button>
        <Button kind="secondary" onClick={() => vaiA('inizio')}>
          {tx.nuova.indietro}
        </Button>
      </div>
    </form>
  );
}
