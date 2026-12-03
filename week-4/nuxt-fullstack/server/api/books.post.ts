import { addBook } from '../utils/bookRepository'

export default defineEventHandler(async event => {
    const body = await readBody(event)
    const title = typeof body?.title === 'string' ? body.title.trim() : ''

    if (!title || title.length > 200) {
        throw createError({ statusCode: 400, statusMessage: 'Ugyldig tittel' })
    }

    setResponseStatus(event, 201)
    return addBook(title)
})