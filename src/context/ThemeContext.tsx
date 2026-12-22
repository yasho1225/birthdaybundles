import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react'

type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

const STORAGE_KEY = 'bb-theme'

const ThemeContext = createContext<ThemeContextValue | null>(null)

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  listeners.add(listener)
  media.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', listener)
  }
}

/** The visitor's own choice wins; otherwise follow their system setting. */
function getTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Pages are prerendered in the light theme, so hydration has to start from it too.
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => 'light')

  useEffect(() => {
    // Read the real theme: during hydration `theme` is briefly the prerendered one.
    const current = getTheme()
    document.documentElement.classList.toggle('dark', current === 'dark')
    document.documentElement.style.colorScheme = current
  }, [theme])

  const setTheme = useCallback((next: Theme) => {
    localStorage.setItem(STORAGE_KEY, next)
    listeners.forEach((listener) => listener())
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark')
  }, [setTheme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
