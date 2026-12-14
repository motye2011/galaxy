/**
 * Corazón implícito: (x² + y² − 1)³ − x²y³ = 0
 * Se usa para muestrear la nebulosa, la orla luminosa y las estrellas.
 */

export const HEART_SCALE = 2.4
export const HEART_CX = 0
export const HEART_CY = 0.12

export function insideHeart(x: number, y: number): boolean {
  const a = x * x + y * y - 1
  return a * a * a - x * x * y * y * y < 0
}

/** Radio del borde del corazón para un ángulo dado (desde el centroide). */
export function boundaryRadius(theta: number): number {
  const cos = Math.cos(theta)
  const sin = Math.sin(theta)
  let lo = 0
  let hi = 1.6
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2
    if (insideHeart(HEART_CX + cos * mid, HEART_CY + sin * mid)) lo = mid
    else hi = mid
  }
  return lo
}

/** 0 = centro, 1 = borde. */
export function radialFraction(x: number, y: number): number {
  const dx = x - HEART_CX
  const dy = y - HEART_CY
  const rb = boundaryRadius(Math.atan2(dy, dx))
  if (rb < 1e-4) return 0
  return Math.min(1, Math.hypot(dx, dy) / rb)
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h,
    16,
  )
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

type Swatch = { hex: string; weight: number }

export const PALETTE: Swatch[] = [
  { hex: '#8B1029', weight: 30 },
  { hex: '#5B0D24', weight: 22 },
  { hex: '#450A1C', weight: 14 },
  { hex: '#392044', weight: 13 },
  { hex: '#24112F', weight: 9 },
  { hex: '#10182D', weight: 5 },
  { hex: '#A8A0AA', weight: 4 },
  { hex: '#E8DCE5', weight: 3 },
]

function pickColor(rnd: () => number, palette: Swatch[] = PALETTE): [number, number, number] {
  const total = palette.reduce((acc, s) => acc + s.weight, 0)
  let r = rnd() * total
  for (const s of palette) {
    r -= s.weight
    if (r <= 0) return hexToRgb(s.hex)
  }
  return hexToRgb(palette[0].hex)
}

export type ParticleLayer = {
  positions: Float32Array
  colors: Float32Array
  sizes: Float32Array
  phases: Float32Array
  alphas: Float32Array
  count: number
}

function emptyLayer(count: number): ParticleLayer {
  return {
    positions: new Float32Array(count * 3),
    colors: new Float32Array(count * 3),
    sizes: new Float32Array(count),
    phases: new Float32Array(count),
    alphas: new Float32Array(count),
    count,
  }
}

function sampleUniform(rnd: () => number): { x: number; y: number } {
  for (;;) {
    const x = (rnd() * 2 - 1) * 1.14
    const y = rnd() * 2.42 - 1.08
    if (insideHeart(x, y)) return { x, y }
  }
}

/** Niebla volumétrica: puffs grandes y suaves que dan cuerpo a la nebulosa. */
export function buildHaze(count: number, seed: number): ParticleLayer {
  const rnd = mulberry32(seed)
  const layer = emptyLayer(count)

  const hazePalette: Swatch[] = [
    { hex: '#5B0D24', weight: 34 },
    { hex: '#450A1C', weight: 26 },
    { hex: '#2C1838', weight: 20 },
    { hex: '#8B1029', weight: 12 },
    { hex: '#10182D', weight: 8 },
  ]

  for (let i = 0; i < count; i++) {
    const p = sampleUniform(rnd)
    const z = (rnd() + rnd() + rnd() - 1.5) * 0.5
    const [cr, cg, cb] = pickColor(rnd, hazePalette)

    layer.positions[i * 3] = p.x * HEART_SCALE
    layer.positions[i * 3 + 1] = p.y * HEART_SCALE
    layer.positions[i * 3 + 2] = z * HEART_SCALE
    layer.colors[i * 3] = cr
    layer.colors[i * 3 + 1] = cg
    layer.colors[i * 3 + 2] = cb
    layer.sizes[i] = 1.1 + Math.pow(rnd(), 1.3) * 2.4
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.012 + rnd() * 0.032
  }
  return layer
}

