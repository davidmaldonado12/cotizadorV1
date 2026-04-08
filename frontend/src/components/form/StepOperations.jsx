import FormField from '../ui/FormField'

export default function StepOperations({ form, updateField, errors }) {
  return (
    <section className="panel">
      <h2>Variables operativas</h2>
      <div className="form-grid">
        <FormField
          label="Trabajadores"
          type="number"
          value={form.trabajadores}
          onChange={(value) => updateField('trabajadores', value)}
          error={errors.trabajadores}
        />
        <FormField
          label="Areas involucradas"
          type="number"
          value={form.areas}
          onChange={(value) => updateField('areas', value)}
          error={errors.areas}
        />
        <FormField
          label="Sistemas que tratan datos"
          type="number"
          value={form.sistemas}
          onChange={(value) => updateField('sistemas', value)}
          error={errors.sistemas}
        />
        <FormField
          label="Terceros con acceso"
          type="number"
          value={form.terceros}
          onChange={(value) => updateField('terceros', value)}
          error={errors.terceros}
        />
        <FormField
          label="Volumen de titulares"
          type="number"
          value={form.volumenTitulares}
          onChange={(value) => updateField('volumenTitulares', value)}
          error={errors.volumenTitulares}
        />
        <FormField
          label="Carga documental"
          type="select"
          value={form.cargaDocumental}
          options={['Acotada y ordenada', 'Media / parcialmente dispersa', 'Alta / dispersa']}
          onChange={(value) => updateField('cargaDocumental', value)}
          error={errors.cargaDocumental}
        />
        <FormField
          label="Validaciones ejecutivas"
          type="select"
          value={form.validaciones}
          options={['Devolucion simple', 'Sesion formal gerencial', 'Multiples validaciones / comite']}
          onChange={(value) => updateField('validaciones', value)}
          error={errors.validaciones}
        />
        <FormField
          label="Dispersion geografica"
          type="select"
          value={form.dispersion}
          options={['Una sede', 'Varias sedes / regional', 'Cobertura nacional / multisociedad']}
          onChange={(value) => updateField('dispersion', value)}
          error={errors.dispersion}
        />
      </div>
    </section>
  )
}
