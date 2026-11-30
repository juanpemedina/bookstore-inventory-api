import { useState } from 'react'
import type { Book } from '../../../api/book'
import { ConfirmDialog } from '../../../components/ConfirmDialog'
import { useDeleteBook } from '../hooks'

interface Props {
  book: Book
  onDeleted?: () => void
}

export function DeleteBookButton({ book, onDeleted }: Props) {
  const [isConfirming, setConfirming] = useState(false)
  const remove = useDeleteBook(book.id)

  return (
    <>
      <button type="button" className="button button--danger" onClick={() => setConfirming(true)}>
        Eliminar
      </button>
      {isConfirming && (
        <ConfirmDialog
          title="Eliminar libro"
          message={`¿Seguro que quieres eliminar "${book.title}"? Esta acción no se puede deshacer.`}
          confirmLabel="Sí, eliminar"
          isBusy={remove.isPending}
          onCancel={() => setConfirming(false)}
          onConfirm={() =>
            remove.mutate(undefined, {
              onSuccess: () => onDeleted?.(),
              onSettled: () => setConfirming(false),
            })
          }
        />
      )}
    </>
  )
}