/** Nubes de la nebulosa: agrupadas alrededor de focos para que parezca gas real. */
export function buildClouds(count: number, seed: number): ParticleLayer {
  const rnd = mulberry32(seed)
  const layer = emptyLayer(count)

  const cloudPalettes: Swatch[][] = [
    [
      { hex: '#8B1029', weight: 58 },
      { hex: '#5B0D24', weight: 32 },
      { hex: '#A8A0AA', weight: 6 },
      { hex: '#E8DCE5', weight: 4 },
    ],
    [
      { hex: '#450A1C', weight: 48 },
      { hex: '#392044', weight: 28 },
      { hex: '#5B0D24', weight: 21 },
      { hex: '#A8A0AA', weight: 3 },
    ],
    [
      { hex: '#2C1838', weight: 46 },
      { hex: '#392044', weight: 34 },
      { hex: '#10182D', weight: 14 },
      { hex: '#8B1029', weight: 6 },
    ],
    [
      { hex: '#B4173A', weight: 38 },
      { hex: '#8B1029', weight: 36 },
      { hex: '#5B0D24', weight: 26 },
    ],
  ]

  const clouds = Array.from({ length: 9 }, (_, i) => {
    const p = sampleUniform(rnd)
    return {
      x: p.x,
      y: p.y,
      r: 0.14 + rnd() * 0.32,
      palette: cloudPalettes[i % cloudPalettes.length],
      weight: 0.6 + rnd() * 0.9,
    }
  })
  const totalW = clouds.reduce((a, c) => a + c.weight, 0)

  let i = 0
  let guard = 0
  while (i < count && guard < count * 40) {
    guard++
    let r = rnd() * totalW
    let cloud = clouds[0]
    for (const c of clouds) {
      r -= c.weight
      if (r <= 0) {
        cloud = c
        break
      }
    }
    const ang = rnd() * Math.PI * 2
    const rad = Math.pow(rnd(), 0.65) * cloud.r
    const x = cloud.x + Math.cos(ang) * rad
    const y = cloud.y + Math.sin(ang) * rad * 0.85
    if (!insideHeart(x, y)) continue

    const z = (rnd() + rnd() + rnd() - 1.5) * 0.55
    const [cr, cg, cb] = pickColor(rnd, cloud.palette)

    layer.positions[i * 3] = x * HEART_SCALE
    layer.positions[i * 3 + 1] = y * HEART_SCALE
    layer.positions[i * 3 + 2] = z * HEART_SCALE
    layer.colors[i * 3] = cr
    layer.colors[i * 3 + 1] = cg
    layer.colors[i * 3 + 2] = cb
    layer.sizes[i] = 0.3 + Math.pow(rnd(), 1.8) * 1.05
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.035 + rnd() * 0.1
    i++
  }
  layer.count = i
  return layer
}

/** Orla del corazón: el contorno de brasa que dibuja la silueta. */
export function buildRim(count: number, seed: number): ParticleLayer {
  const rnd = mulberry32(seed)
  const layer = emptyLayer(count)

  const rimPalette: Swatch[] = [
    { hex: '#8B1029', weight: 46 },
    { hex: '#B4173A', weight: 18 },
    { hex: '#E8DCE5', weight: 16 },
    { hex: '#A8A0AA', weight: 12 },
    { hex: '#5B0D24', weight: 8 },
  ]

  for (let i = 0; i < count; i++) {
    const theta = rnd() * Math.PI * 2
    const rb = boundaryRadius(theta)
    const rr = rb * (0.9 + Math.pow(rnd(), 1.8) * 0.13)
    const x = HEART_CX + Math.cos(theta) * rr
    const y = HEART_CY + Math.sin(theta) * rr
    const z = (rnd() - 0.5) * 0.3
    const [cr, cg, cb] = pickColor(rnd, rimPalette)

    layer.positions[i * 3] = x * HEART_SCALE
    layer.positions[i * 3 + 1] = y * HEART_SCALE
    layer.positions[i * 3 + 2] = z * HEART_SCALE
    layer.colors[i * 3] = cr
    layer.colors[i * 3 + 1] = cg
    layer.colors[i * 3 + 2] = cb
    layer.sizes[i] = 0.16 + Math.pow(rnd(), 2) * 0.7
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.045 + rnd() * 0.11
  }
  return layer
}

