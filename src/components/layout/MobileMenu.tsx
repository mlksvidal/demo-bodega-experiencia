/**
 * MobileMenu.tsx — Overlay fullscreen para mobile
 * Animado con GSAP (stagger de links) respetando reduced-motion.
 */

import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

interface Props {
  isOpen: boolean
  links: { label: string; href: string }[]
  onClose: () => void
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void
}

export default function MobileMenu({ isOpen, links, onClose, onNavigate }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!overlayRef.current) return

    if (isOpen) {
      // Mostrar overlay
      gsap.set(overlayRef.current, { display: 'flex' })
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power2.out' }
        )
        // Stagger de links
        if (linksRef.current) {
          gsap.fromTo(
            linksRef.current.children,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
              stagger: 0.06,
              delay: 0.1,
            }
          )
        }
      } else {
        gsap.set(overlayRef.current, { opacity: 1 })
      }
    } else {
      if (!prefersReducedMotion()) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            if (overlayRef.current) gsap.set(overlayRef.current, { display: 'none' })
          },
        })
      } else {
        gsap.set(overlayRef.current, { display: 'none', opacity: 0 })
      }
    }
  }, [isOpen])

  // Cerrar con Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  return (
    <div
      id="mobile-menu"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      style={{
        display: 'none',
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-overlay)',
        backgroundColor: 'var(--color-ink-darker)',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--s-xl)',
      }}
    >
      {/* Close tap area (fuera del contenido) */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar menú"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
      />

      <ul
        ref={linksRef}
        role="list"
        style={{
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--s-md)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={(e) => onNavigate(e, link.href)}
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-2xl)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: 'var(--color-text-light)',
                textTransform: 'uppercase',
                display: 'block',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-result)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-light)')}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA en mobile menu */}
      <a
        href="#contacto"
        onClick={(e) => onNavigate(e, '#contacto')}
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font)',
          fontSize: 'var(--t-sm)',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#060610',
          backgroundColor: 'var(--color-result)',
          padding: '0.85rem 2.5rem',
          borderRadius: 'var(--pill)',
        }}
      >
        Reservá tu visita
      </a>

      {/* Status line decorativa */}
      <p
        className="status-line"
        style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
      >
        bodega tierral · san rafael · mendoza
      </p>
    </div>
  )
}
