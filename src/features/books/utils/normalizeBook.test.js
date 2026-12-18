import { describe, expect, it } from 'vitest'
import { normalizeBook } from './normalizeBook'
import { PLACEHOLDER_COVER } from '@/utils/constants'

describe('normalizeBook', () => {
  it('keeps the fields Google Books sends and switches the cover link to https', () => {
    const book = normalizeBook({
      id: 'abc',
      volumeInfo: {
        title: 'Dune',
        authors: ['Frank Herbert'],
        description: 'Desert planet.',
        imageLinks: { thumbnail: 'http://books.google.com/cover.jpg' },
        publisher: 'Chilton',
        publishedDate: '1965',
        pageCount: 412,
        categories: ['Fiction'],
      },
    })

    expect(book).toEqual({
      id: 'abc',
      title: 'Dune',
      authors: ['Frank Herbert'],
      description: 'Desert planet.',
      thumbnail: 'https://books.google.com/cover.jpg',
      infoLink: '',
      publisher: 'Chilton',
      publishedDate: '1965',
      pageCount: 412,
      categories: ['Fiction'],
    })
  })

  it('fills in defaults when fields are missing', () => {
    expect(normalizeBook({ id: 'xyz' })).toEqual({
      id: 'xyz',
      title: 'Untitled',
      authors: [],
      description: '',
      thumbnail: PLACEHOLDER_COVER,
      infoLink: '',
      publisher: '',
      publishedDate: '',
      pageCount: null,
      categories: [],
    })
  })
})
