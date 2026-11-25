import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, type Pinia } from 'pinia'
import { useCartStore } from '@/stores/cartStore'
import CartSummary from '@/components/CartSummary.vue'

// Product ids from cart/products.ts: 1 Notebook 89 kr, 2 Thermo mug 199 kr.
let pinia: Pinia
let wrapper: VueWrapper | undefined

// A new Pinia per test, so a change in one test never shows up in the next.
beforeEach(() => {
  pinia = createPinia()
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

function mountSummary(): VueWrapper {
  wrapper = mount(CartSummary, { global: { plugins: [pinia] } })
  return wrapper
}

// The two <dd> values: [item count, total]. Same selector as ShopCart.spec.ts.
function values(view: VueWrapper): string[] {
  return view.findAll('.total dd').map((dd) => dd.text())
}

describe('CartSummary', () => {
  it('shows the starting cart: one item, 89 kr', () => {
    const [count, total] = values(mountSummary())

    expect(count).toBe('1')
    // money() may put a no-break space before "kr", so \s* instead of " ".
    expect(total).toMatch(/^89\s*kr$/)
  })

  it('shows the new total after the store changes', async () => {
    const view = mountSummary()
    // Same Pinia instance as the component, so the same store.
    const cart = useCartStore(pinia)

    cart.addProduct(2)
    // Vue updates the DOM on the next tick; read after it.
    await nextTick()

    const [count, total] = values(view)
    expect(count).toBe('2')
    expect(total).toMatch(/^288\s*kr$/)
  })

  it('still shows 0 and 0 kr when the cart is emptied', async () => {
    const view = mountSummary()
    useCartStore(pinia).clearCart()
    await nextTick()

    const [count, total] = values(view)
    expect(count).toBe('0')
    expect(total).toMatch(/^0\s*kr$/)
  })
})
