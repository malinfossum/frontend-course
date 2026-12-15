import { useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { initialBooks, toggleBookRead } from './books'
import type { Book } from './books'
import { BookRow } from './BookRow'

export default function App() {
  const [books, setBooks] = useState(initialBooks)
  const [title, setTitle] = useState('')
  const [onlyUnread, setOnlyUnread] = useState(false)
  const filterCheckbox = useRef<HTMLInputElement>(null)
  const summary = useRef<HTMLParagraphElement>(null)

  const readCount = books.filter(book => book.read).length
  const unreadCount = books.length - readCount
  const visibleBooks = onlyUnread ? books.filter(book => !book.read) : books

  function addBook(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    const newBook: Book = { id: crypto.randomUUID(), title: cleanTitle, read: false }
    setBooks([...books, newBook])
    setTitle('')
  }

  // With the filter on, every visible book is unread, so marking one as read
  // removes its row. Move focus to the summary first so it does not drop to the top of the page.
  function toggleRead(id: string) {
    if (onlyUnread) summary.current?.focus()
    setBooks(toggleBookRead(books, id))
  }

  // A new array instead of changing the old one, so React sees a new reference.
  // The row disappears, so focus moves to the summary for the same reason as above.
  function deleteBook(id: string) {
    summary.current?.focus()
    setBooks(books.filter(book => book.id !== id))
  }

  // The button disables itself, so move focus to the checkbox first.
  // Otherwise keyboard focus falls back to the top of the page.
  function clearFilter() {
    filterCheckbox.current?.focus()
    setOnlyUnread(false)
  }

  return (
    <main>
      <h1>Bokliste</h1>
      <form onSubmit={addBook}>
        <label>
          Tittel
          <input type="text" value={title} onChange={event => setTitle(event.target.value)} required />
        </label>
        <button>Legg til bok</button>
      </form>
      <p ref={summary} tabIndex={-1}>{readCount} av {books.length} bøker lest. Uleste: {unreadCount}</p>
      <label>
        <input
          ref={filterCheckbox}
          type="checkbox"
          checked={onlyUnread}
          onChange={event => setOnlyUnread(event.target.checked)} />
        Vis bare uleste
      </label>{' '}
      <button type="button" onClick={clearFilter} disabled={!onlyUnread}>
        Fjern filteret
      </button>
      {visibleBooks.length === 0 ? (
        <p>Ingen bøker å vise.</p>
      ) : (
        <ul>
          {visibleBooks.map(book => (
            <BookRow key={book.id} book={book} onToggleRead={toggleRead} onDelete={deleteBook} />
          ))}
        </ul>
      )}
    </main>
  )
}
