import type { Book } from '../types/book'

export function bookStatistics(books: readonly Book[]) {
    const read = books.filter(book => book.read).length
    return { total: books.length, read, unread: books.length - read }
}
