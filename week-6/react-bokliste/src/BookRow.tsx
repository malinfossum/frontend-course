import { Link } from 'react-router'
import type { Book } from './books'

type BookRowProps = {
  book: Book
  onToggleRead: (id: string) => void
  onDelete: (id: string) => void
}

// Data in through props, events out through callbacks. App owns the list.
export function BookRow({ book, onToggleRead, onDelete }: BookRowProps) {
  return (
    <li>
      <Link to={`/books/${book.id}`}>{book.title}</Link>{' '}
      <label>
        <input
          type="checkbox"
          checked={book.read}
          onChange={() => onToggleRead(book.id)}
          aria-label={`Lest: ${book.title}`}
        />
        Lest
      </label>{' '}
      <button type="button" onClick={() => onDelete(book.id)} aria-label={`Slett ${book.title}`}>
        Slett
      </button>
    </li>
  )
}
