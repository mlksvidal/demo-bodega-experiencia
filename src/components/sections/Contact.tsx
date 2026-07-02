/**
 * Contact.tsx — Contacto / Reservá tu visita
 * Form mockeado (sin backend) + datos ficticios + mapa lazy.
 * Dirección y coordenadas son FICTICIAS para el demo.
 * Reveals con IntersectionObserver (clase .reveal-on-scroll → .is-visible).
 * Respeta prefers-reduced-motion: aplica is-visible sin transición.
 */

import { useEffect, useRef } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import ReservationForm from '@/components/contact/ReservationForm'

// NOTA: Dirección, teléfono y coordenadas son FICTICIOS — demo de outreach Inkbrand.
// El cliente real reemplaza estos datos.
const CONTACT_INFO = {
  address: 'Ruta Provincial 173, km 12 — San Rafael, Mendoza (ficticio)',
  phone: '+54 260 XXX-XXXX',
  email: 'contacto@tierral.com.ar',
  hours: {
    weekdays: 'Martes a Viernes: 10:00 – 17:00',
    weekends: 'Sábado y Domingo: 10:00 – 20:00',
  },
  // Coordenadas ficticias de San Rafael, Mendoza
  mapSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d213736.8!2d-68.33!3d-34.61!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e0d7e7e7e7e7e%3A0x0!2sSan%20Rafael%2C%20Mendoza!5e0!3m2!1ses!2sar!4v1000000000000&pb=',
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealEls = section.querySelectorAll<HTMLElement>('.reveal-on-scroll')

    if (reduced) {
      // Sin animación: mostrar todo visible directamente
      revealEls.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target) // fire-once
          }
        })
      },
      { threshold: 0.12 }
    )

    revealEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contacto"
      ref={sectionRef}
      aria-label="Contacto y reservas — Tierral"
      style={{
        backgroundColor: '#060610',
        paddingTop: 'var(--s-2xl)',
        paddingBottom: 'var(--s-2xl)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="wrap">
        {/* Header */}
        <div style={{ marginBottom: 'var(--s-xl)' }}>
          <p className="section-number reveal-on-scroll" style={{ color: 'var(--color-result)', marginBottom: 'var(--s-xs)' }}>
            05 / Contacto
          </p>
          <h2
            className="reveal-on-scroll"
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-2xl)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              color: 'var(--color-text-light)',
            }}
          >
            Reservá<br />tu visita.
          </h2>
        </div>

        {/* Grid: form + info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'var(--s-xl)',
            alignItems: 'start',
          }}
        >
          {/* Formulario */}
          <div className="reveal-on-scroll">
            <ReservationForm />
          </div>

          {/* Info + mapa */}
          <div className="reveal-on-scroll" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
            {/* Datos de contacto */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
              <ContactItem icon={<MapPin size={16} aria-hidden="true" />} color="var(--color-result)">
                {CONTACT_INFO.address}
              </ContactItem>
              <ContactItem icon={<Phone size={16} aria-hidden="true" />} color="var(--color-process)">
                {CONTACT_INFO.phone}
              </ContactItem>
              <ContactItem icon={<Mail size={16} aria-hidden="true" />} color="var(--color-process)">
                {CONTACT_INFO.email}
              </ContactItem>
              <ContactItem icon={<Clock size={16} aria-hidden="true" />} color="var(--color-transform)">
                {CONTACT_INFO.hours.weekdays}
                <br />
                {CONTACT_INFO.hours.weekends}
              </ContactItem>
            </div>

            {/* Mapa embed lazy */}
            <div
              style={{
                position: 'relative',
                aspectRatio: '4/3',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                backgroundColor: '#0D0D14',
              }}
            >
              <iframe
                title="Ubicación de Tierral en San Rafael, Mendoza"
                src={CONTACT_INFO.mapSrc}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  width: '100%',
                  height: '100%',
                  filter: 'invert(90%) hue-rotate(180deg)', // dark mode del mapa
                  display: 'block',
                }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Mapa de ubicación de Tierral — San Rafael, Mendoza (ficticio)"
              />
            </div>

            <p className="status-line">
              * Coordenadas son referenciales de San Rafael, Mendoza.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactItem({
  icon,
  color,
  children,
}: {
  icon: React.ReactNode
  color: string
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', gap: 'var(--s-sm)', alignItems: 'flex-start' }}>
      <span style={{ color, flexShrink: 0, paddingTop: '0.15rem' }}>{icon}</span>
      <p
        style={{
          fontFamily: 'var(--font-sec)',
          fontSize: 'var(--t-sm)',
          fontWeight: 300,
          color: 'rgba(228,228,242,0.65)',
          lineHeight: 1.65,
        }}
      >
        {children}
      </p>
    </div>
  )
}
