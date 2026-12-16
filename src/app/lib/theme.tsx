import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/**
 * Site themes. Dark (AMOLED black) is the default. The theme switch in the
 * header sets data-theme on <html>, and the CSS tokens follow that attribute.
 * The choice is saved so it survives a reload.
 */

export interface ThemeOption {
  id: ThemeId
  label: string
  hint: string
  /** Page background, used for the browser theme-color meta tag. */
  bg: string
  /** Three dots shown in the theme menu. */
  swatch: readonly [string, string, string]
  /** Accent colours for the WebGL sculpture. */
  accent: string
  accent2: string
  glow: string
}

export type ThemeId = 'dark' | 'light' | 'ocean'

export const THEMES: readonly ThemeOption[] = [
  {
    id: 'dark',
    label: 'AMOLED',
    hint: 'Pure black, violet glow',
    bg: '#000000',
    swatch: ['#000000', '#8b5cf6', '#38bdf8'],
    accent: '#8b5cf6',
    accent2: '#38bdf8',
    glow: '#a78bfa',
  },
  {
    id: 'light',
    label: 'Light',
    hint: 'Silver paper, violet ink',
    bg: '#f3f3f7',
    swatch: ['#f3f3f7', '#6d28d9', '#0284c7'],
    accent: '#6d28d9',
    accent2: '#0284c7',
    glow: '#7c3aed',
  },
  {
    id: 'ocean',
    label: 'Ocean',
    hint: 'Deep navy, cyan light',
    bg: '#020814',
    swatch: ['#020814', '#22d3ee', '#60a5fa'],
    accent: '#22d3ee',
    accent2: '#60a5fa',
    glow: '#67e8f9',
  },
]

const STORAGE_KEY = 'rs:theme'
const DEFAULT_THEME: ThemeId = 'dark'

function isTheme(value: string | null): value is ThemeId {
  return value === 'dark' || value === 'light' || value === 'ocean'
}

function readTheme(): ThemeId {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isTheme(stored)) return stored
  } catch {
    /* private mode: fall back to the default */
  }
  return DEFAULT_THEME
}

interface ThemeState {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  options: readonly ThemeOption[]
}

const ThemeContext = createContext<ThemeState>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  options: THEMES,
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => (typeof window === 'undefined' ? DEFAULT_THEME : readTheme()))

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    const option = THEMES.find((item) => item.id === theme) ?? THEMES[0]
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', option.bg)
  }, [theme])

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* the switch still works for this session */
    }
  }, [])

  const value = useMemo(() => ({ theme, setTheme, options: THEMES }), [theme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
