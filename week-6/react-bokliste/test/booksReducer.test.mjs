import test from 'node:test'
import assert from 'node:assert/strict'
import { booksReducer, initialBooks } from '../src/books.ts'

test('add puts the new book last and leaves the old list unchanged', () => {
  const book = { id: '4', title: 'Momo', read: false }
  const next = booksReducer(initialBooks, { type: 'add', book })

  assert.equal(next.length, 4)
  assert.deepEqual(next.at(-1), book)
  assert.equal(initialBooks.length, 3)
})

test('toggleRead flips one book and keeps every other book object', () => {
  const next = booksReducer(initialBooks, { type: 'toggleRead', id: '1' })

  assert.equal(next[0].read, true)
  assert.equal(initialBooks[0].read, false)
  assert.equal(next[1], initialBooks[1])
  assert.equal(next[2], initialBooks[2])
})

test('delete removes only the book with that id', () => {
  const next = booksReducer(initialBooks, { type: 'delete', id: '2' })

  assert.deepEqual(next.map(book => book.id), ['1', '3'])
})

test('an unknown id returns the same list, so React can skip the render', () => {
  assert.equal(booksReducer(initialBooks, { type: 'toggleRead', id: '99' }), initialBooks)
  assert.equal(booksReducer(initialBooks, { type: 'delete', id: '99' }), initialBooks)
})

test('the same reducer replays a whole list of actions with reduce', () => {
  const book = { id: '4', title: 'Momo', read: false }
  const actions = [
    { type: 'add', book },
    { type: 'toggleRead', id: '4' },
    { type: 'delete', id: '2' },
  ]
  const result = actions.reduce(booksReducer, initialBooks)

  assert.deepEqual(result.map(book => `${book.title}:${book.read}`), [
    'Hobbiten:false',
    'Commodore 64 Basic:true',
    'Momo:true',
  ])
})
