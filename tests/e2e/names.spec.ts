import { test, expect } from '@playwright/test'

import { pillars } from '../../src/site/pillars'

test.describe('accessible names', () => {
  test('the theme picker sliders take their names from their labels', async ({ page }) => {
    await page.goto('/showcase.html')
    await expect(page.getByRole('slider', { name: 'Accent hue', exact: true })).toHaveValue('265')
    await expect(page.getByRole('slider', { name: 'Accent lightness', exact: true })).toHaveValue('60')
  })

  for (const path of ['/craft.html', '/showcase.html']) {
    test(`every dialog on ${path} names itself from text on the page`, async ({ page }) => {
      await page.goto(path)
      const dialogs = page.locator('dialog')
      expect(await dialogs.count()).toBeGreaterThan(0)
      const unnamed = await dialogs.evaluateAll((all) =>
        all
          .filter((dialog) => {
            const ids = dialog.getAttribute('aria-labelledby')?.split(/\s+/).filter(Boolean) ?? []
            const text = ids.map((id) => document.getElementById(id)?.textContent?.trim() ?? '').join('')
            return text === '' && !dialog.getAttribute('aria-label')?.trim()
          })
          .map((dialog) => dialog.id || dialog.className),
      )
      expect(unnamed).toEqual([])
    })
  }

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 402, height: 874 } })

    test('chapter bar links are named with the number they show', async ({ page }) => {
      await page.goto('/standard.html')
      const links = page.getByRole('navigation', { name: 'Chapter shortcuts' }).getByRole('link')
      for (const pillar of pillars) {
        await expect(links.filter({ hasText: pillar.short })).toHaveAccessibleName(
          `${pillar.no} ${pillar.short}`,
        )
      }
    })
  })

  test('a copy button is named Copied while it shows Copied', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'only Chromium grants clipboard access to a test')
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/agent-skill.html')
    const button = page.locator('.code-block').first().getByRole('button')
    await button.scrollIntoViewIfNeeded()
    await expect(button).toHaveAccessibleName(/^Copy .* snippet to clipboard$/)
    await button.click()
    await expect(button).toHaveText(/^Copied/)
    await expect(button).toHaveAccessibleName(/^Copied .* snippet to clipboard$/)
  })
})
