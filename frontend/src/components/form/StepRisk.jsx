import FormField from '../ui/FormField'

export default function StepRisk({ form, updateField, errors }) {
  return (
    <section className="panel">
      <h2>Variables de riesgo</h2>
      <div className="form-grid">
        <FormField
          label="Datos sensibles"
          type="select"
          value={form.datosSensibles}
          options={['No o aislados', 'Si, acotados', 'Si, relevante/masivo']}
          onChange={(value) => updateField('datosSensibles', value)}
          error={errors.datosSensibles}
        />
        <FormField
          label="Biometria / geoloc. / menores"
          type="select"
          value={form.biometria}
          options={['No aplica', 'Uno, acotado', 'Varios o uso intensivo']}
          onChange={(value) => updateField('biometria', value)}
          error={errors.biometria}
        />
        <FormField
          label="Sector de riesgo regulatorio"
          type="select"
          value={form.sectorRiesgo}
          options={['No regulado / estandar', 'Regulacion especifica', 'Alta regulacion (salud, banca, fintech)']}
          onChange={(value) => updateField('sectorRiesgo', value)}
          error={errors.sectorRiesgo}
        />
      </div>
    </section>
  )
}
