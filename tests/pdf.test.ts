// @vitest-environment node
import { readFileSync } from 'node:fs'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { it, expect } from 'vitest'
import { site } from '../src/config/site'
import { menu, formatPrice } from '../src/data/menu'
import { categories, chinese } from '../src/data/categories'

it('matches all published dishes, descriptions, prices, serving labels and contact details to the actual PDF', async () => {
  const task = getDocument({
    data: new Uint8Array(readFileSync('brand-assets/Paozzz-Menu2.0.pdf')),
  })
  try {
    const doc = await task.promise
    expect(doc.numPages).toBe(7)
    const normalize = (s: string) => s.replace(/\s+/g, '').toLowerCase()
    const pages = ['']
    for (let n = 1; n <= doc.numPages; n++) {
      const text = await (await doc.getPage(n)).getTextContent()
      pages.push(normalize(text.items.map((x) => ('str' in x ? x.str : '')).join(' ')))
    }
    for (const page of [pages[1], pages[7]]) {
      for (const phone of site.phones) expect(page).toContain(phone)
      expect(page).toContain(normalize(site.address.split(', Uttar Pradesh')[0]))
      expect(page).toContain('paozzz.official')
    }
    for (const category of categories) {
      const items = menu.filter((i) => i.categoryId === category.id)
      const page = pages[items[0].sourcePage]
      expect(page).toContain(normalize(category.name + category.servingSize + category.subtitle))
      if (category.notes) expect(page).toContain(normalize(category.notes))
    }
    for (const group of chinese) expect(pages[4]).toContain(normalize(group.name + group.subtitle))
    for (const item of menu) {
      const desc = (item.servingSize ? item.servingSize + '. ' : '') + (item.description || '')
      const price = formatPrice(item)
      const row = item.isSignature
        ? 'Our signature' + item.name + desc + price
        : item.name + price + desc
      expect(pages[item.sourcePage], item.name).toContain(normalize(row))
    }
    expect(pages.join('').match(/₹\d+|mrp/g)).toHaveLength(menu.length)
  } finally {
    await task.destroy()
  }
}, 15000)
