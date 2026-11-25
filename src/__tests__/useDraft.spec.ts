// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, nextTick, type EffectScope } from 'vue'
import { createMemoryStorage } from '@/draft/memoryStorage'
import { useDraft, type DraftStorage } from '@/draft/useDraft'

// No component, no DOM: the node environment above has no window, so this
// file fails if useDraft ever reaches for localStorage itself. The storage
// is a small object the test controls.
// A watcher made outside a component is not stopped for us, so every draft
// runs inside an effect scope, and each scope is stopped after the test.
const scopes: EffectScope[] = []

afterEach(() => {
  scopes.splice(0).forEach((scope) => scope.stop())
})

function draftIn(storage: DraftStorage) {
  const scope = effectScope()
  scopes.push(scope)
  return scope.run(() => useDraft('draft', storage))!
}

describe('useDraft', () => {
  it('starts with the draft that is already in storage', () => {
    const storage = createMemoryStorage()
    storage.setItem('draft', 'Earlier draft')

    expect(draftIn(storage).value).toBe('Earlier draft')
  })

  it('starts empty when storage has no draft', () => {
    expect(draftIn(createMemoryStorage()).value).toBe('')
  })

  it('writes a changed draft to the storage it was given', async () => {
    const storage = createMemoryStorage()
    const draft = draftIn(storage)

    draft.value = 'New draft'
    // The watcher runs on the next tick, not at the assignment.
    await nextTick()

    expect(storage.getItem('draft')).toBe('New draft')
  })
})
