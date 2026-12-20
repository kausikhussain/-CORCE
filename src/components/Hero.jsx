import { useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './Navbar'
import { perfumes } from '../data/perfumes'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const BG_TRANSITION = { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
const SLIDE_TRANSITION = { duration: 0.65, ease: [0.22, 1, 0.36, 1] }

const sceneVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0.2 }),
  center: { x: '0%', opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0.2 }),
}

const Hero = () => {
  const [[index, direction], setSlide] = useState([0, 1])
  const [isBottleInFlight, setIsBottleInFlight] = useState(false)
  const heroRef = useRef(null)
  const bottleFlyRefs = useRef({})
  const len = perfumes.length
  const current = perfumes[index]
  const indexLabel = String(index + 1).padStart(2, '0')

  const goTo = (nextIndex, dir) => setSlide([nextIndex, dir])
  const prev = () => goTo((index - 1 + len) % len, -1)
  const next = () => goTo((index + 1) % len, 1)

  const handleKeyNav = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    }
  }

  // Deterministic GSAP ScrollTrigger flight from hero stage into the active
  // fragrance's Best Sellers card pedestal on desktop/motion-enabled setups.
  useLayoutEffect(() => {
    const heroEl = heroRef.current
    const flyEl = bottleFlyRefs.current[current.id]
    const cardImg = document.querySelector(
      `.bs-card-img[data-perfume-id="${current.id}"]`
    )
    const card = cardImg?.closest('.bs-card')
    if (!heroEl || !flyEl || !cardImg || !card) return undefined

    let mm
    let cancelled = false

    const computeFlight = () => {
      const bottleImg = flyEl.querySelector('.hero-bottle-img')
      const dstRect = cardImg.getBoundingClientRect()
      const srcRect = bottleImg.getBoundingClientRect()
      const flyElRect = flyEl.getBoundingClientRect()

      // Compensate for any idle CSS translateY offset on the bottle image
      // so the start coordinate always reflects its true resting pedestal point.
      let ty = 0
      const computedTransform = window.getComputedStyle(bottleImg).transform
      if (computedTransform && computedTransform !== 'none') {
        const matrix = new DOMMatrixReadOnly(computedTransform)
        ty = matrix.m42
      }

      const srcCx = srcRect.left + srcRect.width / 2
      const srcCy = srcRect.top + srcRect.height / 2 - ty
      const dstCx = dstRect.left + dstRect.width / 2
      const dstCy = dstRect.top + dstRect.height / 2
      const wCx = flyElRect.left + flyElRect.width / 2
      const wCy = flyElRect.top + flyElRect.height / 2
      const scale = dstRect.width / srcRect.width

      return {
        x: dstCx - wCx - scale * (srcCx - wCx),
        y: dstCy - wCy - scale * (srcCy - wCy),
        scale,
      }
    }

    const ready = Promise.all([
      new Promise((resolve) => setTimeout(resolve, 680)),
      document.fonts?.ready ?? Promise.resolve(),
    ])

    ready.then(() => {
      if (cancelled) return

      mm = gsap.matchMedia()
      mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
        document.querySelectorAll('.bs-card-img').forEach((img) => {
          img.style.opacity = '1'
        })
        cardImg.style.opacity = '0'
        gsap.set(flyEl, { zIndex: 300, opacity: 1, x: 0, y: 0, scale: 1 })

        let cached = computeFlight()
        const onRefreshInit = () => {
          gsap.set(flyEl, { x: 0, y: 0, scale: 1 })
          cached = computeFlight()
        }
        ScrollTrigger.addEventListener('refreshInit', onRefreshInit)

        const tween = gsap.to(flyEl, {
          x: () => cached.x,
          y: () => cached.y,
          scale: () => cached.scale,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            endTrigger: card,
            // Completes landing cleanly once the Best Sellers card reaches upper-mid viewport
            end: 'top 42%',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const flying = self.progress > 0.01 && self.progress < 1
              setIsBottleInFlight(flying)
              heroEl.style.zIndex = flying ? '25' : ''
            },
            onLeave: () => {
              cardImg.style.opacity = '1'
              flyEl.style.opacity = '0'
              heroEl.style.zIndex = ''
              setIsBottleInFlight(false)
            },
            onEnterBack: () => {
              cardImg.style.opacity = '0'
              flyEl.style.opacity = '1'
              setIsBottleInFlight(true)
            },
            onLeaveBack: () => {
              cardImg.style.opacity = '0'
              flyEl.style.opacity = '1'
              heroEl.style.zIndex = ''
              setIsBottleInFlight(false)
            },
          },
        })

        return () => {
          ScrollTrigger.removeEventListener('refreshInit', onRefreshInit)
          tween.scrollTrigger?.kill()
          tween.kill()
          cardImg.style.opacity = '1'
          flyEl.style.opacity = ''
          heroEl.style.zIndex = ''
          gsap.set(flyEl, { zIndex: '', x: 0, y: 0, scale: 1 })
          setIsBottleInFlight(false)
        }
      })
    })

    return () => {
      cancelled = true
      mm?.revert()
      cardImg.style.opacity = '1'
      flyEl.style.opacity = ''
      heroEl.style.zIndex = ''
      gsap.set(flyEl, { zIndex: '', x: 0, y: 0, scale: 1 })
      setIsBottleInFlight(false)
    }
  }, [index, current.id])

  return (
    <section
      id="home"
      className="hero"
      ref={heroRef}
      onKeyDown={handleKeyNav}
      aria-label="Signature Fragrance Hero Carousel"
    >
      <motion.div
        className="hero-bg-layer"
        animate={{ backgroundColor: current.bgColor }}
        transition={BG_TRANSITION}
      >
        <motion.div
          className="hero-circle hero-circle--left"
          animate={{ backgroundColor: current.circleColor }}
          transition={BG_TRANSITION}
        />
        <motion.div
          className="hero-circle hero-circle--right"
          animate={{ backgroundColor: current.circleColor }}
          transition={BG_TRANSITION}
        />
      </motion.div>

      <Navbar />

      <div className="hero-main">
        <div className="hero-pills" role="tablist" aria-label="Select featured fragrance">
          {perfumes.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === current.id}
              className={`hero-pill ${p.id === current.id ? 'is-current' : ''}`}
              style={p.id === current.id ? { color: current.bgColor } : undefined}
              onClick={() => {
                const target = perfumes.findIndex((pf) => pf.id === p.id)
                if (target === index) return
                goTo(target, target > index ? 1 : -1)
              }}
            >
              {p.tag}
            </button>
          ))}
        </div>

        <div className="hero-body">
          <motion.div
            className="hero-text"
            animate={{ color: current.textColor }}
            transition={BG_TRANSITION}
          >
            <div className="hero-eyebrow" aria-live="polite">
              <span>N° {indexLabel}</span>
              <span className="hero-eyebrow-sep" aria-hidden="true">✦</span>
              <span>{current.name}</span>
              <span className="hero-eyebrow-sep" aria-hidden="true">·</span>
              <span>{current.volume}</span>
            </div>

            <h1>
              <span className="hero-title-word">
                Nature&apos;s
                <svg className="hero-title-leaf" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 20c0-8 6-14 14-14 0 8-6 14-14 14Z" fill="#4CAF50" />
                </svg>
              </span>{' '}
              Organic
              <br />
              Fragrance
            </h1>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="hero-description" style={{ color: current.subTextColor }}>
                  {current.description}
                </p>

                <ul className="hero-notes-row" aria-label={`${current.name} notes`}>
                  {current.notes.map((note) => (
                    <li key={note} className="hero-note-chip">
                      {note}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-cream"
                style={{ color: current.bgColor }}
                onClick={() => {
                  const target = document.querySelector('#best-sellers')
                  if (target) target.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Shop Best Sellers
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  const target = document.querySelector('#mood-selector')
                  if (target) target.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Find Your Scent
              </button>
            </div>

            <div className="hero-nav">
              <button type="button" className="hero-arrow" onClick={prev} aria-label="Previous fragrance">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="hero-nav-count tabular-nums">
                {indexLabel} / {String(len).padStart(2, '0')}
              </span>
              <button type="button" className="hero-arrow" onClick={next} aria-label="Next fragrance">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </motion.div>

          <div className="hero-right">
            <div className="hero-visual">
              <div className="hero-visual-mask">
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img
                    key={current.id}
                    src={current.scene}
                    alt={`${current.name} botanical backdrop`}
                    className="hero-scene-img"
                    custom={direction}
                    variants={sceneVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={SLIDE_TRANSITION}
                  />
                </AnimatePresence>
              </div>

              <div className="hero-visual-plinth-shadow" aria-hidden="true" />

              <div className={`hero-visual-bottle-layer ${isBottleInFlight ? 'is-flying' : ''}`}>
                {perfumes.map((p, i) => (
                  <div
                    key={p.id}
                    className="hero-bottle-fly"
                    data-perfume-id={p.id}
                    ref={(el) => (bottleFlyRefs.current[p.id] = el)}
                  >
                    <motion.img
                      src={p.bottle}
                      alt={p.name}
                      decoding="async"
                      className={`hero-bottle-img ${!p.bottleIsCutout ? 'is-masked' : ''}`}
                      animate={{ opacity: i === index ? 1 : 0 }}
                      transition={{ duration: 0.12 }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-badges">
              <div className={`hero-badge ${current.accent === 'purple' ? 'is-purple' : ''}`}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 20c0-8 6-14 14-14 0 8-6 14-14 14Z" className="hero-badge-icon-leaf" />
                </svg>
                <span>
                  Botanical
                  <br />
                  Concept
                </span>
              </div>
              <div className={`hero-badge ${current.accent === 'purple' ? 'is-purple' : ''}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3c3.5 4 6 7.4 6 10.5A6 6 0 1 1 6 13.5C6 10.4 8.5 7 12 3Z"
                    className="hero-badge-icon-drop"
                  />
                </svg>
                <span>
                  Signature
                  <br />
                  Accords
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
