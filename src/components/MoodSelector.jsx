import { useEffect, useRef, useState } from 'react'
import { FaHeart, FaFire, FaGem, FaLeaf, FaCompass, FaCrown, FaBolt } from 'react-icons/fa'
import { perfumes } from '../data/perfumes'
import { formatINR } from '../data/pricing'
import { useCartStore } from '../store/useCartStore'
import './MoodSelector.css'

const MOODS = [
  {
    title: 'The Romantic',
    description: 'Warm florals for golden-hour moments',
    perfumeId: 'ruby-passion',
    image: '/people/a127d1dc816a727207dfcd788e440d3f.jpg',
    icon: <FaHeart size={18} className="mood-icon-svg" />,
  },
  {
    title: 'The Magnetic',
    description: 'Deep, smoky notes that linger',
    perfumeId: 'oud-wood',
    image: '/people/c6d03a9f02d2cfb0410ae129e6e6f95c.jpg',
    icon: <FaFire size={18} className="mood-icon-svg" />,
  },
  {
    title: 'The Icon',
    description: 'Bold, unapologetic elegance',
    perfumeId: 'oud-wood',
    image: '/people/ed7c9b6e46615e66e8f44b328fd616d3.jpg',
    icon: <FaGem size={18} className="mood-icon-svg" />,
  },
  {
    title: 'The Free Spirit',
    description: 'Fresh greens, botanical calm',
    perfumeId: 'lavender-blossom',
    image: '/people/1b05dd54172b151618ac9b7ecba9e51d.jpg',
    icon: <FaLeaf size={18} className="mood-icon-svg" />,
  },
  {
    title: 'The Adventurer',
    description: 'Daring scents for bold days',
    perfumeId: 'blue-wave',
    image: '/people/af6777ce69cecd4b65da707386eb43c6.jpg',
    icon: <FaCompass size={18} className="mood-icon-svg" />,
  },
  {
    title: 'The Seductress',
    description: 'Amber warmth, magnetic allure',
    perfumeId: 'ruby-passion',
    image: '/people/a83ce099b074f55ed9d9f3bc5c51ae93.jpg',
    icon: <FaCrown size={18} className="mood-icon-svg" />,
  },
  {
    title: 'The Rebel',
    description: 'Fresh, fearless, unforgettable',
    perfumeId: 'blue-wave',
    image: '/people/f4e9be922233f0d3c234809267fdf86d.jpg',
    icon: <FaBolt size={18} className="mood-icon-svg" />,
  },
]

const MoodSelector = () => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const [activeIndex, setActiveIndex] = useState(0)
  const [animatedIndexes, setAnimatedIndexes] = useState(() =>
    prefersReduced ? MOODS.map((_, i) => i) : []
  )
  const [inView, setInView] = useState(Boolean(prefersReduced))
  const sectionRef = useRef(null)
  const hasAnimated = useRef(Boolean(prefersReduced))
  const { addItem, openCart } = useCartStore()

  useEffect(() => {
    if (hasAnimated.current) return undefined
    const el = sectionRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true
            setInView(true)
            MOODS.forEach((_, i) => {
              setTimeout(() => {
                setAnimatedIndexes((prev) =>
                  prev.includes(i) ? prev : [...prev, i]
                )
              }, 85 * i)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.16 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleShopMood = (e, matched) => {
    e.stopPropagation()
    if (matched) {
      addItem(matched)
      openCart()
    }
  }

  return (
    <section
      className={`mood-selector ${inView ? 'is-in-view' : ''}`}
      id="mood-selector"
      ref={sectionRef}
    >
      <svg
        className="mood-selector-top-wave"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,42.7C672,32,768,32,864,42.7C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"
          fill="#171514"
        />
      </svg>

      <div className="mood-selector-header">
        <span className="mood-selector-kicker">Olfactive Consultation</span>
        <h2>Find Your Fragrance Mood</h2>
        <p>Select an atmospheric persona to reveal its curated fragrance pairing from our collection.</p>
      </div>

      <div className="mood-options" role="tablist" aria-label="Fragrance mood personas">
        {MOODS.map((mood, index) => {
          const isActive = activeIndex === index
          const matched = perfumes.find((p) => p.id === mood.perfumeId)
          const isShown = animatedIndexes.includes(index)

          return (
            <div
              key={mood.title}
              className={`mood-option ${isActive ? 'is-active' : ''}`}
              style={{
                backgroundImage: `url('${mood.image}')`,
                opacity: isShown ? 1 : 0,
                transform: isShown ? 'translateY(0)' : 'translateY(24px)',
                flex: isActive ? '7 1 0%' : '1 1 0%',
              }}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveIndex(index)
                } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  e.preventDefault()
                  setActiveIndex((index + 1) % MOODS.length)
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  e.preventDefault()
                  setActiveIndex((index - 1 + MOODS.length) % MOODS.length)
                }
              }}
              role="tab"
              aria-selected={isActive}
              tabIndex={0}
              aria-label={`${mood.title} — ${mood.description}`}
            >
              <div className="mood-option-shadow" />
              <div className="mood-option-label">
                <span className="mood-option-icon" aria-hidden="true">{mood.icon}</span>
                <div className="mood-option-info">
                  <div className="mood-option-title">{mood.title}</div>
                  <div className="mood-option-sub">{mood.description}</div>
                  {isActive && matched && (
                    <div className="mood-option-match">
                      <span className="mood-match-pill tabular-nums">
                        <img
                          src={matched.bottle}
                          alt=""
                          className="mood-match-thumb"
                          aria-hidden="true"
                        />
                        <span>{matched.name} · {formatINR(matched.price)}</span>
                      </span>
                      <button
                        type="button"
                        className="mood-shop-btn"
                        onClick={(e) => handleShopMood(e, matched)}
                      >
                        Add Pairing to Bag →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default MoodSelector
