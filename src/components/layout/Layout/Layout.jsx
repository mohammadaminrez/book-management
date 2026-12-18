import { Outlet } from 'react-router'
import Header from '@/components/layout/Header'

// Used as the parent route, so each page renders through <Outlet />.
// Passing children also works, e.g. for a page rendered outside the routes.
export default function Layout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
