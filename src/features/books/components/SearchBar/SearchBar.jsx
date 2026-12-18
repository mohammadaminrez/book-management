import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector, useStore } from 'react-redux'
import { selectQuery, setQuery } from '@/features/books/booksSlice'
import { useDebounce } from '@/hooks/useDebounce'
import { SEARCH_DEBOUNCE_MS } from '@/utils/constants'

// Searches as the user types: the store's query follows the input after a short pause,
// and the books listener runs the search. Enter searches at once, the clear button empties it.
export default function SearchBar({ className = '' }) {
  const dispatch = useDispatch()
  const store = useStore()
  // Start from the store's query so coming back from a book page keeps the text.
  const [value, setValue] = useState(useSelector(selectQuery))
  const debouncedValue = useDebounce(value, SEARCH_DEBOUNCE_MS)
  const inputRef = useRef(null)

  // Only send a query that differs from the current one, so returning to the page
  // or adding a trailing space doesn't reset the page and search again.
  const submit = (text) => {
    if (text.trim() !== store.getState().books.query.trim()) dispatch(setQuery(text))
  }

  // The store is read inside submit rather than through a dependency: otherwise
  // clearing would rerun this effect and put back the old, not yet debounced text.
  useEffect(() => {
    submit(debouncedValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue])

  const handleSubmit = (event) => {
    event.preventDefault()
    submit(value)
    inputRef.current?.blur() // closes the on-screen keyboard on phones
  }

  const handleClear = () => {
    setValue('')
    submit('')
    inputRef.current?.focus()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={`w-full ${className}`}>
      <label htmlFor="book-search" className="sr-only">
        Search books
      </label>
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-text-muted"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id="book-search"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck="false"
          placeholder="Search by title, author or keyword"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          // text-base (16px) keeps iOS Safari from zooming in on focus.
          className="min-h-12 w-full rounded-lg border border-border bg-surface pr-12 pl-10 text-base text-text placeholder:text-text-muted focus:border-primary focus:outline-2 focus:outline-primary/30 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute top-1/2 right-0.5 flex size-11 -translate-y-1/2 items-center justify-center rounded-lg text-text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-primary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </div>
    </form>
  )
}
