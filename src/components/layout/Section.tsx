/**
 * Section.tsx — Componente base reutilizable para secciones.
 * Variantes: dark (narrativa) / light (contenido) / default.
 */

import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  variant?: 'default' | 'dark' | 'light'
  className?: string
  style?: React.CSSProperties
  children: ReactNode
  'aria-label'?: string
}

export default function Section({
  id,
  variant = 'default',
  className = '',
  style,
  children,
  'aria-label': ariaLabel,
}: SectionProps) {
  const bg =
    variant === 'dark'
      ? 'var(--color-ink-darker)'
      : variant === 'light'
      ? 'var(--color-ink-surface)'
      : 'var(--color-bg)'

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={className}
      style={{
        backgroundColor: bg,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </section>
  )
}
