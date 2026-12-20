import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Accepts either a single selector string (classic 2D fade-up) or an array
// of { selector, ...tween overrides } groups sharing the same section trigger.
export default function useReveal(groups, sharedOptions = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      return undefined
    }

    const list =
      typeof groups === 'string' ? [{ selector: groups, ...sharedOptions }] : groups

    const ctx = gsap.context(() => {
      list.forEach((g) => {
        const targets = el.querySelectorAll(g.selector)
        if (!targets.length) return

        gsap.from(targets, {
          opacity: 0,
          y: g.y ?? 36,
          x: g.x ?? 0,
          rotateX: g.rotateX ?? 0,
          rotateY: g.rotateY ?? 0,
          scale: g.scale ?? 1,
          transformPerspective: g.perspective ?? 1000,
          transformOrigin: g.transformOrigin ?? 'center center',
          duration: g.duration ?? 0.75,
          ease: g.ease ?? 'power3.out',
          stagger: g.stagger ?? 0.08,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: g.start ?? 'top 84%',
            once: true,
          },
        })
      })
    }, el)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}
