import sharp from 'sharp'
import { mkdirSync, copyFileSync } from 'node:fs'
const dir = 'public/images/brand/'
mkdirSync(dir, { recursive: true })
mkdirSync('public/documents', { recursive: true })
copyFileSync('brand-assets/Paozzz-Menu2.0.pdf', 'public/documents/Paozzz-Menu2.0.pdf')
// Only clear near-white pixels connected to the outside of the JPG.
const { data, info } = await sharp('brand-assets/Logo.jpg')
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
const { width, height } = info
const queue = [0]
while (queue.length) {
  const i = queue.pop(),
    j = i * 4
  if (!data[j + 3] || Math.min(data[j], data[j + 1], data[j + 2]) < 218) continue
  data[j + 3] = 0
  if (i % width) queue.push(i - 1)
  if (i % width < width - 1) queue.push(i + 1)
  if (i >= width) queue.push(i - width)
  if (i < width * (height - 1)) queue.push(i + width)
}
const logo = await sharp(data, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 30 })
  .png()
  .toBuffer()
for (const size of [200, 640])
  await sharp(logo)
    .resize(size)
    .webp({ quality: 86 })
    .toFile(dir + 'logo-' + size + '.webp')
await sharp(logo)
  .resize(96, 96, { fit: 'contain', background: '#fff7e6' })
  .png()
  .toFile('public/favicon.png')
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#441e57' } })
  .composite([
    {
      input: Buffer.from(
        '<svg width="1200" height="630"><circle cx="290" cy="315" r="240" fill="#fbbb14"/></svg>',
      ),
    },
    { input: await sharp(logo).resize({ height: 510 }).png().toBuffer(), left: 74, top: 60 },
    {
      input: await sharp('public/images/menu/og-750.avif').resize(640).png().toBuffer(),
      left: 540,
      top: 50,
    },
  ])
  .jpeg({ quality: 90 })
  .toFile(dir + 'share.jpg')
