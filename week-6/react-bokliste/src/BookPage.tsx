import { Link, useParams } from 'react-router'
import type { Book } from './books'
import { usePageHeading } from './usePageHeading'

type BookPageProps = {
  books: readonly Book[]
  onToggleRead: (id: string) => void
}

// The address says which book. The list in App says whether it is read.
// /books/99 matches the route too, so the lookup decides whether the book exists.
export function BookPage({ books, onToggleRead }: BookPageProps) {
  const { id } = useParams()
  const heading = usePageHeading()
  const book = books.find(book => book.id === id)

  if (!book) {
    return (
      <>
        <title>Fant ikke boka | Bokliste</title>
        <h1 ref={heading} tabIndex={-1}>Fant ikke boka</h1>
        <p><Link to="/">Tilbake til boklista</Link></p>
      </>
    )
  }

  return (
    <>
      <title>{`${book.title} | Bokliste`}</title>
      <h1 ref={heading} tabIndex={-1}>{book.title}</h1>
      <p role="status">Status: {book.read ? 'Lest' : 'Ulest'}</p>
      <button type="button" onClick={() => onToggleRead(book.id)}>
        {book.read ? 'Merk som ulest' : 'Merk som lest'}
      </button>
      <p><Link to="/">Tilbake til boklista</Link></p>
    </>
  )
}
