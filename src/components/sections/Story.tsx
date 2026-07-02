/**
 * Story.tsx — ⭐ PREMIUM — Historia / Terroir
 * Scroll storytelling con:
 *   - pin de texto mientras la imagen cambia (GSAP ScrollTrigger)
 *   - parallax de imágenes (scrub)
 *   - reveals de texto con stagger
 * Layout asimétrico editorial (NO cards uniformes).
 * Respeta prefers-reduced-motion.
 */

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'
import { storyBlocks } from '@/data/story'

const ACCENT_COLORS: Record<string, string> = {
  result: 'var(--color-result)',
  process: 'var(--color-process)',
  transform: 'var(--color-transform)',
}

export default function Story() {
  const containerRef = useRef<HTMLElement>(null)
  const pinTextRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    if (prefersReducedMotion()) {
      // Visibles sin animación
      const allReveal = containerRef.current.querySelectorAll('.reveal-item')
      gsap.set(allReveal, { opacity: 1, y: 0, clipPath: 'none' })
      return
    }

    const ctx = gsap.context(() => {
      // Pin del texto narrativo mientras las imágenes se desplazan
      if (pinTextRef.current && imagesRef.current) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${imagesRef.current.offsetHeight - window.innerHeight}`,
          pin: pinTextRef.current,
          pinSpacing: false,
        })
      }

      // Parallax de cada imagen al scrollear
      const images = containerRef.current!.querySelectorAll('.story-img')
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { y: -30 },
          {
            y: 30,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        )
      })

      // Reveal de textos
      const reveals = containerRef.current!.querySelectorAll('.reveal-item')
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="historia"
      ref={containerRef}
      aria-label="Historia y terroir de Tierral"
      style={{
        backgroundColor: 'var(--color-ink-darker)',
        paddingTop: 'var(--s-2xl)',
        paddingBottom: 'var(--s-2xl)',
      }}
    >
      {/* Header de sección */}
      <div className="wrap" style={{ marginBottom: 'var(--s-xl)' }}>
        <p
          className="section-number reveal-item"
          style={{ marginBottom: 'var(--s-xs)', color: 'var(--color-result)' }}
        >
          02 / Historia
        </p>
        <h2
          className="reveal-item"
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-2xl)',
            fontWeight: 700,
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
            color: 'var(--color-text-light)',
            maxWidth: '18ch',
          }}
        >
          Suelo, tiempo <br />y convicción.
        </h2>
      </div>

      {/* Layout asimétrico: pin text izquierda + imágenes derecha (desktop) */}
      {/* En mobile: stack vertical */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
        }}
        className="story-layout"
      >
        {storyBlocks.map((block, i) => (
          <div
            key={block.id}
            className="story-block-grid"
            style={{
              minHeight: '80vh',
              borderTop: i > 0 ? '1px solid var(--color-border)' : undefined,
            }}
          >
            {/* Texto */}
            <div
              style={{
                padding: 'var(--s-xl) var(--gutter)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                order: block.imagePosition === 'left' ? 2 : 1,
              }}
            >
              <div style={{ maxWidth: 480 }}>
                <p
                  className="section-number reveal-item"
                  style={{
                    marginBottom: 'var(--s-sm)',
                    color: ACCENT_COLORS[block.accentColor || 'result'],
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3
                  className="reveal-item"
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: 'var(--t-xl)',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.15,
                    color: 'var(--color-text-light)',
                    marginBottom: 'var(--s-md)',
                  }}
                >
                  {block.heading}
                </h3>
                {block.body.split('\n\n').map((paragraph, pi) => (
                  <p
                    key={pi}
                    className="reveal-item"
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-base)',
                      fontWeight: 300,
                      lineHeight: 1.75,
                      color: 'rgba(228,228,242,0.6)',
                      marginBottom: pi < block.body.split('\n\n').length - 1 ? 'var(--s-sm)' : 0,
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Imagen con parallax */}
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: '50vh',
                order: block.imagePosition === 'left' ? 1 : 2,
                backgroundColor: '#0D0D14',
              }}
            >
              <img
                src={block.imagePath}
                alt={block.imageAlt}
                loading="lazy"
                width={960}
                height={720}
                className="story-img"
                style={{
                  width: '100%',
                  height: '115%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block',
                }}
              />
              {/* Accent line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  width: '100%',
                  height: 2,
                  backgroundColor: ACCENT_COLORS[block.accentColor || 'result'],
                  opacity: 0.6,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Cita de cierre */}
      <div
        className="wrap"
        style={{
          paddingTop: 'var(--s-2xl)',
          borderTop: '1px solid var(--color-border)',
          marginTop: 'var(--s-xl)',
        }}
      >
        <blockquote
          className="reveal-item"
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-xl)',
            fontWeight: 500,
            letterSpacing: '-0.015em',
            lineHeight: 1.3,
            color: 'var(--color-text-light)',
            maxWidth: '32ch',
            position: 'relative',
            paddingLeft: 'var(--s-md)',
            borderLeft: '2px solid var(--color-transform)',
          }}
        >
          "El suelo no miente.<br />
          El vino tampoco."
        </blockquote>
        <p
          className="status-line reveal-item"
          style={{ marginTop: 'var(--s-sm)' }}
        >
          — Tierral · San Rafael, Mendoza
        </p>
      </div>
    </section>
  )
}
