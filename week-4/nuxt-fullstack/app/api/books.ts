import type { Book } from '../../shared/types/book'

export function getBooks() {
    return $fetch<Book[]>('/api/books')
}

export function addBook(title: string) {
    return $fetch<Book>('/api/books', {
        method: 'POST',
        body: { title },
    })
}