/** Núcleo incandescente en el centro del corazón. */
export function buildCore(count: number, seed: number): ParticleLayer {
  const rnd = mulberry32(seed)
  const layer = emptyLayer(count)

  const corePalette: Swatch[] = [
    { hex: '#E8DCE5', weight: 12 },
    { hex: '#C2413F', weight: 18 },
    { hex: '#8B1029', weight: 40 },
    { hex: '#A8A0AA', weight: 8 },
    { hex: '#5B0D24', weight: 22 },
  ]

  for (let i = 0; i < count; i++) {
    const ang = rnd() * Math.PI * 2
    const rad = Math.pow(rnd(), 1.7) * 0.42
    const x = HEART_CX + Math.cos(ang) * rad * 1.1
    const y = HEART_CY - 0.05 + Math.sin(ang) * rad * 0.9
    if (!insideHeart(x, y)) {
      i--
      continue
    }
    const z = (rnd() - 0.5) * 0.22
    const [cr, cg, cb] = pickColor(rnd, corePalette)

    layer.positions[i * 3] = x * HEART_SCALE
    layer.positions[i * 3 + 1] = y * HEART_SCALE
    layer.positions[i * 3 + 2] = z * HEART_SCALE
    layer.colors[i * 3] = cr
    layer.colors[i * 3 + 1] = cg
    layer.colors[i * 3 + 2] = cb
    layer.sizes[i] = 0.22 + Math.pow(rnd(), 1.6) * 0.75
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.04 + rnd() * 0.11
  }
  return layer
}

/** Polvo estelar plateado dentro del corazón. */
export function buildStardust(count: number, seed: number): ParticleLayer {
  const rnd = mulberry32(seed)
  const layer = emptyLayer(count)

  for (let i = 0; i < count; i++) {
    const p = sampleUniform(rnd)
    const z = (rnd() - 0.5) * 1.1
    const warm = rnd()
    const cr = 0.91
    const cg = warm > 0.55 ? 0.86 : 0.72
    const cb = warm > 0.55 ? 0.9 : 0.78

    layer.positions[i * 3] = p.x * HEART_SCALE
    layer.positions[i * 3 + 1] = p.y * HEART_SCALE
    layer.positions[i * 3 + 2] = z * HEART_SCALE
    layer.colors[i * 3] = cr
    layer.colors[i * 3 + 1] = cg
    layer.colors[i * 3 + 2] = cb
    layer.sizes[i] = 0.045 + Math.pow(rnd(), 2) * 0.16
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.25 + rnd() * 0.75
  }
  return layer
}

/** Vetas oscuras: dan profundidad y zonas de vacío dentro de la nebulosa. */
export function buildDarkVeins(count: number, seed: number): ParticleLayer {
  const rnd = mulberry32(seed)
  const layer = emptyLayer(count)

  for (let i = 0; i < count; i++) {
    const p = sampleUniform(rnd)
    const z = 0.25 + (rnd() - 0.5) * 0.4
    layer.positions[i * 3] = p.x * HEART_SCALE
    layer.positions[i * 3 + 1] = p.y * HEART_SCALE
    layer.positions[i * 3 + 2] = z * HEART_SCALE
    layer.colors[i * 3] = 0.012
    layer.colors[i * 3 + 1] = 0.008
    layer.colors[i * 3 + 2] = 0.016
    layer.sizes[i] = 0.7 + Math.pow(rnd(), 1.4) * 2.3
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.05 + rnd() * 0.14
  }
  return layer
}

