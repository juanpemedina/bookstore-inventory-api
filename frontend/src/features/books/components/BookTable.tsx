import { Link } from 'react-router-dom'
import type { Book } from '../../../api/book'
import { formatMoney, formatNumber } from '../format'
import { DeleteBookButton } from './DeleteBookButton'

const LOW_STOCK = 10

interface Props {
  books: Book[]
  onDeleted: () => void
}

export function BookTable({ books, onDeleted }: Props) {
  return (
    <div className="card table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Libro</th>
            <th>Categoría</th>
            <th>ISBN</th>
            <th className="number">Costo</th>
            <th className="number">Stock</th>
            <th className="number">Precio local</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>
                <Link to={`/books/${book.id}`}>{book.title}</Link>
                <small>{book.author}</small>
              </td>
              <td>{book.category}</td>
              <td>{book.isbn}</td>
              <td className="number">{formatMoney(book.cost_usd, 'USD')}</td>
              <td className="number">
                <span className={book.stock_quantity <= LOW_STOCK ? 'badge badge--warning' : 'badge'}>
                  {book.stock_quantity}
                </span>
              </td>
              <td className="number">
                {book.selling_price_local === null
                  ? 'Sin calcular'
                  : formatNumber(book.selling_price_local)}
              </td>
              <td>
                <div className="actions">
                  <Link className="button" to={`/books/${book.id}`}>
                    Ver / calcular
                  </Link>
                  <Link className="button" to={`/books/${book.id}/edit`}>
                    Editar
                  </Link>
                  <DeleteBookButton book={book} onDeleted={onDeleted} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
