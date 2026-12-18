import { configureStore } from '@reduxjs/toolkit'
import booksReducer, { booksListener } from '@/features/books/booksSlice'
import bookDetailsReducer from '@/features/books/bookDetailsSlice'

export const store = configureStore({
  reducer: {
    books: booksReducer,
    bookDetails: bookDetailsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    // The listener middleware goes first so it sees actions before the rest.
    getDefaultMiddleware().prepend(booksListener.middleware),
})

export default store
