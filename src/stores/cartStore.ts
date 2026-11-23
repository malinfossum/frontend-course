import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { priceOf, products, type CartItem } from '@/cart/products'

// Setup store: plain Composition API inside. What we return is the store's
// public face. House rule: components read state and getters, and change the
// cart only through the actions. Pinia does not enforce that; we choose it.
export const useCartStore = defineStore('cart', () => {
  // State: the one source of truth for the cart.
  const items = ref<CartItem[]>([{ productId: 1, quantity: 1 }])

  // Getters: worked out from items, never stored as numbers of their own.
  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + priceOf(item.productId) * item.quantity, 0),
  )

  // Actions: a button says "add product 2"; only the store knows whether that
  // means a new line or one more on an existing line.
  function addProduct(productId: number): void {
    if (!products.some((product) => product.id === productId)) return
    const item = findItem(productId)
    if (item) {
      item.quantity += 1
    } else {
      items.value.push({ productId, quantity: 1 })
    }
  }

  function changeQuantity(productId: number, delta: number): void {
    const item = findItem(productId)
    if (!item) return
    const quantity = item.quantity + delta
    if (quantity <= 0) {
      removeProduct(productId)
    } else {
      item.quantity = quantity
    }
  }

  function removeProduct(productId: number): void {
    const index = items.value.findIndex((item) => item.productId === productId)
    if (index >= 0) items.value.splice(index, 1)
  }

  function clearCart(): void {
    items.value.splice(0)
  }

  // Helpers stay private: not returned, so not part of the store.
  function findItem(productId: number): CartItem | undefined {
    return items.value.find((item) => item.productId === productId)
  }

  return { items, itemCount, totalPrice, addProduct, changeQuantity, removeProduct, clearCart }
})
