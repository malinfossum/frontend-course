<script setup lang="ts">
import { bookStatistics } from '../../../shared/utils/bookStatistics'
import { getBooks } from '~/api/books'
const result = await useAsyncData('book-list', getBooks)
const books = result.data
const error = result.error
const stats = computed(() => bookStatistics(books.value ?? []))
</script>

<template>
    <section>
        <h2>Statistikk</h2>
        <p v-if="error">Kunne ikke hente bøkene.</p>
        <dl v-else>
            <dt>Totalt</dt><dd>{{ stats.total }}</dd>
            <dt>Lest</dt><dd>{{ stats.read }}</dd>
            <dt>Ulest</dt><dd>{{ stats.unread }}</dd>
        </dl>
        <NuxtLink to="/books">Til boklista</NuxtLink>
    </section>
</template>
