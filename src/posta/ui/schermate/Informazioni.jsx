// Information: what the game is and its declared limits (spec 2, principles 1 and 4).
import { Accordion, AccordionItem, Button } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { tx } from '../../testi/index.js';

export default function Informazioni() {
  const indietro = usaPartita((s) => s.indietro);
  const i = tx.informazioni;
  return (
    <div className="posta-servizio">
      <h2 className="card__title">{i.titolo}</h2>
      <p className="prose">{i.intro}</p>
      <Accordion size="lg">
        {i.sezioni.map((s, n) => (
          <AccordionItem key={s.titolo} title={s.titolo} open={n < 2}>
            {s.testo.map((t) => (
              <p key={t} className="prose">
                {t}
              </p>
            ))}
          </AccordionItem>
        ))}
      </Accordion>
      <div className="posta-azioni">
        <Button kind="secondary" onClick={indietro}>
          {i.indietro}
        </Button>
      </div>
    </div>
  );
}
