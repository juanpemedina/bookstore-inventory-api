import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
  timeout: 10_000,
})

export function getStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}

export function getFieldErrors(error: unknown): Record<string, string> {
  if (!axios.isAxiosError(error) || error.response?.status !== 400) return {}
  const data: unknown = error.response.data
  if (!data || typeof data !== 'object') return {}
  return Object.fromEntries(
    Object.entries(data).map(([field, value]) => [
      field,
      Array.isArray(value) ? value.join(' ') : String(value),
    ]),
  )
}

export function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return 'Ocurrió un error inesperado.'
  if (!error.response) {
    return 'No se pudo conectar con el servidor.'
  }

  const { status, data } = error.response
  switch (status) {
    case 400:
      return `Datos inválidos (400). ${Object.values(getFieldErrors(error)).join(' ')}`
    case 404:
      return 'No encontramos lo que buscas (404).'
    case 500:
      return 'Error interno del servidor (500). Intenta de nuevo.'
    case 503:
      return `Servicio no disponible (503). ${(data as { detail?: string })?.detail ?? ''}`
    default:
      return `La petición falló (${status}).`
  }
}
