import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { useCartStore } from '../store/useCartStore'
import { formatINR, SHIPPING_CONFIG } from '../data/pricing'
import './CartDrawer.css'

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    promoCode,
    applyPromo,
    removePromo,
    clearCart,
    getTotals,
  } = useCartStore()

  const [inputCode, setInputCode] = useState('')
  const [promoMessage, setPromoMessage] = useState(null)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [demoOrderRef, setDemoOrderRef] = useState('')
  const closeBtnRef = useRef(null)

  const handleClose = () => {
    setCartOpen(false)
    setOrderComplete(false)
    setDemoOrderRef('')
  }

  useEffect(() => {
    if (!isCartOpen) return undefined

    closeBtnRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartOpen])

  if (!isCartOpen) return null

  const {
    subtotal,
    discountAmount,
    shipping,
    total,
    totalCount,
    isFreeShipping,
    remainingForFreeShipping,
  } = getTotals()

  const handlePromoSubmit = (e) => {
    e.preventDefault()
    if (!inputCode.trim()) {
      setPromoMessage({ success: false, message: 'Enter a promo code such as ECORCE20.' })
      return
    }
    const res = applyPromo(inputCode)
    setPromoMessage(res)
    if (res.success) {
      setInputCode('')
    }
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      const refCode = `DEMO-EC-${String(Date.now()).slice(-6)}`
      setIsCheckingOut(false)
      setDemoOrderRef(refCode)
      setOrderComplete(true)
      clearCart()
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (!prefersReduced) {
        try {
          confetti({
            particleCount: 70,
            spread: 65,
            origin: { y: 0.6 },
            colors: ['#d9a441', '#8a1220', '#4caf50', '#ffffff'],
          })
        } catch {
          // ignore if confetti canvas unavailable
        }
      }
    }, 850)
  }

  return (
    <div className="cart-backdrop" onClick={handleClose}>
      <div
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <div className="cart-title-row">
            <h3 id="cart-drawer-title">Your Shopping Bag</h3>
            <span className="cart-badge tabular-nums">{totalCount}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="cart-close-btn"
            onClick={handleClose}
            aria-label="Close shopping bag"
          >
            ✕
          </button>
        </div>

        <div className="cart-shipping-banner">
          {isFreeShipping ? (
            <p className="cart-shipping-text is-unlocked">
              ✦ <strong>Complimentary Shipping Threshold Met (Demo)</strong>
            </p>
          ) : (
            <p className="cart-shipping-text tabular-nums">
              Add <strong>{formatINR(remainingForFreeShipping)}</strong> more for{' '}
              <strong>Complimentary Shipping Tier (Demo)</strong>
            </p>
          )}
          <div className="cart-progress-track">
            <div
              className={`cart-progress-fill ${isFreeShipping ? 'is-complete' : ''}`}
              style={{
                width: `${Math.min(
                  100,
                  (subtotal / SHIPPING_CONFIG.freeShippingThresholdINR) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="cart-body">
          {orderComplete ? (
            <div className="cart-success">
              <div className="cart-success-icon" aria-hidden="true">✓</div>
              <h4>Demo Checkout Simulated</h4>
              <p>
                Sample Reference <strong className="tabular-nums">#{demoOrderRef}</strong> (UI preview only).
              </p>
              <p className="cart-success-sub">
                This is an interactive frontend demonstration — no payment was charged and no order or email was created.
              </p>
              <button type="button" className="btn btn-cream cart-continue-btn" onClick={handleClose}>
                Continue Exploring
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="cart-empty">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="cart-empty-icon" aria-hidden="true">
                <path
                  d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="21" r="1.4" fill="currentColor" />
                <circle cx="17" cy="21" r="1.4" fill="currentColor" />
              </svg>
              <h4>Your bag is empty</h4>
              <p>Explore our four signature fragrance concepts to test the interactive INR bag.</p>
              <a
                href="#best-sellers"
                className="btn btn-cream cart-browse-btn"
                onClick={handleClose}
              >
                Browse Best Sellers
              </a>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-img-wrap">
                    <img src={item.bottle} alt={item.name} className="cart-item-img" />
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        ✕
                      </button>
                    </div>
                    <span className="cart-item-volume">{item.volume || '50ml'} · Concept Extrait</span>
                    <div className="cart-item-bottom">
                      <div className="cart-item-qty">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="qty-btn"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          -
                        </button>
                        <span className="qty-val tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="qty-btn"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <span className="cart-item-price tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && !orderComplete && (
          <div className="cart-footer">
            <form className="cart-promo-form" onSubmit={handlePromoSubmit} noValidate>
              <input
                type="text"
                placeholder="Demo code (e.g. ECORCE20)"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                aria-label="Promotional code"
                className="cart-promo-input"
              />
              <button type="submit" className="cart-promo-btn">
                Apply
              </button>
            </form>

            {promoMessage && (
              <p
                className={`cart-promo-msg ${promoMessage.success ? 'is-success' : 'is-error'}`}
                role="status"
              >
                {promoMessage.message}
              </p>
            )}

            {promoCode && (
              <div className="cart-applied-promo">
                <span>Code {promoCode} (20% Demo Off)</span>
                <button
                  type="button"
                  onClick={() => {
                    removePromo()
                    setPromoMessage(null)
                  }}
                  className="cart-remove-promo"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="cart-breakdown tabular-nums">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="breakdown-row is-discount">
                  <span>Discount (20%)</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="breakdown-row">
                <span>Estimated Demo Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
              </div>
              <div className="breakdown-row breakdown-total">
                <strong>Demo Total</strong>
                <strong>{formatINR(total)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-cream cart-checkout-btn tabular-nums"
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Simulating Order...' : `Simulate Order · ${formatINR(total)}`}
            </button>
            <p className="cart-guarantee">✦ Interactive UI Checkout Demo · No Payment Processed</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CartDrawer
