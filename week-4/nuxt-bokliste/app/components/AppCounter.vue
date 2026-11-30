<script setup lang="ts">
const count = ref(0)
const doubleCount = computed(() => count.value * 2)
</script>

<template>
  <div>
    <p>Antall: {{ count }}</p>
    <p>Det dobbelte: {{ doubleCount }}</p>
    <button type="button" @click="count++">Klikk</button>
  </div>
</template>
