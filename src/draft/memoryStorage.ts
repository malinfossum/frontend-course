import type { DraftStorage } from './useDraft'

// Factory: every call makes a new, empty Map, so no two tests share a store.
// Callers see only the DraftStorage contract, not the Map behind it.
export function createMemoryStorage(): DraftStorage {
  const values = new Map<string, string>()

  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value)
    },
  }
}
