import { useSelector } from 'react-redux'
import {
  BookList,
  PageSizeSelect,
  Pagination,
  SearchBar,
  selectBooksStatus,
  selectQuery,
  selectTotalItems,
} from '@/features/books'

// The main screen. Each part reads and writes the books slice in the store, so they stay
// in step by themselves: typing resets to page 1, a new page size resets to page 1,
// and the listener in booksSlice runs every search.
export default function SearchPage() {
  const query = useSelector(selectQuery).trim()
  const totalItems = useSelector(selectTotalItems)
  const status = useSelector(selectBooksStatus)

  // The count and page size only make sense once a search has found something.
  const hasResults = query !== '' && totalItems > 0 && status !== 'failed'

  return (
    <>
      <title>{query ? `${query} – Book Search` : 'Book Search'}</title>

      <h1 className="text-2xl font-bold text-text sm:text-3xl">Search books</h1>
      <p className="mt-1 text-text-muted">Results update as you type.</p>

      <SearchBar className="mt-4 sm:mt-6" />

      {hasResults && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-sm text-text-muted" aria-live="polite">
            About <span className="font-semibold text-text">{totalItems.toLocaleString()}</span>{' '}
            {totalItems === 1 ? 'result' : 'results'}
          </p>
          <PageSizeSelect />
        </div>
      )}

      <BookList className="mt-4" />

      <Pagination className="mt-6 sm:mt-8" />
    </>
  )
}
