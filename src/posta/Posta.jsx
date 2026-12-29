// Entry point of the game page, loaded with React.lazy from src/App.jsx.
import { useEffect } from 'react';
import { Column, Grid } from '@carbon/react';
import { usaPartita } from './store/partita.js';
import { it } from './testi/it.js';
import Inizio from './ui/schermate/Inizio.jsx';
import NuovaPartita from './ui/schermate/NuovaPartita.jsx';
import Partita from './ui/schermate/Partita.jsx';
import Fine from './ui/schermate/Fine.jsx';
import ConfineErrori from './ui/componenti/ConfineErrori.jsx';
import './posta.scss';

const SCHERMATE = { inizio: Inizio, nuova: NuovaPartita, partita: Partita, fine: Fine };

export default function Posta() {
  const schermata = usaPartita((s) => s.schermata);
  const partita = usaPartita((s) => s.partita);
  useEffect(() => {
    usaPartita.getState().inizializza();
  }, []);
  const Corrente = (schermata === 'partita' || schermata === 'fine') && !partita ? Inizio : SCHERMATE[schermata] ?? Inizio;

  return (
    <section className="posta-page" lang="it" aria-labelledby="posta-title">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <h1 id="posta-title" className="page__title">
            {it.titolo}
          </h1>
          <ConfineErrori>
            <Corrente />
          </ConfineErrori>
        </Column>
      </Grid>
    </section>
  );
}
