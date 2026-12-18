import { useDispatch, useSelector } from 'react-redux'
import BookCard from '@/features/books/components/BookCard'
import ErrorMessage from '@/components/common/ErrorMessage'
import Spinner from '@/components/common/Spinner'
import {
  fetchBooks,
  selectBooks,
  selectBooksError,
  selectBooksStatus,
  selectPage,
  selectQuery,
} from '@/features/books/booksSlice'

const Notice = ({ title, children }) => (
  <div className="mx-auto max-w-md px-4 py-10 text-center">
    <p className="font-semibold text-text">{title}</p>
    {children && <p className="mt-1 text-text-muted">{children}</p>}
  </div>
)

// The results for the current page, read from the store. It also covers the other
// states: nothing typed yet, first load, a failed search and no matches.
export default function BookList({ className = '' }) {
  const dispatch = useDispatch()
  const books = useSelector(selectBooks)
  const status = useSelector(selectBooksStatus)
  const error = useSelector(selectBooksError)
  const query = useSelector(selectQuery).trim()
  const page = useSelector(selectPage)

  let content
  if (!query) {
    content = <Notice title="Find your next book">Type a title, author or keyword to start.</Notice>
  } else if (status === 'failed') {
    content = (
      <ErrorMessage
        title="Search failed"
        message={error}
        onRetry={() => dispatch(fetchBooks())}
      />
    )
  } else if (books.length === 0 && status !== 'succeeded') {
    content = <Spinner size="lg" label="Searching books…" />
  } else if (books.length === 0) {
    // Google Books' total is an estimate, so a later page can come back empty.
    content =
      page > 1 ? (
        <Notice title="No more books here">Try an earlier page.</Notice>
      ) : (
        <Notice title={`No books match “${query}”`}>
          Check the spelling or try fewer or different words.
        </Notice>
      )
  } else {
    const loading = status === 'loading'
    content = (
      // While the next page loads, the old cards stay, faded, so the layout doesn't jump.
      <ul
        aria-busy={loading}
        className={`grid grid-cols-1 gap-3 transition-opacity sm:grid-cols-2 sm:gap-4 ${loading ? 'opacity-50' : ''}`}
      >
        {books.map((book, index) => (
          <li key={`${book.id}-${index}`}>
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    )
  }

  return <section aria-label="Search results" className={className}>{content}</section>
}
