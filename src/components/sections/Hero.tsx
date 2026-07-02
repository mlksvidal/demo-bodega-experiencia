/**
 * Hero.tsx — ⭐ PREMIUM
 * Video/imagen de viñedos a sangre con headline editorial Space Grotesk.
 * GSAP clip-path reveal en headline + stagger por línea + scroll cue animado.
 * Parallax del overlay al scrollear via GSAP ScrollTrigger scrub.
 * Respeta prefers-reduced-motion: muestra poster estático, sin animaciones.
 */

import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const subheadRef = useRef<HTMLParagraphElement>(null)
  const statusRef = useRef<HTMLParagraphElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) {
      // Mostrar todo visible sin animar
      gsap.set(
        [line1Ref.current, line2Ref.current, subheadRef.current, statusRef.current, scrollCueRef.current],
        { opacity: 1, clipPath: 'none', y: 0 }
      )
      return
    }

    const ctx = gsap.context(() => {
      // Headline clip-path reveal — stagger por línea
      const tl = gsap.timeline({ delay: 0.5 })

      tl.fromTo(
        line1Ref.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      )
        .fromTo(
          line2Ref.current,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' },
          '-=0.65'
        )
        .fromTo(
          subheadRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' },
          '-=0.4'
        )
        .fromTo(
          statusRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )

      // Parallax del overlay al scrollear
      if (overlayRef.current && containerRef.current) {
        gsap.to(overlayRef.current, {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

      // Scroll cue — animación loop (bounce)
      const cueDot = scrollCueRef.current?.querySelector('.cue-dot')
      if (cueDot) {
        gsap.to(cueDot, {
          y: 10,
          repeat: -1,
          yoyo: true,
          duration: 0.8,
          ease: 'power1.inOut',
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Tierral — Bodega en San Rafael"
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: 500,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-end',
        backgroundColor: '#0D0D14',
      }}
    >
      {/* Hero background — imagen WebP (no video para evitar 404 de mp4) */}
      <img
        src="/assets/hero-poster.webp"
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />

      {/* Overlay gradiente oscuro — permite leer el texto */}
      <div
        ref={overlayRef}
        className="overlay-hero"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-20% 0 0 0', // margen para el parallax sin gap arriba
        }}
      />

      {/* Blob A — acento lima/result, esquina inferior izquierda */}
      <div
        aria-hidden="true"
        className="hero-blob hero-blob--a"
        style={{
          bottom: '10%',
          left: '-8%',
          opacity: 0.9,
        }}
      />

      {/* Blob B — acento azul/process, esquina superior derecha */}
      <div
        aria-hidden="true"
        className="hero-blob hero-blob--b"
        style={{
          top: '5%',
          right: '-5%',
          opacity: 0.85,
        }}
      />

      {/* Grain texture sutil */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.4,
          pointerEvents: 'none',
        }}
      />

      {/* Contenido del hero */}
      <div
        className="wrap"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingBottom: 'var(--s-xl)',
          paddingTop: 'var(--nav-height)',
          width: '100%',
        }}
      >
        {/* Status line mono */}
        <p
          ref={statusRef}
          className="status-line"
          style={{
            marginBottom: 'var(--s-md)',
            opacity: 0,
          }}
          aria-hidden="true"
        >
          bodega: tierral · cosecha: 2021 · terroir: san rafael
        </p>

        {/* Headline editorial — 2 líneas con clip-path reveal */}
        <h1
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-hero)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 0.95,
            color: 'var(--color-text-light)',
            overflow: 'hidden',
            marginBottom: 'var(--s-lg)',
            maxWidth: '14ch',
          }}
        >
          <span
            ref={line1Ref}
            style={{
              display: 'block',
              clipPath: 'inset(0 0 100% 0)',
            }}
          >
            El vino
          </span>
          <span
            ref={line2Ref}
            style={{
              display: 'block',
              clipPath: 'inset(0 0 100% 0)',
              color: 'var(--color-result)',
            }}
          >
            que nace.
          </span>
        </h1>

        {/* Subhead + CTA */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--s-md)',
          }}
        >
          <p
            ref={subheadRef}
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-lg)',
              fontWeight: 300,
              color: 'rgba(228,228,242,0.72)',
              maxWidth: '42ch',
              lineHeight: 1.5,
              opacity: 0,
            }}
          >
            Bodega de autor en el corazón de San Rafael.
            <br />
            Viñedos volcánicos, vendimia manual, vino verdadero.
          </p>

          <div style={{ display: 'flex', gap: 'var(--s-sm)', flexWrap: 'wrap', alignItems: 'center' }}>
            <a
              href="#experiencia"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#experiencia')?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-xs)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#060610',
                backgroundColor: 'var(--color-result)',
                padding: '0.85rem 2rem',
                borderRadius: 'var(--pill)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(200,255,0,0.25)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Conocé el terroir
            </a>
            <a
              href="#vinos"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#vinos')?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-xs)',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgba(228,228,242,0.7)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                minHeight: '44px',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text-light)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(228,228,242,0.7)')}
            >
              Nuestros vinos →
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        ref={scrollCueRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 'var(--s-lg)',
          right: 'var(--gutter)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: 0,
        }}
      >
        <p
          className="status-line"
          style={{ writingMode: 'vertical-rl', letterSpacing: '0.12em' }}
        >
          scroll
        </p>
        <div
          style={{
            width: 1,
            height: 40,
            backgroundColor: 'var(--color-muted)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="cue-dot"
            style={{
              width: 1,
              height: 16,
              backgroundColor: 'var(--color-result)',
              position: 'absolute',
              top: 0,
            }}
          />
        </div>
      </div>
    </section>
  )
}
