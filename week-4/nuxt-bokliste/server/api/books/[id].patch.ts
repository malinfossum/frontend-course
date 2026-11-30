import { books } from '../../utils/books'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  const book = books.find((item) => item.id === id)

  if (!book) {
    throw createError({ statusCode: 404, statusMessage: 'Book not found' })
  }
  if (typeof body?.read !== 'boolean') {
    throw createError({ statusCode: 400, statusMessage: 'Expected boolean read' })
  }

  // The client sends the status it wants, so sending the same request twice changes nothing.
  book.read = body.read
  return book
})
