import { useState } from 'react';
import { Button, RadioButton, RadioButtonGroup, TextInput } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { ORIGINI } from '../../data/origini.js';
import { POSTE } from '../../data/poste.js';
import { tx } from '../../testi/index.js';

export default function NuovaPartita() {
  const { nuovaPartita, vaiA } = usaPartita();
  const [origine, setOrigine] = useState('operai');
  const [posta, setPosta] = useState('ascesa');
  const [codice, setCodice] = useState('');

  return (
    <form
      className="posta-modulo"
      onSubmit={(e) => {
        e.preventDefault();
        nuovaPartita({ origine, posta, codice });
      }}
    >
      <h2 className="card__title">{tx.nuova.titolo}</h2>

      <RadioButtonGroup legendText={tx.nuova.origine} name="origine" valueSelected={origine} onChange={setOrigine} orientation="vertical">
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
      >
        {POSTE.map((p) => (
          <RadioButton key={p.id} id={`posta-${p.id}`} value={p.id} labelText={`${tx.poste[p.id].nome}. ${tx.poste[p.id].descrizione}`} />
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
