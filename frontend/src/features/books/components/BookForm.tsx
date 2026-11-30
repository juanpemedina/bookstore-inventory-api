import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { getFieldErrors } from '../../../api/client'
import { Spinner } from '../../../components/Spinner'
import { bookSchema, type BookFormValues } from '../schema'
import { FormField } from './FormField'

interface Props {
  defaultValues?: BookFormValues
  submitLabel: string
  cancelTo: string
  isSaving: boolean
  serverError: unknown
  onSubmit: (values: BookFormValues) => void
}

export function BookForm(props: Props) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: props.defaultValues,
  })

  // Muestra junto a cada campo los errores 400 que devuelve la API
  useEffect(() => {
    for (const [field, message] of Object.entries(getFieldErrors(props.serverError))) {
      if (field in bookSchema.shape) {
        setError(field as keyof BookFormValues, { message })
      }
    }
  }, [props.serverError, setError])

  return (
    <form className="card form" noValidate onSubmit={handleSubmit(props.onSubmit)}>
      <FormField label="Título" registration={register('title')} error={errors.title?.message} />
      <FormField label="Autor" registration={register('author')} error={errors.author?.message} />
      <FormField
        label="ISBN"
        placeholder="978-84-376-0494-7"
        registration={register('isbn')}
        error={errors.isbn?.message}
      />
      <FormField
        label="Categoría"
        registration={register('category')}
        error={errors.category?.message}
      />
      <FormField
        label="Costo (USD)"
        type="number"
        step="0.01"
        min="0.01"
        registration={register('cost_usd', { valueAsNumber: true })}
        error={errors.cost_usd?.message}
      />
      <FormField
        label="Stock"
        type="number"
        step="1"
        min="0"
        registration={register('stock_quantity', { valueAsNumber: true })}
        error={errors.stock_quantity?.message}
      />
      <FormField
        label="País del proveedor"
        placeholder="ES"
        maxLength={2}
        registration={register('supplier_country')}
        error={errors.supplier_country?.message}
      />

      <div className="actions actions--end form__actions">
        <Link className="button" to={props.cancelTo}>
          Cancelar
        </Link>
        <button type="submit" className="button button--primary" disabled={props.isSaving}>
          {props.isSaving ? <Spinner label="Guardando…" /> : props.submitLabel}
        </button>
      </div>
    </form>
  )
}
