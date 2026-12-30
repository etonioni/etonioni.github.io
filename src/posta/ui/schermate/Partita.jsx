import { useMemo, useState } from 'react';
import { Button, InlineNotification, Tab, TabList, TabPanel, TabPanels, Tabs } from '@carbon/react';
import { usaPartita, scelteDaBozza } from '../../store/partita.js';
import { anteprimaEffetti, vistaGiocatore } from '../../engine/vista.js';
import { obiettivoPosta, partenzaPosta } from '../../engine/bilancio.js';
import { tx } from '../../testi/index.js';
import PannelloFamiglia from '../componenti/PannelloFamiglia.jsx';
import SchedaTurno from '../componenti/SchedaTurno.jsx';
import SchedaStile from '../componenti/SchedaStile.jsx';
import SchedaSocieta from '../componenti/SchedaSocieta.jsx';
import SchedaCampi from '../componenti/SchedaCampi.jsx';
import EventoDialogo from '../componenti/EventoDialogo.jsx';
import Cronaca from '../componenti/Cronaca.jsx';
import BarraTurno from '../componenti/BarraTurno.jsx';
import Generazione from '../componenti/Generazione.jsx';
import { RigaVersione } from '../componenti/Versione.jsx';
import { EsportaPartita } from '../componenti/FileSalvataggio.jsx';

export default function Partita() {
  const { partita, posta, ranghiAttesi, bozza, cronaca, generazione, conservata, esci, vaiA } = usaPartita();
  const vista = useMemo(() => vistaGiocatore(partita), [partita]);
  const { seme, origine, variante } = partita;
  const partenza = useMemo(() => partenzaPosta(posta, { seme, origine, variante }), [posta, seme, origine, variante]);
  const obiettivo = useMemo(() => obiettivoPosta(posta, partita, ranghiAttesi), [posta, partita, ranghiAttesi]);
  const scelte = scelteDaBozza(partita, bozza);
  const anteprima = useMemo(() => anteprimaEffetti(partita, scelte), [partita, bozza]); // eslint-disable-line react-hooks/exhaustive-deps
  const tempo = vista.famiglia.tempo;
  const vuota = anteprima.tempoSpeso === 0;
  const [scheda, setScheda] = useState(0);

  return (
    <div className="posta-partita">
      {!conservata && <InlineNotification kind="warning" lowContrast hideCloseButton title={tx.partita.senzaSalvataggio} />}
      <div className="posta-griglia">
        <PannelloFamiglia vista={vista} cronaca={cronaca} posta={posta} partenza={partenza} obiettivo={obiettivo} />
        <div className="posta-centro">
          <Tabs onChange={({ selectedIndex }) => setScheda(selectedIndex)}>
            <TabList aria-label={tx.sezioni}>
              <Tab>{tx.partita.schedaTurno}</Tab>
              <Tab>{tx.partita.schedaStile}</Tab>
              <Tab>{tx.partita.schedaSocieta}</Tab>
              <Tab>{tx.partita.schedaCampi}</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <SchedaTurno vista={vista} rimasto={tempo - anteprima.tempoSpeso} />
              </TabPanel>
              <TabPanel>
                <SchedaStile vista={vista} />
              </TabPanel>
              <TabPanel>{scheda === 2 && <SchedaSocieta vista={vista} />}</TabPanel>
              <TabPanel>{scheda === 3 && <SchedaCampi vista={vista} />}</TabPanel>
            </TabPanels>
          </Tabs>
          <div className="posta-azioni posta-piede">
            <EsportaPartita />
            <Button kind="ghost" size="md" onClick={() => vaiA('glossario')}>
              {tx.inizio.glossario}
            </Button>
            <Button kind="ghost" size="md" onClick={() => vaiA('informazioni')}>
              {tx.inizio.informazioni}
            </Button>
            <Button kind="ghost" size="md" onClick={esci}>
              {tx.partita.esci}
            </Button>
          </div>
          <RigaVersione />
        </div>
        <Cronaca cronaca={cronaca} lucidita={vista.lucidita} esperto={vista.esperto} />
      </div>
      <BarraTurno anteprima={anteprima} tempo={tempo} speso={anteprima.tempoSpeso} vuota={vuota} evento={vista.evento} />
      <Generazione esito={generazione} generazione={vista.generazione} finita={vista.finita} />
      {!generazione && <EventoDialogo evento={vista.evento} />}
    </div>
  );
}
