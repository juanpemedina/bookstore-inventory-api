import { z } from 'zod'

const text = (requiredMessage: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, requiredMessage)
    .max(max, `Máximo ${max} caracteres`)

export const bookSchema = z.object({
  title: text('El título es obligatorio', 255),
  author: text('El autor es obligatorio', 255),
  isbn: z
    .string()
    .trim()
    .max(17, 'Máximo 17 caracteres')
    .refine(
      (value) => /^(\d{9}[\dX]|\d{13})$/i.test(value.replace(/[\s-]/g, '')),
      'El ISBN debe tener 10 o 13 dígitos',
    ),
  cost_usd: z
    .number({ error: 'Ingresa un costo' })
    .gt(0, 'El costo debe ser mayor a 0')
    .max(99_999_999.99, 'El costo es demasiado grande')
    .refine((value) => Number(value.toFixed(2)) === value, 'Usa máximo 2 decimales'),
  stock_quantity: z
    .number({ error: 'Ingresa el stock' })
    .int('Debe ser un número entero')
    .min(0, 'El stock no puede ser negativo')
    .max(2_147_483_647, 'El número es demasiado grande'),
  category: text('La categoría es obligatoria', 100),
  supplier_country: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{2}$/, 'Usa un código de país de 2 letras'),
})

export type BookFormValues = z.infer<typeof bookSchema>
