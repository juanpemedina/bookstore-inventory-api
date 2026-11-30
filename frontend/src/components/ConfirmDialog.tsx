import { useEffect, useRef } from 'react'
import { Spinner } from './Spinner'

interface Props {
  title: string
  message: string
  confirmLabel: string
  isBusy: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog(props: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="dialog"
      onCancel={(event) => {
        event.preventDefault()
        if (!props.isBusy) props.onCancel()
      }}
    >
      <h2>{props.title}</h2>
      <p>{props.message}</p>
      <div className="actions actions--end">
        <button type="button" className="button" disabled={props.isBusy} onClick={props.onCancel}>
          Cancelar
        </button>
        <button
          type="button"
          className="button button--danger"
          disabled={props.isBusy}
          onClick={props.onConfirm}
        >
          {props.isBusy ? <Spinner label="Eliminando…" /> : props.confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
