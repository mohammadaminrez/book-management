import { createAsyncThunk, createListenerMiddleware, createSlice, isAnyOf } from '@reduxjs/toolkit'
import { searchBooks } from './services/booksService'
import { normalizeBook } from './utils/normalizeBook'
import { DEFAULT_PAGE_SIZE, PAGE_SIZES } from '@/utils/constants'

const initialState = {
  query: '',
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  items: [],
  totalItems: 0,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  requestId: null,
}

export const fetchBooks = createAsyncThunk(
  'books/fetchBooks',
  async (_, { getState, signal }) => {
    const { query, page, pageSize } = getState().books
    const data = await searchBooks({
      q: query.trim(),
      startIndex: (page - 1) * pageSize,
      maxResults: pageSize,
      signal,
    })
    return {
      items: (data.items ?? []).map(normalizeBook),
      totalItems: data.totalItems ?? 0,
    }
  },
  {
    // Nothing to search for: don't send a request.
    condition: (_, { getState }) => getState().books.query.trim() !== '',
  },
)

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    setQuery(state, { payload }) {
      state.query = payload
      state.page = 1
      if (payload.trim() === '') {
        state.items = []
        state.totalItems = 0
        state.status = 'idle'
        state.error = null
        state.requestId = null
      }
    },
    setPage(state, { payload }) {
      state.page = Math.max(1, Math.floor(payload))
    },
    setPageSize(state, { payload }) {
      state.pageSize = PAGE_SIZES.includes(payload) ? payload : DEFAULT_PAGE_SIZE
      state.page = 1
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state, { meta }) => {
        state.status = 'loading'
        state.error = null
        state.requestId = meta.requestId
      })
      .addCase(fetchBooks.fulfilled, (state, { payload, meta }) => {
        if (meta.requestId !== state.requestId) return // a newer search took over
        state.status = 'succeeded'
        state.items = payload.items
        state.totalItems = payload.totalItems
        state.requestId = null
      })
      .addCase(fetchBooks.rejected, (state, { error, meta }) => {
        // Aborted requests were replaced by a newer search (or the query was cleared).
        if (meta.aborted || meta.requestId !== state.requestId) return
        state.status = 'failed'
        state.error = error.message ?? 'Something went wrong while searching.'
        state.requestId = null
      })
  },
})

export const { setQuery, setPage, setPageSize } = booksSlice.actions

// Runs the search whenever the query, page or page size changes.
// Add `booksListener.middleware` to the store's middleware.
export const booksListener = createListenerMiddleware()

booksListener.startListening({
  matcher: isAnyOf(setQuery, setPage, setPageSize),
  effect: async (_, api) => {
    // Only the latest change counts: cancelling the previous effect aborts its request.
    api.cancelActiveListeners()
    const request = api.dispatch(fetchBooks())
    api.signal.addEventListener('abort', () => request.abort())
    await request
  },
})

export const selectBooksState = (state) => state.books
export const selectQuery = (state) => state.books.query
export const selectPage = (state) => state.books.page
export const selectPageSize = (state) => state.books.pageSize
export const selectBooks = (state) => state.books.items
export const selectTotalItems = (state) => state.books.totalItems
export const selectBooksStatus = (state) => state.books.status
export const selectBooksError = (state) => state.books.error
export const selectTotalPages = (state) =>
  Math.ceil(state.books.totalItems / state.books.pageSize)

export default booksSlice.reducer
