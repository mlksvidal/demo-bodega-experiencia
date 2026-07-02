/**
 * ReservationForm.tsx — Formulario de reserva MOCKEADO.
 * Validación client-side, estados idle/loading/success.
 * SIN requests reales al backend (e.preventDefault solo).
 */

import { Loader2 } from 'lucide-react'
import { useFormValidation } from '@/hooks/useFormValidation'

const INPUT_BASE: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(228,228,242,0.2)',
  padding: '0.75rem 0',
  fontFamily: 'var(--font-sec)',
  fontSize: '1rem', // ≥16px en mobile para evitar autozoom iOS
  fontWeight: 300,
  color: 'var(--color-text-light)',
  outline: 'none',
  transition: 'border-color 0.2s ease',
  borderRadius: 0,
}

const LABEL_BASE: React.CSSProperties = {
  fontFamily: 'var(--font)',
  fontSize: 'var(--t-xs)',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'var(--color-muted)',
  display: 'block',
  marginBottom: '0.25rem',
}

const ERROR_BASE: React.CSSProperties = {
  fontFamily: 'var(--font-sec)',
  fontSize: 'var(--t-xs)',
  color: '#FF5B5B',
  marginTop: '0.3rem',
  display: 'block',
}

export default function ReservationForm() {
  const { data, errors, state, handleChange, handleSubmit, reset } = useFormValidation()

  if (state === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--s-md)',
          alignItems: 'flex-start',
        }}
      >
        <p
          className="section-number"
          style={{ color: 'var(--color-result)' }}
        >
          ✓ Consulta recibida
        </p>
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-xl)',
            fontWeight: 600,
            color: 'var(--color-text-light)',
            letterSpacing: '-0.02em',
          }}
        >
          ¡Nos ponemos en contacto pronto!
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-sm)',
            fontWeight: 300,
            color: 'rgba(228,228,242,0.6)',
            lineHeight: 1.7,
          }}
        >
          Recibimos tu consulta para la visita. En 24-48 horas te contactamos
          a <strong style={{ color: 'var(--color-text-light)' }}>{data.email}</strong> para
          confirmar la fecha y los detalles.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-xs)',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--color-muted)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
        >
          Hacer otra consulta
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de reserva de visita"
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}
    >
      {/* Nombre */}
      <div>
        <label htmlFor="name" style={LABEL_BASE}>
          Nombre completo *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={data.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder="Tu nombre"
          style={{
            ...INPUT_BASE,
            borderBottomColor: errors.name ? '#FF5B5B' : 'rgba(228,228,242,0.2)',
          }}
          onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--color-process)')}
          onBlur={(e) => (e.currentTarget.style.borderBottomColor = errors.name ? '#FF5B5B' : 'rgba(228,228,242,0.2)')}
        />
        {errors.name && (
          <span id="name-error" role="alert" style={ERROR_BASE}>{errors.name}</span>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" style={LABEL_BASE}>
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={handleChange}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          placeholder="tu@email.com"
          style={{
            ...INPUT_BASE,
            borderBottomColor: errors.email ? '#FF5B5B' : 'rgba(228,228,242,0.2)',
          }}
          onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--color-process)')}
          onBlur={(e) => (e.currentTarget.style.borderBottomColor = errors.email ? '#FF5B5B' : 'rgba(228,228,242,0.2)')}
        />
        {errors.email && (
          <span id="email-error" role="alert" style={ERROR_BASE}>{errors.email}</span>
        )}
      </div>

      {/* Fecha + Personas — 2 columnas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-md)' }}>
        <div>
          <label htmlFor="date" style={LABEL_BASE}>
            Fecha tentativa *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            value={data.date}
            onChange={handleChange}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? 'date-error' : undefined}
            min={new Date().toISOString().split('T')[0]}
            style={{
              ...INPUT_BASE,
              borderBottomColor: errors.date ? '#FF5B5B' : 'rgba(228,228,242,0.2)',
              colorScheme: 'dark',
            }}
            onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--color-process)')}
            onBlur={(e) => (e.currentTarget.style.borderBottomColor = errors.date ? '#FF5B5B' : 'rgba(228,228,242,0.2)')}
          />
          {errors.date && (
            <span id="date-error" role="alert" style={ERROR_BASE}>{errors.date}</span>
          )}
        </div>

        <div>
          <label htmlFor="guests" style={LABEL_BASE}>
            Personas *
          </label>
          <select
            id="guests"
            name="guests"
            value={data.guests}
            onChange={handleChange}
            aria-invalid={!!errors.guests}
            style={{
              ...INPUT_BASE,
              cursor: 'pointer',
              appearance: 'none',
              WebkitAppearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(228,228,242,0.4)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 0.5rem center',
              paddingRight: '1.5rem',
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n} style={{ backgroundColor: '#0E0E1E' }}>
                {n} {n === 1 ? 'persona' : 'personas'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mensaje */}
      <div>
        <label htmlFor="message" style={LABEL_BASE}>
          Mensaje (opcional)
        </label>
        <textarea
          id="message"
          name="message"
          value={data.message}
          onChange={handleChange}
          rows={3}
          placeholder="Consultas, preferencias, experiencia que te interesa..."
          style={{
            ...INPUT_BASE,
            resize: 'vertical',
            minHeight: 80,
            lineHeight: 1.6,
          }}
          onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--color-process)')}
          onBlur={(e) => (e.currentTarget.style.borderBottomColor = 'rgba(228,228,242,0.2)')}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={state === 'loading'}
        aria-busy={state === 'loading'}
        style={{
          fontFamily: 'var(--font)',
          fontSize: 'var(--t-sm)',
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#060610',
          backgroundColor: state === 'loading' ? 'rgba(200,255,0,0.6)' : 'var(--color-result)',
          border: 'none',
          padding: '1rem 2rem',
          borderRadius: 'var(--pill)',
          cursor: state === 'loading' ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          width: '100%',
          transition: 'transform 0.2s ease, opacity 0.2s ease',
          marginTop: 'var(--s-xs)',
        }}
        onMouseEnter={(e) => { if (state !== 'loading') e.currentTarget.style.transform = 'translateY(-1px)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none' }}
      >
        {state === 'loading' && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
        {state === 'loading' ? 'Enviando...' : 'Reservá tu visita'}
      </button>

      <p className="status-line" style={{ textAlign: 'center' }}>
        Sin compromiso · Respondemos en 24-48 horas
      </p>
    </form>
  )
}
