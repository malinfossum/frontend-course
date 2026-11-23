import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '@/stores/cartStore'

// Product ids from cart/products.ts: 1 Notebook 89 kr, 2 Thermo mug 199 kr.
describe('cart store', () => {
  // A new Pinia per test gives a new store, so no test leaks into the next.
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('walks the check list from the task sheet', () => {
    const cart = useCartStore()
    expect([cart.itemCount, cart.totalPrice]).toEqual([1, 89])

    cart.addProduct(2)
    expect([cart.itemCount, cart.totalPrice]).toEqual([2, 288])

    cart.changeQuantity(2, 1)
    expect([cart.itemCount, cart.totalPrice]).toEqual([3, 487])

    cart.changeQuantity(1, -1)
    expect(cart.items.some((item) => item.productId === 1)).toBe(false)
    expect([cart.itemCount, cart.totalPrice]).toEqual([2, 398])

    cart.clearCart()
    expect([cart.itemCount, cart.totalPrice]).toEqual([0, 0])
  })

  it('adds one more to an existing line instead of a second line', () => {
    const cart = useCartStore()
    cart.addProduct(1)
    expect(cart.items).toEqual([{ productId: 1, quantity: 2 }])
  })

  it('ignores a product id that is not for sale', () => {
    const cart = useCartStore()
    cart.addProduct(999)
    expect(cart.items).toEqual([{ productId: 1, quantity: 1 }])
  })

  it('leaves the cart alone when the line to change is missing', () => {
    const cart = useCartStore()
    cart.changeQuantity(2, 1)
    cart.removeProduct(2)
    expect(cart.items).toEqual([{ productId: 1, quantity: 1 }])
  })

  it('starts fresh with a new Pinia instance', () => {
    useCartStore().clearCart()
    setActivePinia(createPinia())
    expect(useCartStore().itemCount).toBe(1)
  })
})
