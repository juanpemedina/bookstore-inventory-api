interface Props {
  page: number
  totalPages: number
  disabled?: boolean
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, disabled, onChange }: Props) {
  return (
    <nav className="pagination" aria-label="Paginación">
      <button
        type="button"
        className="button"
        disabled={disabled || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Anterior
      </button>
      <span>
        Página {page} de {totalPages}
      </span>
      <button
        type="button"
        className="button"
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Siguiente
      </button>
    </nav>
  )
}
