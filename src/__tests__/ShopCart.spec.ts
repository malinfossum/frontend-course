import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import ShopCart from '@/components/ShopCart.vue'

let wrapper: VueWrapper | undefined

// attachTo puts the component in the real document, so focus can be checked.
function mountShop() {
  wrapper = mount(ShopCart, { global: { plugins: [createPinia()] }, attachTo: document.body })
  return wrapper
}

afterEach(() => {
  wrapper?.unmount()
})

// keepFocus awaits nextTick inside a click handler; let it finish.
const flush = () => new Promise((resolve) => setTimeout(resolve))

// The two <dd> values in CartSummary: [item count, total].
function summary(view: VueWrapper): string[] {
  return view.findAll('.total dd').map((dd) => dd.text())
}

describe('ShopCart', () => {
  it('updates the summary when a product is added from the list', async () => {
    const view = mountShop()
    expect(summary(view)[0]).toBe('1')

    await view.get('[aria-label="Add Thermo mug"]').trigger('click')

    expect(summary(view)[0]).toBe('2')
    expect(summary(view)[1]).toMatch(/^288\s*kr$/)
  })

  it('separates name and price in the text, not only visually', () => {
    const view = mountShop()
    const cartLine = view.get('ul[aria-label="Cart lines"] li').text()
    expect(cartLine).toMatch(/^Notebook, 89\s*kr each/)
    expect(view.get('.rows li').text()).toMatch(/^Notebook, 89\s*kr/)
  })

  it('shows the empty message after the cart is emptied', async () => {
    const view = mountShop()
    await view.get('.clear').trigger('click')
    expect(view.text()).toContain('The cart is empty.')
    expect(summary(view)[0]).toBe('0')
  })

  it('keeps focus in the cart when a line is removed', async () => {
    const view = mountShop()
    await view.get('[aria-label="Add Thermo mug"]').trigger('click')

    const remove = view.get<HTMLButtonElement>('[aria-label="Remove Notebook"]')
    remove.element.focus()
    await remove.trigger('click')
    await flush()

    expect(document.activeElement).toBe(view.get('ul[aria-label="Cart lines"]').element)
  })

  it('moves focus to the empty message when the cart is emptied', async () => {
    const view = mountShop()
    const clear = view.get<HTMLButtonElement>('.clear')
    clear.element.focus()
    await clear.trigger('click')
    await flush()

    expect(document.activeElement).toBe(view.get('.empty').element)
  })
})
