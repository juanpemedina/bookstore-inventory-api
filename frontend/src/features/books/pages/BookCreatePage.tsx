import { useNavigate } from 'react-router-dom'
import { BookForm } from '../components/BookForm'
import { useSaveBook } from '../hooks'

export function BookCreatePage() {
  const navigate = useNavigate()
  const save = useSaveBook()

  return (
    <>
      <h1>Nuevo libro</h1>
      <BookForm
        submitLabel="Crear libro"
        cancelTo="/"
        isSaving={save.isPending}
        serverError={save.error}
        onSubmit={(values) =>
          save.mutate(values, { onSuccess: (book) => navigate(`/books/${book.id}`) })
        }
      />
    </>
  )
}
