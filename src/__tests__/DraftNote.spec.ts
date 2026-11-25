import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import DraftNote from '@/components/DraftNote.vue'

const KEY = 'frontend-course-draft'
let wrapper: VueWrapper | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
  // jsdom's localStorage lives for the whole file; empty it between tests.
  window.localStorage.clear()
})

function mountNote(): VueWrapper {
  wrapper = mount(DraftNote)
  return wrapper
}

describe('DraftNote', () => {
  it('saves what is typed in the browser storage', async () => {
    const view = mountNote()
    await view.get('textarea').setValue('Plan for Friday')
    expect(window.localStorage.getItem(KEY)).toBe('Plan for Friday')
  })

  it('starts with the draft saved earlier', () => {
    window.localStorage.setItem(KEY, 'Earlier draft')
    expect(mountNote().get<HTMLTextAreaElement>('textarea').element.value).toBe('Earlier draft')
  })

  it('links the label and the hint to the text box', () => {
    const view = mountNote()
    const textarea = view.get('textarea')
    expect(view.get('label').attributes('for')).toBe(textarea.attributes('id'))
    expect(view.get('.hint').attributes('id')).toBe(textarea.attributes('aria-describedby'))
  })

  it('says so when the browser refuses to save', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError')
    })
    const view = mountNote()
    await view.get('textarea').setValue('Plan for Friday')
    expect(view.get('.hint').text()).toContain('not saving the draft')
  })

  it('warns at once and still works when storage is blocked from the start', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })
    const view = mountNote()
    expect(view.get('.hint').text()).toContain('not saving the draft')

    await view.get('textarea').setValue('Still here')
    expect(view.get<HTMLTextAreaElement>('textarea').element.value).toBe('Still here')
  })
})
