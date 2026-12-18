import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router'
import ErrorMessage from '@/components/common/ErrorMessage'
import Spinner from '@/components/common/Spinner'
import {
  fetchBookDetails,
  selectBookDetails,
  selectBookDetailsError,
  selectBookDetailsStatus,
} from '@/features/books'
import { PLACEHOLDER_COVER } from '@/utils/constants'

// The details endpoint sends the description as HTML. Rendering it as HTML would let the
// API inject markup, so turn it into plain text and keep only the paragraph breaks.
// DOMParser builds an inert document: scripts and event handlers in it never run.
const htmlToText = (html) => {
  if (!html) return ''
  const withBreaks = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h\d)>/gi, '\n\n')
  const text = new DOMParser().parseFromString(withBreaks, 'text/html').body.textContent ?? ''
  return text.replace(/\n{3,}/g, '\n\n').trim()
}

// "2005-07-01" → "July 1, 2005", "2005-07" → "July 2005", "2005" stays as is.
const formatDate = (value) => {
  const [year, month, day] = value.split('-').map(Number)
  if (!month) return value
  const date = new Date(Date.UTC(year, month - 1, day || 1))
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    ...(day ? { day: 'numeric' } : {}),
    timeZone: 'UTC',
  })
}

// Build the link from the id. The API's infoLink often points to a Google Play
// page, which shows a 404 when the book isn't sold in the visitor's country.
const googleBooksUrl = (book) =>
  `https://books.google.com/books?id=${encodeURIComponent(book.id)}`

const showPlaceholderCover = (event) => {
  const img = event.currentTarget
  if (img.src !== PLACEHOLDER_COVER) img.src = PLACEHOLDER_COVER
}

const BackLink = () => (
  // Search state lives in the store, so going to "/" shows the same results and page.
  <Link
    to="/"
    className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 font-medium text-primary hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-primary"
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
    Back to results
  </Link>
)

const Detail = ({ label, children }) => (
  <div>
    <dt className="text-sm text-text-muted">{label}</dt>
    <dd className="font-medium text-text">{children}</dd>
  </div>
)

export default function BookDetailPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const storedBook = useSelector(selectBookDetails)
  const status = useSelector(selectBookDetailsStatus)
  const error = useSelector(selectBookDetailsError)

  // Load the book; cancel the request if the page closes or the id changes first.
  useEffect(() => {
    const request = dispatch(fetchBookDetails(id))
    return () => request.abort()
  }, [dispatch, id])

  // Only show the stored book if it's this one, never a previous book.
  const book = storedBook?.id === id ? storedBook : null
  const description = useMemo(() => htmlToText(book?.description), [book?.description])

  let content
  if (book) {
    const details = [
      book.publisher && ['Publisher', book.publisher],
      book.publishedDate && ['Published', formatDate(book.publishedDate)],
      book.pageCount && ['Pages', book.pageCount.toLocaleString()],
    ].filter(Boolean)

    content = (
      <article className="mt-4 grid gap-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
        <title>{`${book.title} – Book Search`}</title>

        <img
          src={book.thumbnail}
          alt={`Cover of ${book.title}`}
          width="192"
          height="288"
          fetchPriority="high"
          onError={showPlaceholderCover}
          className="mx-auto aspect-2/3 w-40 rounded-lg bg-primary-soft object-cover shadow-md sm:mx-0 sm:w-48"
        />

        <div className="min-w-0">
          <h1 className="text-2xl font-bold wrap-break-word text-text sm:text-3xl">{book.title}</h1>
          {book.authors.length > 0 && (
            <p className="mt-1 text-lg text-text-muted">by {book.authors.join(', ')}</p>
          )}

          {book.categories.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Categories">
              {book.categories.map((category) => (
                <li
                  key={category}
                  className="rounded-full bg-primary-soft px-3 py-1 text-sm text-primary-dark"
                >
                  {category}
                </li>
              ))}
            </ul>
          )}

          {details.length > 0 && (
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap">
              {details.map(([label, value]) => (
                <Detail key={label} label={label}>
                  {value}
                </Detail>
              ))}
            </dl>
          )}

          <a
            href={googleBooksUrl(book)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 font-medium text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex sm:w-auto"
          >
            View on Google Books
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <section className="mt-8" aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-lg font-semibold text-text">
              About this book
            </h2>
            {description ? (
              <p className="mt-2 leading-relaxed whitespace-pre-line text-text">{description}</p>
            ) : (
              <p className="mt-2 text-text-muted italic">No description available.</p>
            )}
          </section>
        </div>
      </article>
    )
  } else if (status === 'failed') {
    content = (
      <ErrorMessage
        className="mt-6"
        title="Couldn't load this book"
        message={error}
        onRetry={() => dispatch(fetchBookDetails(id))}
      />
    )
  } else {
    content = <Spinner size="lg" label="Loading book…" className="mt-6" />
  }

  return (
    <>
      <BackLink />
      {content}
    </>
  )
}
