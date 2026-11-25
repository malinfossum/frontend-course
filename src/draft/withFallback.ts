import { createMemoryStorage } from './memoryStorage'
import type { DraftStorage } from './useDraft'

// Decorator: the same DraftStorage contract, plus a safety net. A browser can
// refuse storage (site data blocked, quota full, some private modes). Then the
// draft lives on in memory for this tab, and onFailure lets the view say so.
// useDraft never knows any of this happened.
export function withFallback(open: () => DraftStorage, onFailure: () => void): DraftStorage {
  let storage: DraftStorage
  try {
    storage = open()
    // Blocked storage can throw on first use, not only on access.
    storage.getItem('')
  } catch {
    onFailure()
    return createMemoryStorage()
  }

  // Opened fine, but a later call can still fail (a full quota). The text is
  // still in useDraft's ref, so reporting the failure is enough.
  return {
    getItem(key) {
      try {
        return storage.getItem(key)
      } catch {
        onFailure()
        return null
      }
    },
    setItem(key, value) {
      try {
        storage.setItem(key, value)
      } catch {
        onFailure()
      }
    },
  }
}
