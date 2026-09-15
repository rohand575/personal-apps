// Rasterizes the SVG launcher marks into the PNG icons the PWA manifest needs.
// Run with: node scripts/gen-icons.mjs
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const icons = join(root, 'public', 'icons')

const rounded = readFileSync(join(root, 'public', 'favicon.svg'))
const maskable = readFileSync(join(icons, 'icon-maskable-source.svg'))

const jobs = [
  { src: rounded, size: 192, out: 'icon-192.png' },
  { src: rounded, size: 512, out: 'icon-512.png' },
  { src: rounded, size: 180, out: 'apple-touch-icon.png' },
  { src: maskable, size: 512, out: 'icon-maskable-512.png' },
]

for (const { src, size, out } of jobs) {
  await sharp(src, { density: 384 })
    .resize(size, size)
    .png()
    .toFile(join(icons, out))
  console.log(`✓ ${out} (${size}x${size})`)
}
