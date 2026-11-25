import { ref, watch, type Ref } from 'vue'

// The contract says what a draft needs from storage, and nothing more:
// read a text by key, write a text by key. The browser's localStorage
// already fits it, and so does a small in-memory store in the tests.
export interface DraftStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

// The caller hands in the storage (dependency injection). useDraft only
// knows DraftStorage, never which store sits behind it.
export function useDraft(key: string, storage: DraftStorage): Ref<string> {
  const text = ref(storage.getItem(key) ?? '')

  watch(text, (value) => {
    storage.setItem(key, value)
  })

  return text
}
