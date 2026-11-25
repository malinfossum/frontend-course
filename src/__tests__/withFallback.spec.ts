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

  it('reports a write the storage refuses later, without throwing', () => {
    const inner = createMemoryStorage()
    const onFailure = vi.fn<() => void>()
    const storage = withFallback(() => inner, onFailure)
    // Opening worked; now the quota is full.
    inner.setItem = refusing.setItem

    expect(() => storage.setItem('draft', 'Hello')).not.toThrow()
    expect(onFailure).toHaveBeenCalledOnce()
  })
})
