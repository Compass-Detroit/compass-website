import { test, expect } from '@playwright/test'

test.describe('Dark Mode', () => {
  test('theme choice applies and persists', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')
    const pickTheme = (name) =>
      page.getByRole('dialog').getByRole('button', { name }).click()

    await page
      .getByRole('button', { name: 'Theme and display settings' })
      .click()
    await pickTheme('Midnight')
    await expect(html).toHaveClass(/(^|\s)dark(\s|$)/)
    await pickTheme('Daylight')
    await expect(html).toHaveClass(/(^|\s)light(\s|$)/)
    await pickTheme('Midnight')
    await expect(html).toHaveClass(/(^|\s)dark(\s|$)/)

    await page.goto('/about')
    await expect(html).toHaveClass(/(^|\s)dark(\s|$)/)

    await page.reload()
    await expect(html).toHaveClass(/(^|\s)dark(\s|$)/)
  })
})
