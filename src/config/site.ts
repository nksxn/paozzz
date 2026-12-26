const env = import.meta.env
const address =
  'Raidopur Tiraha, Life Line Road, Raidopur, Azamgarh – 276001, Uttar Pradesh, India.'
export const site = {
  origin: (env.VITE_SITE_ORIGIN || '').replace(/\/$/, ''),
  outlet: 'Paozzz — Azamgarh',
  address,
  phones: ['8858179880', '8840145450'],
  services: ['Dine-in', 'Takeaway'],
  hours: '',
  whatsapp: env.VITE_WHATSAPP_NUMBER || '',
  directions: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address),
  embed: env.VITE_MAPS_EMBED_URL || '',
  pdf: 'documents/Paozzz-Menu2.0.pdf',
  showGallery: true,
  privacy:
    'Paozzz uses the details you submit to assess your franchise enquiry and contact you about a potential partnership. Please do not include identity documents, bank details or sensitive financial information. To ask about your information or request a correction or deletion, contact us at the numbers below.',
}
export const asset = (path: string) => import.meta.env.BASE_URL + path
export const tel = (phone = site.phones[0]) => 'tel:+91' + phone
export function whatsapp(franchise = false) {
  if (!/^[1-9]\d{7,14}$/.test(site.whatsapp)) return
  return (
    'https://wa.me/' +
    site.whatsapp +
    '?text=' +
    encodeURIComponent(
      franchise
        ? 'Hi Paozzz! I am interested in opening a Paozzz franchise in my city. Please share more details.'
        : 'Hi Paozzz! I would like to know more about your menu and outlet.',
    )
  )
}
