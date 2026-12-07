'use client'

import { useEffect, useRef } from 'react'

type SmokeParticle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rotation: number
  vr: number
  alpha: number
  phase: number
  spriteIdx: number
}

function hash2D(ix: number, iy: number, seed: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123
  return n - Math.floor(n)
}

function smoothNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)

  const a = hash2D(ix, iy, seed)
  const b = hash2D(ix + 1, iy, seed)
  const c = hash2D(ix, iy + 1, seed)
  const d = hash2D(ix + 1, iy + 1, seed)

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

function fbm(x: number, y: number, seed: number): number {
  let value = 0
  let amp = 0.5
  let freq = 1
  for (let i = 0; i < 4; i++) {
    value += amp * smoothNoise(x * freq, y * freq, seed + i * 19)
    freq *= 2.05
    amp *= 0.5
  }
  return value
}

/** Pre-renders a soft, borderless organic grey smoke cloud sprite */
function createSmokeSprite(seed: number): HTMLCanvasElement {
  const size = 144
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const imgData = ctx.createImageData(size, size)
  const data = imgData.data
  const half = size / 2

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half
      const dy = (y - half) / half
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist >= 1) continue

      // Smooth cubic-like falloff guarantees zero hard edges on any sprite
      const falloff = Math.pow(1 - dist, 2.2)

      const nx = x * 0.042
      const ny = y * 0.042
      const warpX = fbm(nx, ny, seed) * 1.45
      const warpY = fbm(nx + 5.2, ny + 1.3, seed + 7) * 1.45
      const n = fbm(nx + warpX, ny + warpY, seed + 23)

      const density = Math.max(0, Math.min(1, (n - 0.16) * 1.5)) * falloff
      const alpha = Math.round(density * 255)

      const idx = (y * size + x) * 4
      const shade = Math.round(142 + n * 58)
      data[idx] = shade
      data[idx + 1] = shade + 2
      data[idx + 2] = shade + 6
      data[idx + 3] = alpha
    }
  }

  ctx.putImageData(imgData, 0, 0)
  return canvas
}

export default function HeroFog() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Full-bleed aspect ratio matching the hero section — no narrow box to clip against
    const W = 720
    const H = 440
    canvas.width = W
    canvas.height = H

    const sprites = [
      createSmokeSprite(11),
      createSmokeSprite(37),
      createSmokeSprite(73),
    ]

    const isMobile = window.innerWidth < 768
    const count = isMobile ? 16 : 28
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Concentrate smoke naturally behind the center/slightly-right portrait
    const originX = isMobile ? W * 0.5 : W * 0.52
    const originY = H * 0.48

    const particles: SmokeParticle[] = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      const spreadX = (Math.cos(angle) * 0.24 + Math.sin(i * 3.1) * 0.10) * W
      const spreadY = (Math.sin(angle) * 0.26 + Math.cos(i * 2.7) * 0.12) * H
      return {
        x: originX + spreadX,
        y: originY + spreadY,
        vx: (i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 3.2),
        vy: -4.5 - (i % 4) * 2.2,
        size: 190 + (i % 6) * 36,
        rotation: (i * 0.9) % (Math.PI * 2),
        vr: (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 4) * 0.02),
        alpha: 0.14 + (i % 5) * 0.03,
        phase: i * 0.85,
        spriteIdx: i % sprites.length,
      }
    })

    let rafId = 0
    let lastTime = performance.now()
    let elapsed = 0

    const drawFrame = (dt: number) => {
      elapsed += dt
      ctx.clearRect(0, 0, W, H)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (dt > 0) {
          p.x += p.vx * dt
          p.y += p.vy * dt
          p.rotation += p.vr * dt

          // Keep particles drifting within a generous central stage so they fade smoothly
          // well before ever reaching the canvas edges (zero clipping / zero creases)
          const minX = originX - W * 0.34
          const maxX = originX + W * 0.34
          const minY = -p.size * 0.35
          const maxY = H + p.size * 0.35
          if (p.x < minX) p.x = maxX
          if (p.x > maxX) p.x = minX
          if (p.y < minY) p.y = maxY
          if (p.y > maxY) p.y = minY
        }

        // Smooth edge attenuation based on horizontal distance from portrait stage
        const distFromStage = Math.abs(p.x - originX) / (W * 0.34)
        const stageFade = Math.max(0, 1 - Math.pow(distFromStage, 2.2))

        const pulse = 0.82 + 0.18 * Math.sin(elapsed * 0.45 + p.phase)
        const scalePulse = 1 + 0.06 * Math.sin(elapsed * 0.32 + p.phase)
        const drawSize = p.size * scalePulse

        ctx.save()
        ctx.globalAlpha = p.alpha * pulse * stageFade
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.drawImage(
          sprites[p.spriteIdx],
          -drawSize / 2,
          -drawSize / 2,
          drawSize,
          drawSize
        )
        ctx.restore()
      }
    }

    drawFrame(0)

    if (prefersReduced) {
      return
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      drawFrame(dt)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          filter: 'blur(4px)',
        }}
      />
    </div>
  )
}
