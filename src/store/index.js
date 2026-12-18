import { configureStore } from '@reduxjs/toolkit'
import booksReducer, { booksListener } from '@/features/books/booksSlice'

export const store = configureStore({
  reducer: {
    books: booksReducer,
  },
  middleware: (getDefaultMiddleware) =>
    // The listener middleware goes first so it sees actions before the rest.
    getDefaultMiddleware().prepend(booksListener.middleware),
})

export default store
