import { readFileSync, writeFileSync } from 'node:fs'
import { renderToReadableStream } from 'react-dom/server'
import { asset, site } from './config/site'
import { brand } from './config/brand'
import App from './App'

const root = site.origin + asset('')
if (
  site.origin &&
  (!site.origin.startsWith('https://') || new URL(site.origin).origin !== site.origin)
)
  throw Error('Set VITE_SITE_ORIGIN to an HTTPS origin without a path.')
const title = 'Paozzz | 100% Veg Mumbai-Style Street Food in Azamgarh'
const description =
  'Explore Paozzz, a 100% vegetarian Mumbai-inspired street-food outlet in Azamgarh. Enjoy Vada Pao, Pao Bhaji, our signature Paozza and more. Enquire about Paozzz franchise opportunities.'
const restaurant = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: brand.name,
  description,
  url: site.origin ? root : undefined,
  image: root + 'images/brand/share.jpg',
  telephone: site.phones.map((p) => '+91' + p),
  menu: root + site.pdf,
  sameAs: [brand.instagram],
  servesCuisine: ['Vegetarian', 'Maharashtrian', 'Indian street food', 'Indo-Chinese'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.split(', Azamgarh')[0],
    addressLocality: 'Azamgarh',
    addressRegion: 'Uttar Pradesh',
    postalCode: '276001',
    addressCountry: 'IN',
  },
}
const meta = [
  '<meta name="description" content="' + description + '">',
  '<meta property="og:title" content="' + title + '">',
  '<meta property="og:description" content="' + description + '">',
  '<meta property="og:type" content="website">',
  '<meta property="og:image" content="' + restaurant.image + '">',
  '<meta name="twitter:card" content="summary_large_image">',
  site.origin
    ? '<link rel="canonical" href="' + root + '"><meta property="og:url" content="' + root + '">'
    : '',
  '<script type="application/ld+json">' +
    JSON.stringify(restaurant).replaceAll('<', '\\u003c') +
    '</script>',
].join('\n')
const stream = await renderToReadableStream(<App />)
await stream.allReady
const content = await new Response(stream).text()
const page = readFileSync('dist/index.html', 'utf8')
  .replace('<!--metadata-->', () => meta)
  .replace('<!--content-->', () => content)
if (!page.includes('application/ld+json') || !page.includes('OG Vada Pao'))
  throw Error('Prerender failed')
writeFileSync('dist/index.html', page)
writeFileSync(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n' + (site.origin ? 'Sitemap: ' + root + 'sitemap.xml\n' : ''),
)
if (site.origin)
  writeFileSync(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      root +
      '</loc></url></urlset>',
  )
