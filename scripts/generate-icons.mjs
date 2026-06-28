// Build-time only: rasterizes the brand mark (the rotated diamond + star motif from the
// milestone celebration screen) into the PNG sizes the PWA manifest needs. Run via
// `npm run generate:icons`; output is committed to public/icons so the app needs no
// network access to fetch icon assets at install time.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve(import.meta.dirname, '../public/icons')

const NAVY = '#101415'
const GOLD = '#e9c349'
const EMERALD = '#95d3ba'
const SLATE = '#1e293b'

function starPath(cx, cy, outerR, innerR) {
  const points = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const angle = (Math.PI / 5) * i - Math.PI / 2
    points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`)
  }
  return `M${points.join('L')}Z`
}

function buildSvg({ size, maskable }) {
  const cx = size / 2
  const cy = size / 2
  const bgRadius = maskable ? 0 : size * 0.18
  const diamondSize = maskable ? size * 0.46 : size * 0.56
  const starOuter = diamondSize * 0.34
  const starInner = starOuter * 0.45

  return `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="${GOLD}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${bgRadius}" fill="${NAVY}" />
  <circle cx="${cx}" cy="${cy}" r="${diamondSize * 0.95}" fill="url(#glow)" />
  <rect
    x="${cx - diamondSize / 2}" y="${cy - diamondSize / 2}" width="${diamondSize}" height="${diamondSize}"
    rx="${diamondSize * 0.12}" fill="${SLATE}" stroke="${GOLD}" stroke-opacity="0.55" stroke-width="${size * 0.006}"
    transform="rotate(45 ${cx} ${cy})"
  />
  <path d="${starPath(cx, cy, starOuter, starInner)}" fill="${GOLD}" />
  <circle cx="${cx}" cy="${cy + diamondSize * 0.62}" r="${size * 0.012}" fill="${EMERALD}" opacity="0.8" />
</svg>`
}

async function renderPng(size, maskable, filename) {
  const svg = buildSvg({ size, maskable })
  const buffer = await sharp(Buffer.from(svg)).png().toBuffer()
  await writeFile(path.join(OUT_DIR, filename), buffer)
  console.log(`wrote ${filename}`)
}

await mkdir(OUT_DIR, { recursive: true })
await renderPng(192, false, 'icon-192.png')
await renderPng(512, false, 'icon-512.png')
await renderPng(192, true, 'maskable-192.png')
await renderPng(512, true, 'maskable-512.png')
