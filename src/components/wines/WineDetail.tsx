/**
 * WineDetail.tsx — Modal de detalle de vino.
 * Accesible: focus trap, Esc para cerrar, aria-modal.
 * Animación GSAP de entrada/salida. Respeta reduced-motion.
 */

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import type { Wine } from '@/types'

interface Props {
  wine: Wine | null
  onClose: () => void
}

const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'input:not([disabled])',
  'textarea:not([disabled])', '[tabindex]:not([tabindex="-1"])',
].join(',')

export default function WineDetail({ wine, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  // Animación de apertura/cierre
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return

    if (wine) {
      prevFocusRef.current = document.activeElement as HTMLElement
      gsap.set(overlayRef.current, { display: 'flex' })

      if (!prefersReducedMotion()) {
        gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 })
        gsap.fromTo(
          panelRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', delay: 0.05 }
        )
      } else {
        gsap.set(overlayRef.current, { opacity: 1 })
        gsap.set(panelRef.current, { opacity: 1, y: 0 })
      }

      // Foco al botón de cierre
      setTimeout(() => closeBtnRef.current?.focus(), 100)
    } else {
      if (!prefersReducedMotion()) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => gsap.set(overlayRef.current!, { display: 'none' }),
        })
      } else {
        gsap.set(overlayRef.current, { display: 'none', opacity: 0 })
      }
      // Restaurar foco al elemento que lo tenía
      setTimeout(() => prevFocusRef.current?.focus(), 250)
    }
  }, [wine])

  // Focus trap
  useEffect(() => {
    if (!wine || !panelRef.current) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab') return

      const focusables = Array.from(panelRef.current!.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [wine, onClose])

  // Siempre renderizar el overlay (GSAP controla display via set)
  // Eliminar early-return que accedía a ref.current durante render (ESLint: no-during-render)

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={wine ? `Detalle de ${wine.name}` : 'Detalle de vino'}
      style={{
        display: 'none',
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-modal)',
        backgroundColor: 'rgba(3,3,8,0.92)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--gutter)',
      }}
      onClick={(e) => { if (e.target === overlayRef.current) onClose() }}
    >
      <div
        ref={panelRef}
        style={{
          backgroundColor: 'var(--color-ink-surface)',
          border: '1px solid var(--color-border)',
          width: '100%',
          maxWidth: 720,
          maxHeight: '90vh',
          overflow: 'auto',
          position: 'relative',
        }}
      >
        {/* Cerrar */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del vino"
          style={{
            position: 'absolute',
            top: 'var(--s-sm)',
            right: 'var(--s-sm)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-muted)',
            padding: '0.5rem',
            zIndex: 1,
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text-light)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
        >
          <X size={20} aria-hidden="true" />
        </button>

        {wine && (
          <div
            className="wine-detail-grid"
            style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 0 }}
          >
            {/* Imagen */}
            <div
              style={{
                width: 220,
                backgroundColor: '#0D0D14',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              <img
                src={wine.imagePath}
                alt={wine.imageAlt}
                width={220}
                height={300}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Contenido */}
            <div style={{ padding: 'var(--s-lg)' }}>
              {wine.badge && (
                <p
                  className="label-tag"
                  style={{
                    color: 'var(--color-result)',
                    marginBottom: 'var(--s-xs)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {wine.badge}
                </p>
              )}
              <h2
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: 'var(--t-xl)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text-light)',
                  marginBottom: '0.25rem',
                }}
              >
                {wine.name}
              </h2>
              <p className="status-line" style={{ marginBottom: 'var(--s-md)' }}>
                {wine.varietal} · Cosecha {wine.vintage}
                {wine.price && ` · ${wine.price}`}
              </p>

              <p
                style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-sm)',
                  fontWeight: 300,
                  color: 'rgba(228,228,242,0.6)',
                  lineHeight: 1.7,
                  marginBottom: 'var(--s-md)',
                }}
              >
                {wine.description}
              </p>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--s-sm)', marginBottom: 'var(--s-sm)' }}>
                <p className="label-tag" style={{ color: 'var(--color-process)', marginBottom: '0.4rem' }}>
                  Notas de cata
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-sec)',
                    fontSize: 'var(--t-sm)',
                    fontWeight: 300,
                    lineHeight: 1.7,
                    color: 'var(--color-text-light)',
                  }}
                >
                  {wine.tastingNotes}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--s-sm)' }}>
                <p className="label-tag" style={{ color: 'var(--color-transform)', marginBottom: '0.4rem' }}>
                  Maridaje
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-sec)',
                    fontSize: 'var(--t-sm)',
                    fontWeight: 300,
                    lineHeight: 1.7,
                    color: 'var(--color-text-light)',
                  }}
                >
                  {wine.pairingNotes}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