/** Fondo profundo: campo de estrellas en 3D alrededor de la escena. */
export function buildStarfield(count: number): ParticleLayer {
  const rnd = mulberry32(90210)
  const layer = emptyLayer(count)

  for (let i = 0; i < count; i++) {
    const theta = rnd() * Math.PI * 2
    const phi = Math.acos(rnd() * 2 - 1)
    const dist = 8 + rnd() * 26
    const x = Math.sin(phi) * Math.cos(theta) * dist * 1.35
    const y = Math.cos(phi) * dist * 0.85
    const z = Math.sin(phi) * Math.sin(theta) * dist - 6

    const t = rnd()
    let cr = 0.91
    let cg = 0.86
    let cb = 0.9
    if (t > 0.9) {
      cr = 0.72
      cg = 0.2
      cb = 0.3
    } else if (t > 0.78) {
      cr = 0.66
      cg = 0.63
      cb = 0.7
    } else if (t > 0.7) {
      cr = 0.85
      cg = 0.78
      cb = 0.62
    }

    layer.positions[i * 3] = x
    layer.positions[i * 3 + 1] = y
    layer.positions[i * 3 + 2] = z
    layer.colors[i * 3] = cr
    layer.colors[i * 3 + 1] = cg
    layer.colors[i * 3 + 2] = cb
    layer.sizes[i] = 0.02 + Math.pow(rnd(), 3) * 0.11
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.3 + rnd() * 0.7
  }
  return layer
}

/** Polvo cósmico flotante, más cercano a cámara. */
export function buildDust(count: number): ParticleLayer {
  const rnd = mulberry32(1337)
  const layer = emptyLayer(count)

  for (let i = 0; i < count; i++) {
    const theta = rnd() * Math.PI * 2
    const rad = 2.5 + rnd() * 9
    const x = Math.cos(theta) * rad
    const y = Math.sin(theta) * rad * 0.75
    const z = 2 + rnd() * 5

    const warm = rnd() > 0.5
    layer.positions[i * 3] = x
    layer.positions[i * 3 + 1] = y
    layer.positions[i * 3 + 2] = z
    layer.colors[i * 3] = warm ? 0.63 : 0.85
    layer.colors[i * 3 + 1] = warm ? 0.24 : 0.82
    layer.colors[i * 3 + 2] = warm ? 0.35 : 0.88
    layer.sizes[i] = 0.03 + Math.pow(rnd(), 2) * 0.12
    layer.phases[i] = rnd()
    layer.alphas[i] = 0.15 + rnd() * 0.5
  }
  return layer
}

export type StarSpot = {
  x: number
  y: number
  z: number
  color: string
  size: number
  phase: number
}

/**
 * Distribución en espiral áurea dentro del corazón, con algunas
 * estrellas acompañando la silueta por fuera.
 */
export function buildStarSpots(count: number, seed = 7): StarSpot[] {
  const rnd = mulberry32(seed)
  const colors = [
    '#E8DCE5',
    '#E8DCE5',
    '#E8DCE5',
    '#E8DCE5',
    '#A8A0AA',
    '#A8A0AA',
    '#A8A0AA',
    '#A8A0AA',
    '#B4173A',
    '#B4173A',
    '#6B2A57',
    '#8B1029',
  ]
  const spots: StarSpot[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const isEscort = i % 5 === 4
    let x = 0
    let y = 0

    if (isEscort) {
      const theta = i * golden * 1.7 + rnd() * 0.6
      const rad = 1.22 + rnd() * 0.5
      x = HEART_CX + Math.cos(theta) * rad
      y = HEART_CY + Math.sin(theta) * rad * 0.95
    } else {
      const t = (i + 0.5) / count
      const theta = i * golden
      let rad = (0.22 + 0.78 * Math.sqrt(t)) * 0.96
      // empuja hacia dentro si cae fuera del corazón
      let guard = 0
      while (!insideHeart(HEART_CX + Math.cos(theta) * rad, HEART_CY + Math.sin(theta) * rad) && guard < 30) {
        rad *= 0.94
        guard++
      }
      x = HEART_CX + Math.cos(theta) * rad
      y = HEART_CY + Math.sin(theta) * rad
    }

    spots.push({
      x: x * HEART_SCALE,
      y: y * HEART_SCALE,
      z: (rnd() - 0.5) * 1.15,
      color: colors[Math.floor(rnd() * colors.length)],
      size: 0.5 + Math.pow(rnd(), 1.5) * 0.85,
      phase: rnd(),
    })
  }
  return spots
}
