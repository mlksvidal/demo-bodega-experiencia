/**
 * Wines.tsx — ⭐ PREMIUM — Galería inmersiva de vinos
 * Layout asimétrico editorial: grilla con spans variables (no cards uniformes).
 * Hover reveal en desktop / tap modal en mobile.
 * Stagger reveal al scrollear con GSAP.
 */

import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { wines } from '@/data/wines'
import WineCard from '@/components/wines/WineCard'
import WineDetail from '@/components/wines/WineDetail'
import type { Wine } from '@/types'

export default function Wines() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null)

  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) {
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('[data-reveal]')
        gsap.set(cards, { opacity: 1, y: 0 })
      }
      return
    }

    const ctx = gsap.context(() => {
      const cards = gridRef.current!.querySelectorAll('[data-reveal]')
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          stagger: 0.08,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Bloquear scroll cuando modal abierto
  useEffect(() => {
    document.body.style.overflow = selectedWine ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selectedWine])

  return (
    <>
      <section
        id="vinos"
        ref={sectionRef}
        aria-label="Nuestros vinos — Tierral"
        style={{
          backgroundColor: 'var(--color-ink-darker)',
          paddingTop: 'var(--s-2xl)',
          paddingBottom: 'var(--s-2xl)',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <div className="wrap">
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: 'var(--s-xl)',
              flexWrap: 'wrap',
              gap: 'var(--s-md)',
            }}
          >
            <div>
              <p className="section-number" style={{ color: 'var(--color-process)', marginBottom: 'var(--s-xs)' }}>
                03 / Vinos
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: 'var(--t-2xl)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.1,
                  color: 'var(--color-text-light)',
                }}
              >
                La línea completa.
              </h2>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-sm)',
                fontWeight: 300,
                color: 'var(--color-muted)',
                maxWidth: '32ch',
                lineHeight: 1.65,
              }}
            >
              6 etiquetas. Cada una, una conversación distinta con el terroir de San Rafael.
            </p>
          </div>

          {/* Grilla asimétrica editorial */}
          {/* Mobile: 2 columnas iguales (min = 0) → nunca overflow */}
          {/* Desktop (≥640px): auto-fill a partir de 220px */}
          <div
            ref={gridRef}
            className="wine-grid"
            style={{
              gap: '1px',
              backgroundColor: 'var(--color-border)',
            }}
          >
            {wines.map((wine, i) => (
              <WineCard
                key={wine.id}
                wine={wine}
                index={i}
                onSelect={setSelectedWine}
              />
            ))}
          </div>

          {/* Instrucción de interacción */}
          <p
            className="status-line"
            style={{ marginTop: 'var(--s-md)', textAlign: 'center' }}
          >
            hover para notas de cata · click para detalle completo
          </p>
        </div>
      </section>

      <WineDetail wine={selectedWine} onClose={() => setSelectedWine(null)} />
    </>
  )
}
