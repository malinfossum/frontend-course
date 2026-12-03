import type { Book } from '../types/book'

export function unreadBooks(books: readonly Book[]): Book[] {
    return books.filter(book => !book.read)
}
