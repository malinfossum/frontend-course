import { createMemoryStorage } from './memoryStorage'
import type { DraftStorage } from './useDraft'

// Decorator: the same DraftStorage contract, plus a safety net. A browser can
// refuse storage (site data blocked, quota full, some private modes). Then the
// draft lives on in memory for this tab, and onFailure lets the view say so.
// useDraft never knows any of this happened.
export function withFallback(open: () => DraftStorage, onFailure: () => void): DraftStorage {
  const memory = createMemoryStorage()
  let current = memory

  try {
    current = open()
    // Blocked storage can throw on first use, not only on access.
    current.getItem('')
  } catch {
    current = memory
    onFailure()
  }

  // After the first failure we stay in memory for good. Going back to the
  // browser's storage could overwrite a saved draft that we failed to read.
  // Memory never throws, so onFailure runs at most once.
  function attempt<T>(call: (storage: DraftStorage) => T): T {
    try {
      return call(current)
    } catch {
      current = memory
      onFailure()
      return call(memory)
    }
  }

  return {
    getItem: (key) => attempt((storage) => storage.getItem(key)),
    setItem: (key, value) => attempt((storage) => storage.setItem(key, value)),
  }
}
