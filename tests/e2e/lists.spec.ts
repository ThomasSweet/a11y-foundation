import { test, expect } from '@playwright/test'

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
  '/404.html',
  '/broken-page.html',
  '/broken-press-kit.html',
]

for (const path of pages) {
  test(`every list on ${path} that hides its markers keeps role="list"`, async ({ page }) => {
    await page.goto(path)
    const unmarked = await page.locator('ul, ol').evaluateAll((all) =>
      all
        .filter((list) => !list.hasAttribute('role'))
        .filter((list) =>
          [...list.children].some((item) => {
            if (item.localName !== 'li') return false
            const style = getComputedStyle(item)
            if (style.display === 'none') return false
            const marked = style.listStyleType !== 'none' || style.listStyleImage !== 'none'
            return !style.display.includes('list-item') || !marked
          }),
        )
        .map((list) => `${list.localName}.${[...list.classList].join('.')}`),
    )
    expect(unmarked).toEqual([])
  })
}
