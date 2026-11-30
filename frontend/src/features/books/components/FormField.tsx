import type { InputHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  registration: UseFormRegisterReturn
  error?: string
}

export function FormField({ label, registration, error, ...inputProps }: Props) {
  const errorId = `${registration.name}-error`
  return (
    <label className="field">
      {label}
      <input
        {...inputProps}
        {...registration}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <span id={errorId} className="field__error">
          {error}
        </span>
      )}
    </label>
  )
}
