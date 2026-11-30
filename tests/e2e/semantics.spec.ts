import { test, expect } from '@playwright/test'

test.describe('purpose, language and status', () => {
  test('fields that ask about the reader name their purpose', async ({ page }) => {
    await page.goto('/craft.html')
    await expect(page.getByRole('textbox', { name: 'Display name', exact: true })).toHaveAttribute('autocomplete', 'nickname')
    await expect(page.getByRole('textbox', { name: 'Email', exact: true })).toHaveAttribute('autocomplete', 'email')

    await page.goto('/showcase.html')
    const emails = page.locator('.user-valid-input')
    await expect(emails).toHaveCount(2)
    for (const email of await emails.all()) {
      await expect(email).toHaveAttribute('autocomplete', 'email')
    }
  })

  for (const { path, phrases, sentences } of [
    {
      path: '/audit-room.html',
      phrases: ['ausverkauft'],
      sentences: [
        'the word "ausverkauft" is actually already doing the work',
        'for free — the agent skill’s first swap.',
      ],
    },
    {
      path: '/listening-room.html',
      phrases: ['Fitis sind vier Musiker aus Berlin…', 'roh und direkt'],
      sentences: [
        '"Biography, heading level 2. Fitis sind vier Musiker aus Berlin…", with the facts panel',
        'all the way to "roh und direkt".',
      ],
    },
  ]) {
    test(`German phrases in the answers on ${path} are marked as German`, async ({ page }) => {
      await page.goto(path)
      const answers = page.locator('.practice-answers')
      for (const phrase of phrases) {
        await expect(answers.locator('[lang="de"]').filter({ hasText: phrase })).toHaveText(phrase)
      }
      for (const sentence of sentences) {
        await expect(answers).toContainText(sentence)
      }
    })
  }

  test('the more contrast demo reports its result in a live region', async ({ page }) => {
    await page.goto('/craft.html')
    const demo = page.locator('.more-contrast-demo')
    const status = demo.getByRole('status')
    await expect(status.locator('.more-contrast-demo-status-default')).toBeVisible()
    await demo.getByRole('checkbox', { name: 'Simulate: I prefer more contrast' }).check()
    await expect(status.locator('.more-contrast-demo-status-more')).toBeVisible()
  })
})
