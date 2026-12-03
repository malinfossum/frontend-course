<script setup lang="ts">
const where = import.meta.server ? 'server' : 'nettleser'
console.log('Experiment setup:', where)
const result = await useFetch('/api/books', { key: 'experiment-books' })
const books = result.data
</script>

<template>
    <section>
        <h2>Eksperiment</h2>
        <pre>{{ books }}</pre>
    </section>
</template>