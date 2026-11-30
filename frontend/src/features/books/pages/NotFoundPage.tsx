import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="card empty">
      <h1>Página no encontrada (404)</h1>
      <Link className="button button--primary" to="/">
        Volver al inventario
      </Link>
    </div>
  )
}
