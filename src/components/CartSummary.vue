<script setup lang="ts">
import { money } from '@/cart/money'
import { useCartStore } from '@/stores/cartStore'

// Display only: the store owns what "total" means.
const cart = useCartStore()
</script>

<template>
  <dl class="total" aria-live="polite">
    <div>
      <dt>Items</dt>
      <dd>{{ cart.itemCount }}</dd>
    </div>
    <div>
      <dt>Total</dt>
      <dd>{{ money(cart.totalPrice) }}</dd>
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
