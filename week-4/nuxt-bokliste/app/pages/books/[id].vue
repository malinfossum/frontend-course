<script setup lang="ts">
const route = useRoute()
const { data: books, error, refresh } = await useFetch('/api/books')
const book = computed(() => books.value?.find((item) => item.id === route.params.id))

// An unknown ID is a real "not found", also for the server-rendered response.
const event = useRequestEvent()
if (event && !error.value && !book.value) setResponseStatus(event, 404)

const saving = ref(false)
const saveError = ref('')

async function toggleRead() {
  if (!book.value || saving.value) return
  saving.value = true
  saveError.value = ''
  try {
    await $fetch(`/api/books/${book.value.id}`, {
      method: 'PATCH',
      body: { read: !book.value.read },
    })
    // refresh() never throws: a failed reload ends up in error instead.
    await refresh()
    if (error.value) saveError.value = 'Lagret, men kunne ikke hente oppdatert status.'
  } catch {
    saveError.value = 'Kunne ikke oppdatere lesestatus.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section>
    <p v-if="error && !book" role="alert">Kunne ikke hente boka.</p>
    <template v-else-if="book">
      <h2>{{ book.title }}</h2>
      <p>{{ book.read ? 'Lest' : 'Ikke lest' }}</p>
      <button type="button" :disabled="saving" @click="toggleRead">
        {{ book.read ? 'Marker som ulest' : 'Marker som lest' }}
      </button>
      <p v-if="saveError" role="alert">{{ saveError }}</p>
    </template>
    <p v-else>Fant ingen bok med ID {{ route.params.id }}.</p>
    <NuxtLink to="/books">Til boklista</NuxtLink>
  </section>
</template>
