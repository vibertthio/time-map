// npm run build && node scripts/test.mjs [path/to/portable.html]
import { chromium, expect } from '@playwright/test'
import { preview } from 'vite'
import { pathToFileURL } from 'node:url'
import { entries, eras, reading, regions } from '../app/chronology.js'

const portable = process.argv[2]
const server = portable ? null : await preview({ preview: { host: '127.0.0.1', port: 4184 } })
const url = portable ? pathToFileURL(portable).href : server.resolvedUrls.local[0]
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', res => { if (res.status() >= 400) errors.push(res.url()) })
  if (portable) await page.context().setOffline(true)
  const byName = name => page.getByRole('button', { name, exact: true })
  const click = name => byName(name).first().click()
  const heading = name => expect(page.locator('aside h2')).toHaveText(name)
  const close = () => page.keyboard.press('Escape')
  const board = page.locator('.board')
  await page.goto(url)
  await expect(page.locator('.mark')).toHaveCount(entries.length)
  await expect(page.locator('.region')).toHaveCount(regions.length)
  await expect(page.locator('.era')).toHaveCount(eras.length)
  expect(entries.filter(e => e.bakufu).map(e => e.id)).toEqual(['kamakura', 'muromachi', 'tokugawa'])
  await expect(page.locator('.year')).toHaveCount(54)
  expect(new Set(entries.map(e => e.id)).size).toEqual(entries.length)
  for (const e of entries) {
    for (const id of e.links || []) expect(entries.some(other => other.id === id)).toBe(true)
    expect(e.body.length).toBeGreaterThan(100)
    expect(e.start).toBeLessThanOrEqual(e.end)
    expect(reading(e.ref)[1]).toMatch(/^https:\/\//)
    expect(reading(e.ref)[0]).not.toContain('undefined')
  }

  await page.evaluate(() => document.fonts.ready)
  const collisions = await page.evaluate(() => {
    const issues = [], prior = []
    for (const m of document.querySelectorAll('.mark')) {
      const rect = m.getBoundingClientRect(), text = m.querySelector('.label').getBoundingClientRect()
      if (text.width > rect.width + 1 || text.height > rect.height + 1) issues.push(m.dataset.id + ' overflows')
      for (const [name, r] of prior) {
        if (Math.min(rect.right,r.right) - Math.max(rect.left,r.left) > 1 &&
            Math.min(rect.bottom,r.bottom) - Math.max(rect.top,r.top) > 1) issues.push(name + ' overlaps ' + m.dataset.id)
      }
      prior.push([m.dataset.id, rect])
    }
    return issues
  })
  expect(collisions).toEqual([])
  expect(await page.evaluate(() => Array.from(document.images).every(img => img.naturalWidth > 0))).toBe(true)

  await page.locator('[data-id="giza"] img').click()
  await heading('The pyramids of Giza')
  await expect(page.locator('aside .rows').first().locator('button')).toHaveCount(3)
  await click('Save')
  await page.reload()
  await heading('The pyramids of Giza')
  await expect(page.locator('aside [aria-pressed]')).toHaveAttribute('aria-pressed', 'true')
  await page.locator('aside .rows button').first().click()
  await click('Back')
  await heading('The pyramids of Giza')
  await close()
  await click('Saved')
  await page.locator('dialog .rows button').first().click()
  await heading('The pyramids of Giza')
  await page.locator('aside [aria-pressed]').click()
  await close()
  await page.locator('.year', { hasText: '2500 BCE' }).click()
  await heading('2500 BCE')
  await expect(page.locator('aside')).toContainText('Egyptian Old Kingdom')
  await close()
  await page.locator('.region').first().click()
  await heading('Andean Peoples')
  await close()
  await click('Jump to era')
  await page.locator('.era-choice').filter({ hasText: 'Modern Period' }).click()
  await expect(page.locator('[data-id="apollo"]')).toBeInViewport()
  await click('Zoom in')
  await expect(byName('Reset zoom')).toHaveText('125%')
  await click('Zoom out')
  await click('Fit entire timeline')
  await expect(page.locator('[data-id="apollo"]')).toBeInViewport()
  await expect(page.locator('[data-id="malta"]')).toBeInViewport()
  await page.locator('[data-id="han"]').click()
  await heading('Han Dynasty')
  await close()
  await page.keyboard.press('/')
  await page.locator('dialog input').fill('2500 BCE')
  await expect(page.locator('dialog')).toContainText('Indus Valley Civilization')
  await close()
  await click('Jump to era')
  await page.locator('.guide-choice').click()
  await expect(page).toHaveURL(/#japan$/)
  await page.reload()
  const shoguns = page.locator('.japan-guide .rows').first().locator('button')
  await expect(shoguns).toHaveCount(3)
  await expect(shoguns).toContainText(['鎌倉幕府', '室町幕府', '江戸幕府'])
  await shoguns.first().click()
  await heading('Kamakura shogunate')
  await expect(page.locator('aside')).toContainText('1192')
  await page.locator('aside .rows button').filter({ hasText: 'Kenmu' }).click()
  await heading('Kenmu Restoration')
  await close()
  for (const [key, title] of [['足利幕府', 'Muromachi shogunate'], ['徳川幕府', 'Tokugawa shogunate'], ['Sengoku', 'Sengoku period']]) {
    await click('Search history')
    await page.locator('dialog input').fill(key)
    await page.keyboard.press('Enter')
    await heading(title)
    await close()
  }
  for (const width of [320,390,768,1024,1280]) {
    await page.setViewportSize({ width, height: 844 })
    await expect.poll(() => page.evaluate(() => document.querySelector('header').scrollWidth <= innerWidth)).toBe(true)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await click('Search history')
  await page.locator('dialog input').fill('Rome')
  await page.keyboard.press('Enter')
  await heading('Roman Empire')
  await click('Show on timeline')
  await expect(page.locator('[data-id="rome"].chosen')).toBeInViewport()
  await click('Search history')
  await page.locator('dialog input').fill('幕府')
  await expect(page.locator('dialog .rows button')).toHaveCount(3)
  await page.locator('dialog .rows button').nth(1).click()
  await click('Show on timeline')
  await expect(page.locator('[data-id="muromachi"].chosen')).toBeInViewport()
  await board.evaluate(el => el.scrollTo(0,0))
  await expect(page.locator('.year').first()).toBeInViewport()
  await expect(page.locator('.region').first()).toBeInViewport()
  expect(errors).toEqual([])
  console.log('Passed layout, reading, search, zoom, navigation and bookmark checks for ' + entries.length + ' entries.')
} finally {
  await browser?.close()
  await server?.close()
}
