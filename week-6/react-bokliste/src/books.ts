export type Book = Readonly<{
  id: string
  title: string
  read: boolean
}>

export const initialBooks: readonly Book[] = [
  { id: '1', title: 'Hobbiten', read: false },
  { id: '2', title: 'Mio, min Mio', read: false },
  { id: '3', title: 'Commodore 64 Basic', read: true },
]

export function toggleBookRead(books: readonly Book[], id: string): readonly Book[] {
  if (!books.some(book => book.id === id)) return books
  return books.map(
    book =>
      book.id === id
      ? { ...book, read: !book.read }
      : book)
}

// What happened. The reducer decides what the list becomes.
export type BooksAction =
  | { type: 'add'; book: Book }
  | { type: 'toggleRead'; id: string }
  | { type: 'delete'; id: string }

// The same shape as update(model, message) from Frameworkless. No React import,
// so it runs in useReducer, in Array.reduce and in a plain Node test.
// An unknown id returns the same list, and React then skips the render.
export function booksReducer(books: readonly Book[], action: BooksAction): readonly Book[] {
  switch (action.type) {
    case 'add':
      return [...books, action.book]
    case 'toggleRead':
      return toggleBookRead(books, action.id)
    case 'delete':
      return books.some(book => book.id === action.id)
        ? books.filter(book => book.id !== action.id)
        : books
  }
}
