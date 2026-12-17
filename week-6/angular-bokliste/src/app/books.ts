export type Book = Readonly<{
  id: string
  title: string
  read: boolean
}>;

export const initialBooks: readonly Book[] = [
  { id: '1', title: 'Hobbiten', read: false },
  { id: '2', title: 'Mio, min Mio', read: false },
  { id: '3', title: 'Commodore 64 Basic', read: true },
];

export type BookFilter = 'all' | 'unread' | 'read';

// A pure function with no Angular import, so node --test can run it as is.
// 'all' returns the same list, so nothing is copied.
export function filterBooks(books: readonly Book[], filter: BookFilter): readonly Book[] {
  if (filter === 'all') return books;
  const wantRead = filter === 'read';
  return books.filter(book => book.read === wantRead);
}
