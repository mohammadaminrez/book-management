import axios from 'axios'
import { env } from '@/config/env'

const apiClient = axios.create({
  baseURL: env.booksApiUrl,
  timeout: 10000,
  params: env.booksApiKey ? { key: env.booksApiKey } : {},
})

export default apiClient
