import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { menu, signature, featured, formatPrice, startingPrice } from '../src/data/menu'
import { categories, chinese } from '../src/data/categories'
import { Menu } from '../src/components/sections/Menu'
import { Hero } from '../src/components/sections/Hero'
import { Story, Why } from '../src/components/sections/Story'
describe('Official menu', () => {
  it('keeps all entries in their original categories with unique IDs', () => {
    expect(categories).toHaveLength(15)
    expect(menu).toHaveLength(69)
    expect(new Set(menu.map((d) => d.id)).size).toBe(menu.length)
    expect(categories.map((c) => menu.filter((d) => d.categoryId === c.id).length)).toEqual([
      6, 3, 1, 6, 2, 2, 4, 14, 8, 5, 2, 4, 5, 5, 2,
    ])
    expect(chinese.map((c) => menu.filter((d) => d.subcategoryId === c.id).length)).toEqual([
      3, 3, 6, 2,
    ])
    expect(menu.filter((d) => d.servingSize === '7 inch')).toHaveLength(6)
    expect(
      menu.every((d) => d.sourcePage >= 2 && d.sourcePage <= 7 && d.dietaryType === 'vegetarian'),
    ).toBe(true)
  })
  it('uses positive rupee prices or MRP', () => {
    const mrp = menu.filter((d) => d.priceType === 'mrp')
    expect(mrp.map((d) => d.name)).toEqual(['Water / Cold Drink'])
    expect(formatPrice(mrp[0])).toBe('MRP')
    for (const item of menu)
      if (item.priceType === 'fixed') {
        expect(item.price).toBeGreaterThan(0)
        expect(formatPrice(item)).toBe('₹' + item.price)
      }
  })
  it('uses the original PDF for viewing and downloading', () => {
    render(<Menu />)
    expect(screen.getByText('View Menu PDF')).toHaveAttribute('target', '_blank')
    expect(screen.getByText('Download Menu')).toHaveAttribute('download')
    expect(screen.getByText('Download Menu')).toHaveAttribute(
      'href',
      '/documents/Paozzz-Menu2.0.pdf',
    )
    expect(
      readFileSync('public/documents/Paozzz-Menu2.0.pdf').equals(
        readFileSync('brand-assets/Paozzz-Menu2.0.pdf'),
      ),
    ).toBe(true)
  })
  it('uses the same data for promotions and menu', () => {
    const { container } = render(
      <>
        <Hero />
        <Story />
        <Menu />
        <Why />
      </>,
    )
    expect(featured.map((d) => d.id)).toEqual([
      'og-vada-pao',
      'schezwan-vada-pao',
      'cheesy-tandoor-delight-vada-pao',
      'bombay-classic-pao-bhaji',
      'bombay-misal-pao',
    ])
    expect(signature.name).toBe('Paozza')
    expect(menu.filter((d) => d.isSignature)).toHaveLength(1)
    expect(container.querySelector('#paozza')).toHaveTextContent(formatPrice(signature))
    expect(container.querySelector('#home')).toHaveTextContent('₹' + startingPrice)
    expect(container.querySelector('#why-paozzz')).toHaveTextContent('₹' + startingPrice)
    for (const dish of featured) {
      expect(
        within(container.querySelector<HTMLElement>('#featured')!)
          .getByText(dish.name)
          .closest('article'),
      ).toHaveTextContent(formatPrice(dish))
    }
    for (const dish of menu)
      expect(
        within(container.querySelector<HTMLElement>('#menu')!)
          .getByText(dish.name, { selector: 'h4' })
          .closest('li'),
      ).toHaveTextContent(formatPrice(dish))
  })
  it('filters by group and category, finds description text and clears empty searches', () => {
    render(<Menu />)
    fireEvent.click(screen.getByText('Mumbai Classics'))
    expect(screen.getAllByRole('listitem')).toHaveLength(10)
    fireEvent.click(screen.getByText('Hot & Easy'))
    expect(screen.getByText('MRP')).toBeVisible()
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'COKE' } })
    expect(screen.getByText(/No dishes found/)).toBeVisible()
    fireEvent.click(screen.getByText('All categories'))
    expect(screen.getByText('Chinese Platter Combo')).toBeVisible()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    fireEvent.click(screen.getByLabelText('Clear search'))
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Paozza' } })
    expect(screen.getByText('Paozza')).toBeVisible()
    fireEvent.click(screen.getByText('Reset filters'))
    expect(screen.getAllByRole('listitem')).toHaveLength(69)
  })
})
