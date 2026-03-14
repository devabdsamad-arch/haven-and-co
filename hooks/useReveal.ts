'use client'

import { useEffect, useRef } from 'react'

/**
 * useReveal — attaches an IntersectionObserver to a ref'd element.
 * The element needs the `reveal` CSS class in globals.css.
 * When it enters the viewport, `is-visible` is added.
 *
 * Usage:
 *   const ref = useReveal<HTMLDivElement>()
 *   <div ref={ref} className="reveal"> ... </div>
 */
export function useReveal<T extends HTMLElement>(
  options: IntersectionObserverInit = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el) // fire once
        }
      },
      {
        threshold: 0.15,
        ...options,
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}