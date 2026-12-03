<script setup lang="ts">
const route = useRoute()
import { getBooks } from '~/api/books'
const result = await useAsyncData('book-list', getBooks)
const books = result.data
const error = result.error
const book = computed(() => books.value?.find(item => String(item.id) === route.params.id))
</script>

<template>
    <section>
        <p v-if="error">Kunne ikke hente bøkene.</p>
        <template v-else-if="book">
            <h2>{{ book.title }}</h2>
            <p>{{ book.read ? 'Lest' : 'Ikke lest' }}</p>
        </template>
        <p v-else>Fant ingen bok.</p>
        <NuxtLink to="/books">Til boklista</NuxtLink>
    </section>
</template>