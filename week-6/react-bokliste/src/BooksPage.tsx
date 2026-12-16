import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { SubmitEvent } from 'react'
import type { Book } from './books'
import { BookRow } from './BookRow'
import { usePageHeading } from './usePageHeading'

type BooksPageProps = {
  books: readonly Book[]
  onlyUnread: boolean
  onOnlyUnreadChange: (onlyUnread: boolean) => void
  onAdd: (title: string) => void
  onToggleRead: (id: string) => void
  onDelete: (id: string) => void
}

// The title being typed belongs to this page. The list and the filter belong to App.
export function BooksPage({ books, onlyUnread, onOnlyUnreadChange, onAdd, onToggleRead, onDelete }: BooksPageProps) {
  const [title, setTitle] = useState('')
  const heading = usePageHeading()
  const filterCheckbox = useRef<HTMLInputElement>(null)
  const summary = useRef<HTMLParagraphElement>(null)

  const readCount = books.filter(book => book.read).length
  const unreadCount = books.length - readCount
  const visibleBooks = onlyUnread ? books.filter(book => !book.read) : books

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    onAdd(cleanTitle)
    setTitle('')
  }

  // When a row disappears, its focused control goes with it and keyboard focus drops
  // to the top of the page. flushSync updates the DOM right away, so the summary already
  // shows the new counts when it gets focus, and a screen reader reads the right numbers.
  function updateAndFocusSummary(update: () => void) {
    flushSync(update)
    summary.current?.focus()
  }

  // With the filter on, every visible book is unread, so marking one as read removes its row.
  function toggleRead(id: string) {
    if (onlyUnread) updateAndFocusSummary(() => onToggleRead(id))
    else onToggleRead(id)
  }

  function deleteBook(id: string) {
    updateAndFocusSummary(() => onDelete(id))
  }

  // The button disables itself, so move focus to the checkbox first.
  // Otherwise keyboard focus falls back to the top of the page.
  function clearFilter() {
    filterCheckbox.current?.focus()
    onOnlyUnreadChange(false)
  }

  return (
    <>
      <title>Bokliste</title>
      <h1 ref={heading} tabIndex={-1}>Bokliste</h1>
      <form onSubmit={submit}>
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
          onChange={event => onOnlyUnreadChange(event.target.checked)} />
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
    </>
  )
}
