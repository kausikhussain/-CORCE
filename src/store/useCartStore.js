import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { SHIPPING_CONFIG, PROMO_CONFIG } from '../data/pricing.js'

/**
 * Pure helper computing cart subtotal, discount, estimated shipping, and totals.
 */
export function calculateCartTotals(
  cart = [],
  discountPercent = 0,
  freeShippingThreshold = SHIPPING_CONFIG.freeShippingThresholdINR,
  standardShippingFee = SHIPPING_CONFIG.standardShippingFeeINR
) {
  const subtotal = cart.reduce((sum, item) => {
    const unitPrice = Number(item.price) > 0 ? Number(item.price) : 0
    const qty = Number(item.quantity) > 0 ? Number(item.quantity) : 0
    return sum + unitPrice * qty
  }, 0)

  const discountAmount = Math.round((subtotal * discountPercent) / 100)
  const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : standardShippingFee
  const total = Math.max(0, subtotal - discountAmount + (cart.length > 0 ? shipping : 0))
  const totalCount = cart.reduce((sum, item) => sum + (Number(item.quantity) > 0 ? Number(item.quantity) : 0), 0)

  return {
    subtotal,
    discountAmount,
    shipping,
    total,
    totalCount,
    isFreeShipping: subtotal >= freeShippingThreshold,
    remainingForFreeShipping: Math.max(0, freeShippingThreshold - subtotal),
  }
}

const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,
      promoCode: '',
      discountPercent: 0,
      freeShippingThreshold: SHIPPING_CONFIG.freeShippingThresholdINR,
      standardShippingFee: SHIPPING_CONFIG.standardShippingFeeINR,

      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      addItem: (perfume, quantity = 1) => get().addToCart(perfume, quantity),

      addToCart: (perfume, quantity = 1) => {
        set((state) => {
          const existing = state.cart.find((item) => item.id === perfume.id)
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === perfume.id ? { ...item, quantity: item.quantity + quantity } : item
              ),
              isCartOpen: true,
            }
          }
          return {
            cart: [...state.cart, { ...perfume, quantity }],
            isCartOpen: true,
          }
        })
      },

      removeFromCart: (perfumeId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== perfumeId),
        }))
      },

      updateQuantity: (perfumeId, delta) => {
        set((state) => {
          const updated = state.cart
            .map((item) => {
              if (item.id === perfumeId) {
                const nextQty = item.quantity + delta
                return nextQty > 0 ? { ...item, quantity: nextQty } : null
              }
              return item
            })
            .filter(Boolean)
          return { cart: updated }
        })
      },

      applyPromo: (code) => {
        const clean = (code || '').trim().toUpperCase()
        if (PROMO_CONFIG[clean]) {
          const { discountPercent, label } = PROMO_CONFIG[clean]
          set({ promoCode: clean, discountPercent })
          return { success: true, message: `${label} applied!` }
        }
        return { success: false, message: 'Invalid promo code. Try demo code ECORCE20' }
      },

      removePromo: () => {
        set({ promoCode: '', discountPercent: 0 })
      },

      clearCart: () => {
        set({ cart: [], promoCode: '', discountPercent: 0 })
      },

      getTotals: () => {
        const { cart, discountPercent, freeShippingThreshold, standardShippingFee } = get()
        return calculateCartTotals(cart, discountPercent, freeShippingThreshold, standardShippingFee)
      },
    }),
    {
      name: 'ecorce-bag-storage',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' && window.localStorage ? window.localStorage : memoryStorage
      ),
      partialize: (state) => ({
        cart: state.cart,
        promoCode: state.promoCode,
        discountPercent: state.discountPercent,
      }),
    }
  )
)
