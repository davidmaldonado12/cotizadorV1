import { BANDAS, MATRIZ_PLAZOS, MATRIZ_PRECIOS, PESOS } from '../constants/matriz'

const normalize = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()

export function getTramo(trabajadores) {
  const n = Number(trabajadores)
  if (n <= 25) return '1-25'
  if (n <= 100) return '26-100'
  if (n <= 250) return '101-250'
  if (n <= 500) return '251-500'
  return '500+'
}

export function getScoreBruto(variable, valor) {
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

export function calcularScoring(form) {
  const variables = [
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

  const desglose = variables.map(([key, label]) => {
    const scoreBruto = getScoreBruto(key, form[key])
    const peso = PESOS[key]
    return {
      key,
      label,
      valor: form[key],
      peso,
      scoreBruto,
      scorePonderado: scoreBruto * peso,
    }
  })

  const puntajeTotal = desglose.reduce((acc, item) => acc + item.scorePonderado, 0)
  const banda = puntajeTotal <= BANDAS.BAJA_MAX ? 'Baja' : puntajeTotal <= BANDAS.MEDIA_MAX ? 'Media' : 'Alta'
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
