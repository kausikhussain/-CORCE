import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  formatINR,
  PRODUCT_PRICES_INR,
  SHIPPING_CONFIG,
  PROMO_CONFIG,
  getProductPriceINR,
} from '../src/data/pricing.js'
import { calculateCartTotals } from '../src/store/useCartStore.js'
import { perfumes } from '../src/data/perfumes.js'

const norm = (str) => str.replace(/\u00a0/g, ' ')

describe('INR Currency Formatter', () => {
  it('formats standard and Indian lakh groupings cleanly with zero decimals', () => {
    assert.equal(norm(formatINR(0)), '₹0')
    assert.equal(norm(formatINR(999)), '₹999')
    assert.equal(norm(formatINR(1499)), '₹1,499')
    assert.equal(norm(formatINR(5999)), '₹5,999')
    assert.equal(norm(formatINR(12500)), '₹12,500')
    assert.equal(norm(formatINR(125000)), '₹1,25,000')
  })

  it('handles floats by rounding cleanly and safely handles invalid/negative values', () => {
    assert.equal(norm(formatINR(5999.6)), '₹6,000')
    assert.equal(norm(formatINR(-500)), '₹0')
    assert.equal(norm(formatINR(NaN)), '₹0')
    assert.equal(norm(formatINR(undefined)), '₹0')
  })
})

describe('Centralized INR Catalogue Integrity', () => {
  it('maps all 4 catalogue products directly from PRODUCT_PRICES_INR', () => {
    assert.equal(perfumes.length, 4)
    for (const perfume of perfumes) {
      assert.equal(perfume.price, PRODUCT_PRICES_INR[perfume.id])
      assert.equal(getProductPriceINR(perfume.id), perfume.price)
      assert.ok(norm(formatINR(perfume.price)).startsWith('₹'))
      assert.ok(!norm(formatINR(perfume.price)).includes('$'))
    }
  })

  it('falls back safely for unknown product IDs', () => {
    assert.equal(getProductPriceINR('non-existent-id'), PRODUCT_PRICES_INR['ruby-passion'])
  })
})

describe('Cart Calculations & Threshold Logic', () => {
  it('computes zero totals for empty bag', () => {
    const totals = calculateCartTotals([], 20)
    assert.equal(totals.subtotal, 0)
    assert.equal(totals.discountAmount, 0)
    assert.equal(totals.shipping, 0)
    assert.equal(totals.total, 0)
    assert.equal(totals.totalCount, 0)
  })

  it('calculates free shipping unlock when subtotal >= threshold', () => {
    const totals = calculateCartTotals([{ id: 'ruby-passion', price: 5999, quantity: 1 }], 0)
    assert.equal(totals.subtotal, 5999)
    assert.equal(totals.shipping, 0)
    assert.equal(totals.isFreeShipping, true)
    assert.equal(totals.remainingForFreeShipping, 0)
    assert.equal(totals.total, 5999)
  })

  it('charges standard shipping when subtotal is below threshold', () => {
    const totals = calculateCartTotals([{ id: 'sample', price: 2500, quantity: 1 }], 0)
    assert.equal(totals.subtotal, 2500)
    assert.equal(totals.isFreeShipping, false)
    assert.equal(totals.remainingForFreeShipping, SHIPPING_CONFIG.freeShippingThresholdINR - 2500)
    assert.equal(totals.shipping, SHIPPING_CONFIG.standardShippingFeeINR)
    assert.equal(totals.total, 2500 + SHIPPING_CONFIG.standardShippingFeeINR)
  })

  it('applies ECORCE20 20% privilege discount accurately with multiple quantities', () => {
    const promo = PROMO_CONFIG.ECORCE20
    const totals = calculateCartTotals(
      [
        { id: 'ruby-passion', price: 5999, quantity: 1 },
        { id: 'oud-wood', price: 6999, quantity: 2 },
      ],
      promo.discountPercent
    )
    const expectedSubtotal = 5999 + 6999 * 2 // 19997
    const expectedDiscount = Math.round((expectedSubtotal * 20) / 100) // 3999
    assert.equal(totals.subtotal, expectedSubtotal)
    assert.equal(totals.discountAmount, expectedDiscount)
    assert.equal(totals.shipping, 0)
    assert.equal(totals.totalCount, 3)
    assert.equal(totals.total, expectedSubtotal - expectedDiscount)
  })
})
