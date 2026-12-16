import { Check, Download, Menu, Palette, Pause, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { nav, site } from '../../data/site'
import { cx } from '../lib/cx'
import { useMotion } from '../lib/motion'
import { useTheme, type ThemeId } from '../lib/theme'

/** Motion is never forced on: this switch shows what is running and why. */
function MotionSwitch({ full = false }: { full?: boolean }) {
  const { motion, toggle, systemReduced } = useMotion()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={motion}
      aria-label={motion ? 'Pause animation' : 'Play animation'}
      title={
        motion
          ? 'Animation is on — click to pause'
          : systemReduced
            ? 'Your system asks for reduced motion. Click to animate this site.'
            : 'Animation is paused — click to play'
      }
      className={cx(
        'inline-flex h-9 items-center gap-1.5 rounded-full border text-[11.5px] transition-colors',
        full ? 'mt-3 w-full justify-center' : 'px-3',
        motion
          ? 'border-line text-muted hover:border-line-strong hover:text-fg'
          : 'border-accent/60 text-accent hover:border-accent',
      )}
    >
      {motion ? <Pause className="size-3" /> : <Play className="size-3" />}
      <span className={cx('mono text-[10px] uppercase tracking-[0.1em]', !full && 'hidden lg:inline')}>
        Motion {motion ? 'on' : 'off'}
      </span>
    </button>
  )
}

/** Theme picker: a small menu in the header and a row of chips in the mobile menu. */
function ThemeSwitch({ full = false }: { full?: boolean }) {
  const { theme, setTheme, options } = useTheme()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const current = options.find((option) => option.id === theme) ?? options[0]

  useEffect(() => {
    if (!open) return
    const onDown = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (full) {
    return (
      <div className="mt-5">
        <p className="label">Theme</p>
        <div role="radiogroup" aria-label="Theme" className="mt-3 grid grid-cols-3 gap-2">
          {options.map((option) => {
            const selected = option.id === theme
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTheme(option.id)}
                className={cx(
                  'flex flex-col items-start gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors',
                  selected ? 'border-accent/60 bg-tint/[0.04]' : 'border-line',
                )}
              >
                <span className="flex gap-1">
                  {option.swatch.map((color) => (
                    <span
                      key={color}
                      className="size-2.5 rounded-full border border-tint/20"
                      style={{ background: color }}
                    />
                  ))}
                </span>
                <span className={cx('text-[12px] font-medium', selected ? 'text-fg' : 'text-muted')}>{option.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  const pick = (id: ThemeId) => {
    setTheme(id)
    setOpen(false)
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme: ${current.label}. Change theme`}
        title={`Theme: ${current.label}`}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[11.5px] text-muted transition-colors hover:border-line-strong hover:text-fg"
      >
        <Palette className="size-3.5 text-accent" />
        <span className="mono hidden text-[10px] uppercase tracking-[0.1em] lg:inline">{current.label}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Theme"
          className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-surface/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          {options.map((option) => {
            const selected = option.id === theme
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => pick(option.id)}
                className={cx(
                  'flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors',
                  selected ? 'bg-tint/[0.06]' : 'hover:bg-tint/[0.04]',
                )}
              >
                <span className="flex shrink-0 gap-1">
                  {option.swatch.map((color) => (
                    <span
                      key={color}
                      className="size-3 rounded-full border border-tint/20"
                      style={{ background: color }}
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium text-fg">{option.label}</span>
                  <span className="block truncate text-[10.5px] text-faint">{option.hint}</span>
                </span>
                {selected && <Check className="size-3.5 shrink-0 text-accent" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function Nav() {
  const [compressed, setCompressed] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setCompressed(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-all duration-500',
        compressed || open
          ? 'border-b border-line bg-bg/72 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:h-[70px] sm:px-8">
        <Link to="/" className="group flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="gradient-edge flex size-8 shrink-0 items-center justify-center rounded-[9px]">
            <span className="font-display text-[12px] tracking-[-0.02em] text-fg">RS</span>
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate whitespace-nowrap text-[13.5px] font-medium leading-tight tracking-[-0.01em]">
              {site.name}
            </span>
            <span className="mono hidden text-[9px] uppercase tracking-[0.14em] text-faint sm:block">
              Cloud &amp; DevOps
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
          {nav.slice(0, 5).map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="link-draw text-[13px] text-muted transition-colors hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden sm:block">
            <MotionSwitch />
          </span>
          <span className="hidden sm:block">
            <ThemeSwitch />
          </span>
          <a
            href={site.resume}
            download
            className="hidden h-9 items-center gap-1.5 rounded-full border border-line px-4 text-[12.5px] text-fg transition-colors hover:border-line-strong hover:bg-tint/[0.04] sm:inline-flex"
          >
            <Download className="size-3.5" />
            Résumé
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-fg px-4 text-[12.5px] font-medium text-bg transition-all hover:bg-accent hover:text-on-accent hover:shadow-[0_0_30px_-6px_rgb(var(--glow)/0.9)]"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-fg lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-bg px-5 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col" aria-label="Sections">
            {nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-4 text-[17px] text-fg"
              >
                {item.label}
                <span className="mono text-[10px] text-faint">0{nav.indexOf(item) + 1}</span>
              </Link>
            ))}
          </nav>
          <a
            href={site.resume}
            download
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-line-strong text-[13.5px]"
          >
            <Download className="size-4" />
            Download résumé
          </a>

          <MotionSwitch full />
          <ThemeSwitch full />
        </div>
      )}
    </header>
  )
}
