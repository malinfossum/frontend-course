import { useReducer, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router'
import { booksReducer, initialBooks } from './books'
import { BooksPage } from './BooksPage'
import { BookPage } from './BookPage'
import { NotFoundPage } from './NotFoundPage'

// App is the nearest common parent of both pages, so it owns the list and the filter.
// A Link swaps only the page inside Routes, so both survive navigation. F5 starts over.
export default function App() {
  const [books, dispatch] = useReducer(booksReducer, initialBooks)
  const [onlyUnread, setOnlyUnread] = useState(false)

  // The ID is made here, not in the reducer, so the reducer stays a pure function.
  function addBook(title: string) {
    dispatch({ type: 'add', book: { id: crypto.randomUUID(), title, read: false } })
  }

  function toggleRead(id: string) {
    dispatch({ type: 'toggleRead', id })
  }

  function deleteBook(id: string) {
    dispatch({ type: 'delete', id })
  }

  return (
    <>
      <nav aria-label="Hovedmeny">
        <NavLink to="/" end>Boklista</NavLink>
      </nav>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <BooksPage
                books={books}
                onlyUnread={onlyUnread}
                onOnlyUnreadChange={setOnlyUnread}
                onAdd={addBook}
                onToggleRead={toggleRead}
                onDelete={deleteBook} />
            } />
          <Route path="/books/:id" element={<BookPage books={books} onToggleRead={toggleRead} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
