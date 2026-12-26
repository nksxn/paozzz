import { chromium } from 'playwright'
import { preview } from 'vite'
import { AxeBuilder } from '@axe-core/playwright'
import { existsSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
mkdirSync('.audit', { recursive: true })
const browser = await chromium.launch(
  existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
    ? { channel: 'msedge' }
    : {},
)
const server = await preview({ preview: { host: '127.0.0.1', port: 4178 } })
const errors = []
try {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.setDefaultTimeout(4000)
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400 || r.url().endsWith('.pdf')) errors.push(r.url())
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      Array.from(document.images, (img) => {
        img.loading = 'eager'
        return img.decode()
      }),
    )
  })
  for (const width of [1440, 390, 320, 375, 430, 768, 1024, 1920]) {
    const height = width === 1440 ? 900 : width < 760 ? 844 : 1080
    await page.setViewportSize({ width, height })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(110)
    await page.screenshot({ path: '.audit/' + width + '.jpg', quality: 91 })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    if (overflow) errors.push('Overflow ' + width)
    console.log(width, overflow ? 'overflow' : 'ok')
    if (width === 390 || width === 1440) {
      const img = await page.screenshot({ fullPage: true })
      await sharp(img)
        .resize(width === 390 ? 165 : 400)
        .jpeg()
        .toFile('.audit/long' + width + '.jpg')
      const report = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      for (const v of report.violations)
        errors.push([width, v.id, v.nodes.length, v.nodes[0].target, v.nodes[0].failureSummary])
    }
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(server.resolvedUrls.local[0])
    await page.evaluate(() => document.fonts.ready)
    if (width === 390) {
      await page.getByLabel('Open navigation').click()
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('dialog').count(), 0)
      await page.getByLabel('Open navigation').click()
    }
    await page.getByRole('navigation').getByText('Menu', { exact: true }).click()
    await page.waitForFunction(
      () =>
        Math.abs(
          document.querySelector('#menu').getBoundingClientRect().top -
            document.querySelector('header').offsetHeight -
            10,
        ) < 5,
    )
    await page.screenshot({ path: '.audit/menu' + width + '.jpg', quality: 90 })
    await page.getByRole('searchbox').fill('Coke')
    assert.equal(await page.locator('.listing li').count(), 1)
    await page.getByLabel('Clear search').click()
    await page
      .getByRole('group', { name: 'Categories' })
      .getByText('Chinese', { exact: true })
      .click()
    assert.equal(await page.locator('.listing li').count(), 14)
    await page.getByText('Reset filters').click()
    assert.equal(await page.locator('.listing li').count(), 69)
    await page.locator('footer a[href="#menu-pizza"]').click()
    await page.waitForFunction(() => document.querySelectorAll('.listing li').length === 8)
    await page.locator('#faq summary').first().click()
    assert.ok(
      await page
        .locator('#faq details')
        .first()
        .evaluate((el) => el.open),
    )
    await page.locator('#featured').scrollIntoViewIfNeeded()
    await page.locator('#featured').evaluate((el) => el.scrollIntoView())
    await page.waitForTimeout(250)
    assert.ok(
      await page.locator('.floating').evaluate((el) => {
        const box = el.getBoundingClientRect()
        return (
          box.bottom <= document.querySelector('header').getBoundingClientRect().bottom ||
          box.left > document.querySelector('.food-grid').getBoundingClientRect().right
        )
      }),
    )
    await page.screenshot({ path: '.audit/cards' + width + '.jpg', quality: 90 })
  }
  if (process.env.VITE_FRANCHISE_API_URL === 'https://api.example.test/enquiries') {
    await page.setViewportSize({ width: 375, height: 820 })
    await page.locator('#franchise-enquiry').evaluate((el) => el.scrollIntoView())
    await page.screenshot({ path: '.audit/form.jpg', quality: 90 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const form = page.locator('#franchise-enquiry form')
    await form.getByText('Submit Enquiry').click()
    await form.getByRole('alert').first().waitFor()
    assert.equal(await form.getByRole('alert').count(), 6)
    for (const [name, value] of Object.entries({
      name: 'Example Person',
      email: 'user@example.org',
      mobile: '9876543210',
      city: 'Mumbai',
      state: 'Maharashtra',
    })) {
      await form.locator('[name="' + name + '"]').fill(value)
    }
    await form.getByRole('checkbox').check()
    let requests = 0
    await page.route('https://api.example.test/enquiries', async (route) => {
      requests++
      await route.fulfill({
        status: 200,
        headers: { 'access-control-allow-origin': '*' },
        json: {},
      })
    })
    assert.equal(process.env.VITE_FRANCHISE_API_URL, 'https://api.example.test/enquiries')
    await form.getByText('Submit Enquiry').click()
    await page.getByText('Thank you!', { exact: false }).waitFor()
    assert.equal(requests, 1)
  }
  await page.goto('about:blank')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(server.resolvedUrls.local[0] + '#menu-pizza')
  await page.waitForFunction(() => document.querySelectorAll('.listing li').length === 8)
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector('#menu').getBoundingClientRect().top -
          document.querySelector('header').offsetHeight -
          10,
      ) < 5,
  )
  await page.locator('header a[href="#home"]').first().click()
  await page.waitForFunction(() => window.scrollY < 50)
  console.log('Errors', errors)
  assert.equal(errors.length, 0)
} finally {
  await browser.close()
  await server.close()
}
