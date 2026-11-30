<script setup lang="ts">
const route = useRoute()
const { data: books, refresh } = await useFetch('/api/books')
const book = computed(() => books.value?.find((item) => item.id === route.params.id))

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
    await refresh()
  } catch {
    saveError.value = 'Kunne ikke oppdatere lesestatus.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section>
    <template v-if="book">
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
