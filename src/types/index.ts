/**
 * types/index.ts — Interfaces compartidas del proyecto Tierral
 * frontend-developer las usa para implementar secciones.
 */

// --- Vinos ---
export interface Wine {
  id: string
  name: string
  varietal: string
  vintage: number
  description: string           // descripción editorial corta (hero de card)
  tastingNotes: string          // notas de cata completas
  pairingNotes: string          // maridaje sugerido
  price?: string                // opcional — puede no mostrarse en demo
  imagePath: string             // ruta a /public/assets/wines/{id}.jpg
  imageAlt: string
  badge?: string                // ej: "Reserva", "Gran Reserva", "Edición limitada"
}

// --- Experiencias / Visitas ---
export interface Experience {
  id: string
  title: string
  description: string
  duration: string              // ej: "2 horas"
  includes: string[]            // lista de lo que incluye
  price: string                 // ej: "$45 USD por persona"
  imagePath: string
  imageAlt: string
  cta: string                   // texto del CTA ej: "Reservá esta experiencia"
}

// --- Historia / Terroir (bloques de scroll storytelling) ---
export interface StoryBlock {
  id: string
  heading: string
  body: string
  imagePath: string
  imageAlt: string
  imagePosition: 'left' | 'right'   // para layout asimétrico
  accentColor?: 'process' | 'transform' | 'result'
}

// --- Datos de contacto (ficticios) ---
export interface ContactInfo {
  address: string
  phone: string
  email: string
  hours: {
    weekdays: string
    weekends: string
  }
  mapSrc: string                // iframe src de Google Maps
  // NOTA: dirección y coordenadas son FICTICIAS para el demo
}
