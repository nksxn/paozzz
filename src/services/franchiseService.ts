import { franchise } from '../config/franchise'
import type { Enquiry } from '../schemas/franchiseSchema'
export function endpoint() {
  try {
    const url = new URL(franchise.endpoint)
    if (url.username || url.password) return
    if (
      url.protocol === 'https:' ||
      (import.meta.env.DEV &&
        url.protocol === 'http:' &&
        ['localhost', '127.0.0.1'].includes(url.hostname))
    )
      return url.href
  } catch {
    return
  }
}
export async function submitEnquiry(values: Enquiry) {
  const url = endpoint()
  if (!url || values.website) throw new Error('Enquiry unavailable')
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(15000),
    redirect: 'error',
  })
  if (!response.ok || response.headers?.get('content-type')?.includes('text/html'))
    throw new Error('Submission failed')
}
