// Line chart of time series. Loaded with React.lazy.
import { useMemo } from 'react';
import { LineChart } from '@carbon/charts-react';
import '@carbon/charts-react/styles.css';
import { datiLinee, opzioniLinee } from './dati.js';
import { useMovimentoRidotto, useTemaGrafici } from './tema.js';

export default function Linee({ serie, campo, titolo, asseY, dominio }) {
  const tema = useTemaGrafici();
  const ridotto = useMovimentoRidotto();
  const dati = useMemo(() => datiLinee(serie, campo), [serie, campo]);
  const opzioni = useMemo(
    () => opzioniLinee({ tema, ridotto, titolo, asseY, dominio }),
    [tema, ridotto, titolo, asseY, dominio]
  );
  return <LineChart data={dati} options={opzioni} />;
}
