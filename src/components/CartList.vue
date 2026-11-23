<script setup lang="ts">
import { computed, nextTick, useTemplateRef } from 'vue'
import { money } from '@/cart/money'
import { priceOf, productOf } from '@/cart/products'
import { useCartStore } from '@/stores/cartStore'

const cart = useCartStore()

// Reads the shared items; every change below goes through an action.
const lines = computed(() =>
  cart.items.map((item) => {
    const name = productOf(item.productId)?.name ?? 'Unknown product'
    return { ...item, name, price: priceOf(item.productId) }
  }),
)

const list = useTemplateRef<HTMLUListElement>('list')
const empty = useTemplateRef<HTMLParagraphElement>('empty')

// Removing a line also removes the button that had focus, and focus would
// fall to <body>. Put it back inside the cart: on the list, or on the empty
// message once the last line is gone.
async function keepFocus(change: () => void): Promise<void> {
  change()
  await nextTick()
  if (document.activeElement && document.activeElement !== document.body) return
  ;(list.value ?? empty.value)?.focus()
}
</script>

<template>
  <p v-if="lines.length === 0" ref="empty" class="empty" tabindex="-1">The cart is empty.</p>
  <template v-else>
    <ul ref="list" class="rows" aria-label="Cart lines" tabindex="-1">
      <li v-for="line in lines" :key="line.productId" class="row">
        <span class="label">
          <span class="name">{{ line.name }}</span>
          <!-- Hidden, but read aloud and copied: "Notebook, 89 kr", not "Notebook89 kr". -->
          <span class="visually-hidden">, </span>
          <span class="secondary">{{ money(line.price) }} each</span>
        </span>
        <span class="quantity">
          <button
            type="button"
            :aria-label="'One fewer ' + line.name"
            @click="keepFocus(() => cart.changeQuantity(line.productId, -1))"
          >
            −
          </button>
          <strong>{{ line.quantity }}</strong>
          <button
            type="button"
            :aria-label="'One more ' + line.name"
            @click="cart.changeQuantity(line.productId, 1)"
          >
            +
          </button>
          <button
            type="button"
            :aria-label="'Remove ' + line.name"
            @click="keepFocus(() => cart.removeProduct(line.productId))"
          >
            Remove
          </button>
        </span>
      </li>
    </ul>
    <button type="button" class="clear" @click="keepFocus(cart.clearCart)">Empty the cart</button>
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
  /* The rows measure the list, not the window: the card is narrower than the page. */
  container-type: inline-size;
}

/* Narrow: label on top, controls under it. Every row stacks the same way. */
.row {
  display: grid;
  gap: 0.5rem;
  padding-block: 0.5rem;
  border-bottom: 1px solid color-mix(in srgb, currentColor 15%, transparent);
}

/* Wide enough for label and controls side by side: every row switches together. */
@container (min-width: 21rem) {
  .row {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
  }
}

/* Name over price on every row, so no row is wider than its neighbors. */
.label {
  display: grid;
  min-width: 0;
}

.name {
  font-weight: 600;
  /* A long name breaks inside its column instead of running into the buttons. */
  overflow-wrap: anywhere;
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
