import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, type Pinia } from 'pinia'
import { useCartStore } from '@/stores/cartStore'
import ProductList from '@/components/ProductList.vue'

// Product ids used here, from cart/products.ts: 1 Notebook 89 kr, 2 Thermo mug 199 kr.
let pinia: Pinia
let wrapper: VueWrapper | undefined

beforeEach(() => {
  pinia = createPinia()
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

function mountList(): VueWrapper {
  wrapper = mount(ProductList, { global: { plugins: [pinia] } })
  return wrapper
}

describe('ProductList', () => {
  // The task sheet clicks findAll('button')[1]. The accessible name finds the
  // same button the way a screen reader does, and survives a new sort order.
  it('adds the thermo mug to the store when its Add button is clicked', async () => {
    const view = mountList()
    const cart = useCartStore(pinia)

    await view.get('[aria-label="Add Thermo mug"]').trigger('click')

    expect(cart.items).toEqual([
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 1 },
    ])
  })

  it('adds one more notebook to its line instead of a second line', async () => {
    const view = mountList()
    const cart = useCartStore(pinia)

    await view.get('[aria-label="Add Notebook"]').trigger('click')

    expect(cart.items).toEqual([{ productId: 1, quantity: 2 }])
  })
})
