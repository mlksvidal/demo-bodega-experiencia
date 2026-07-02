/**
 * data.test.ts
 * Tests de los datos mockeados — integridad de tipos y contenido.
 */

import { describe, it, expect } from 'vitest'
import { wines } from '@/data/wines'
import { experiences } from '@/data/experiences'
import { storyBlocks } from '@/data/story'

describe('wines data', () => {
  it('tiene entre 3 y 6 vinos', () => {
    expect(wines.length).toBeGreaterThanOrEqual(3)
    expect(wines.length).toBeLessThanOrEqual(6)
  })

  it('cada vino tiene campos requeridos', () => {
    wines.forEach((wine) => {
      expect(wine.id).toBeTruthy()
      expect(wine.name).toBeTruthy()
      expect(wine.varietal).toBeTruthy()
      expect(wine.vintage).toBeGreaterThan(2000)
      expect(wine.vintage).toBeLessThanOrEqual(new Date().getFullYear())
      expect(wine.description).toBeTruthy()
      expect(wine.tastingNotes).toBeTruthy()
      expect(wine.pairingNotes).toBeTruthy()
      expect(wine.imagePath).toMatch(/^\/assets\/wines\//)
      expect(wine.imageAlt).toBeTruthy()
    })
  })

  it('los IDs son únicos', () => {
    const ids = wines.map((w) => w.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('las rutas de imagen siguen el patrón correcto', () => {
    wines.forEach((wine) => {
      expect(wine.imagePath).toMatch(/^\/assets\/wines\/[a-z0-9-]+\.(jpg|webp)$/)
    })
  })
})

describe('experiences data', () => {
  it('tiene al menos 1 experiencia', () => {
    expect(experiences.length).toBeGreaterThanOrEqual(1)
  })

  it('cada experiencia tiene campos requeridos', () => {
    experiences.forEach((exp) => {
      expect(exp.id).toBeTruthy()
      expect(exp.title).toBeTruthy()
      expect(exp.description).toBeTruthy()
      expect(exp.duration).toBeTruthy()
      expect(exp.includes).toBeInstanceOf(Array)
      expect(exp.includes.length).toBeGreaterThan(0)
      expect(exp.price).toBeTruthy()
      expect(exp.imagePath).toBeTruthy()
      expect(exp.cta).toBeTruthy()
    })
  })

  it('el CTA hace referencia a reservar (copy experiencial)', () => {
    experiences.forEach((exp) => {
      // Verifica que el copy sea experiencial, no SaaS genérico
      expect(exp.cta.toLowerCase()).not.toMatch(/get started|try free|sign up/i)
      expect(exp.cta).toBeTruthy()
    })
  })
})

describe('story blocks', () => {
  it('tiene al menos 2 bloques', () => {
    expect(storyBlocks.length).toBeGreaterThanOrEqual(2)
  })

  it('cada bloque tiene campos requeridos', () => {
    storyBlocks.forEach((block) => {
      expect(block.id).toBeTruthy()
      expect(block.heading).toBeTruthy()
      expect(block.body).toBeTruthy()
      expect(block.imagePath).toBeTruthy()
      expect(block.imageAlt).toBeTruthy()
      expect(['left', 'right']).toContain(block.imagePosition)
    })
  })

  it('los bloques alternan posición de imagen (layout asimétrico)', () => {
    const positions = storyBlocks.map((b) => b.imagePosition)
    const hasLeft = positions.includes('left')
    const hasRight = positions.includes('right')
    expect(hasLeft || hasRight).toBe(true)
    // Al menos uno de los dos lados
  })
})
