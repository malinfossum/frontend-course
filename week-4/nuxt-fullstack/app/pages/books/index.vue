<script setup lang="ts">
import { getBooks, addBook } from '~/api/books'
const result = await useAsyncData('book-list', getBooks)
const books = result.data
const error = result.error
const title = ref('')
const saving = ref(false)
const message = ref('')

async function saveBook() {
    if (saving.value) return
    saving.value = true
    message.value = ''

    try {
        await addBook(title.value)
        title.value = ''
        await result.refresh()
    } catch {
        message.value = 'Kunne ikke lagre boka.'
    } finally {
        saving.value = false
    }
}
</script>

<template>
    <section>
        <h2>Bøker</h2>
        <form @submit.prevent="saveBook">
            <label>
                Tittel:
                <input v-model="title" required maxlength="200" />
            </label>
            <button :disabled="saving">Legg til bok</button>
        </form>
        <p v-if="message" role="alert">{{ message }}</p>
        <p v-if="error">Kunne ikke hente bøkene.</p>
        <ul v-else>
            <li v-for="book in books" :key="book.id">
                <NuxtLink :to="'/books/' + book.id">{{ book.title }}</NuxtLink>
                <span v-if="book.read"> – lest</span>
            </li>
        </ul>
    </section>
</template>