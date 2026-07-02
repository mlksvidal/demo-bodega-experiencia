/**
 * Experience.tsx — ⭐ PREMIUM — La Experiencia / Visitas
 * Layout editorial con reveal al scroll y CTA prominente.
 * Respeta reduced-motion.
 */

import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'
import { experiences } from '@/data/experiences'
import ExperienceCard from '@/components/experience/ExperienceCard'

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    if (!cardsRef.current || prefersReducedMotion()) {
      if (cardsRef.current) {
        const reveals = cardsRef.current.querySelectorAll('[data-reveal]')
        gsap.set(reveals, { opacity: 1, y: 0 })
      }
      return
    }

    const ctx = gsap.context(() => {
      const cards = cardsRef.current!.querySelectorAll('[data-reveal]')
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  function handleCtaClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    scrollTo('#contacto', { offset: -80 })
  }

  return (
    <section
      id="experiencia"
      ref={sectionRef}
      aria-label="Experiencias y visitas — Tierral"
      style={{
        backgroundColor: 'var(--color-ink-darker)',
        paddingTop: 'var(--s-2xl)',
        paddingBottom: 'var(--s-2xl)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="wrap">
        {/* Header asimétrico */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: 'var(--s-xl)',
            alignItems: 'end',
            marginBottom: 'var(--s-xl)',
          }}
        >
          <div>
            <p className="section-number" style={{ color: 'var(--color-transform)', marginBottom: 'var(--s-xs)' }}>
              04 / Experiencias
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
              Viví<br />
              <span style={{ color: 'var(--color-transform)' }}>Tierral</span>
              <br />de adentro.
            </h2>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-base)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: 'rgba(228,228,242,0.55)',
              maxWidth: '36ch',
              alignSelf: 'end',
              paddingBottom: '0.25rem',
            }}
          >
            El enoturismo en San Rafael no es una excursión. Es caminar la tierra que le da el
            carácter al vino que vas a tomar esa noche.
          </p>
        </div>

        {/* Tarjetas */}
        <div
          ref={cardsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: 'var(--s-md)',
          }}
        >
          {experiences.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={i}
              onCta={handleCtaClick}
            />
          ))}
        </div>

        {/* CTA principal de sección */}
        <div
          style={{
            marginTop: 'var(--s-2xl)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--s-md)',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-xl)',
              fontWeight: 600,
              letterSpacing: '-0.015em',
              color: 'var(--color-text-light)',
              maxWidth: '28ch',
            }}
          >
            ¿Cuándo viene tu próxima visita?
          </p>
          <a
            href="#contacto"
            onClick={handleCtaClick}
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-sm)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#060610',
              backgroundColor: 'var(--color-result)',
              padding: '1rem 2.5rem',
              borderRadius: 'var(--pill)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(200,255,0,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Reservá tu visita
          </a>
          <p className="status-line">
            Grupos de hasta 8 personas · San Rafael, Mendoza
          </p>
        </div>
      </div>
    </section>
  )
}
