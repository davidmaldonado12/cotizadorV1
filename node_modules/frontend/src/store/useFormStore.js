import { create } from 'zustand'
import { calcularScoring } from '../logic/scoring'

const today = new Date().toISOString().slice(0, 10)

export const INITIAL_FORM = {
  empresa: '',
  fecha: today,
  consultor: '',
  observaciones: '',
  trabajadores: 80,
  areas: 4,
  sistemas: 4,
  terceros: 4,
  datosSensibles: 'Si, acotados',
  biometria: 'No aplica',
  dispersion: 'Una sede',
  volumenTitulares: 1200,
  cargaDocumental: 'Media / parcialmente dispersa',
  validaciones: 'Sesion formal gerencial',
  sectorRiesgo: 'No regulado / estandar',
}

export const useFormStore = create((set, get) => ({
  form: INITIAL_FORM,
  currentStep: 1,
  results: calcularScoring(INITIAL_FORM),
  updateField: (field, value) =>
    set((state) => ({
      form: { ...state.form, [field]: value },
      results: calcularScoring({ ...state.form, [field]: value }),
    })),
  setStep: (step) => set({ currentStep: step }),
  calculate: () => {
    const results = calcularScoring(get().form)
    set({ results })
    return results
  },
  reset: () => set({ form: INITIAL_FORM, currentStep: 1, results: calcularScoring(INITIAL_FORM) }),
}))
