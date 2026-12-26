import { it, expect, afterEach } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { Header } from '../src/components/layout/Layout'
import { WhatsApp } from '../src/components/ui/Common'
import { Gallery, Visit } from '../src/components/sections/Visit'
import { site } from '../src/config/site'
import { gallery } from '../src/data/gallery'
const defaults = { ...site }
afterEach(() => {
  Object.assign(site, defaults)
  gallery.length = 0
})
function mockDialog() {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
}
it('links to the correct sections and closes the drawer on selection', () => {
  mockDialog()
  render(<Header />)
  expect(screen.getByText('Menu')).toHaveAttribute('href', '#menu')
  fireEvent.click(screen.getByLabelText('Open navigation'))
  expect(document.body.style.overflow).toBe('hidden')
  fireEvent.click(within(screen.getByRole('dialog')).getByText('Menu'))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(document.body.style.overflow).toBe('')
})
it('shows confirmed contacts, address directions and no unverified actions', () => {
  render(
    <>
      <Visit />
      <WhatsApp />
      <Gallery />
    </>,
  )
  for (const phone of site.phones)
    for (const link of screen.getAllByText('+91 ' + phone))
      expect(link).toHaveAttribute('href', 'tel:+91' + phone)
  expect(screen.getByText('View Instagram')).toHaveAttribute(
    'href',
    'https://www.instagram.com/paozzz.official/',
  )
  expect(screen.getByText('Get Directions')).toHaveAttribute(
    'href',
    expect.stringContaining(encodeURIComponent(site.address)),
  )
  expect(screen.queryByText('WhatsApp')).toBeNull()
  expect(screen.queryByTitle('Paozzz location')).toBeNull()
  expect(document.getElementById('gallery')).toBeNull()
})
it('enables optional outlet details only from configuration', () => {
  site.hours = 'Example hours'
  site.whatsapp = '919999999999'
  site.embed = 'https://example.com/embed'
  render(
    <>
      <Visit />
      <WhatsApp />
    </>,
  )
  expect(screen.getByText(site.hours)).toBeVisible()
  expect(screen.getByText('WhatsApp')).toHaveAttribute(
    'href',
    expect.stringMatching(/^https:\/\/wa.me\/919999999999/),
  )
  expect(screen.getByTitle('Paozzz location')).toHaveAttribute('src', site.embed)
})
it('opens FAQ answers', () => {
  render(<Visit />)
  const question = screen.getByText('Is Paozzz completely vegetarian?')
  fireEvent.click(question)
  expect(question.parentElement).toHaveAttribute('open')
  fireEvent.click(question)
  expect(question.parentElement).not.toHaveAttribute('open')
})
it('supports keyboard photo navigation when photos exist', () => {
  mockDialog()
  gallery.push(
    ...['Front', 'Inside'].map((alt) => ({ alt, width: 900, height: 600, image: alt + '.webp' })),
  )
  render(<Gallery />)
  fireEvent.click(screen.getByAltText('Front'))
  fireEvent.keyDown(window, { key: 'ArrowRight' })
  expect(within(screen.getByRole('dialog')).getByAltText('Inside')).toBeVisible()
  fireEvent.click(screen.getByLabelText('Close'))
  expect(screen.queryByRole('dialog')).toBeNull()
})
