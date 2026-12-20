/**
 * ÉCORCE Parfums (Concept Showcase) — Centralized Indian Rupee (INR) Pricing Engine
 *
 * Uses integer rupee amounts and the official Indian locale (en-IN).
 * All prices, shipping tiers, and coupon rules below are centrally configurable
 * demonstration values for this portfolio storefront showcase.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/**
 * Formats any numeric rupee value into an Indian Rupee string (e.g. ₹5,999).
 * @param {number} amount
 * @returns {string}
 */
export const formatINR = (amount) => {
  const numeric = Number(amount)
  if (!Number.isFinite(numeric) || numeric < 0) {
    return inrFormatter.format(0)
  }
  return inrFormatter.format(Math.round(numeric))
}

/**
 * Centrally configurable demonstration catalogue prices in INR (₹).
 */
export const PRODUCT_PRICES_INR = {
  'ruby-passion': 5999,
  'oud-wood': 6999,
  'lavender-blossom': 5499,
  'blue-wave': 6499,
}

/**
 * Centrally configurable demonstration shipping threshold and fee (INR).
 */
export const SHIPPING_CONFIG = {
  freeShippingThresholdINR: 5000,
  standardShippingFeeINR: 450,
}

/**
 * Centrally configurable demonstration promo codes.
 */
export const PROMO_CONFIG = {
  ECORCE20: {
    discountPercent: 20,
    label: '20% Demo Privilege Discount',
  },
  FRUITIVO20: {
    discountPercent: 20,
    label: '20% Legacy Demo Discount',
  },
}

/**
 * Retrieves the configured product price in INR by product ID.
 * @param {string} id
 * @returns {number}
 */
export function getProductPriceINR(id) {
  return PRODUCT_PRICES_INR[id] ?? PRODUCT_PRICES_INR['ruby-passion']
}
