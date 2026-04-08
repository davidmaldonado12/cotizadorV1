const ExcelJS = require('exceljs')

async function buildExcel(form, results) {
  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'Codex'
  workbook.created = new Date()

  const summary = workbook.addWorksheet('Resumen')
  summary.columns = [{ width: 28 }, { width: 36 }, { width: 20 }, { width: 18 }]
  summary.mergeCells('A1:D1')
  summary.getCell('A1').value = 'Moore-Landa | Diagnostico Ley 21.719'
  summary.getCell('A1').font = { bold: true, size: 16, color: { argb: 'FFFFFFFF' } }
  summary.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0B6E4F' } }
  summary.getCell('A1').alignment = { vertical: 'middle', horizontal: 'left' }
  summary.getRow(1).height = 26
  summary.addRow(['Empresa', form.empresa || ''])
  summary.addRow(['Fecha', form.fecha || ''])
  summary.addRow(['Consultor', form.consultor || ''])
  summary.addRow(['Observaciones', form.observaciones || ''])
  summary.addRow([])
  summary.addRow(['Puntaje total', results.puntajeTotal])
  summary.addRow(['Banda', results.banda])
  summary.addRow(['Tramo', results.tramo])
  summary.addRow(['Precio minimo UF', results.precioMin])
  summary.addRow(['Precio maximo UF', results.precioMax])
  summary.addRow(['Precio recomendado UF', results.precioRec])
  summary.addRow(['Plazo dias habiles', results.plazo])

  const detail = workbook.addWorksheet('Desglose')
  detail.columns = [
    { width: 28 },
    { width: 28 },
    { width: 10 },
    { width: 12 },
    { width: 14 },
  ]
  detail.addRow(['Variable', 'Valor', 'Peso', 'Score bruto', 'Score ponderado'])
  results.desglose.forEach((item) => {
    detail.addRow([item.label, String(item.valor ?? ''), item.peso, item.scoreBruto, item.scorePonderado])
  })

  const matrix = workbook.addWorksheet('Matriz')
  matrix.columns = [{ width: 18 }, { width: 14 }, { width: 14 }, { width: 18 }]
  matrix.addRow(['Complejidad', 'Precio min', 'Precio max', 'Precio medio'])
  Object.entries(results.tablaPreciosTramo).forEach(([banda, valores]) => {
    matrix.addRow([banda, valores.min, valores.max, Math.round((valores.min + valores.max) / 2)])
  })

  ;[summary, detail, matrix].forEach((sheet) => {
    sheet.views = [{ showGridLines: false }]
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) {
        row.font = { bold: true }
      }
      row.eachCell((cell) => {
        cell.border = {
          bottom: { style: 'thin', color: { argb: '1FD1D5DB' } },
        }
        cell.alignment = { vertical: 'middle', wrapText: true }
      })
    })
  })

  ;[detail, matrix].forEach((sheet) => {
    sheet.getRow(1).font = { bold: true, color: { argb: 'FF1F2937' } }
    sheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1EDE5' } }
  })

  return workbook
}

module.exports = { buildExcel }
