/**
 * useFormValidation.ts
 * Validación client-side para el formulario de reserva.
 * Sin dependencias externas — puro estado React.
 */

import { useState } from 'react'

export interface ReservationFormData {
  name: string
  email: string
  date: string
  guests: string
  message: string
}

export interface FormErrors {
  name?: string
  email?: string
  date?: string
  guests?: string
}

const INITIAL_DATA: ReservationFormData = {
  name: '',
  email: '',
  date: '',
  guests: '2',
  message: '',
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateForm(data: ReservationFormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'El nombre es requerido'
  }

  if (!data.email.trim()) {
    errors.email = 'El email es requerido'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Ingresá un email válido'
  }

  if (!data.date) {
    errors.date = 'Seleccioná una fecha tentativa'
  }

  const guestsNum = parseInt(data.guests, 10)
  if (!data.guests || isNaN(guestsNum) || guestsNum < 1 || guestsNum > 8) {
    errors.guests = 'Entre 1 y 8 personas'
  }

  return errors
}

export type FormState = 'idle' | 'validating' | 'loading' | 'success' | 'error'

export function useFormValidation() {
  const [data, setData] = useState<ReservationFormData>(INITIAL_DATA)
  const [errors, setErrors] = useState<FormErrors>({})
  const [state, setState] = useState<FormState>('idle')

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setData((prev) => ({ ...prev, [name]: value }))

    // Limpiar el error del campo que se está editando
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setState('validating')

    const newErrors = validateForm(data)

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setState('idle')
      return
    }

    setErrors({})
    setState('loading')

    // Simular request al backend (NO hay fetch real — demo mockeado)
    await new Promise((resolve) => setTimeout(resolve, 1200))

    setState('success')
  }

  function reset() {
    setData(INITIAL_DATA)
    setErrors({})
    setState('idle')
  }

  return {
    data,
    errors,
    state,
    handleChange,
    handleSubmit,
    reset,
  }
}
