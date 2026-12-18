import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getBookById } from './services/booksService'
import { normalizeBook } from './utils/normalizeBook'

const initialState = {
  book: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  requestId: null,
}

const errorMessage = (error) => {
  const status = error.response?.status
  if (status === 404) return "We couldn't find that book."
  if (!error.response) return 'Could not reach the book service. Check your connection and try again.'
  return 'Something went wrong while loading this book.'
}

// The page should keep the returned promise and call `.abort()` when it unmounts
// or the id changes.
export const fetchBookDetails = createAsyncThunk(
  'bookDetails/fetchBookDetails',
  async (id, { signal, rejectWithValue }) => {
    try {
      const data = await getBookById(id, { signal })
      return normalizeBook(data)
    } catch (error) {
      return rejectWithValue(errorMessage(error))
    }
  },
  {
    // Already showing this book: don't fetch it again.
    condition: (id, { getState }) => {
      const { book, status } = getState().bookDetails
      return !(status === 'succeeded' && book?.id === id)
    },
  },
)

const bookDetailsSlice = createSlice({
  name: 'bookDetails',
  initialState,
  reducers: {
    clearBookDetails: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookDetails.pending, (state, { meta }) => {
        // Drop the previous book so another book's details never show under this id.
        if (state.book?.id !== meta.arg) state.book = null
        state.status = 'loading'
        state.error = null
        state.requestId = meta.requestId
      })
      .addCase(fetchBookDetails.fulfilled, (state, { payload, meta }) => {
        if (meta.requestId !== state.requestId) return
        state.book = payload
        state.status = 'succeeded'
        state.requestId = null
      })
      .addCase(fetchBookDetails.rejected, (state, { payload, error, meta }) => {
        // Aborted means the page left or asked for another book: not an error.
        if (meta.aborted || meta.requestId !== state.requestId) return
        state.status = 'failed'
        state.error = payload ?? error.message ?? 'Something went wrong while loading this book.'
        state.requestId = null
      })
  },
})

export const { clearBookDetails } = bookDetailsSlice.actions

export const selectBookDetails = (state) => state.bookDetails.book
export const selectBookDetailsStatus = (state) => state.bookDetails.status
export const selectBookDetailsError = (state) => state.bookDetails.error

export default bookDetailsSlice.reducer
