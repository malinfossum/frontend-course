<script setup lang="ts">
import { bookStatistics } from '../../../shared/utils/bookStatistics'
import { unreadBooks } from '../../../shared/utils/unreadBooks'
import { getBooks } from '~/api/books'
const result = await useAsyncData('book-list', getBooks)
const books = result.data
const error = result.error
const stats = computed(() => bookStatistics(books.value ?? []))
const unread = computed(() => unreadBooks(books.value ?? []))
</script>

<template>
    <section>
        <h2>Statistikk</h2>
        <p v-if="error">Kunne ikke hente bøkene.</p>
        <template v-else>
            <dl>
                <dt>Totalt</dt><dd>{{ stats.total }}</dd>
                <dt>Lest</dt><dd>{{ stats.read }}</dd>
                <dt>Ulest</dt><dd>{{ stats.unread }}</dd>
            </dl>
            <h3>Uleste bøker</h3>
            <ul v-if="unread.length">
                <li v-for="book in unread" :key="book.id">
                    <NuxtLink :to="'/books/' + book.id">{{ book.title }}</NuxtLink>
                </li>
            </ul>
            <p v-else>Du har lest alle bøkene.</p>
        </template>
        <NuxtLink to="/books">Til boklista</NuxtLink>
    </section>
</template>

<style scoped>
dt {
    font-weight: 700;
}
</style>
