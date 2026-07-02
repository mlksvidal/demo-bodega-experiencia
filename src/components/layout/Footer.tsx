/**
 * Footer.tsx — Footer de Tierral
 * Logo tipográfico, nav secundaria, redes (Lucide icons, NO emojis),
 * copyright dinámico, mención discreta Inkbrand.
 */

import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

// SVG inline para iconos sociales (lucide-react v1.22 no los incluye)
function IconInstagram({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}
function IconFacebook({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}
function IconYoutube({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Historia', href: '#historia' },
  { label: 'Vinos', href: '#vinos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
]

const SOCIAL = [
  { icon: <IconInstagram size={18} />, label: 'Instagram de Tierral', href: 'https://instagram.com' },
  { icon: <IconFacebook size={18} />, label: 'Facebook de Tierral', href: 'https://facebook.com' },
  { icon: <IconYoutube size={18} />, label: 'YouTube de Tierral', href: 'https://youtube.com' },
]

export default function Footer() {
  const { scrollTo } = useSmoothScroll()

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    scrollTo(href, { offset: -80 })
  }

  return (
    <footer
      aria-label="Pie de página — Tierral"
      style={{
        backgroundColor: '#030308',
        borderTop: '1px solid rgba(228,228,242,0.06)',
        paddingTop: 'var(--s-xl)',
        paddingBottom: 'var(--s-lg)',
      }}
    >
      <div className="wrap">
        {/* Top: logo + nav + social */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto',
            gap: 'var(--s-xl)',
            alignItems: 'start',
            marginBottom: 'var(--s-xl)',
            flexWrap: 'wrap',
          }}
        >
          {/* Logo */}
          <div>
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-xl)',
                letterSpacing: '0.12em',
                color: 'var(--color-text-light)',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                textDecoration: 'none',
              }}
              aria-label="Tierral — volver al inicio"
            >
              TIERRAL
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-result)',
                  display: 'inline-block',
                }}
                aria-hidden="true"
              />
            </a>
            <p
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-xs)',
                fontWeight: 300,
                color: 'var(--color-muted)',
                marginTop: '0.5rem',
                letterSpacing: '0.04em',
              }}
            >
              El vino que nace del suelo que pisás
            </p>
          </div>

          {/* Nav secundaria */}
          <nav aria-label="Navegación secundaria">
            <ul
              role="list"
              style={{
                listStyle: 'none',
                display: 'flex',
                gap: 'var(--s-lg)',
                flexWrap: 'wrap',
                paddingTop: '0.25rem',
              }}
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    style={{
                      fontFamily: 'var(--font)',
                      fontSize: 'var(--t-xs)',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--color-muted)',
                      transition: 'color 0.2s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: '44px',
                      padding: '0 0.25rem',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text-light)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Redes sociales */}
          <div style={{ display: 'flex', gap: 'var(--s-sm)', alignItems: 'center' }}>
            {SOCIAL.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  color: 'var(--color-muted)',
                  transition: 'color 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.75rem',
                  minHeight: '44px',
                  minWidth: '44px',
                  margin: '-0.25rem',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text-light)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            borderTop: '1px solid rgba(228,228,242,0.06)',
            paddingTop: 'var(--s-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--s-md)',
            flexWrap: 'wrap',
          }}
        >
          <p className="status-line">
            © {new Date().getFullYear()} Tierral · San Rafael, Mendoza · Todos los derechos reservados
          </p>
          <p className="status-line">
            Sitio demo por{' '}
            <a
              href="https://inkbrand.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'rgba(228,228,242,0.62)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-result)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(228,228,242,0.62)')}
            >
              Inkbrand
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
