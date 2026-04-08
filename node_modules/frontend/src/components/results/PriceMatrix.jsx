export default function PriceMatrix({ tramo, banda, tabla }) {
  const rows = Object.entries(tabla)

  return (
    <div className="panel">
      <h2>Matriz de precios del tramo {tramo}</h2>
      <table>
        <thead>
          <tr>
            <th>Complejidad</th>
            <th>Min UF</th>
            <th>Max UF</th>
            <th>Medio UF</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([key, values]) => (
            <tr key={key} className={key === banda ? 'row-highlight' : ''}>
              <td>{key}</td>
              <td>{values.min}</td>
              <td>{values.max}</td>
              <td>{Math.round((values.min + values.max) / 2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
