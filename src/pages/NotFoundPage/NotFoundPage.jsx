import { Link, useLocation } from 'react-router'

// Shown for any address that no route matches.
export default function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <section className="mx-auto flex max-w-md flex-col items-center py-10 text-center sm:py-16">
      <title>Page not found – Book Search</title>

      <p className="text-6xl font-bold text-primary sm:text-7xl" aria-hidden="true">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-text sm:text-3xl">Page not found</h1>
      <p className="mt-2 text-text-muted">
        There's nothing at{' '}
        <code className="rounded bg-primary-soft px-1.5 py-0.5 text-sm break-all text-primary-dark">
          {pathname}
        </code>
        . The link may be old or mistyped.
      </p>

      <Link
        to="/"
        className="mt-6 flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-5 font-medium text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
      >
        Go to book search
      </Link>
    </section>
  )
}
