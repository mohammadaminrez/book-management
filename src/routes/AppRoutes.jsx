import { createBrowserRouter, ScrollRestoration } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from '@/components/layout/Layout'
import BookDetailPage from '@/pages/BookDetailPage'
import NotFoundPage from '@/pages/NotFoundPage'
import SearchPage from '@/pages/SearchPage'

// Every page shares the header from Layout. ScrollRestoration opens each new page at the
// top, and on Back returns to where the reader was, e.g. their place in the results.
function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Layout />
    </>
  )
}

// Which screen shows for each address:
//   /            search
//   /books/:id   one book; each book has its own address, so the link can be shared
//   anything else: not found
const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <SearchPage /> },
      { path: 'books/:id', element: <BookDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function AppRoutes() {
  return <RouterProvider router={router} />
}
