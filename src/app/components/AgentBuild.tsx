import { useEffect, useRef, useState } from 'react'

import { cx } from '../lib/cx'
import { useMotion } from '../lib/motion'

/**
 * A small, honest picture of how the site gets built: four agents working at
 * once on a wireframe, each cursor doing a specific job, a verifier that can
 * fail, and a deploy that only happens at the end. Runs one loop at a time,
 * pauses off screen, and renders the finished frame for reduced motion.
 */

type Kind = 'bar' | 'heading' | 'lines' | 'panel' | 'card' | 'footer'

interface Piece {
  id: string
  x: number
  y: number
  w: number
  h: number
  kind: Kind
}

interface Step {
  at: number
  agent: number
  piece: string
  build?: boolean
  log: string
}

const AGENTS = [
  { handle: 'architect', color: '#a78bfa', labelTop: 13 },
  { handle: 'builder', color: '#7dd3fc', labelTop: 27 },
  { handle: 'verifier', color: '#fcd34d', labelTop: 13 },
  { handle: 'shipper', color: '#f9a8d4', labelTop: 13 },
] as const

// Percentages of the stage, so the wireframe holds its shape on any width.
const PIECES: Piece[] = [
  { id: 'nav', x: 6, y: 5.5, w: 88, h: 4, kind: 'bar' },
  { id: 'h1', x: 6, y: 15, w: 40, h: 5.5, kind: 'heading' },
  { id: 'h2', x: 6, y: 22.5, w: 27, h: 5.5, kind: 'heading' },
  { id: 'copy', x: 6, y: 32.5, w: 38, h: 9, kind: 'lines' },
  { id: 'scene', x: 54, y: 14, w: 40, h: 28, kind: 'panel' },
  { id: 'label', x: 6, y: 50, w: 16, h: 2.4, kind: 'bar' },
  { id: 'c1', x: 6, y: 57, w: 27, h: 17, kind: 'card' },
  { id: 'c2', x: 36.5, y: 57, w: 27, h: 17, kind: 'card' },
  { id: 'c3', x: 67, y: 57, w: 27, h: 17, kind: 'card' },
  { id: 'foot', x: 6, y: 81.5, w: 88, h: 9.5, kind: 'footer' },
]

const STEPS: Step[] = [
  { at: 0, agent: 0, piece: 'nav', build: true, log: 'scaffold page — 1180px grid' },
  { at: 700, agent: 1, piece: 'h1', build: true, log: 'write hero · display 96 / 0.98' },
  { at: 1400, agent: 1, piece: 'h2', build: true, log: 'second line — masked reveal' },
  { at: 2100, agent: 0, piece: 'scene', build: true, log: 'reserve stage — 3D canvas, lazy' },
  { at: 2800, agent: 2, piece: 'scene', log: 'contrast 7.0:1 on paper — pass' },
  { at: 3500, agent: 1, piece: 'copy', build: true, log: 'body copy — 62ch measure' },
  { at: 4200, agent: 0, piece: 'label', build: true, log: 'section index — work / 04' },
  { at: 4900, agent: 1, piece: 'c1', build: true, log: 'work row · docker' },
  { at: 5600, agent: 1, piece: 'c2', build: true, log: 'work row · aws' },
  { at: 6300, agent: 1, piece: 'c3', build: true, log: 'work row · jenkins' },
  { at: 7000, agent: 2, piece: 'c2', log: 'inspect links — 4/4 resolve' },
  { at: 7700, agent: 3, piece: 'foot', build: true, log: 'deploy → production' },
  { at: 8400, agent: 2, piece: 'c1', log: 'typecheck + build — 0 errors' },
  { at: 9100, agent: 3, piece: 'nav', log: 'published · live' },
  { at: 9800, agent: 0, piece: 'h1', log: 'human review — ship it' },
]

const STEP_MS = 700
const HOLD_MS = 3000
const CYCLE_MS = STEPS[STEPS.length - 1].at + STEP_MS + HOLD_MS

const START = [
  { x: 16, y: 26 },
  { x: 62, y: 20 },
  { x: 74, y: 66 },
  { x: 34, y: 78 },
]

const byPiece = new Map(PIECES.map((piece) => [piece.id, piece]))
const center = (id: string) => {
  const piece = byPiece.get(id) ?? PIECES[0]
  return { x: piece.x + piece.w / 2, y: piece.y + piece.h / 2 }
}

const SCHEDULE = AGENTS.map((_, agent) => STEPS.filter((step) => step.agent === agent))

const smooth = (t: number) => t * t * (3 - 2 * t)

