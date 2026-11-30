import { test, expect, type Page } from '@playwright/test'

const pages = [
  '/',
  '/standard.html',
  '/craft.html',
  '/showcase.html',
  '/proof.html',
  '/glossary.html',
  '/styleguide.html',
  '/agent-skill.html',
  '/checks/',
  '/audit-room.html',
  '/listening-room.html',
  '/screen-reader.html',
  '/devtools.html',
  '/accessibility.html',
  '/evaluation.html',
  '/privacy.html',
  '/impressum.html',
]

function siteInformation(page: Page) {
  return page
    .getByRole('navigation', { name: 'Site information' })
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => `${link.textContent?.trim()} → ${link.getAttribute('href')}`))
}

test.describe('navigation repeated on every page', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  for (const path of pages) {
    test(`${path} keeps the site's header and footer links in order and by name`, async ({ page }) => {
      await page.goto('/glossary.html')
      const reference = await siteInformation(page)
      expect(reference.length).toBeGreaterThan(0)

      await page.goto(path)
      const links = page.locator('header').first().getByRole('link')
      if (path === '/') {
        await expect(links.first()).toHaveAccessibleName('Accessible by default')
      } else {
        await expect(links.nth(0)).toHaveAccessibleName('Back to the index')
        await expect(links.nth(0)).toHaveText(/^←\s*Index\s*$/)
        await expect(links.nth(1)).toHaveAccessibleName('Accessible by default')
        const back = await links.nth(0).boundingBox()
        const brand = await links.nth(1).boundingBox()
        expect(back && brand && back.x < brand.x).toBe(true)
      }

      expect(await siteInformation(page)).toEqual(reference)
    })
  }
})
