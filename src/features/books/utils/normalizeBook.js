import { PLACEHOLDER_COVER } from '@/utils/constants'

// Google Books returns cover links as http://, which browsers block on an HTTPS page.
const toHttps = (url) => url.replace(/^http:\/\//i, 'https://')

export const normalizeBook = ({ id, volumeInfo = {} }) => ({
  id,
  title: volumeInfo.title ?? 'Untitled',
  authors: volumeInfo.authors ?? [],
  description: volumeInfo.description ?? '',
  thumbnail: volumeInfo.imageLinks?.thumbnail
    ? toHttps(volumeInfo.imageLinks.thumbnail)
    : PLACEHOLDER_COVER,
  infoLink: volumeInfo.infoLink ?? '',
  publisher: volumeInfo.publisher ?? '',
  publishedDate: volumeInfo.publishedDate ?? '',
  pageCount: volumeInfo.pageCount ?? null,
  categories: volumeInfo.categories ?? [],
})
