# Tierral — Demo Bodega Experiencia

Demo de outreach Inkbrand · Plantilla reutilizable por rubro · Datos mockeados · Sin backend real

---

## Stack

- **Vite 8** + **React 19** + **TypeScript 6**
- **Tailwind CSS v4** (tokens via `@theme`)
- **GSAP 3.15** + **ScrollTrigger** (animaciones scroll-driven)
- **Lenis 1.3** (smooth scroll, sincronizado con GSAP RAF)
- **Lucide React** (iconos SVG vectoriales)
- Deploy: **Vercel** (estático)

## Setup local

```bash
# 1. Clonar / abrir el directorio
cd demo-bodega-experiencia

# 2. Instalar dependencias
npm install

# 3. Dev server
npm run dev
# → http://localhost:5173

# 4. Build de producción
npm run build

# 5. Preview del build
npm run preview
```

## Scripts disponibles

| Script | Qué hace |
|---|---|
| `npm run dev` | Dev server con HMR |
| `npm run build` | TypeScript check + Vite build → `dist/` |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | ESLint sobre `src/` |
| `npm run format` | Prettier sobre `src/` |
| `npm run test` | Vitest (run una vez) |
| `npm run test:watch` | Vitest en modo watch |
| `npm run typecheck` | `tsc --noEmit` sin build |

## Estructura de carpetas

```
src/
├── components/
│   ├── layout/        ← Navbar, MobileMenu, Footer, Section, SkipLink
│   ├── sections/      ← Hero, Story, Wines, Experience, Contact
│   ├── wines/         ← WineCard, WineDetail
│   ├── experience/    ← ExperienceCard
│   └── contact/       ← ReservationForm
├── data/              ← wines.ts, experiences.ts, story.ts (datos mockeados)
├── hooks/             ← useScrollReveal, useFormValidation
├── lib/               ← gsap.ts (registro plugins + helpers)
├── providers/         ← SmoothScrollProvider.tsx
├── styles/            ← inkbrand-tokens.css (PORTABLE — heredar en otros demos)
├── types/             ← index.ts (interfaces TypeScript)
├── pages/             ← AppShell.tsx (placeholder) → Home.tsx (frontend-developer)
├── __tests__/         ← formValidation.test.ts, data.test.ts
├── App.tsx
├── main.tsx
└── index.css          ← @theme Tailwind v4 + keyframes + utilidades custom

public/
├── assets/
│   ├── wines/         ← imágenes de etiquetas (Fase 2B)
│   └── story/         ← fotos terroir (Fase 2B)
├── robots.txt
├── sitemap.xml
└── favicon.svg        ← placeholder hasta logo real (Tarea 16)
```

## Tokens del sistema (cómo usarlos)

### CSS Variables

```css
var(--color-bg)           /* fondo — dark: #060610 */
var(--color-text)         /* texto — dark: #E4E4F2 */
var(--color-surface)      /* cards — dark: #0E0E1E */
var(--color-process)      /* azul eléctrico — dark: #5B6FFF */
var(--color-transform)    /* violeta — dark: #9B50FF */
var(--color-result)       /* lima neón — dark: #C8FF00 */
var(--color-dark-section) /* #0D0D14 — hero, terroir, cierre */

var(--font)               /* Space Grotesk */
var(--font-sec)           /* Manrope */
var(--font-mono)          /* ui-monospace stack */

var(--t-xs) … var(--t-hero)   /* escala fluida clamp() */
var(--s-xs) … var(--s-2xl)    /* spacing fluido */
var(--gutter)             /* padding lateral de secciones */
var(--wrap)               /* 1240px */

var(--ease-smooth)        /* cubic-bezier(0.16, 1, 0.3, 1) */
var(--ease-organic)       /* cubic-bezier(0.34, 1.56, 0.64, 1) */
var(--scroll-pad-top)     /* 5.5rem — compensa navbar sticky */
var(--pill)               /* 100px — botones CTA */
```

### Clases Tailwind

```jsx
<div className="bg-ink-dark text-text-light">   // fondos fijos
<div className="text-process">                   // azul eléctrico
<div className="text-result">                    // lima neón
<h1 className="font-sans text-hero">            // Space Grotesk + escala hero
<p className="font-body text-base">             // Manrope
<div className="wrap">                           // max-1240px + gutter
<p className="label-tag">                        // uppercase sistémico
<p className="status-line">                      // micro-copy mono
```

### GSAP helpers

```ts
import { gsap, ScrollTrigger, ease, dur, gsapReveal } from '@/lib/gsap'

gsapReveal('.elemento', { stagger: 0.06, scrollTrigger: { trigger: '.seccion' } })
gsap.to(el, { duration: dur.reveal, ease: ease.smooth })
```

### Smooth scroll (anchor links)

```tsx
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

const { scrollTo } = useSmoothScroll()
scrollTo('#vinos')
```

## Anti-patterns HIGH (no violar)

- NO borgoña/teal/cyan en paleta — tono bodega = 100% por imágenes
- NO Inter/Roboto como tipografía display
- NO grid simétrico de cards con shadow uniforme
- NO hero plano sin media
- NO border-radius > 4px en cards o contenido
- NO emojis — usar Lucide SVG

---

*Demo outreach por [Inkbrand](https://inkbrand.com.ar) — plantilla reutilizable por rubro*
