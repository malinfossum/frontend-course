<script setup lang="ts">
import { cartState } from '@/cart/cartState'
import { money } from '@/cart/money'
import { products } from '@/cart/products'

// The product list knows the shared state and changes it directly.
function addProduct(productId: number): void {
  const item = cartState.items.find((item) => item.productId === productId)
  if (item) {
    item.quantity += 1
  } else {
    cartState.items.push({ productId, quantity: 1 })
  }
}
</script>

<template>
  <ul class="rows">
    <li v-for="product in products" :key="product.id" class="row">
      <span>
        <span class="name">{{ product.name }}</span>
        <span class="secondary"> · {{ money(product.price) }}</span>
      </span>
      <button type="button" :aria-label="'Add ' + product.name" @click="addProduct(product.id)">
        Add
      </button>
    </li>
  </ul>
</template>

<style scoped>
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
</style>
