import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const width = 1200
const height = 630
const logoSize = 300

const logo = await sharp(path.join(publicDir, 'logo-blanco.webp'))
  .resize(logoSize, logoSize, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer()

const card = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#07090c"/>
  <rect x="0" y="0" width="8" height="${height}" fill="#5ce8ff"/>
  <text x="500" y="276" fill="#eef4f7" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700">DJ JOSUÉ CABALLEROS</text>
  <text x="500" y="328" fill="#8b959e" font-family="Arial, Helvetica, sans-serif" font-size="26">Electrónica desde Guatemala</text>
  <text x="500" y="378" fill="#5ce8ff" font-family="Arial, Helvetica, sans-serif" font-size="18" letter-spacing="3">BOOKING ABIERTO</text>
</svg>`)

await sharp(card)
  .composite([{ input: logo, left: 120, top: Math.round((height - logoSize) / 2) }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og-share.png'))

await sharp(path.join(publicDir, 'logo-blanco.webp'))
  .resize(512, 512, {
    fit: 'contain',
    background: { r: 7, g: 9, b: 12, alpha: 1 },
  })
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'apple-touch-icon.png'))

const meta = await sharp(path.join(publicDir, 'og-share.png')).metadata()
console.log(`og-share.png ${meta.width}x${meta.height} ${meta.size} bytes`)
