import { Link } from 'react-router-dom'
import AppFrame from '../components/layout/AppFrame'
import StepIndicator from '../components/layout/StepIndicator'
import ScoreGauge from '../components/results/ScoreGauge'
import VariableBreakdown from '../components/results/VariableBreakdown'
import PriceMatrix from '../components/results/PriceMatrix'
import { exportarExcel } from '../services/api'
import { useFormStore } from '../store/useFormStore'
import { useState } from 'react'

export default function ResultsPage() {
  const { form, results, reset } = useFormStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleExport = async () => {
    setLoading(true)
    setError('')
    try {
      const blob = await exportarExcel(form)
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `cotizacion_${form.empresa || 'empresa'}_${form.fecha}.xlsx`
      link.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setError('No se pudo generar el Excel.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppFrame
      title="Resultados y cotizacion"
      subtitle="Vista ejecutiva del puntaje, banda, tramo y recomendacion economica."
      sidebar={<StepIndicator currentStep={4} />}
    >
      <div className="results-grid">
        <section className="panel summary-panel">
          <h2>Resumen ejecutivo</h2>
          <div className="summary-header">
            <ScoreGauge score={results.puntajeTotal} banda={results.banda} />
            <div className="summary-list">
              <div>
                <span>Empresa</span>
                <strong>{form.empresa || 'Sin nombre'}</strong>
              </div>
              <div>
                <span>Tramo</span>
                <strong>{results.tramo}</strong>
              </div>
              <div>
                <span>Rango</span>
                <strong>
                  UF {results.precioMin} - UF {results.precioMax}
                </strong>
              </div>
              <div>
                <span>Recomendado</span>
                <strong>UF {results.precioRec}</strong>
              </div>
              <div>
                <span>Plazo</span>
                <strong>{results.plazo} dias habiles</strong>
              </div>
              <div>
                <span>Consultor</span>
                <strong>{form.consultor || 'Sin asignar'}</strong>
              </div>
            </div>
          </div>
          <div className="button-row">
            <Link className="secondary link-button" to="/formulario/1">
              Editar ficha
            </Link>
            <button className="secondary" onClick={reset}>
              Reiniciar
            </button>
            <button className="primary" onClick={handleExport} disabled={loading}>
              {loading ? 'Generando...' : 'Exportar Excel'}
            </button>
          </div>
          {error ? <p className="error">{error}</p> : null}
        </section>
      </div>
      <VariableBreakdown rows={results.desglose} />
      <PriceMatrix tramo={results.tramo} banda={results.banda} tabla={results.tablaPreciosTramo} />
    </AppFrame>
  )
}
