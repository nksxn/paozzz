import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { createCanvas } from '@napi-rs/canvas'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
mkdirSync('.audit', { recursive: true })
let doc = await getDocument({
  data: new Uint8Array(readFileSync('brand-assets/Paozzz-Menu2.0.pdf')),
  useSystemFonts: true,
}).promise
const counts = {}
async function palette(file, target) {
  const data = await sharp(file).removeAlpha().resize(450).raw().toBuffer()
  for (let i = 0; i < data.length; i += 3) {
    let hex = '#' + data.toString('hex', i, i + 3)
    target[hex] = (target[hex] || 0) + 1
  }
}
function top(obj) {
  return Object.entries(obj)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 16)
}
let logo = {}
await palette('brand-assets/Logo.jpg', logo)
console.log('Logo', top(logo))
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n)
  let { items } = await page.getTextContent()
  writeFileSync('.audit/' + n + '.txt', items.map((x) => x.str).join(' '))
  const viewport = page.getViewport({ scale: 1350 / page.getViewport({ scale: 1 }).width })
  const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height))
  const ops = await page.getOperatorList()
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
  const img = canvas.toBuffer('image/png')
  await sharp(img)
    .png()
    .toFile('.audit/' + n + '.png')
  await sharp(img)
    .resize(450)
    .jpeg()
    .toFile('.audit/' + n + '.jpg')
  await palette(img, counts)

  for (let i = 0; i < ops.fnArray.length; i++) {
    if (ops.fnArray[i] !== OPS.paintImageXObject) continue
    const [id] = ops.argsArray[i]
    const x = await new Promise((resolve) =>
      (id.startsWith('g_') ? page.commonObjs : page.objs).get(id, resolve),
    )
    if (!x?.data) continue
    const channels = x.data.length / (x.width * x.height)
    console.log(n, id, x.width, x.height, channels)
    if (channels == 3 || channels == 4) {
      const image = sharp(x.data, { raw: { width: x.width, height: x.height, channels } })
      await image
        .clone()
        .resize(260)
        .flatten({ background: '#dddddd' })
        .jpeg()
        .toFile('.audit/' + id + '.jpg')
      await image.png().toFile('.audit/' + id + '.png')
    }
  }
}
console.log('Menu', top(counts))
await doc.cleanup()
