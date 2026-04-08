import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className="app-shell">
      <section className="hero">
        <div>
          <span className="eyebrow">Moore-Landa</span>
          <h1>Diagnostico y precotizacion Ley 21.719</h1>
          <p>
            Flujo interno para evaluar complejidad operativa, asignar banda de riesgo y construir una
            cotizacion consistente con la ficha Excel de referencia.
          </p>
          <div className="cta-row">
            <Link className="primary link-button" to="/formulario/1">
              Iniciar evaluacion
            </Link>
            <Link className="secondary link-button" to="/resultados">
              Ver resultados actuales
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <div className="metric">11</div>
          <p>Variables ponderadas</p>
          <div className="metric">15-45</div>
          <p>Rango de puntaje total</p>
        </div>
      </section>
    </div>
  )
}
