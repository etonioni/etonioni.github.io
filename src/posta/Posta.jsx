// Entry point of the game page, loaded with React.lazy from src/App.jsx.
import { Column, Grid } from '@carbon/react';
import './posta.scss';

export default function Posta() {
  return (
    <section className="posta-page" lang="it" aria-labelledby="posta-title">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <h1 id="posta-title" className="page__title">
            La posta in gioco
          </h1>
        </Column>
      </Grid>
    </section>
  );
}
