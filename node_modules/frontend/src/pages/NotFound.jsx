import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="app-shell">
      <section className="panel">
        <h1>Ruta no encontrada</h1>
        <p>La pagina solicitada no existe en este prototipo.</p>
        <Link className="primary link-button" to="/">
          Volver al inicio
        </Link>
      </section>
    </div>
  )
}
