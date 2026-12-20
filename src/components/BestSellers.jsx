import { useState } from 'react'
import { perfumes } from '../data/perfumes'
import { formatINR } from '../data/pricing'
import { useCartStore } from '../store/useCartStore'
import useReveal from '../lib/useReveal'
import './BestSellers.css'

const BestSellers = () => {
  const [addedId, setAddedId] = useState(null)
  const { addItem, openCart } = useCartStore()

  const sectionRef = useReveal([
    { selector: '.bestsellers-top', y: 24, duration: 0.65 },
    { selector: '.bs-card', y: 42, scale: 0.96, duration: 0.65, stagger: 0.08, start: 'top 82%' },
  ])

  const handleBuy = (perfume) => {
    addItem(perfume)
    setAddedId(perfume.id)
    openCart()
    setTimeout(() => {
      setAddedId(null)
    }, 1500)
  }

  const handleExploreMoods = (e) => {
    e.preventDefault()
    const target = document.querySelector('#mood-selector')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="bestsellers" id="best-sellers" ref={sectionRef}>
      <div className="bestsellers-top">
        <div>
          <span className="bestsellers-kicker">Signature Atelier Series</span>
          <h2>Best Sellers</h2>
          <p className="bestsellers-subtitle">
            Four signature fragrance concepts presented in 50 ml flacon previews.
          </p>
        </div>
        <a
          href="#mood-selector"
          onClick={handleExploreMoods}
          className="bestsellers-viewall"
        >
          Discover Mood Pairings <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="bestsellers-grid">
        {perfumes.map((p, idx) => (
          <article
            className="bs-card"
            key={p.id}
            style={{ '--card-accent': p.bgColor }}
          >
            <div className="bs-card-aura" aria-hidden="true" />
            <div className="bs-card-media">
              <img
                src={p.bottle}
                alt={p.name}
                decoding="async"
                className="bs-card-img"
                data-perfume-id={p.id}
              />
            </div>

            <div className="bs-card-info">
              <div className="bs-card-meta">
                <span>N° 0{idx + 1}</span>
                <span aria-hidden="true">·</span>
                <span>{p.volume} Eau de Parfum</span>
              </div>

              <h3 className="bs-card-name">{p.name}</h3>
              <p className="bs-card-notes">{p.notes.join(' · ')}</p>

              <div className="bs-card-divider" aria-hidden="true" />

              <p className="bs-card-price tabular-nums">{formatINR(p.price)}</p>

              <button
                type="button"
                className={`bs-card-add ${addedId === p.id ? 'is-added' : ''}`}
                onClick={() => handleBuy(p)}
                aria-label={`Add ${p.name} to bag`}
              >
                {addedId === p.id ? 'Added to Bag ✓' : 'Add to Bag'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BestSellers
