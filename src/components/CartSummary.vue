<script setup lang="ts">
import { computed } from 'vue'
import { cartState } from '@/cart/cartState'
import { money } from '@/cart/money'
import { products } from '@/cart/products'

// The summary works out its own numbers.
const itemCount = computed(() => cartState.items.reduce((sum, item) => sum + item.quantity, 0))
const totalPrice = computed(() =>
  cartState.items.reduce((sum, item) => {
    const product = products.find((product) => product.id === item.productId)
    return sum + (product?.price ?? 0) * item.quantity
  }, 0),
)
</script>

<template>
  <dl class="total" aria-live="polite">
    <div>
      <dt>Items</dt>
      <dd>{{ itemCount }}</dd>
    </div>
    <div>
      <dt>Total</dt>
      <dd>{{ money(totalPrice) }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.total {
  display: grid;
  gap: 0.25rem;
  margin: 0.75rem 0 0;
  padding: 0.75rem;
  border-radius: 0.375rem;
  background: color-mix(in srgb, currentColor 8%, transparent);
}

.total div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

/* Label in lighter ink, value in bold: the two never read as one text. */
dt {
  opacity: 0.75;
}

dd {
  margin: 0;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
</style>
