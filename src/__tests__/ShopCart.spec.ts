import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import ShopCart from '@/components/ShopCart.vue'

function mountShop() {
  return mount(ShopCart, { global: { plugins: [createPinia()] } })
}

describe('ShopCart', () => {
  it('updates the summary when a product is added from the list', async () => {
    const wrapper = mountShop()
    expect(wrapper.get('.total').text()).toMatch(/Items\s*1/)

    await wrapper.get('[aria-label="Add Thermo mug"]').trigger('click')

    expect(wrapper.get('.total').text()).toMatch(/Items\s*2/)
    expect(wrapper.get('.total').text()).toContain('288')
  })

  it('shows the empty message after the cart is emptied', async () => {
    const wrapper = mountShop()
    await wrapper.get('.clear').trigger('click')
    expect(wrapper.text()).toContain('The cart is empty.')
    expect(wrapper.get('.total').text()).toMatch(/Items\s*0/)
  })
})
