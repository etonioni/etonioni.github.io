import { frasiCronaca, it } from '../../testi/it.js';

export default function Cronaca({ cronaca }) {
  const frasi = cronaca.length ? frasiCronaca(cronaca) : [];
  return (
    <aside className="posta-cronaca" aria-label={it.partita.cronaca}>
      <h2 className="card__title">{it.partita.cronaca}</h2>
      {frasi.length === 0 ? (
        <p className="posta-aiuto">{it.partita.cronacaVuota}</p>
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
