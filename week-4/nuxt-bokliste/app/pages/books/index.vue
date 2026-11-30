<script setup lang="ts">
const { data: books } = await useFetch('/api/books')
</script>

<template>
  <section>
    <h2>Bøker</h2>
    <ul>
      <li v-for="book in books" :key="book.id">
        <NuxtLink :to="'/books/' + book.id">{{ book.title }}</NuxtLink>
        <span v-if="book.read"> (lest)</span>
      </li>
    </ul>
  </section>
</template>
