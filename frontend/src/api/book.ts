import { api } from './client'

export const PAGE_SIZE = 10

export interface BookInput {
  title: string
  author: string
  isbn: string
  cost_usd: number
  stock_quantity: number
  category: string
  supplier_country: string
}

export interface Book extends BookInput {
  id: number
  selling_price_local: number | null
  created_at: string
  updated_at: string
}

export interface Page<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface PriceCalculation {
  book_id: number
  cost_usd: number
  exchange_rate: number
  cost_local: number
  margin_percentage: number
  selling_price_local: number
  currency: string
  calculation_timestamp: string
  rate_source: 'api' | 'default'
}

export type BookFilter =
  | { type: 'all' }
  | { type: 'category'; category: string }
  | { type: 'lowStock'; threshold: number }

export async function listBooks(filter: BookFilter, page: number, signal?: AbortSignal) {
  let url = '/books'
  const params: Record<string, string | number> = { page, page_size: PAGE_SIZE }

  if (filter.type === 'category') {
    url = '/books/search'
    params.category = filter.category
  } else if (filter.type === 'lowStock') {
    url = '/books/low-stock'
    params.threshold = filter.threshold
  }

  const { data } = await api.get<Page<Book>>(url, { params, signal })
  return data
}

export async function getBook(id: number, signal?: AbortSignal) {
  const { data } = await api.get<Book>(`/books/${id}`, { signal })
  return data
}

export async function createBook(input: BookInput) {
  const { data } = await api.post<Book>('/books', input)
  return data
}

export async function updateBook(id: number, input: BookInput) {
  const { data } = await api.put<Book>(`/books/${id}`, input)
  return data
}

export async function deleteBook(id: number) {
  await api.delete(`/books/${id}`)
}

export async function calculatePrice(id: number) {
  const { data } = await api.post<PriceCalculation>(`/books/${id}/calculate-price`)
  return data
}
