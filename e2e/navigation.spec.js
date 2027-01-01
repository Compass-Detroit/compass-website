import { test, expect } from '@playwright/test'

const ROUTES = [
  '/',
  '/about',
  '/programs',
  '/community',
  '/events',
  '/get-involved',
  '/speakers',
  '/team',
  '/gallery',
  '/impact',
  '/news',
  '/resources',
]

test.describe('Navigation', () => {
  test('all major routes load without error', async ({ page }) => {
    for (const route of ROUTES) {
      const response = await page.goto(route)
      expect(response.status()).toBe(200)
      await expect(page.locator('nav').first()).toBeVisible()
      await expect(page.locator('main').first()).toBeVisible()
    }
  })

  test('browser back/forward navigation works', async ({ page }) => {
    await page.goto('/')
    await page.goto('/about')
    await page.goBack()
    expect(new URL(page.url()).pathname).toBe('/')
    await page.goForward()
    expect(new URL(page.url()).pathname).toBe('/about')
  })

  test('invalid route shows 404', async ({ page }) => {
    // Every path serves index.html (see vercel.json), so the status is always
    // 200; the router renders the 404 page
    await page.goto('/nonexistent-page')
    await expect(page.getByText('404', { exact: false }).first()).toBeVisible()
  })

  test('skip link is first focusable element', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main')).toBeVisible()
    await page.keyboard.press('Tab')
    await expect(
      page.getByRole('link', { name: 'Skip to main content' })
    ).toBeFocused()
  })
})
