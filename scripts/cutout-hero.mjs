import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const input = resolve(root, 'app/assets/images/image-1.png')
const output = resolve(root, 'app/assets/images/hero-portrait.png')

const image = sharp(input)
const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width, height } = info
const pixels = new Uint8ClampedArray(data)
const visited = new Uint8Array(width * height)
const stack = []

function lum(i) {
  return 0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]
}

function push(x, y) {
  if (x < 0 || y < 0 || x >= width || y >= height) return
  const p = y * width + x
  if (visited[p]) return
  visited[p] = 1
  stack.push(p)
}

for (let x = 0; x < width; x++) {
  push(x, 0)
  push(x, height - 1)
}
for (let y = 0; y < height; y++) {
  push(0, y)
  push(width - 1, y)
}

const hard = 26
const soft = 48

while (stack.length) {
  const p = stack.pop()
  const i = p * 4
  const L = lum(i)
  if (L > soft) continue

  const x = p % width
  const y = (p / width) | 0
  const t = L <= hard ? 0 : Math.round(((L - hard) / (soft - hard)) * 255)
  pixels[i + 3] = Math.min(pixels[i + 3], t)

  if (L <= soft) {
    push(x + 1, y)
    push(x - 1, y)
    push(x, y + 1)
    push(x, y - 1)
  }
}

for (let i = 0; i < pixels.length; i += 4) {
  const a = pixels[i + 3]
  if (a === 0 || a === 255) continue
  const factor = a / 255
  pixels[i] = Math.min(255, pixels[i] / Math.max(factor, 0.18))
  pixels[i + 1] = Math.min(255, pixels[i + 1] / Math.max(factor, 0.18))
  pixels[i + 2] = Math.min(255, pixels[i + 2] / Math.max(factor, 0.18))
}

await sharp(pixels, { raw: { width, height, channels: 4 } })
  .png()
  .toFile(output)

console.log(`Wrote ${output} (${width}x${height})`)
