import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  calculatePrice,
  createBook,
  deleteBook,
  getBook,
  listBooks,
  updateBook,
  type Book,
  type BookFilter,
  type BookInput,
} from '../../api/book'
import { getErrorMessage } from '../../api/client'

const bookKeys = {
  lists: ['books', 'list'] as const,
  list: (filter: BookFilter, page: number) => ['books', 'list', filter, page] as const,
  detail: (id: number) => ['books', 'detail', id] as const,
}

const showError = (error: unknown) => toast.error(getErrorMessage(error))

export function useBooks(filter: BookFilter, page: number) {
  return useQuery({
    queryKey: bookKeys.list(filter, page),
    queryFn: ({ signal }) => listBooks(filter, page, signal),
    placeholderData: keepPreviousData,
  })
}

export function useBook(id: number) {
  return useQuery({
    queryKey: bookKeys.detail(id),
    queryFn: ({ signal }) => getBook(id, signal),
  })
}

/** Crea si no recibe id actualiza si lo recibe. */
export function useSaveBook(id?: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: BookInput) => (id ? updateBook(id, input) : createBook(input)),
    onSuccess: (book) => {
      queryClient.setQueryData(bookKeys.detail(book.id), book)
      void queryClient.invalidateQueries({ queryKey: bookKeys.lists })
      toast.success(id ? 'Libro actualizado' : 'Libro creado')
    },
    onError: showError,
  })
}

export function useDeleteBook(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => deleteBook(id),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: bookKeys.detail(id) })
      void queryClient.invalidateQueries({ queryKey: bookKeys.lists })
      toast.success('Libro eliminado')
    },
    onError: showError,
  })
}

export function useCalculatePrice(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => calculatePrice(id),
    onSuccess: (result) => {
      queryClient.setQueryData<Book>(bookKeys.detail(id), (book) =>
        book ? { ...book, selling_price_local: result.selling_price_local } : book,
      )
      void queryClient.invalidateQueries({ queryKey: bookKeys.lists })
      if (result.rate_source === 'default') {
        toast.warning('Precio calculado con la tasa por defecto')
      } else {
        toast.success('Precio calculado')
      }
    },
    onError: showError,
  })
}
