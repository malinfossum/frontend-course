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
  return books.map(
    book => 
      book.id === id 
      ? { ...book, read: !book.read } 
      : book)
}
