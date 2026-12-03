import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import type { Book } from '../../shared/types/book'

const dataDirectory = resolve(process.cwd(), 'data')
mkdirSync(dataDirectory, { recursive: true })
const db = new DatabaseSync(resolve(dataDirectory, 'books.sqlite'))

db.exec(`
    CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        read INTEGER NOT NULL DEFAULT 0
    )
`)

const seed = db.prepare('INSERT OR IGNORE INTO books (id, title, read) VALUES (?, ?, ?)')
seed.run(1, 'Hobbiten', 0)
seed.run(2, 'Mio, min Mio', 0)
seed.run(3, 'Commodore 64 Basic', 1)

export function getBooks(): Book[] {
    const rows = db.prepare('SELECT id, title, read FROM books ORDER BY id').all()
    return rows.map(row => ({
        id: Number(row.id),
        title: String(row.title),
        read: Boolean(row.read),
    }))
}

export function addBook(title: string): Book {
    const result = db.prepare('INSERT INTO books (title) VALUES (?)').run(title)
    return { id: Number(result.lastInsertRowid), title, read: false }
}

// import type { Book } from '../../shared/types/book'

// const books: Book[] = [
//     { id: 1, title: 'Hobbiten', read: false },
//     { id: 2, title: 'Mio, min Mio', read: false },
//     { id: 3, title: 'Commodore 64 Basic', read: true },
// ]

// export function getBooks(): Book[] {
//     return books.map(book => ({ ...book }))
// }

// export function addBook(title: string): Book {
//     const id = Math.max(0, ...books.map(book => book.id)) + 1
//     const book = { id, title, read: false }
//     books.push(book)
//     return { ...book }
// }