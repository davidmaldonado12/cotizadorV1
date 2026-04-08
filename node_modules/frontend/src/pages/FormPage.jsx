import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AppFrame from '../components/layout/AppFrame'
import StepIndicator from '../components/layout/StepIndicator'
import StepGeneral from '../components/form/StepGeneral'
import StepOperations from '../components/form/StepOperations'
import StepRisk from '../components/form/StepRisk'
import StepReview from '../components/form/StepReview'
import { useFormStore } from '../store/useFormStore'

function validateStep(step, form) {
  const errors = {}

  if (step === 1) {
    if (!String(form.empresa).trim()) errors.empresa = 'Empresa es obligatoria'
    if (!String(form.consultor).trim()) errors.consultor = 'Consultor es obligatorio'
  }

  if (step === 2) {
    ;['trabajadores', 'areas', 'sistemas', 'terceros', 'volumenTitulares'].forEach((field) => {
      if (!(Number(form[field]) >= 0)) errors[field] = 'Debe ingresar un numero valido'
    })
    ;['dispersion', 'cargaDocumental', 'validaciones'].forEach((field) => {
      if (!form[field]) errors[field] = 'Debe seleccionar una opcion'
    })
  }

  if (step === 3) {
    ;['datosSensibles', 'biometria', 'sectorRiesgo'].forEach((field) => {
      if (!form[field]) errors[field] = 'Debe seleccionar una opcion'
    })
  }

  return errors
}

export default function FormPage() {
  const navigate = useNavigate()
  const { step } = useParams()
  const stepNumber = Math.min(4, Math.max(1, Number(step || 1)))
  const { form, results, updateField, setStep } = useFormStore()
  const [errors, setErrors] = useState({})
  const sidebar = useMemo(() => <StepIndicator currentStep={stepNumber} />, [stepNumber])

  useEffect(() => {
    setStep(stepNumber)
  }, [setStep, stepNumber])

  const next = () => {
    const validation = validateStep(stepNumber, form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return
    if (stepNumber === 4) {
      navigate('/resultados')
      return
    }
    navigate(`/formulario/${stepNumber + 1}`)
  }

  const previous = () => {
    if (stepNumber > 1) navigate(`/formulario/${stepNumber - 1}`)
  }

  let content = null
  if (stepNumber === 1) content = <StepGeneral form={form} updateField={updateField} errors={errors} />
  if (stepNumber === 2) content = <StepOperations form={form} updateField={updateField} errors={errors} />
  if (stepNumber === 3) content = <StepRisk form={form} updateField={updateField} errors={errors} />
  if (stepNumber === 4) content = <StepReview form={form} results={results} />

  return (
    <AppFrame
      title="Formulario guiado"
      subtitle="La informacion se calcula en tiempo real y replica las reglas de la ficha de precotizacion."
      sidebar={sidebar}
    >
      {content}
      <div className="nav-row panel">
        <Link className="secondary link-button" to="/">
          Volver al inicio
        </Link>
        <div className="button-row">
          <button className="secondary" onClick={previous} disabled={stepNumber === 1}>
            Anterior
          </button>
          <button className="primary" onClick={next}>
            {stepNumber === 4 ? 'Ir a resultados' : 'Siguiente'}
          </button>
        </div>
      </div>
    </AppFrame>
  )
}
