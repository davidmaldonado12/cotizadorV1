export const PESOS = {
  trabajadores: 1,
  areas: 1,
  sistemas: 2,
  terceros: 1,
  datosSensibles: 2,
  biometria: 2,
  dispersion: 1,
  volumenTitulares: 1,
  cargaDocumental: 1,
  validaciones: 1,
  sectorRiesgo: 2,
}

export const MATRIZ_PRECIOS = {
  '1-25': { Baja: { min: 38, max: 46 }, Media: { min: 50, max: 62 }, Alta: { min: 62, max: 76 } },
  '26-100': { Baja: { min: 58, max: 70 }, Media: { min: 72, max: 88 }, Alta: { min: 90, max: 110 } },
  '101-250': { Baja: { min: 88, max: 106 }, Media: { min: 108, max: 130 }, Alta: { min: 132, max: 158 } },
  '251-500': { Baja: { min: 118, max: 142 }, Media: { min: 144, max: 174 }, Alta: { min: 176, max: 212 } },
  '500+': { Baja: { min: 152, max: 182 }, Media: { min: 186, max: 224 }, Alta: { min: 228, max: 274 } },
}

export const MATRIZ_PLAZOS = {
  '1-25': { Baja: '8-12', Media: '12-18', Alta: '18-24' },
  '26-100': { Baja: '12-18', Media: '18-26', Alta: '24-34' },
  '101-250': { Baja: '18-26', Media: '24-34', Alta: '32-44' },
  '251-500': { Baja: '24-32', Media: '30-42', Alta: '40-55' },
  '500+': { Baja: '32-44', Media: '42-58', Alta: '52-70' },
}

export const BANDAS = { BAJA_MAX: 22, MEDIA_MAX: 33 }

export const CATALOGOS = {
  datosSensibles: ['No o aislados', 'Si, acotados', 'Si, relevante/masivo'],
  biometria: ['No aplica', 'Uno, acotado', 'Varios o uso intensivo'],
  dispersion: ['Una sede', 'Varias sedes / regional', 'Cobertura nacional / multisociedad'],
  cargaDocumental: ['Acotada y ordenada', 'Media / parcialmente dispersa', 'Alta / dispersa'],
  validaciones: ['Devolucion simple', 'Sesion formal gerencial', 'Multiples validaciones / comite'],
  sectorRiesgo: ['No regulado / estandar', 'Regulacion especifica', 'Alta regulacion (salud, banca, fintech)'],
}
