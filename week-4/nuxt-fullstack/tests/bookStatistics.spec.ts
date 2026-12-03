import { expect, it } from 'vitest'
import { bookStatistics } from '../shared/utils/bookStatistics'

it('beregner statistikk for en tom liste', () => {
    expect(bookStatistics([])).toEqual({ total: 0, read: 0, unread: 0 })
})

it('teller leste og uleste bøker', () => {
    const books = [
        { id: 1, title: 'Hobbiten', read: true },
        { id: 2, title: 'Mio, min Mio', read: false },
        { id: 3, title: 'Commodore 64 Basic', read: false },
    ]
    expect(bookStatistics(books)).toEqual({ total: 3, read: 1, unread: 2 })
})
