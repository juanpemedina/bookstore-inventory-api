import { useState, type FormEvent } from 'react'
import type { BookFilter } from '../../../api/book'

interface Props {
  filter: BookFilter
  onChange: (filter: BookFilter) => void
}

export function Filters({ filter, onChange }: Props) {
  const [category, setCategory] = useState(filter.type === 'category' ? filter.category : '')
  const [threshold, setThreshold] = useState(
    filter.type === 'lowStock' ? String(filter.threshold) : '10',
  )

  const searchCategory = (event: FormEvent) => {
    event.preventDefault()
    const value = category.trim()
    onChange(value ? { type: 'category', category: value } : { type: 'all' })
  }

  const showLowStock = (event: FormEvent) => {
    event.preventDefault()
    onChange({ type: 'lowStock', threshold: Number(threshold) })
  }

  return (
    <section className="card filters" aria-label="Filtros">
      <form onSubmit={searchCategory}>
        <label>
          Categoría
          <input
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Ej. Literatura"
          />
        </label>
        <button type="submit" className="button">
          Buscar
        </button>
      </form>

      <form onSubmit={showLowStock}>
        <label>
          Stock menor o igual a
          <input
            type="number"
            min="0"
            step="1"
            required
            value={threshold}
            onChange={(event) => setThreshold(event.target.value)}
          />
        </label>
        <button type="submit" className="button">
          Ver stock bajo
        </button>
      </form>

      {filter.type !== 'all' && (
        <button type="button" className="button button--link" onClick={() => onChange({ type: 'all' })}>
          Quitar filtro
        </button>
      )}
    </section>
  )
}
