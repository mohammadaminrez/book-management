import { Link } from 'react-router'
import { PLACEHOLDER_COVER } from '@/utils/constants'

// If a cover link is broken, show the placeholder instead (only once, so it can't loop).
const showPlaceholderCover = (event) => {
  const img = event.currentTarget
  if (img.src !== PLACEHOLDER_COVER) img.src = PLACEHOLDER_COVER
}

// One book in the results. The whole card is a link to the book's detail page.
// `book` is the shape normalizeBook returns.
export default function BookCard({ book, className = '' }) {
  const { id, title, authors, description, thumbnail } = book

  return (
    <article className={`h-full ${className}`}>
      <Link
        to={`/books/${encodeURIComponent(id)}`}
        className="flex h-full gap-4 rounded-lg border border-border bg-surface p-3 transition-shadow hover:border-primary/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-4"
      >
        <img
          src={thumbnail}
          // The title is read out with the link, so the cover needs no alt text of its own.
          alt=""
          width="80"
          height="120"
          loading="lazy"
          decoding="async"
          onError={showPlaceholderCover}
          className="h-30 w-20 shrink-0 rounded bg-primary-soft object-cover"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="line-clamp-2 font-semibold text-text">{title}</h2>
          {authors.length > 0 && (
            <p className="truncate text-sm text-text-muted">{authors.join(', ')}</p>
          )}
          {description ? (
            <p className="mt-1 line-clamp-2 text-sm text-text">{description}</p>
          ) : (
            <p className="mt-1 text-sm text-text-muted italic">No description available.</p>
          )}
        </div>
      </Link>
    </article>
  )
}
