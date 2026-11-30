const decimal = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatNumber = (value: number) => decimal.format(value)

export const formatMoney = (value: number, currency: string) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency }).format(value)

export const formatRate = (value: number) =>
  new Intl.NumberFormat('es-MX', { maximumFractionDigits: 4 }).format(value)

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
