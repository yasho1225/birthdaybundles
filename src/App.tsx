import { useLayoutEffect, useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { Layout } from './components/layout/Layout'
import { usePageSeo } from './hooks/usePageSeo'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Donate } from './pages/Donate'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Request } from './pages/Request'
import { Volunteer } from './pages/Volunteer'

const SCROLL_STORE = 'bb-scroll-positions'

function readPositions(): Map<string, number> {
  try {
    return new Map(JSON.parse(sessionStorage.getItem(SCROLL_STORE) ?? '[]'))
  } catch {
    return new Map()
  }
}

/** New pages open at the top; Back, Forward and Reload return to where the visitor was. */
function ScrollManager() {
  const { key, pathname } = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef<Map<string, number> | null>(null)
  const previousPath = useRef<string | null>(null)
  const entry = `${key}:${pathname}`

  useLayoutEffect(() => {
    // The browser restores too early, before pinned scenes have added their height.
    window.history.scrollRestoration = 'manual'
    const store = () => {
      try {
        sessionStorage.setItem(SCROLL_STORE, JSON.stringify([...(positions.current ?? [])].slice(-50)))
      } catch {
        // Storage can be unavailable in private windows; the page then opens at the top.
      }
    }
    window.addEventListener('pagehide', store)
    return () => window.removeEventListener('pagehide', store)
  }, [])

  useLayoutEffect(() => {
    const saved = (positions.current ??= readPositions())
    const firstLoad = previousPath.current === null
    const changedPage = previousPath.current !== pathname
    previousPath.current = pathname
    let cancelled = false

    if (changedPage) {
      const [load] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
      const returning = firstLoad ? load?.type === 'reload' || load?.type === 'back_forward' : navigationType === 'POP'
      const target = returning ? (saved.get(entry) ?? 0) : 0
      const restore = () => {
        if (!cancelled) window.scrollTo({ top: target, behavior: 'instant' })
      }
      if (!firstLoad) restore()
      // Fonts and pinned scenes change the page height, so set the position once they have settled.
      if (target) {
        document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(restore)))
      }
    }

    const remember = () => saved.set(entry, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => {
      cancelled = true
      window.removeEventListener('scroll', remember)
    }
  }, [entry, pathname, navigationType])

  return null
}

/** The router is supplied by main.tsx in the browser and entry-server.tsx at build time. */
export default function App() {
  usePageSeo()

  return (
    <ThemeProvider>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="request" element={<Request />} />
          <Route path="donate" element={<Donate />} />
          <Route path="volunteer" element={<Volunteer />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Analytics />
    </ThemeProvider>
  )
}
