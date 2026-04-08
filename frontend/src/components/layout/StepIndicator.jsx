const steps = [
  { id: 1, title: 'Datos generales' },
  { id: 2, title: 'Variables operativas' },
  { id: 3, title: 'Variables de riesgo' },
  { id: 4, title: 'Revision' },
]

export default function StepIndicator({ currentStep }) {
  return (
    <div className="step-list">
      {steps.map((step) => (
        <div key={step.id} className={`step-item ${currentStep === step.id ? 'active' : currentStep > step.id ? 'done' : ''}`}>
          <div className="step-index">{step.id}</div>
          <div>
            <strong>{step.title}</strong>
          </div>
        </div>
      ))}
    </div>
  )
}
