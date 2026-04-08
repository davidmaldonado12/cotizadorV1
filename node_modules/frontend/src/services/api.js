import axios from 'axios'

const api = axios.create({
  baseURL: '/',
})

export async function exportarExcel(form) {
  const response = await api.post('/api/export', form, {
    responseType: 'blob',
  })
  return response.data
}

export default api
