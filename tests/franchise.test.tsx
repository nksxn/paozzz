import { it, expect, vi, afterEach } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Franchise } from '../src/components/sections/Franchise'
import FranchiseForm from '../src/components/sections/FranchiseForm'
import { franchise } from '../src/config/franchise'
import { franchiseSchema } from '../src/schemas/franchiseSchema'
import { endpoint } from '../src/services/franchiseService'
const original = franchise.endpoint
afterEach(() => {
  franchise.endpoint = original
})
const data = {
  name: 'Test Person',
  mobile: '9876543210',
  email: 'test@example.org',
  city: 'Mumbai',
  state: 'Maharashtra',
  consent: true,
}
it('offers phone contact when configuration is missing or invalid', () => {
  franchise.endpoint = ''
  render(<Franchise />)
  expect(screen.getByText(/isn’t configured/)).toBeVisible()
  expect(screen.queryByText('Submit Enquiry')).toBeNull()
  franchise.endpoint = 'http://insecure.example.org'
  expect(endpoint()).toBeUndefined()
})
it('checks consent, mobile, email and honeypot', async () => {
  render(<FranchiseForm />)
  fireEvent.click(screen.getByText('Submit Enquiry'))
  await waitFor(() => expect(screen.getAllByRole('alert')).toHaveLength(6))
  expect(franchiseSchema.safeParse({ ...data, mobile: '+91 9876543210' }).success).toBe(true)
  for (const invalid of [
    { mobile: '1234567890' },
    { consent: false },
    { email: 'hello' },
    { website: 'spam' },
  ])
    expect(franchiseSchema.safeParse({ ...data, ...invalid }).success).toBe(false)
})
function submit() {
  franchise.endpoint = 'https://example.org/enquiries'
  render(<FranchiseForm />)
  for (const [name, value] of Object.entries(data)) {
    const input = document.querySelector('[name="' + name + '"]')!
    if (name === 'consent') fireEvent.click(input)
    else fireEvent.change(input, { target: { value } })
  }
  fireEvent.click(screen.getByText('Submit Enquiry'))
}
it('preserves entered values when a request fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
  submit()
  expect(await screen.findByRole('alert')).toHaveTextContent('couldn’t confirm')
  expect(screen.getByDisplayValue(data.email)).toBeVisible()
  expect(screen.getByText('Submit Enquiry')).toBeEnabled()
})
it('prevents duplicates and waits for backend confirmation before success', async () => {
  let finish!: (response: { ok: boolean }) => void
  const request = vi.fn(
    () =>
      new Promise((resolve) => {
        finish = resolve
      }),
  )
  vi.stubGlobal('fetch', request)
  submit()
  const button = await screen.findByText('Submitting…')
  expect(button).toBeDisabled()
  fireEvent.click(button)
  await waitFor(() => expect(request).toHaveBeenCalledTimes(1))
  expect(request).toHaveBeenCalledWith(
    franchise.endpoint,
    expect.objectContaining({ method: 'POST', body: expect.stringContaining(data.email) }),
  )
  expect(screen.queryByRole('status')).toBeNull()
  finish({ ok: true })
  expect(await screen.findByRole('status')).toHaveTextContent('received')
})
