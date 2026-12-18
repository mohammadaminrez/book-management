import { expect, test } from '@playwright/test'

test('an unknown address shows the not found page with a way back', async ({ page }) => {
  await page.goto('/this/does/not/exist')

  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await expect(page.getByText('/this/does/not/exist')).toBeVisible()

  await page.getByRole('link', { name: 'Go to book search' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Search books', level: 1 })).toBeVisible()
})