export function AgentBuild() {
  const { motion: motionOn } = useMotion()
  const reduced = !motionOn
  const [index, setIndex] = useState(0)
  const [active, setActive] = useState(true)
  const stage = useRef<HTMLDivElement>(null)
  const cursors = useRef<Array<HTMLDivElement | null>>([])
  const labels = useRef<Array<HTMLSpanElement | null>>([])
  const flipped = useRef<boolean[]>([false, false, false, false])
  const current = useRef(-1)
  const started = useRef(0)

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new IntersectionObserver((entries) => setActive(entries[0]?.isIntersecting ?? true))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || !active) return
    if (!started.current) started.current = performance.now()

    let frame = 0


    const tick = (now: number) => {
      const elapsed = (now - started.current) % CYCLE_MS

      let stepIndex = 0
      for (let i = 0; i < STEPS.length; i += 1) if (elapsed + 1 >= STEPS[i].at) stepIndex = i
      if (stepIndex !== current.current) {
        current.current = stepIndex
        setIndex(stepIndex)
      }

      SCHEDULE.forEach((entries, agent) => {
        const fired = entries.filter((entry) => entry.at <= elapsed).length
        const from = fired === 0 ? START[agent] : center(entries[fired - 1].piece)
        const next = entries[fired]
        let x = from.x
        let y = from.y

        if (next) {
          const t = Math.min(1, Math.max(0, (elapsed - (next.at - STEP_MS)) / STEP_MS))
          const eased = smooth(t)
          const to = center(next.piece)
          x = from.x + (to.x - from.x) * eased + Math.sin(now * 0.0011 + agent * 1.7) * 0.35
          y = from.y + (to.y - from.y) * eased + Math.cos(now * 0.0014 + agent) * 0.3
        }

        const cursor = cursors.current[agent]
        if (!cursor) return
        cursor.style.left = `${x}%`
        cursor.style.top = `${y}%`

        const flip = x > 62
        if (flipped.current[agent] !== flip) {
          flipped.current[agent] = flip
          const label = labels.current[agent]
          if (label) {
            label.style.left = flip ? 'auto' : '16px'
            label.style.right = flip ? '14px' : 'auto'
          }
        }
      })

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduced])

  const shown = reduced ? STEPS.length - 1 : index
  const built = new Set(STEPS.slice(0, shown + 1).filter((step) => step.build).map((step) => step.piece))
  const aiming = reduced ? undefined : STEPS[shown]?.piece
  const log = STEPS.slice(0, shown + 1).slice(-8)

  return (
    <figure className="overflow-hidden rounded-[22px] border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
        <p className="label">Agent session</p>
        <p className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
          {String(shown + 1).padStart(2, '0')} / {STEPS.length} steps
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.55fr_1fr]">
        <div
          ref={stage}
          className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,var(--stage-1),var(--stage-2)_72%)] sm:aspect-[16/10] lg:aspect-[16/9]"
        >
          <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-40" />

          {PIECES.map((piece) => (
            <Wire key={piece.id} piece={piece} visible={built.has(piece.id)} aiming={aiming === piece.id} />
          ))}

          {AGENTS.map((agent, i) => {
            const parked = reduced ? center(SCHEDULE[i][SCHEDULE[i].length - 1]?.piece ?? 'nav') : START[i]
            return (
              <div
                key={agent.handle}
                ref={(element) => {
                  cursors.current[i] = element
                }}
                className="pointer-events-none absolute z-20"
                style={{ left: `${parked.x}%`, top: `${parked.y}%` }}
              >
                <div className="relative -translate-x-[5px] -translate-y-[5px]">
                  <svg width="16" height="19" viewBox="0 0 16 19" aria-hidden>
                    <path
                      d="M1 1 L1 15 L4.6 11.6 L6.9 17 L9.6 15.7 L7.3 10.4 L12.4 10.4 Z"
                      fill={agent.color}
                      stroke="var(--stage-2)"
                      strokeWidth="1.1"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    ref={(element) => {
                      labels.current[i] = element
                    }}
                    className="absolute hidden whitespace-nowrap rounded-[3px] px-1.5 py-[3px] font-mono text-[9px] font-medium uppercase leading-none tracking-[0.08em] text-[#07070b] sm:block"
                    style={{
                      background: agent.color,
                      top: agent.labelTop,
                      left: reduced && parked.x > 62 ? 'auto' : '16px',
                      right: reduced && parked.x > 62 ? '14px' : 'auto',
                    }}
                  >
                    {agent.handle}
                  </span>
                </div>
              </div>
            )
          })}

        </div>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line px-4 py-2.5 sm:hidden">
          {AGENTS.map((agent) => (
            <li key={agent.handle} className="mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.08em] text-muted">
              <span className="size-1.5 rounded-full" style={{ background: agent.color }} />
              {agent.handle}
            </li>
          ))}
        </ul>

        <div className="flex flex-col border-t border-line lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between border-b border-line bg-tint/[0.015] px-4 py-2.5">
            <p className="label">Session log</p>
            <span className="mono flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.1em] text-faint">
              <span className={cx('size-1.5 rounded-full bg-accent', !reduced && 'animate-pulse')} />
              running
            </span>
          </div>

          <ol className="flex-1 space-y-2 px-4 py-4">
            {log.map((step) => (
              <li key={step.at} className="flex gap-2 text-[10.5px] leading-snug">
                <span className="mono shrink-0 text-faint">{(step.at / 1000).toFixed(1)}s</span>
                <span className="mono shrink-0" style={{ color: AGENTS[step.agent].color }}>
                  {AGENTS[step.agent].handle}
                </span>
                <span className="min-w-0 text-muted">{step.log}</span>
              </li>
            ))}
          </ol>

          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5">
            <span className="mono text-[9.5px] uppercase tracking-[0.1em] text-faint">plan → build → verify</span>
            <span className="mono text-[9.5px] uppercase tracking-[0.1em] text-faint">human review</span>
          </div>
        </div>
      </div>

            <div className="h-px bg-line">
        <div
          className="h-px bg-gradient-to-r from-accent to-accent-2 transition-[width] duration-500 ease-linear"
          style={{ width: `${((shown + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      <figcaption className="sr-only">
        An animation of four agents building a page in parallel: an architect scaffolds the layout, a builder writes
        the hero and the work rows, a verifier checks contrast, links, types and the build, and a shipper deploys to
        production before a human review.
      </figcaption>
    </figure>
  )
}

function Wire({ piece, visible, aiming }: { piece: Piece; visible: boolean; aiming: boolean }) {
  return (
    <div
      aria-hidden
      className={cx(
        'absolute transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        visible ? 'opacity-100' : 'opacity-0',
      )}
      style={{
        left: `${piece.x}%`,
        top: `${piece.y}%`,
        width: `${piece.w}%`,
        height: `${piece.h}%`,
        transform: visible ? 'none' : 'scale(0.97)',
      }}
    >
      {piece.kind === 'bar' && <span className="absolute inset-0 rounded-[1px] bg-fg/55" />}

      {piece.kind === 'heading' && <span className="absolute inset-0 rounded-[1px] bg-fg/80" />}

      {piece.kind === 'lines' && (
        <span className="absolute inset-0 flex flex-col justify-between">
          <span className="block h-[18%] w-full rounded-[1px] bg-fg/15" />
          <span className="block h-[18%] w-[86%] rounded-[1px] bg-fg/15" />
          <span className="block h-[18%] w-[42%] rounded-[1px] bg-fg/15" />
        </span>
      )}

      {piece.kind === 'panel' && (
        <span className="absolute inset-0 block overflow-hidden border border-line-strong bg-panel">
          <span className="bg-dots absolute inset-0 opacity-40" />
          <svg viewBox="0 0 100 62" className="absolute inset-0 size-full" aria-hidden>
            <g stroke="var(--color-line-strong)" strokeWidth="0.7" fill="none">
              <path d="M50 31 L24 16 M50 31 L78 18 M50 31 L30 50 M50 31 L74 48" />
            </g>
            <g fill="var(--color-accent)">
              <circle cx="50" cy="31" r="2.6" />
              <circle cx="24" cy="16" r="1.7" />
              <circle cx="78" cy="18" r="1.7" />
              <circle cx="30" cy="50" r="1.7" />
              <circle cx="74" cy="48" r="1.7" />
            </g>
          </svg>
        </span>
      )}

      {piece.kind === 'card' && (
        <span className="absolute inset-0 block border border-line bg-tint/[0.03] px-[9%] py-[8%]">
          <span className="block h-[9%] w-[52%] rounded-[1px] bg-fg/60" />
          <span className="mt-[7%] block h-[5.5%] w-full rounded-[1px] bg-fg/15" />
          <span className="mt-[5%] block h-[5.5%] w-[74%] rounded-[1px] bg-fg/15" />
          <span className="mt-[9%] flex gap-[5%]">
            <span className="block h-[9px] w-[34%] border border-line-strong" />
            <span className="block h-[9px] w-[26%] border border-line-strong" />
          </span>
        </span>
      )}

      {piece.kind === 'footer' && (
        <span className="absolute inset-0 block border border-line bg-tint/[0.05] px-[6%] py-[4%]">
          <span className="block h-[10%] w-[34%] rounded-[1px] bg-fg/30" />
          <span className="mt-[5%] block h-[7%] w-[18%] rounded-[1px] bg-fg/15" />
        </span>
      )}

      <span
        className={cx(
          'absolute -inset-[3px] border border-dashed transition-opacity duration-200',
          aiming ? 'border-accent/60 opacity-100' : 'border-transparent opacity-0',
        )}
      />
    </div>
  )
}
