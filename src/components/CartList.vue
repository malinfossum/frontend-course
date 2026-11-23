<script setup lang="ts">
import { computed } from 'vue'
import { cartState } from '@/cart/cartState'
import { money } from '@/cart/money'
import { products } from '@/cart/products'

const lines = computed(() =>
  cartState.items.map((item) => {
    const product = products.find((product) => product.id === item.productId)
    return { ...item, name: product?.name ?? 'Unknown product', price: product?.price ?? 0 }
  }),
)

// This component changes the same shared state directly too.
function changeQuantity(productId: number, delta: number): void {
  const item = cartState.items.find((item) => item.productId === productId)
  if (!item) return
  item.quantity += delta
  if (item.quantity <= 0) removeProduct(productId)
}

function removeProduct(productId: number): void {
  const index = cartState.items.findIndex((item) => item.productId === productId)
  if (index >= 0) cartState.items.splice(index, 1)
}

function clearCart(): void {
  cartState.items.splice(0)
}
</script>

<template>
  <p v-if="lines.length === 0" class="empty">The cart is empty.</p>
  <template v-else>
    <ul class="rows">
      <li v-for="line in lines" :key="line.productId" class="row">
        <span>
          <span class="name">{{ line.name }}</span>
          <span class="secondary"> · {{ money(line.price) }} each</span>
        </span>
        <span class="quantity">
          <button
            type="button"
            :aria-label="'One fewer ' + line.name"
            @click="changeQuantity(line.productId, -1)"
          >
            −
          </button>
          <strong>{{ line.quantity }}</strong>
          <button
            type="button"
            :aria-label="'One more ' + line.name"
            @click="changeQuantity(line.productId, 1)"
          >
            +
          </button>
          <button
            type="button"
            :aria-label="'Remove ' + line.name"
            @click="removeProduct(line.productId)"
          >
            Remove
          </button>
        </span>
      </li>
    </ul>
    <button type="button" class="clear" @click="clearCart">Empty the cart</button>
  </template>
</template>

<style scoped>
.empty {
  margin: 0;
}

.rows {
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-block: 0.5rem;
  border-bottom: 1px solid color-mix(in srgb, currentColor 15%, transparent);
}

.name {
  font-weight: 600;
}

.secondary {
  font-size: 0.875rem;
  opacity: 0.75;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity strong {
  min-width: 2ch;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.clear {
  margin-top: 0.75rem;
}
</style>
