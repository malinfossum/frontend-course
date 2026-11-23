import { reactive } from 'vue'
import type { CartItem } from './products'

// Every component imports this one reactive object: a shared singleton.
export const cartState = reactive<{ items: CartItem[] }>({
  items: [{ productId: 1, quantity: 1 }],
})
