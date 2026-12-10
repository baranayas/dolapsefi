import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const scale = 4
const colors = {
  terracotta: [232, 107, 69],
  fridge: [255, 249, 239],
  green: [91, 137, 95],
  leafLight: [143, 184, 125],
}

const roundedRectContains = (px, py, x, y, width, height, radius) => {
  if (px < x || px > x + width || py < y || py > y + height) return false
  const cx = Math.max(x + radius, Math.min(px, x + width - radius))
  const cy = Math.max(y + radius, Math.min(py, y + height - radius))
  return (px - cx) ** 2 + (py - cy) ** 2 <= radius ** 2
}

const rotatedEllipseContains = (px, py, cx, cy, width, height, angle) => {
  const radians = -angle * Math.PI / 180
  const dx = px - cx
  const dy = py - cy
  const x = dx * Math.cos(radians) - dy * Math.sin(radians)
  const y = dx * Math.sin(radians) + dy * Math.cos(radians)
  return (x / (width / 2)) ** 2 + (y / (height / 2)) ** 2 <= 1
}

const lineContains = (px, py, x1, y1, x2, y2, width) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const lengthSquared = dx * dx + dy * dy
  const amount = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lengthSquared))
  return Math.hypot(px - (x1 + amount * dx), py - (y1 + amount * dy)) <= width / 2
}

const colorAt = (x, y) => {
  let color = colors.terracotta
  if (roundedRectContains(x, y, 119, 68, 274, 376, 39)) color = colors.fridge
  if (roundedRectContains(x, y, 136, 204, 240, 6, 3)) color = colors.terracotta
  if (roundedRectContains(x, y, 350, 124, 9, 52, 4.5)) color = colors.terracotta

  const leftLeaf = rotatedEllipseContains(x, y, 224, 302, 70, 38, -36)
  const rightLeaf = rotatedEllipseContains(x, y, 279, 282, 68, 36, 34)
  if (leftLeaf || rightLeaf) color = colors.green
  if (lineContains(x, y, 245, 314, 211, 286, 3) || lineContains(x, y, 250, 306, 292, 270, 3)) {
    color = colors.leafLight
  }
  if (lineContains(x, y, 251, 309, 270, 294, 4)) color = colors.green
  return color
}

const crcTable = Array.from({ length: 256 }, (_, value) => {
  let crc = value
  for (let bit = 0; bit < 8; bit += 1) crc = (crc & 1) ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1
  return crc >>> 0
})

const crc32 = (buffer) => {
  let crc = 0xffffffff
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

const pngChunk = (name, data) => {
  const type = Buffer.from(name)
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const checksum = Buffer.alloc(4)
  checksum.writeUInt32BE(crc32(Buffer.concat([type, data])))
  return Buffer.concat([length, type, data, checksum])
}

const createPng = (size) => {
  const rowLength = size * 4 + 1
  const pixels = Buffer.alloc(rowLength * size)
  const offsets = Array.from({ length: scale }, (_, index) => (index + 0.5) / scale)

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * rowLength
    pixels[rowStart] = 0
    for (let x = 0; x < size; x += 1) {
      const sums = [0, 0, 0]
      for (const offsetY of offsets) {
        for (const offsetX of offsets) {
          const color = colorAt((x + offsetX) * 512 / size, (y + offsetY) * 512 / size)
          sums[0] += color[0]
          sums[1] += color[1]
          sums[2] += color[2]
        }
      }
      const pixelOffset = rowStart + 1 + x * 4
      pixels[pixelOffset] = Math.round(sums[0] / (scale * scale))
      pixels[pixelOffset + 1] = Math.round(sums[1] / (scale * scale))
      pixels[pixelOffset + 2] = Math.round(sums[2] / (scale * scale))
      pixels[pixelOffset + 3] = 255
    }
  }

  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header[8] = 8
  header[9] = 6
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  return Buffer.concat([
    signature,
    pngChunk('IHDR', header),
    pngChunk('IDAT', deflateSync(pixels, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

for (const size of [192, 512]) {
  const filename = join(projectRoot, 'public', `icon-${size}.png`)
  writeFileSync(filename, createPng(size))
  console.log(`Generated ${filename} (${size}x${size})`)
}
