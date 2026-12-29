// Entry point of the game page, loaded with React.lazy from src/App.jsx.
import { useEffect } from 'react';
import { Column, Grid } from '@carbon/react';
import { usaPartita } from './store/partita.js';
import { tx } from './testi/index.js';
import Inizio from './ui/schermate/Inizio.jsx';
import NuovaPartita from './ui/schermate/NuovaPartita.jsx';
import Partita from './ui/schermate/Partita.jsx';
import Fine from './ui/schermate/Fine.jsx';
import Glossario from './ui/schermate/Glossario.jsx';
import Informazioni from './ui/schermate/Informazioni.jsx';
import ConfineErrori from './ui/componenti/ConfineErrori.jsx';
import './posta.scss';

const SCHERMATE = { inizio: Inizio, nuova: NuovaPartita, partita: Partita, fine: Fine, glossario: Glossario, informazioni: Informazioni };

export default function Posta() {
  const schermata = usaPartita((s) => s.schermata);
  const partita = usaPartita((s) => s.partita);
  useEffect(() => {
    usaPartita.getState().inizializza();
  }, []);
  const Corrente = (schermata === 'partita' || schermata === 'fine') && !partita ? Inizio : SCHERMATE[schermata] ?? Inizio;

  return (
    <section className="posta-page" aria-labelledby="posta-title">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <h1 id="posta-title" className="page__title">
            {tx.titolo}
          </h1>
          <ConfineErrori>
            <Corrente />
          </ConfineErrori>
        </Column>
      </Grid>
    </section>
  );
}
