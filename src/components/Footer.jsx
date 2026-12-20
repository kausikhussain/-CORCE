import { useState } from 'react'
import { perfumes } from '../data/perfumes'
import SocialIcons from './SocialIcons'
import useReveal from '../lib/useReveal'
import './Footer.css'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const sectionRef = useReveal([
    { selector: '.footer-newsletter-inner', y: 30, duration: 0.7, start: 'top 92%' },
    { selector: '.footer-col', y: 30, duration: 0.65, stagger: 0.08, start: 'top 92%' },
  ])

  const handleSubmit = (e) => {
    e.preventDefault()
    const clean = email.trim()
    if (!clean) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="footer" id="footer" ref={sectionRef}>
      <svg
        className="footer-top-border"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,42.7C672,32,768,32,864,42.7C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"
          fill="#7c101d"
        />
      </svg>

      <div className="footer-newsletter">
        <div className="footer-newsletter-inner">
          <div>
            <h3>Journal &amp; Seasonal Notes</h3>
            <p>Interactive newsletter UI preview (no email is transmitted).</p>
          </div>
          <form className="footer-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (subscribed) setSubscribed(false)
              }}
              aria-label="Email address"
            />
            <button type="submit">{subscribed ? 'Subscribed (Demo) ✓' : 'Subscribe'}</button>
          </form>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-col footer-brand">
          <a href="#home" className="footer-logo">
            ÉCORCE
            <span>.</span>
            <svg className="footer-logo-leaf" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 20c0-8 6-14 14-14 0 8-6 14-14 14Z" fill="#4CAF50" />
            </svg>
          </a>
          <p>Haute Parfumerie Botanique — an editorial fragrance showcase with an interactive INR bag demonstration.</p>
          <SocialIcons className="footer-socials" />
        </div>

        <div className="footer-col">
          <h4>Collection</h4>
          <ul>
            {perfumes.map((p) => (
              <li key={p.id}>
                <a href="#best-sellers">{p.name}</a>
              </li>
            ))}
            <li>
              <a href="#best-sellers">All Concepts</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>
              <a href="#home">Hero Showcase</a>
            </li>
            <li>
              <a href="#mood-selector">Fragrance Moods</a>
            </li>
            <li>
              <a href="#reviews">Impressions</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Notice</h4>
          <ul>
            <li>
              <a href="#best-sellers">INR Pricing Demo</a>
            </li>
            <li>
              <a href="#reviews">Sample Showcase</a>
            </li>
            <li>
              <a href="#footer">Concept Project</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ÉCORCE Parfums Concept Showcase. Independent Portfolio Project.</p>
      </div>
    </footer>
  )
}

export default Footer
