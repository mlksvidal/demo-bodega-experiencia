/**
 * Navbar.tsx — Barra de navegación Tierral
 * - Fijo, transparente sobre el hero → glass al scrollear
 * - Mobile: hamburger → menú overlay (MobileMenu)
 * - Anchors con scroll suave vía SmoothScrollProvider
 */

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'
import MobileMenu from './MobileMenu'

const NAV_LINKS = [
  { label: 'Historia', href: '#historia' },
  { label: 'Vinos', href: '#vinos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Entrada del navbar con GSAP
  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', delay: 0.3 }
    )
  }, [])

  // Bloquear scroll del body cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    scrollTo(href, { offset: -80 })
    setMenuOpen(false)
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Ir al contenido principal
      </a>

      <nav
        ref={navRef}
        role="navigation"
        aria-label="Navegación principal"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          maxWidth: '100vw',
          overflow: 'hidden',
          zIndex: 'var(--z-sticky)',
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          transition: 'background 0.35s ease, border-color 0.35s ease',
          ...(scrolled
            ? {
                // Glass con @supports-safe inline: si backdrop-filter no soportado,
                // el background opaco sirve de fallback suficiente.
                background: 'rgba(6, 6, 16, 0.72)',
                backdropFilter: 'blur(20px) saturate(1.3)',
                WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
                borderBottom: '1px solid rgba(228, 228, 242, 0.09)',
                // Línea de acento lima en la parte superior (1px, muy sutil)
                boxShadow: '0 1px 0 0 rgba(200, 255, 0, 0.08)',
              }
            : {
                background: 'transparent',
                backdropFilter: 'none',
                WebkitBackdropFilter: 'none',
                borderBottom: '1px solid transparent',
                boxShadow: 'none',
              }),
        }}
      >
        <div
          className="wrap"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-lg)',
              letterSpacing: '0.12em',
              color: 'var(--color-text)',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
            aria-label="Tierral — ir al inicio"
          >
            TIERRAL
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: 'var(--color-result)',
                display: 'inline-block',
                flexShrink: 0,
              }}
              aria-hidden="true"
            />
          </a>

          {/* Links desktop — hidden en mobile, flex en ≥768px */}
          {/* NOTA: sin inline display:flex para que Tailwind hidden/md:flex funcione */}
          <ul
            role="list"
            style={{
              alignItems: 'center',
              gap: 'var(--s-lg)',
              listStyle: 'none',
            }}
            className="hidden md:flex"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: 'var(--t-sm)',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    color: 'var(--color-muted)',
                    textTransform: 'uppercase',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <a
            href="#contacto"
            onClick={(e) => handleNavClick(e, '#contacto')}
            className="hidden md:inline-flex"
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-xs)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-bg)',
              backgroundColor: 'var(--color-text)',
              padding: '0.55rem 1.4rem',
              borderRadius: 'var(--pill)',
              transition: 'background 0.2s ease, transform 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-process)'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-text)'
              e.currentTarget.style.color = 'var(--color-bg)'
            }}
          >
            Reservá tu visita
          </a>

          {/* Hamburger mobile — flex por defecto, oculto en ≥768px */}
          <button
            type="button"
            className="flex md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            style={{
              flexDirection: 'column',
              gap: '5px',
              padding: '12px',
              minHeight: '44px',
              minWidth: '44px',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                display: 'block',
                width: 22,
                height: 1.5,
                backgroundColor: 'var(--color-text)',
                transition: 'transform 0.25s ease, opacity 0.25s ease',
                transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              style={{
                display: 'block',
                width: 22,
                height: 1.5,
                backgroundColor: 'var(--color-text)',
                transition: 'opacity 0.25s ease',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: 'block',
                width: 22,
                height: 1.5,
                backgroundColor: 'var(--color-text)',
                transition: 'transform 0.25s ease, opacity 0.25s ease',
                transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      <MobileMenu
        isOpen={menuOpen}
        links={NAV_LINKS}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  )
}
