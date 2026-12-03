import { expect, it } from 'vitest'
import { unreadBooks } from '../shared/utils/unreadBooks'

it('gir en tom liste for en tom liste', () => {
    expect(unreadBooks([])).toEqual([])
})

it('gir bare de uleste bøkene, i samme rekkefølge', () => {
    const books = [
        { id: 1, title: 'Hobbiten', read: true },
        { id: 2, title: 'Mio, min Mio', read: false },
        { id: 3, title: 'Commodore 64 Basic', read: true },
        { id: 4, title: 'Den lille prinsen', read: false },
    ]
    expect(unreadBooks(books)).toEqual([
        { id: 2, title: 'Mio, min Mio', read: false },
        { id: 4, title: 'Den lille prinsen', read: false },
    ])
})
