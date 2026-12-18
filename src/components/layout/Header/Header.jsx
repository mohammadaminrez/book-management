import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center px-4 sm:px-8">
        <Link
          to="/"
          className="flex min-h-14 items-center text-xl font-bold text-primary hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-2xl"
        >
          Book Search
        </Link>
      </div>
    </header>
  )
}
