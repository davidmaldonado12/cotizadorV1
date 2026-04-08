const { calcularScoring } = require('./scoring')

const sample = {
  empresa: 'Empresa de Prueba',
  fecha: '2026-04-08',
  consultor: 'Landa',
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

const result = calcularScoring(sample)
console.log(JSON.stringify(result, null, 2))
