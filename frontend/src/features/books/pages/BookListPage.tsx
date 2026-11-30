import { Link, useSearchParams } from 'react-router-dom'
import { PAGE_SIZE, type BookFilter } from '../../../api/book'
import { ErrorState } from '../../../components/ErrorState'
import { Pagination } from '../../../components/Pagination'
import { Spinner } from '../../../components/Spinner'
import { BookTable } from '../components/BookTable'
import { Filters } from '../components/Filters'
import { useBooks } from '../hooks'

// El filtro y la página viven en la URL: se conservan al volver atrás o recargar
function readFilter(params: URLSearchParams): BookFilter {
  const category = params.get('category')?.trim()
  if (category) return { type: 'category', category }

  const low = params.get('low')
  if (low && /^\d+$/.test(low)) return { type: 'lowStock', threshold: Number(low) }

  return { type: 'all' }
}

function writeParams(filter: BookFilter, page: number) {
  const params: Record<string, string> = {}
  if (filter.type === 'category') params.category = filter.category
  if (filter.type === 'lowStock') params.low = String(filter.threshold)
  if (page > 1) params.page = String(page)
  return params
}

export function BookListPage() {
  const [params, setParams] = useSearchParams()
  const filter = readFilter(params)
  const page = Math.max(1, Math.floor(Number(params.get('page')) || 1))
  const books = useBooks(filter, page)

  const goToPage = (next: number) => setParams(writeParams(filter, next))

  // Si se borra el último libro de una página, vuelve a la anterior
  const handleDeleted = () => {
    if (page > 1 && books.data?.results.length === 1) goToPage(page - 1)
  }

  const totalPages = Math.max(1, Math.ceil((books.data?.count ?? 0) / PAGE_SIZE))

  return (
    <>
      <div className="page-header">
        <h1>Inventario</h1>
        {books.isFetching && !books.isPending && <Spinner label="Actualizando…" />}
      </div>

      <Filters
        key={JSON.stringify(filter)}
        filter={filter}
        onChange={(next) => setParams(writeParams(next, 1))}
      />

      {books.isPending ? (
        <Spinner label="Cargando libros…" />
      ) : books.isError ? (
        <ErrorState error={books.error} onRetry={() => void books.refetch()}>
          {page > 1 && (
            <button type="button" className="button" onClick={() => goToPage(1)}>
              Ir a la primera página
            </button>
          )}
        </ErrorState>
      ) : books.data.results.length === 0 ? (
        <div className="card empty">
          <p>No hay libros {filter.type === 'all' ? 'registrados' : 'con este filtro'}.</p>
          {filter.type === 'all' && (
            <Link className="button button--primary" to="/books/new">
              Crear el primero
            </Link>
          )}
        </div>
      ) : (
        <>
          <p className="muted">{books.data.count} libro(s)</p>
          <BookTable books={books.data.results} onDeleted={handleDeleted} />
          <Pagination
            page={page}
            totalPages={totalPages}
            disabled={books.isPlaceholderData}
            onChange={goToPage}
          />
        </>
      )}
    </>
  )
}
