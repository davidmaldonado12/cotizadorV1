# Cotizador Ley 21.719

Proyecto web para precotización interna de diagnósticos de adecuación a la Ley 21.719.

## Arquitectura

- `frontend`: React + Vite para el formulario, scoring y resultados.
- `backend`: Express + ExcelJS para exportación del libro `.xlsx`.
- Sin base de datos. Todo el cálculo se hace en memoria.

## Flujo

1. Completar datos generales y 11 variables.
2. Calcular score ponderado, banda, tramo, precio y plazo.
3. Exportar cotización a Excel.

## Desarrollo

```bash
npm install --workspace frontend
npm install --workspace backend
npm run dev --workspace frontend
npm run dev --workspace backend
```

## Caso de calibración

El caso de referencia del Excel debe entregar:

- Puntaje: `25`
- Banda: `Media`
- Tramo: `26-100`
- Rango: `72-88 UF`
- Recomendado: `80 UF`
- Plazo: `18-26`
