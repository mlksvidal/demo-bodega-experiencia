/**
 * WineCard.tsx — Tarjeta de vino con hover reveal desktop / tap modal mobile.
 * Layout angular (radius: 0), hover con info overlay, sin shadow uniforme.
 */

import { useState } from 'react'
import type { Wine } from '@/types'

interface Props {
  wine: Wine
  index: number
  onSelect: (wine: Wine) => void
}

export default function WineCard({ wine, index, onSelect }: Props) {
  const [hovered, setHovered] = useState(false)

  const accentColor =
    index % 3 === 0
      ? 'var(--color-result)'
      : index % 3 === 1
      ? 'var(--color-process)'
      : 'var(--color-transform)'

  return (
    <article
      data-reveal
      onClick={() => onSelect(wine)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(wine)}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalles de ${wine.name} ${wine.vintage}`}
      style={{
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
        backgroundColor: 'var(--color-ink-surface)',
        outline: 'none',
        // Lift y sombra en hover — transición suave
        transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(228,228,242,0.06)'
          : 'none',
      }}
    >
      {/* Imagen */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '3/4',
          overflow: 'hidden',
          backgroundColor: '#0D0D14',
        }}
      >
        <img
          src={wine.imagePath}
          alt={wine.imageAlt}
          loading="lazy"
          width={600}
          height={800}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />

        {/* Hover overlay con notas */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(6,6,16,0.88)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 'var(--s-md)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-sm)',
              fontWeight: 300,
              lineHeight: 1.65,
              color: 'rgba(228,228,242,0.8)',
              marginBottom: 'var(--s-sm)',
            }}
          >
            {wine.tastingNotes}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: accentColor,
              letterSpacing: '0.06em',
            }}
          >
            Maridaje: {wine.pairingNotes.split(',')[0]}…
          </p>
        </div>

        {/* Badge */}
        {wine.badge && (
          <div
            style={{
              position: 'absolute',
              top: 'var(--s-sm)',
              left: 'var(--s-sm)',
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-xs)',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: accentColor,
              border: `1px solid ${accentColor}`,
              padding: '0.2rem 0.6rem',
              backgroundColor: 'rgba(6,6,16,0.72)',
            }}
          >
            {wine.badge}
          </div>
        )}
      </div>

      {/* Info debajo de imagen */}
      <div
        style={{
          padding: 'var(--s-sm)',
          borderTop: `1px solid ${accentColor}`,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 'var(--s-xs)',
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-sm)',
              fontWeight: 600,
              color: 'var(--color-text-light)',
              letterSpacing: '-0.01em',
              marginBottom: '0.2rem',
            }}
          >
            {wine.name}
          </h3>
          <p
            className="status-line"
            style={{ color: 'var(--color-muted)' }}
          >
            {wine.varietal} · {wine.vintage}
          </p>
        </div>
        {wine.price && (
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: accentColor,
              whiteSpace: 'nowrap',
              flexShrink: 0,
              paddingTop: '0.1rem',
            }}
          >
            {wine.price}
          </p>
        )}
      </div>

    </article>
  )
}
