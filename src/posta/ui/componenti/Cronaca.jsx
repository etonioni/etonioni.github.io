import { frasiCronaca, tx } from '../../testi/index.js';

export default function Cronaca({ cronaca, lucidita, esperto }) {
  const frasi = cronaca.length ? frasiCronaca(cronaca, lucidita, esperto) : [];
  return (
    <aside className="posta-cronaca" aria-label={tx.partita.cronaca}>
      <h2 className="card__title">{tx.partita.cronaca}</h2>
      {frasi.length === 0 ? (
        <p className="posta-aiuto">{tx.partita.cronacaVuota}</p>
      ) : (
        <ul aria-live="polite">
          {frasi.map((f) => (
            <li key={f.id} className={f.causa ? 'posta-causa' : undefined}>
              {f.testo}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
