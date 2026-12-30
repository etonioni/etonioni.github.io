import { tx } from '../../testi/index.js';

/**
 * The numbers of a stake: where the family starts, where it is now (only during the
 * game) and what it has to reach. Spans, because it also goes inside a label.
 */
export default function Traguardo({ posta, partenza, ora = null }) {
  const t = tx.partita.obiettivo;
  const righe = [
    [t.partenza, t[posta].valore(partenza)],
    ...(ora ? [[t.ora, t[posta].valore(ora)]] : []),
    [t.arrivo, t[posta].arrivo(ora ?? partenza)],
  ];
  return (
    <span className="posta-traguardo">
      {righe.map(([nome, testo]) => (
        <span key={nome} className="posta-aiuto">
          <strong>{nome}:</strong> {testo}.
        </span>
      ))}
    </span>
  );
}
