export interface Book {
  id: string
  title: string
  read: boolean
}

// Lives in the server's memory: survives a page reload, not a server restart.
export const books: Book[] = [
  { id: '1', title: 'Hobbiten', read: false },
  { id: '2', title: 'Mio, min Mio', read: false },
  { id: '3', title: 'Commodore 64 Basic', read: true },
  { id: '4', title: 'Brødrene Løvehjerte', read: false },
]
