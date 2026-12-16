import { motion, useInView, useMotionValue, useScroll, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

/** Hairline scroll progress at the very top of the page. */
export function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-accent via-[var(--metal-3)] to-accent-2"
    />
  )
}

/**
 * Heading lines that rise out of a mask, one after another. The wrapper is
 * what gets observed: a line translated out of its overflow-hidden mask has
 * no visible area, so observing the line itself would never fire.
 */
export function Lines({
  lines,
  className,
  delay = 0,
  as: Tag = 'h1',
}: {
  lines: ReactNode[]
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'p' | 'div'
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.05, delay: delay + i * 0.09, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Fade and lift on scroll. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 20,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Numbered section heading with a lit rule and a masked title. */
export function SectionHead({
  index,
  title,
  aside,
  className,
}: {
  index: string
  title: string
  aside?: string
  className?: string
}) {
  // The wrapper is what gets observed: the title is translated out of an
  // overflow-hidden mask, so it has no visible area of its own to intersect.
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  return (
    <div ref={ref} className={cx('relative', className)}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease }}
        className="h-px origin-left bg-gradient-to-r from-accent/70 via-line-strong to-transparent"
      />
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <div className="flex items-baseline gap-4">
          <span className="mono text-[10.5px] tracking-[0.14em] text-accent">{index}</span>
          <h2 className="font-display overflow-hidden text-[clamp(30px,4.2vw,50px)]">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={inView ? { y: 0 } : { y: '105%' }}
              transition={{ duration: 0.95, delay: 0.1, ease }}
            >
              {title}
            </motion.span>
          </h2>
        </div>
        {aside && <p className="mono hidden shrink-0 text-[10.5px] uppercase tracking-[0.12em] text-faint sm:block">{aside}</p>}
      </div>
    </div>
  )
}

/** A quiet chip for technologies. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="mono inline-flex items-center rounded-full border border-line bg-tint/[0.025] px-2.5 py-1 text-[10.5px] leading-none text-muted">
      {children}
    </span>
  )
}

/**
 * Pointer-driven 3D tilt. Used on project cards so they respond physically to
 * the cursor without moving the text out of place.
 */
export function Tilt({
  children,
  className,
  max = 3,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useSpring(useMotionValue(0), { stiffness: 190, damping: 22, mass: 0.5 })
  const ry = useSpring(useMotionValue(0), { stiffness: 190, damping: 22, mass: 0.5 })

  return (
    <div className={cx('[perspective:1100px]', className)}>
      <motion.div
        ref={ref}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        onMouseMove={(event) => {
          const rect = ref.current?.getBoundingClientRect()
          if (!rect) return
          const nx = (event.clientX - rect.left) / rect.width - 0.5
          const ny = (event.clientY - rect.top) / rect.height - 0.5
          ry.set(nx * max * 2)
          rx.set(-ny * max * 2)
        }}
        onMouseLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

const RAIL = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'skills', index: '02', label: 'Skills' },
  { id: 'work', index: '03', label: 'Work' },
  { id: 'process', index: '04', label: 'Process' },
  { id: 'education', index: '05', label: 'Education' },
  { id: 'contact', index: '06', label: 'Contact' },
]

/** Fixed section index on wide screens, tracking the section in view. */
export function SectionRail() {
  const [active, setActive] = useState('about')

  useEffect(() => {
    const elements = RAIL.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
    if (!elements.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Section index" className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-start gap-2.5">
        {RAIL.map((item) => {
          const isActive = active === item.id
          return (
            <li key={item.id}>
              <a href={`#${item.id}`} className="group flex items-center gap-3 py-0.5" aria-current={isActive ? 'true' : undefined}>
                <span
                  className={cx(
                    'h-px transition-all duration-500',
                    isActive ? 'w-8 bg-accent shadow-[0_0_10px_rgb(var(--glow)/0.9)]' : 'w-3.5 bg-line-strong group-hover:w-6 group-hover:bg-fg/50',
                  )}
                />
                <span
                  className={cx(
                    'mono text-[9.5px] uppercase tracking-[0.16em] transition-all duration-300',
                    isActive ? 'text-accent opacity-100' : 'text-faint opacity-0 group-hover:opacity-100',
                  )}
                >
                  {item.index}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
