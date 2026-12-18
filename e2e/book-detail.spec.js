import { expect, test } from '@playwright/test'
import { mockBooksApi } from './support/mockBooksApi'

test('opens a book from the results and goes back to the same results', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/')
  await page.getByRole('searchbox', { name: 'Search books' }).fill('dune')

  await page.getByRole('link', { name: /Test Book 3/ }).click()

  await expect(page).toHaveURL('/books/book-3')
  await expect(page.getByRole('heading', { name: 'Test Book 3', level: 1 })).toBeVisible()
  await expect(page.getByText('by Author 3')).toBeVisible()

  await page.getByRole('link', { name: 'Back to results' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('searchbox', { name: 'Search books' })).toHaveValue('dune')
  await expect(page.getByRole('link', { name: /Test Book 3/ })).toBeVisible()
})

test('a book link opened directly shows its details', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/books/book-7')

  await expect(page.getByRole('heading', { name: 'Test Book 7', level: 1 })).toBeVisible()
  await expect(page).toHaveTitle('Test Book 7 – Book Search')
  await expect(page.getByText('Test Press')).toBeVisible()
  // The HTML description is shown as plain text.
  await expect(page.getByText('Description of test book 7.')).toBeVisible()
  await expect(page.getByRole('link', { name: /View on Google Books/ })).toHaveAttribute(
    'href',
    'https://books.google.com/books?id=book-7',
  )
})

test('says so when the book does not exist', async ({ page }) => {
  await mockBooksApi(page)
  await page.goto('/books/no-such-book')

  const alert = page.getByRole('alert')
  await expect(alert).toContainText("Couldn't load this book")
  await expect(alert).toContainText("We couldn't find that book.")
})
