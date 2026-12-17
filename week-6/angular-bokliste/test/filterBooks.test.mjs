import test from 'node:test'
import assert from 'node:assert/strict'
import { filterBooks, initialBooks } from '../src/app/books.ts'

const titles = books => books.map(book => book.title)

test('all returns the same list, so nothing is copied', () => {
  assert.equal(filterBooks(initialBooks, 'all'), initialBooks)
})

test('unread keeps only the books that are not read, in order', () => {
  assert.deepEqual(titles(filterBooks(initialBooks, 'unread')), ['Hobbiten', 'Mio, min Mio'])
})

test('read keeps only the books that are read', () => {
  assert.deepEqual(titles(filterBooks(initialBooks, 'read')), ['Commodore 64 Basic'])
})

test('unread and read together hold every book exactly once', () => {
  const split = [...filterBooks(initialBooks, 'unread'), ...filterBooks(initialBooks, 'read')]
  assert.equal(split.length, initialBooks.length)
  assert.deepEqual(new Set(split), new Set(initialBooks))
})

test('an empty list gives an empty list for every filter', () => {
  for (const filter of ['all', 'unread', 'read']) {
    assert.deepEqual(filterBooks([], filter), [])
  }
})
