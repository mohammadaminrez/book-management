import apiClient from '@/services/apiClient'

export const searchBooks = async ({ q, startIndex = 0, maxResults, signal }) => {
  const { data } = await apiClient.get('/volumes', {
    params: { q, startIndex, maxResults },
    signal,
  })
  return data
}

export const getBookById = async (id, { signal } = {}) => {
  const { data } = await apiClient.get(`/volumes/${encodeURIComponent(id)}`, { signal })
  return data
}
