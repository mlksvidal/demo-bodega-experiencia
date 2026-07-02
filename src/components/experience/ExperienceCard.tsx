/**
 * ExperienceCard.tsx — Tarjeta de experiencia de enoturismo.
 * Layout editorial con imagen, numeración y detalle de includes.
 */

import { Check } from 'lucide-react'
import type { Experience } from '@/types'

interface Props {
  experience: Experience
  index: number
  onCta: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

const ACCENT: Record<number, string> = {
  0: 'var(--color-result)',
  1: 'var(--color-process)',
  2: 'var(--color-transform)',
}

export default function ExperienceCard({ experience, index, onCta }: Props) {
  const accent = ACCENT[index % 3]

  return (
    <article
      data-reveal
      className="card-lift"
      style={{
        backgroundColor: 'var(--color-ink-surface)',
        border: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Imagen */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '16/9',
          overflow: 'hidden',
          backgroundColor: '#0D0D14',
        }}
      >
        <img
          src={experience.imagePath}
          alt={experience.imageAlt}
          loading="lazy"
          width={960}
          height={540}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            // Zoom sutil de imagen en hover usando selector CSS del article padre
            transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="exp-card-img"
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(to top, rgba(6,6,16,0.85), transparent)',
          }}
        />
        <p
          className="section-number"
          style={{
            position: 'absolute',
            top: 'var(--s-sm)',
            left: 'var(--s-sm)',
            color: accent,
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </p>
      </div>

      {/* Contenido */}
      <div style={{ padding: 'var(--s-md)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--s-xs)' }}>
            <h3
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-lg)',
                fontWeight: 600,
                letterSpacing: '-0.015em',
                color: 'var(--color-text-light)',
              }}
            >
              {experience.title}
            </h3>
            <p className="status-line">{experience.duration}</p>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-sm)',
              fontWeight: 300,
              lineHeight: 1.7,
              color: 'rgba(228,228,242,0.6)',
            }}
          >
            {experience.description}
          </p>
        </div>

        {/* Lista de includes */}
        <ul
          role="list"
          style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
        >
          {experience.includes.map((item, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-xs)',
                fontWeight: 300,
                color: 'rgba(228,228,242,0.55)',
                lineHeight: 1.5,
              }}
            >
              <Check
                size={12}
                aria-hidden="true"
                style={{ color: accent, flexShrink: 0, marginTop: '0.2rem' }}
              />
              {item}
            </li>
          ))}
        </ul>

        {/* Precio + CTA */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 'auto',
            paddingTop: 'var(--s-sm)',
            borderTop: `1px solid ${accent}`,
            gap: 'var(--s-sm)',
            flexWrap: 'wrap',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-sm)',
              color: accent,
            }}
          >
            {experience.price}
          </p>
          <a
            href="#contacto"
            onClick={onCta}
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-xs)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#060610',
              backgroundColor: accent,
              padding: '0.75rem 1.4rem',
              minHeight: '44px',
              borderRadius: 'var(--pill)',
              transition: 'transform 0.2s ease, opacity 0.2s ease',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            {experience.cta}
          </a>
        </div>
      </div>
    </article>
  )
}
