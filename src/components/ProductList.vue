<script setup lang="ts">
import { money } from '@/cart/money'
import { products } from '@/cart/products'
import { useCartStore } from '@/stores/cartStore'

// The list asks the store to add; it no longer knows how a cart line works.
const cart = useCartStore()
</script>

<template>
  <ul class="rows">
    <li v-for="product in products" :key="product.id" class="row">
      <span>
        <span class="name">{{ product.name }}</span>
        <span class="secondary"> · {{ money(product.price) }}</span>
      </span>
      <button type="button" :aria-label="'Add ' + product.name" @click="cart.addProduct(product.id)">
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
