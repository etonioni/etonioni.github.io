// Glossary: the terms of the game, one accordion item each.
import { Accordion, AccordionItem, Button } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { tx } from '../../testi/index.js';

export default function Glossario() {
  const indietro = usaPartita((s) => s.indietro);
  const g = tx.glossario;
  return (
    <div className="posta-servizio">
      <h2 className="card__title">{g.titolo}</h2>
      <p className="prose">{g.intro}</p>
      <Accordion size="lg">
        {g.voci.map(([termine, definizione]) => (
          <AccordionItem key={termine} title={termine}>
            <p className="prose">{definizione}</p>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="posta-azioni">
        <Button kind="secondary" onClick={indietro}>
          {tx.informazioni.indietro}
        </Button>
      </div>
    </div>
  );
}
