import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const width = 1200
const height = 630
const portraitSrc = 'DSC06544.webp'

const photo = await sharp(path.join(publicDir, portraitSrc))
  .resize(width, height, { fit: 'cover', position: 'attention' })
  .toBuffer()

const logoSize = 88
const logo = await sharp(path.join(publicDir, 'logo-blanco.webp'))
  .resize(logoSize, logoSize, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer()

const overlay = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#07090c" stop-opacity="0.82"/>
      <stop offset="55%" stop-color="#07090c" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#07090c" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="b" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#07090c" stop-opacity="0.92"/>
      <stop offset="70%" stop-color="#07090c" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#b)"/>
  <rect x="0" y="0" width="8" height="${height}" fill="#5ce8ff"/>
  <text x="132" y="478" fill="#eef4f7" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700">DJ JOSUÉ CABALLEROS</text>
  <text x="132" y="528" fill="#8b959e" font-family="Arial, Helvetica, sans-serif" font-size="28">Electrónica desde Guatemala</text>
  <text x="132" y="574" fill="#5ce8ff" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="4">BOOKING ABIERTO</text>
</svg>`)

await sharp(photo)
  .composite([
    { input: overlay, blend: 'over' },
    { input: logo, left: 36, top: height - 36 - logoSize - 118 },
  ])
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