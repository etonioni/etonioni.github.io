// Collapsible table: the text alternative of a chart or a list of numbers.
export default function Tabella({ titolo, colonne, righe }) {
  return (
    <details className="posta-dettagli">
      <summary>{titolo}</summary>
      <div className="posta-scorrevole" role="region" aria-label={titolo} tabIndex={0}>
        <table className="posta-tabella">
          <thead>
            <tr>
              {colonne.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {righe.map((r) => (
              <tr key={r[0]}>
                {r.map((cella, i) => (i === 0 ? <th key={i} scope="row">{cella}</th> : <td key={i}>{cella}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
