import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '@/stores/cartStore'

// Product ids used here, from cart/products.ts: 1 Notebook 89 kr, 2 Thermo mug 199 kr.
describe('cart store', () => {
  // A new Pinia per test gives a new store, so no test leaks into the next.
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  // One behavior per test: when one goes red, the others still report.
  it('starts with one notebook at 89 kr', () => {
    const cart = useCartStore()
    expect(cart.itemCount).toBe(1)
    expect(cart.totalPrice).toBe(89)
  })

  it('adds a new product as its own line with quantity 1', () => {
    const cart = useCartStore()
    cart.addProduct(2)
    expect(cart.itemCount).toBe(2)
    expect(cart.items.find((item) => item.productId === 2)).toEqual({ productId: 2, quantity: 1 })
  })

  // The + and − buttons in CartList: the line stays while the quantity is above zero.
  it('raises and lowers the quantity of a line that stays', () => {
    const cart = useCartStore()
    cart.changeQuantity(1, 1)
    expect(cart.items).toEqual([{ productId: 1, quantity: 2 }])

    cart.changeQuantity(1, -1)
    expect(cart.items).toEqual([{ productId: 1, quantity: 1 }])
  })

  it('removes a line when its quantity drops to zero', () => {
    const cart = useCartStore()
    cart.changeQuantity(1, -1)
    expect(cart.items).toEqual([])
    expect(cart.itemCount).toBe(0)
  })

  it('counts every item and prices each line by its quantity', () => {
    const cart = useCartStore()
    cart.addProduct(2)
    cart.addProduct(2)
    expect(cart.itemCount).toBe(3)
    expect(cart.totalPrice).toBe(487)
  })

  it('leaves a removed line out of the total', () => {
    const cart = useCartStore()
    cart.addProduct(2)
    cart.addProduct(2)
    cart.removeProduct(1)
    expect(cart.totalPrice).toBe(398)
  })

  it('empties the cart', () => {
    const cart = useCartStore()
    cart.addProduct(2)
    cart.clearCart()
    expect(cart.items).toEqual([])
    expect(cart.totalPrice).toBe(0)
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
