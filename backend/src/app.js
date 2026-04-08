require('dotenv').config()

const express = require('express')
const cors = require('cors')
const { calcularScoring } = require('./scoring')
const { buildExcel } = require('./excelBuilder')

const app = express()
const port = process.env.PORT || 3001

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }))
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/export', async (req, res) => {
  try {
    const form = req.body || {}
    const results = calcularScoring(form)
    const workbook = await buildExcel(form, results)
    const safeEmpresa = String(form.empresa || 'empresa').replace(/\s+/g, '_')
    const safeFecha = String(form.fecha || new Date().toISOString().slice(0, 10))

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    res.setHeader('Content-Disposition', `attachment; filename="cotizacion_${safeEmpresa}_${safeFecha}.xlsx"`)

    await workbook.xlsx.write(res)
    res.end()
  } catch (error) {
    res.status(500).json({ error: 'No se pudo generar el archivo', detail: error.message })
  }
})

app.listen(port, () => {
  console.log(`Cotizador backend escuchando en http://localhost:${port}`)
})
