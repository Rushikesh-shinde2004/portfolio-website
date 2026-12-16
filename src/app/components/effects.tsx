import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import { useMotion } from '../lib/motion'

const EASE = [0.22, 1, 0.36, 1] as const

/** Short, honest entrance: it finishes as soon as the app is interactive. */
export function Intro() {
  const { motion: motionOn } = useMotion()
  const [open, setOpen] = useState(motionOn)

  useEffect(() => {
    if (!open) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const timer = window.setTimeout(() => setOpen(false), 1400)
    return () => {
      window.clearTimeout(timer)
      document.documentElement.style.overflow = previous
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE } }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bloom opacity-60 blur-[90px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative flex flex-col items-center"
          >
            <span className="gradient-edge flex size-14 items-center justify-center rounded-2xl">
              <span className="font-display text-[20px] tracking-[-0.02em] text-fg">RS</span>
            </span>
            <p className="mt-6 text-[15px] font-medium tracking-[-0.01em]">{RushikeshName()}</p>
            <div className="mt-5 h-px w-40 overflow-hidden bg-line">
              <motion.div
                className="h-px w-full origin-left bg-gradient-to-r from-accent to-accent-2"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
            <p className="label mt-5">Cloud &amp; DevOps · 2026</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function RushikeshName() {
  return <span className="text-metal">Rushikesh Shinde</span>
}

/**
 * A violet bloom that follows the pointer. Desktop pointers only, and never
 * when the visitor has asked for reduced motion.
 */
export function CursorGlow() {
  const { motion: motionOn } = useMotion()
  const reduced = !motionOn
  const [fine, setFine] = useState(false)
  const x = useSpring(useMotionValue(-600), { stiffness: 220, damping: 30, mass: 0.35 })
  const y = useSpring(useMotionValue(-600), { stiffness: 220, damping: 30, mass: 0.35 })

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)')
    const sync = () => setFine(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!fine || reduced) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine, reduced, x, y])

  if (!fine || reduced) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden mix-blend-screen lg:block"
      style={{ x, y }}
    >
      <div className="size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.16),rgb(var(--glow2)/0.06)_42%,transparent_68%)]" />
    </motion.div>
  )
}

type Mote = { x: number; y: number; size: number; speed: number; drift: number; alpha: number; hue: number }

/** Slow dust in the hero. Cheap: one canvas, a pre-rendered sprite, paused off screen. */
export function ParticleField({ className, count = 54 }: { className?: string; count?: number }) {
  const { motion: motionOn } = useMotion()
  const reduced = !motionOn
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let width = 0
    let height = 0
    let motes: Mote[] = []
    let frame = 0
    let visible = true

    const sprite = document.createElement('canvas')
    sprite.width = 32
    sprite.height = 32
    const spriteCtx = sprite.getContext('2d')
    if (spriteCtx) {
      const gradient = spriteCtx.createRadialGradient(16, 16, 0, 16, 16, 16)
      gradient.addColorStop(0, 'rgba(255,255,255,1)')
      gradient.addColorStop(0.35, 'rgba(255,255,255,0.55)')
      gradient.addColorStop(1, 'rgba(255,255,255,0)')
      spriteCtx.fillStyle = gradient
      spriteCtx.fillRect(0, 0, 32, 32)
    }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const total = Math.round(count * Math.min(1.35, Math.max(0.55, width / 900)))
      motes = Array.from({ length: total }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.6 + Math.random() * 4.4,
        speed: 0.16 + Math.random() * 0.46,
        drift: (Math.random() - 0.5) * 0.22,
        alpha: 0.1 + Math.random() * 0.45,
        hue: Math.random() > 0.55 ? 258 : 199,
      }))
    }

    const paint = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      for (const mote of motes) {
        ctx.globalAlpha = mote.alpha
        ctx.drawImage(sprite, mote.x - mote.size / 2, mote.y - mote.size / 2, mote.size, mote.size)
        if (!reduced) {
          mote.y -= mote.speed
          mote.x += mote.drift
          if (mote.y < -6) {
            mote.y = height + 6
            mote.x = Math.random() * width
          }
          if (mote.x < -6) mote.x = width + 6
          if (mote.x > width + 6) mote.x = -6
        }
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    const loop = () => {
      paint()
      frame = requestAnimationFrame(loop)
    }

    build()
    paint()

    if (!reduced) {
      const observer = new IntersectionObserver(
        (entries) => {
          const next = entries[0]?.isIntersecting ?? true
          if (next && !visible) {
            visible = true
            frame = requestAnimationFrame(loop)
          } else if (!next && visible) {
            visible = false
            cancelAnimationFrame(frame)
          }
        },
        { rootMargin: '120px' },
      )
      observer.observe(canvas)
      const resize = () => {
        build()
        paint()
      }
      window.addEventListener('resize', resize)
      frame = requestAnimationFrame(loop)
      return () => {
        observer.disconnect()
        window.removeEventListener('resize', resize)
        cancelAnimationFrame(frame)
      }
    }

    return () => cancelAnimationFrame(frame)
  }, [count, reduced])

  return <canvas ref={canvasRef} aria-hidden className={cx('pointer-events-none', className)} />
}

/** Pulls a CTA a few pixels toward the cursor. */
export function Magnetic({
  children,
  className,
  strength = 12,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const { motion: motionOn } = useMotion()
  const reduced = !motionOn
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 18, mass: 0.4 })

  if (reduced) return <span className={cx('inline-flex', className)}>{children}</span>

  return (
    <motion.span
      className={cx('inline-flex', className)}
      style={{ x, y }}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2)
        y.set(((event.clientY - rect.top) / rect.height - 0.5) * strength * 2)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}

/** Page-wide ambience: two distant light sources and a faint grid. */
export function Ambience() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute -top-[26rem] left-[8%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.18),transparent_66%)] blur-[40px]" />
      <div className="absolute -top-[14rem] right-[-10rem] size-[38rem] rounded-full bg-[radial-gradient(circle,rgb(var(--glow2)/0.12),transparent_68%)] blur-[40px]" />
      <div className="absolute inset-0 bg-grid opacity-[0.55]" />
      <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-bg to-transparent" />
    </div>
  )
}
