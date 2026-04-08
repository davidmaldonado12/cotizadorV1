const PESOS = {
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

const MATRIZ_PRECIOS = {
  '1-25': { Baja: { min: 38, max: 46 }, Media: { min: 50, max: 62 }, Alta: { min: 62, max: 76 } },
  '26-100': { Baja: { min: 58, max: 70 }, Media: { min: 72, max: 88 }, Alta: { min: 90, max: 110 } },
  '101-250': { Baja: { min: 88, max: 106 }, Media: { min: 108, max: 130 }, Alta: { min: 132, max: 158 } },
  '251-500': { Baja: { min: 118, max: 142 }, Media: { min: 144, max: 174 }, Alta: { min: 176, max: 212 } },
  '500+': { Baja: { min: 152, max: 182 }, Media: { min: 186, max: 224 }, Alta: { min: 228, max: 274 } },
}

const MATRIZ_PLAZOS = {
  '1-25': { Baja: '8-12', Media: '12-18', Alta: '18-24' },
  '26-100': { Baja: '12-18', Media: '18-26', Alta: '24-34' },
  '101-250': { Baja: '18-26', Media: '24-34', Alta: '32-44' },
  '251-500': { Baja: '24-32', Media: '30-42', Alta: '40-55' },
  '500+': { Baja: '32-44', Media: '42-58', Alta: '52-70' },
}

const normalize = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()

function getTramo(trabajadores) {
  const n = Number(trabajadores)
  if (n <= 25) return '1-25'
  if (n <= 100) return '26-100'
  if (n <= 250) return '101-250'
  if (n <= 500) return '251-500'
  return '500+'
}

function getScoreBruto(variable, valor) {
  const text = normalize(valor)
  const n = Number(valor)

  switch (variable) {
    case 'trabajadores':
      return n <= 25 ? 1 : n <= 100 ? 2 : 3
    case 'areas':
      return n <= 3 ? 1 : n <= 5 ? 2 : 3
    case 'sistemas':
      return n <= 2 ? 1 : n <= 5 ? 2 : 3
    case 'terceros':
      return n <= 2 ? 1 : n <= 5 ? 2 : 3
    case 'datosSensibles':
      return text === 'no o aislados' ? 1 : text === 'si, acotados' ? 2 : 3
    case 'biometria':
      return text === 'no aplica' ? 1 : text === 'uno, acotado' ? 2 : 3
    case 'dispersion':
      return text === 'una sede' ? 1 : text === 'varias sedes / regional' ? 2 : 3
    case 'volumenTitulares':
      return n <= 500 ? 1 : n <= 5000 ? 2 : 3
    case 'cargaDocumental':
      return text === 'acotada y ordenada' ? 1 : text === 'media / parcialmente dispersa' ? 2 : 3
    case 'validaciones':
      return text === 'devolucion simple' ? 1 : text === 'sesion formal gerencial' ? 2 : 3
    case 'sectorRiesgo':
      return text === 'no regulado / estandar' ? 1 : text === 'regulacion especifica' ? 2 : 3
    default:
      return 1
  }
}

function calcularScoring(form) {
  const definitions = [
    ['trabajadores', 'Trabajadores'],
    ['areas', 'Areas involucradas'],
    ['sistemas', 'Sistemas que tratan datos'],
    ['terceros', 'Terceros con acceso'],
    ['datosSensibles', 'Datos sensibles'],
    ['biometria', 'Biometria / geoloc. / menores'],
    ['dispersion', 'Dispersion geografica'],
    ['volumenTitulares', 'Volumen de titulares'],
    ['cargaDocumental', 'Carga documental'],
    ['validaciones', 'Validaciones ejecutivas'],
    ['sectorRiesgo', 'Sector de riesgo regulatorio'],
  ]

  const desglose = definitions.map(([key, label]) => {
    const peso = PESOS[key]
    const scoreBruto = getScoreBruto(key, form[key])
    return { key, label, valor: form[key], peso, scoreBruto, scorePonderado: peso * scoreBruto }
  })

  const puntajeTotal = desglose.reduce((sum, item) => sum + item.scorePonderado, 0)
  const banda = puntajeTotal <= 22 ? 'Baja' : puntajeTotal <= 33 ? 'Media' : 'Alta'
  const tramo = getTramo(form.trabajadores)
  const precios = MATRIZ_PRECIOS[tramo][banda]

  return {
    puntajeTotal,
    banda,
    tramo,
    precioMin: precios.min,
    precioMax: precios.max,
    precioRec: Math.round((precios.min + precios.max) / 2),
    plazo: MATRIZ_PLAZOS[tramo][banda],
    desglose,
    tablaPreciosTramo: MATRIZ_PRECIOS[tramo],
  }
}

module.exports = { calcularScoring }
