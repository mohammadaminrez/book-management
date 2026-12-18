import { expect, test } from '@playwright/test'
import { mockBooksApi } from './support/mockBooksApi'

const searchBox = (page) => page.getByRole('searchbox', { name: 'Search books' })
const results = (page) => page.getByRole('region', { name: 'Search results' })
const cardTitles = (page) => results(page).getByRole('heading', { level: 2 })

test('shows a prompt before anything is typed', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Search books', level: 1 })).toBeVisible()
  await expect(results(page)).toContainText('Find your next book')
})

test('searches as you type and shows the results', async ({ page }) => {
  const api = await mockBooksApi(page)
  await page.goto('/')

  await searchBox(page).fill('dune')

  await expect(cardTitles(page)).toHaveCount(10)
  await expect(cardTitles(page).first()).toHaveText('Test Book 1')
  await expect(page.getByText('About 42 results')).toBeVisible()
  await expect(page).toHaveTitle('dune – Book Search')
  expect(api.requests.at(-1).searchParams.get('q')).toBe('dune')
})

test('clearing the search goes back to the prompt', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/')
  await searchBox(page).fill('dune')
  await expect(cardTitles(page)).toHaveCount(10)

  await page.getByRole('button', { name: 'Clear search' }).click()

  await expect(searchBox(page)).toHaveValue('')
  await expect(results(page)).toContainText('Find your next book')
  await expect(page).toHaveTitle('Book Search')
})

test('says so when nothing matches', async ({ page }) => {
  await mockBooksApi(page, { totalItems: 0 })
  await page.goto('/')

  await searchBox(page).fill('zzzz')

  await expect(results(page)).toContainText('No books match “zzzz”')
  await expect(page.getByRole('navigation', { name: 'Pagination' })).toHaveCount(0)
})

test('moves between pages', async ({ page }) => {
  await mockBooksApi(page) // 42 results, 10 per page: 5 pages
  await page.goto('/')
  await searchBox(page).fill('dune')
  await expect(cardTitles(page).first()).toHaveText('Test Book 1')

  const pagination = page.getByRole('navigation', { name: 'Pagination' })
  await expect(pagination.getByRole('button', { name: 'Previous page' })).toBeDisabled()

  await pagination.getByRole('button', { name: 'Next page' }).click()
  await expect(cardTitles(page).first()).toHaveText('Test Book 11')

  await pagination.getByRole('button', { name: 'Previous page' }).click()
  await expect(cardTitles(page).first()).toHaveText('Test Book 1')
})

test('phones show "Page X of Y" in place of page numbers', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'phone', 'Phone layout only')
  await mockBooksApi(page)
  await page.goto('/')
  await searchBox(page).fill('dune')

  const pagination = page.getByRole('navigation', { name: 'Pagination' })
  await expect(pagination).toContainText('Page 1 of 5')
  await expect(pagination.getByRole('button', { name: 'Page 2' })).toBeHidden()
})

test('changing the page size reloads from page 1', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/')
  await searchBox(page).fill('dune')
  await page.getByRole('button', { name: 'Next page' }).click()
  await expect(cardTitles(page).first()).toHaveText('Test Book 11')

  await page.getByLabel('Per page').selectOption('20')

  await expect(cardTitles(page)).toHaveCount(20)
  await expect(cardTitles(page).first()).toHaveText('Test Book 1')
})

test('shows an error when the search fails, and Try again recovers', async ({ page }) => {
  let fail = true
  await mockBooksApi(page, { failWith: () => (fail ? 500 : undefined) })
  await page.goto('/')

  await searchBox(page).fill('dune')

  const alert = page.getByRole('alert')
  await expect(alert).toContainText('Search failed')

  fail = false
  await alert.getByRole('button', { name: 'Try again' }).click()
  await expect(cardTitles(page)).toHaveCount(10)
})

test('the page does not scroll sideways', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/')
  await searchBox(page).fill('dune')
  await expect(cardTitles(page)).toHaveCount(10)

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})
