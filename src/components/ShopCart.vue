<script setup lang="ts">
import CartList from './CartList.vue'
import CartSummary from './CartSummary.vue'
import ProductList from './ProductList.vue'
</script>

<template>
  <div class="shop">
    <section aria-labelledby="products-heading">
      <h2 id="products-heading">Products</h2>
      <ProductList />
    </section>
    <section aria-labelledby="cart-heading">
      <h2 id="cart-heading">Cart</h2>
      <CartList />
      <CartSummary />
    </section>
  </div>
</template>

<style scoped>
.shop {
  display: grid;
  gap: 1rem;
}

h2 {
  margin: 0 0 0.5rem;
  font-size: 1.125rem;
}
</style>
