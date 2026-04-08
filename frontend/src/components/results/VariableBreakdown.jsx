export default function VariableBreakdown({ rows }) {
  return (
    <div className="panel">
      <h2>Desglose por variable</h2>
      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Valor</th>
            <th>Peso</th>
            <th>Bruto</th>
            <th>Pond.</th>
            <th>Visual</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.key}>
              <td>{item.label}</td>
              <td>{String(item.valor)}</td>
              <td>{item.peso}x</td>
              <td>{item.scoreBruto}</td>
              <td>{item.scorePonderado}</td>
              <td>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(item.scorePonderado / 6) * 100}%` }} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
