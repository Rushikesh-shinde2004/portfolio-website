import { useReducedMotion } from 'motion/react'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/**
 * One source of truth for motion.
 *
 * The visitor's system preference decides by default, but the switch in the
 * header can override it in either direction and the choice is remembered.
 * Without that switch, anyone whose OS reports "reduce motion" gets a page
 * that looks like a set of still images, with no way to see the animation.
 */

type Choice = 'system' | 'on' | 'off'

const STORAGE_KEY = 'rs:motion'

interface MotionState {
  motion: boolean
  choice: Choice
  systemReduced: boolean
  toggle: () => void
}

const MotionContext = createContext<MotionState>({
  motion: true,
  choice: 'system',
  systemReduced: false,
  toggle: () => {},
})

function readChoice(): Choice {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'on' || stored === 'off') return stored
  } catch {
    /* private mode: fall back to the system preference */
  }
  return 'system'
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const systemReduced = useReducedMotion() ?? false
  const [choice, setChoice] = useState<Choice>(() => (typeof window === 'undefined' ? 'system' : readChoice()))

  const motion = choice === 'system' ? !systemReduced : choice === 'on'

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
  }, [motion])

  const toggle = useCallback(() => {
    setChoice((current) => {
      const next: Choice = (current === 'system' ? !systemReduced : current === 'on') ? 'off' : 'on'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* the switch still works for this session */
      }
      return next
    })
  }, [systemReduced])

  const value = useMemo(() => ({ motion, choice, systemReduced, toggle }), [motion, choice, systemReduced, toggle])

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}

export function useMotion() {
  return useContext(MotionContext)
}
