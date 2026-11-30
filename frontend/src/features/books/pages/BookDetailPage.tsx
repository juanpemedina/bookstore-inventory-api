import { Link, useNavigate } from 'react-router-dom'
import { ErrorState } from '../../../components/ErrorState'
import { Spinner } from '../../../components/Spinner'
import { DeleteBookButton } from '../components/DeleteBookButton'
import { PriceBreakdown } from '../components/PriceBreakdown'
import { formatDate, formatMoney, formatNumber } from '../format'
import { useBook, useCalculatePrice } from '../hooks'

export function BookDetailPage({ id }: { id: number }) {
  const navigate = useNavigate()
  const book = useBook(id)
  const price = useCalculatePrice(id)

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

  const data = book.data

  return (
    <>
      <Link to="/">← Volver al inventario</Link>
      <div className="page-header">
        <h1>{data.title}</h1>
        <div className="actions">
          <Link className="button" to={`/books/${id}/edit`}>
            Editar
          </Link>
          <DeleteBookButton book={data} onDeleted={() => navigate('/')} />
        </div>
      </div>

      <section className="card">
        <dl>
          <dt>Autor</dt>
          <dd>{data.author}</dd>
          <dt>ISBN</dt>
          <dd>{data.isbn}</dd>
          <dt>Categoría</dt>
          <dd>{data.category}</dd>
          <dt>País del proveedor</dt>
          <dd>{data.supplier_country}</dd>
          <dt>Stock</dt>
          <dd>{data.stock_quantity}</dd>
          <dt>Costo</dt>
          <dd>{formatMoney(data.cost_usd, 'USD')}</dd>
          <dt>Precio de venta local</dt>
          <dd>
            {data.selling_price_local === null
              ? 'Sin calcular'
              : formatNumber(data.selling_price_local)}
          </dd>
          <dt>Última actualización</dt>
          <dd>{formatDate(data.updated_at)}</dd>
        </dl>
        <button
          type="button"
          className="button button--primary"
          disabled={price.isPending}
          onClick={() => price.mutate()}
        >
          {price.isPending ? <Spinner label="Calculando…" /> : 'Calcular Precio de Venta'}
        </button>
      </section>

      {price.data && <PriceBreakdown result={price.data} />}
    </>
  )
}
