import FormField from '../ui/FormField'

export default function StepGeneral({ form, updateField, errors }) {
  return (
    <section className="panel">
      <h2>Datos generales</h2>
      <div className="form-grid">
        <FormField label="Empresa" value={form.empresa} onChange={(value) => updateField('empresa', value)} error={errors.empresa} />
        <FormField label="Fecha" type="date" value={form.fecha} onChange={(value) => updateField('fecha', value)} />
        <FormField
          label="Consultor"
          value={form.consultor}
          onChange={(value) => updateField('consultor', value)}
          error={errors.consultor}
        />
        <div className="full">
          <FormField
            label="Observaciones"
            type="textarea"
            value={form.observaciones}
            onChange={(value) => updateField('observaciones', value)}
          />
        </div>
      </div>
    </section>
  )
}
