import { nextTick } from 'vue'
import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, type Pinia } from 'pinia'
import { useCartStore } from '@/stores/cartStore'
import CartSummary from '@/components/CartSummary.vue'

// Product ids from cart/products.ts: 1 Notebook 89 kr, 2 Thermo mug 199 kr.
let pinia: Pinia

// A new Pinia per test, so a change in one test never shows up in the next.
beforeEach(() => {
  pinia = createPinia()
})

function mountSummary() {
  return mount(CartSummary, { global: { plugins: [pinia] } })
}

// The two <dd> values: [item count, total]. money() may put a no-break space
// before "kr", so the total is matched with \s* instead of a plain space.
function values(wrapper: ReturnType<typeof mountSummary>): string[] {
  return wrapper.findAll('dd').map((dd) => dd.text())
}

describe('CartSummary', () => {
  it('shows the starting cart: one item, 89 kr', () => {
    const [count, total] = values(mountSummary())

    expect(count).toBe('1')
    expect(total).toMatch(/^89\s*kr$/)
  })

  it('shows the new total after the store changes', async () => {
    const wrapper = mountSummary()
    // Same Pinia instance as the component, so the same store.
    const cart = useCartStore(pinia)

    cart.addProduct(2)
    // Vue updates the DOM on the next tick; read after it.
    await nextTick()

    const [count, total] = values(wrapper)
    expect(count).toBe('2')
    expect(total).toMatch(/^288\s*kr$/)
  })
})
