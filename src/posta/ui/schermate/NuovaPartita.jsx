import { useState } from 'react';
import { Button, RadioButton, RadioButtonGroup, TextInput } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { ORIGINI } from '../../data/origini.js';
import { POSTE } from '../../data/poste.js';
import { it } from '../../testi/it.js';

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
      <h2 className="card__title">{it.nuova.titolo}</h2>

      <RadioButtonGroup legendText={it.nuova.origine} name="origine" valueSelected={origine} onChange={setOrigine} orientation="vertical">
        {ORIGINI.map((o) => (
          <RadioButton key={o.id} id={`origine-${o.id}`} value={o.id} labelText={`${it.origini[o.id].nome}. ${it.origini[o.id].testo}`} />
        ))}
      </RadioButtonGroup>

      <RadioButtonGroup
        legendText={it.nuova.posta}
        helperText={it.nuova.postaAiuto}
        name="posta"
        valueSelected={posta}
        onChange={setPosta}
        orientation="vertical"
      >
        {POSTE.map((p) => (
          <RadioButton key={p.id} id={`posta-${p.id}`} value={p.id} labelText={`${p.nome}. ${p.descrizione}`} />
        ))}
      </RadioButtonGroup>

      <TextInput
        id="codice-societa"
        labelText={it.nuova.codice}
        helperText={it.nuova.codiceAiuto}
        value={codice}
        maxLength={12}
        onChange={(e) => setCodice(e.target.value)}
      />

      <div className="posta-azioni">
        <Button type="submit" kind="primary">
          {it.nuova.inizia}
        </Button>
        <Button kind="secondary" onClick={() => vaiA('inizio')}>
          {it.nuova.indietro}
        </Button>
      </div>
    </form>
  );
}
