import { getBooks } from '../utils/bookRepository'

export default defineEventHandler(() => {
    console.log('GET /api/books')
    return getBooks()
})