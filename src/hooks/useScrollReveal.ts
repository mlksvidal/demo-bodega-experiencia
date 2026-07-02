/**
 * useScrollReveal.ts
 * Hook para reveal de elementos al entrar en viewport con GSAP ScrollTrigger.
 * Respeta prefers-reduced-motion.
 */

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'

interface UseScrollRevealOptions {
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  stagger?: number
  trigger?: string | Element | null
  start?: string
  end?: string
  scrub?: boolean | number
  pin?: boolean
  markers?: boolean
}

export function useScrollReveal<T extends HTMLElement>(options: UseScrollRevealOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion()) {
      // Hacer todo visible sin animar
      gsap.set(el.querySelectorAll('[data-reveal]').length > 0
        ? el.querySelectorAll('[data-reveal]')
        : el, {
        opacity: 1, y: 0, x: 0, clipPath: 'none', scale: 1,
      })
      return
    }

    const {
      from = { opacity: 0, y: 24 },
      to = { opacity: 1, y: 0, duration: 0.7, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      stagger = 0.06,
      start = 'top 85%',
      end = 'bottom 20%',
      scrub = false,
      pin = false,
    } = options

    const targets = el.querySelectorAll('[data-reveal]').length > 0
      ? el.querySelectorAll('[data-reveal]')
      : el

    const tween = gsap.fromTo(targets, from, {
      ...to,
      stagger,
      scrollTrigger: {
        trigger: options.trigger ?? el,
        start,
        end,
        scrub: scrub || undefined,
        pin: pin || undefined,
        toggleActions: scrub ? undefined : 'play none none none',
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === el) st.kill()
      })
    }
  // options intencional: GSAP se monta 1 vez al mount.
  // Incluir `options` causaría re-mount en cada render (objeto literal nuevo cada vez).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}
