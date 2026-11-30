import { Link, useNavigate } from 'react-router-dom'
import { ErrorState } from '../../../components/ErrorState'
import { Spinner } from '../../../components/Spinner'
import { BookForm } from '../components/BookForm'
import { useBook, useSaveBook } from '../hooks'

export function BookEditPage({ id }: { id: number }) {
  const navigate = useNavigate()
  const book = useBook(id)
  const save = useSaveBook(id)

  if (book.isPending) return <Spinner label="Cargando libro…" />
  if (book.isError) {
    return (
      <ErrorState error={book.error} onRetry={() => void book.refetch()}>
        <Link className="button" to="/">
          Volver al inventario
        </Link>
      </ErrorState>
    )
  }

  const { title, author, isbn, cost_usd, stock_quantity, category, supplier_country } = book.data

  return (
    <>
      <h1>Editar libro</h1>
      <BookForm
        key={id}
        defaultValues={{
          title,
          author,
          isbn,
          cost_usd,
          stock_quantity,
          category,
          supplier_country,
        }}
        submitLabel="Guardar cambios"
        cancelTo={`/books/${id}`}
        isSaving={save.isPending}
        serverError={save.error}
        onSubmit={(values) => save.mutate(values, { onSuccess: () => navigate(`/books/${id}`) })}
      />
    </>
  )
}
