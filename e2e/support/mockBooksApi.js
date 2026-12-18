// Fakes the Google Books API so the tests never hit the network and always see the same books.
// Book n is titled "Test Book n", by "Author n", with id "book-n".

const makeVolume = (n) => ({
  id: `book-${n}`,
  volumeInfo: {
    title: `Test Book ${n}`,
    authors: [`Author ${n}`],
    description: `<p>Description of test book ${n}.</p>`,
    publisher: 'Test Press',
    publishedDate: '2005-07-01',
    pageCount: 320,
    categories: ['Fiction'],
  },
})

// Matches /volumes and /volumes/:id on any API host, but never the Vite dev server.
const isBooksApi = (url) =>
  url.hostname !== 'localhost' && /\/volumes(\/[^/]+)?$/.test(url.pathname)

/**
 * @param {import('@playwright/test').Page} page
 * @param {object} [options]
 * @param {number} [options.totalItems] how many results every search reports
 * @param {(url: URL) => number | undefined} [options.failWith] status to fail a request with
 */
export async function mockBooksApi(page, { totalItems = 42, failWith } = {}) {
  const requests = []

  await page.route(isBooksApi, async (route) => {
    const url = new URL(route.request().url())
    requests.push(url)

    const status = failWith?.(url)
    if (status) return route.fulfill({ status, json: { error: { code: status } } })

    const detail = url.pathname.match(/\/volumes\/([^/]+)$/)
    if (detail) {
      const n = Number(decodeURIComponent(detail[1]).replace('book-', ''))
      if (!Number.isInteger(n) || n < 1) return route.fulfill({ status: 404, json: {} })
      return route.fulfill({ json: makeVolume(n) })
    }

    const start = Number(url.searchParams.get('startIndex') ?? 0)
    const max = Number(url.searchParams.get('maxResults') ?? 10)
    const count = Math.max(0, Math.min(max, totalItems - start))
    const items = Array.from({ length: count }, (_, i) => makeVolume(start + i + 1))
    return route.fulfill({ json: { totalItems, ...(count ? { items } : {}) } })
  })

  return { requests }
}
