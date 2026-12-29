// Social map. Loaded with React.lazy, together with the styles of Carbon Charts.
import { useMemo } from 'react';
import { ComboChart } from '@carbon/charts-react';
import '@carbon/charts-react/styles.css';
import { datiMappa, opzioniMappa } from './dati.js';
import { useMovimentoRidotto, useTemaGrafici } from './tema.js';

export default function Mappa({ societa }) {
  const tema = useTemaGrafici();
  const ridotto = useMovimentoRidotto();
  const dati = useMemo(() => datiMappa(societa), [societa]);
  const conScia = (societa.scia?.length ?? 0) > 1;
  const opzioni = useMemo(() => opzioniMappa({ tema, ridotto, conScia }), [tema, ridotto, conScia]);
  return <ComboChart data={dati} options={opzioni} />;
}
