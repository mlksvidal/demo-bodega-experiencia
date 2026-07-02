/**
 * scaffold.test.ts — test de smoke para verificar que el setup de Vitest funciona.
 * Los tests reales de validación de form y datos se implementan en Tarea 15.
 */

import { describe, it, expect } from 'vitest'

describe('Scaffold', () => {
  it('el entorno de tests corre correctamente', () => {
    expect(true).toBe(true)
  })

  it('los tipos de datos básicos son correctos', () => {
    const wine = {
      id: 'test-001',
      name: 'Malbec Reserva',
      varietal: 'Malbec',
      vintage: 2022,
      description: 'Vino de alta expresión del terroir sanrafaelino.',
      tastingNotes: 'Frutos rojos, especias, taninos sedosos.',
      pairingNotes: 'Asado, quesos curados.',
      imagePath: '/assets/wines/malbec-reserva.jpg',
      imageAlt: 'Etiqueta Malbec Reserva Tierral',
    }

    expect(wine.id).toBe('test-001')
    expect(wine.vintage).toBeGreaterThan(2000)
    expect(wine.imagePath).toMatch(/^\/assets\//)
  })
})
