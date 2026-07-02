/**
 * formValidation.test.ts
 * Tests de la lógica de validación del formulario de reserva.
 */

import { describe, it, expect } from 'vitest'
import { validateEmail, validateForm } from '@/hooks/useFormValidation'
import type { ReservationFormData } from '@/hooks/useFormValidation'

const VALID_DATA: ReservationFormData = {
  name: 'Juan Pérez',
  email: 'juan@ejemplo.com',
  date: '2026-08-15',
  guests: '2',
  message: '',
}

describe('validateEmail', () => {
  it('acepta emails válidos', () => {
    expect(validateEmail('usuario@dominio.com')).toBe(true)
    expect(validateEmail('test+tag@sub.dominio.ar')).toBe(true)
    expect(validateEmail('a@b.io')).toBe(true)
  })

  it('rechaza emails inválidos', () => {
    expect(validateEmail('')).toBe(false)
    expect(validateEmail('sinArroba')).toBe(false)
    expect(validateEmail('sin@punto')).toBe(false)
    expect(validateEmail('@sinusuario.com')).toBe(false)
    expect(validateEmail('espacio en medio@a.com')).toBe(false)
  })
})

describe('validateForm', () => {
  it('retorna sin errores para datos válidos', () => {
    const errors = validateForm(VALID_DATA)
    expect(Object.keys(errors)).toHaveLength(0)
  })

  it('requiere nombre', () => {
    const errors = validateForm({ ...VALID_DATA, name: '' })
    expect(errors.name).toBeDefined()
    expect(errors.name).toMatch(/requerido/i)
  })

  it('requiere nombre no vacío (solo espacios)', () => {
    const errors = validateForm({ ...VALID_DATA, name: '   ' })
    expect(errors.name).toBeDefined()
  })

  it('requiere email', () => {
    const errors = validateForm({ ...VALID_DATA, email: '' })
    expect(errors.email).toBeDefined()
  })

  it('valida formato de email', () => {
    const errors = validateForm({ ...VALID_DATA, email: 'no-es-email' })
    expect(errors.email).toBeDefined()
    expect(errors.email).toMatch(/válido/i)
  })

  it('requiere fecha', () => {
    const errors = validateForm({ ...VALID_DATA, date: '' })
    expect(errors.date).toBeDefined()
  })

  it('valida rango de personas (1-8)', () => {
    expect(validateForm({ ...VALID_DATA, guests: '0' }).guests).toBeDefined()
    expect(validateForm({ ...VALID_DATA, guests: '9' }).guests).toBeDefined()
    expect(validateForm({ ...VALID_DATA, guests: 'abc' }).guests).toBeDefined()
    expect(validateForm({ ...VALID_DATA, guests: '1' }).guests).toBeUndefined()
    expect(validateForm({ ...VALID_DATA, guests: '8' }).guests).toBeUndefined()
  })

  it('mensaje opcional no genera error', () => {
    const errors = validateForm({ ...VALID_DATA, message: '' })
    expect(Object.keys(errors)).toHaveLength(0)
  })
})
