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
      <span class="label">
        <span class="name">{{ product.name }}</span>
        <!-- Hidden, but read aloud and copied: "Notebook, 89 kr", not "Notebook89 kr". -->
        <span class="visually-hidden">, </span>
        <span class="secondary">{{ money(product.price) }}</span>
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
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.5rem;
  padding-block: 0.5rem;
  border-bottom: 1px solid color-mix(in srgb, currentColor 15%, transparent);
}

/* Name over price on every row, so no row is wider than its neighbors. */
.label {
  display: grid;
  min-width: 0;
}

.name {
  font-weight: 600;
  /* A long name breaks inside its column instead of running into the button. */
  overflow-wrap: anywhere;
}

.secondary {
  font-size: 0.875rem;
  opacity: 0.75;
}
</style>
