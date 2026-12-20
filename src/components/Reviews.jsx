import useReveal from '../lib/useReveal'
import './Reviews.css'

const REVIEWS = [
  {
    image: '/reviews/20dcdc23e2a4f226f07d20c7877b8cac.jpg',
    name: 'Ethan R.',
    rating: 5,
    perfume: 'Oud Wood',
    text: 'Oud Wood is unreal — rich, warm, and it lasts the entire day without turning sharp.',
  },
  {
    image: '/reviews/661c3eccb4e65e1807e740ef7618ae1c.jpg',
    name: 'Maya L.',
    rating: 5,
    perfume: 'Lavender Blossom',
    text: 'Lavender Blossom is my new signature. Soft, calming, and I get compliments every time.',
  },
  {
    image: '/reviews/46956dba564442462cef3ad1a8c08ec9.jpg',
    name: 'Priya K.',
    rating: 5,
    perfume: 'Ruby Passion',
    text: 'Ruby Passion smells expensive. The bottle alone makes it feel like a gift to myself.',
  },
  {
    image: '/reviews/c093b9cd25b45bf7a7500b7a1b1b7ff1.jpg',
    name: 'Jordan B.',
    rating: 5,
    perfume: 'Blue Wave',
    text: "Blue Wave is fresh without being generic. It's become my everyday summer scent.",
  },
]

const Star = ({ filled = true }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill={filled ? '#e0a951' : 'none'} aria-hidden="true">
    <path
      d="M12 2.5l2.9 6.4 7 .7-5.3 4.7 1.6 6.9-6.2-3.7-6.2 3.7 1.6-6.9L2.1 9.6l7-.7L12 2.5Z"
      stroke="#e0a951"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
)

const Reviews = () => {
  const sectionRef = useReveal([
    { selector: '.reviews-header', y: 24, duration: 0.6 },
    { selector: '.reviews-stats-bar', y: 24, duration: 0.6, start: 'top 88%' },
    { selector: '.review-card', y: 32, scale: 0.97, duration: 0.55, stagger: 0.06, start: 'top 86%' },
  ])

  return (
    <section className="reviews" id="reviews" ref={sectionRef}>
      <div className="reviews-header">
        <span className="reviews-kicker">Editorial Profiles · Concept Demo</span>
        <h2 className="reviews-heading">Curated Olfactive Impressions</h2>
        <p className="reviews-subheading">
          Illustrative scent impressions showcasing the character of each conceptual blend (sample placeholder copy, not verified buyer reviews).
        </p>

        <div className="reviews-stats-bar">
          <div className="r-stat">
            <span className="r-stat-number">04 Extraits</span>
            <div className="r-stat-stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} />
              ))}
            </div>
            <span className="r-stat-label">Signature Concept Series</span>
          </div>
          <div className="r-stat-divider" />
          <div className="r-stat">
            <span className="r-stat-number">50 ml</span>
            <span className="r-stat-label">Concept Flacon Preview</span>
          </div>
          <div className="r-stat-divider" />
          <div className="r-stat">
            <span className="r-stat-number">INR (₹)</span>
            <span className="r-stat-label">Localized Storefront Demo</span>
          </div>
        </div>
      </div>

      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <div className="review-card" key={r.name}>
            <div className="review-photo-wrapper">
              <img src={r.image} alt={`${r.name} — ${r.perfume} editorial portrait`} decoding="async" className="review-photo" />
              <span className="review-fragrance-tag">{r.perfume}</span>
            </div>
            <div className="review-body">
              <div className="review-stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} filled={i < r.rating} />
                ))}
              </div>
              <p className="review-text">&ldquo;{r.text}&rdquo;</p>
              <span className="review-name">{r.name}</span>
              <span className="review-role">Sample Persona · Demo</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews
