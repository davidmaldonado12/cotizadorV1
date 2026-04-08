export default function StepReview({ form, results }) {
  return (
    <section className="panel">
      <h2>Revision final</h2>
      <div className="review-grid">
        <div className="review-card">
          <span>Empresa</span>
          <strong>{form.empresa || 'Sin nombre'}</strong>
        </div>
        <div className="review-card">
          <span>Consultor</span>
          <strong>{form.consultor || 'Sin asignar'}</strong>
        </div>
        <div className="review-card">
          <span>Puntaje</span>
          <strong>{results.puntajeTotal} / 45</strong>
        </div>
        <div className="review-card">
          <span>Banda</span>
          <strong>{results.banda}</strong>
        </div>
        <div className="review-card">
          <span>Rango UF</span>
          <strong>
            {results.precioMin} - {results.precioMax}
          </strong>
        </div>
        <div className="review-card">
          <span>Plazo</span>
          <strong>{results.plazo} dias habiles</strong>
        </div>
      </div>
    </section>
  )
}
