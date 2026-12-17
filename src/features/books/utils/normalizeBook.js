import { PLACEHOLDER_COVER } from '@/utils/constants'

export const normalizeBook = ({ id, volumeInfo = {} }) => ({
  id,
  title: volumeInfo.title ?? 'Untitled',
  authors: volumeInfo.authors ?? [],
  description: volumeInfo.description ?? '',
  thumbnail: volumeInfo.imageLinks?.thumbnail ?? PLACEHOLDER_COVER,
  infoLink: volumeInfo.infoLink ?? '',
})
