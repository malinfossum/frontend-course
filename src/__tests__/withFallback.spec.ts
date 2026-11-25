// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createMemoryStorage } from '@/draft/memoryStorage'
import type { DraftStorage } from '@/draft/useDraft'
import { withFallback } from '@/draft/withFallback'

// A storage that refuses every call, like a browser with site data blocked.
const refusing: DraftStorage = {
  getItem: () => {
    throw new Error('SecurityError')
  },
  setItem: () => {
    throw new Error('QuotaExceededError')
  },
}

describe('withFallback', () => {
  it('passes reads and writes through to a storage that works', () => {
    const inner = createMemoryStorage()
    const onFailure = vi.fn<() => void>()
    const storage = withFallback(() => inner, onFailure)

    storage.setItem('draft', 'Hello')

    expect(inner.getItem('draft')).toBe('Hello')
    expect(storage.getItem('draft')).toBe('Hello')
    expect(onFailure).not.toHaveBeenCalled()
  })

  it('falls back to memory when the storage cannot be opened', () => {
    const onFailure = vi.fn<() => void>()
    const storage = withFallback(() => {
      throw new Error('SecurityError')
    }, onFailure)

    storage.setItem('draft', 'Hello')

    expect(storage.getItem('draft')).toBe('Hello')
    expect(onFailure).toHaveBeenCalled()
  })

  it('falls back to memory when the storage refuses on first use', () => {
    const onFailure = vi.fn<() => void>()
    const storage = withFallback(() => refusing, onFailure)

    storage.setItem('draft', 'Hello')

    expect(storage.getItem('draft')).toBe('Hello')
    expect(onFailure).toHaveBeenCalled()
  })

  it('moves to memory for good when a write is refused later', () => {
    const inner = createMemoryStorage()
    const onFailure = vi.fn<() => void>()
    const storage = withFallback(() => inner, onFailure)
    const write = inner.setItem
    // Opening worked; now the quota is full.
    inner.setItem = refusing.setItem

    expect(() => storage.setItem('draft', 'Hello')).not.toThrow()
    // The quota frees up again, but we stay in memory.
    inner.setItem = write
    storage.setItem('draft', 'Hello again')

    expect(inner.getItem('draft')).toBe(null)
    expect(storage.getItem('draft')).toBe('Hello again')
    expect(onFailure).toHaveBeenCalledOnce()
  })

  it('never overwrites a saved draft after a read is refused', () => {
    const inner = createMemoryStorage()
    inner.setItem('draft', 'Saved draft')
    const onFailure = vi.fn<() => void>()
    const storage = withFallback(() => inner, onFailure)
    const read = inner.getItem
    inner.getItem = refusing.getItem

    expect(storage.getItem('draft')).toBe(null)
    storage.setItem('draft', 'x')

    inner.getItem = read
    expect(inner.getItem('draft')).toBe('Saved draft')
    expect(onFailure).toHaveBeenCalledOnce()
  })
})
