import type { ReactNode } from 'react'
import { getErrorMessage } from '../api/client'

interface Props {
  error: unknown
  onRetry: () => void
  children?: ReactNode
}

export function ErrorState({ error, onRetry, children }: Props) {
  return (
    <div className="alert" role="alert">
      <p>{getErrorMessage(error)}</p>
      <div className="actions">
        <button type="button" className="button" onClick={onRetry}>
          Reintentar
        </button>
        {children}
      </div>
    </div>
  )
}
