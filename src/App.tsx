import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { Route, Routes, useLocation } from 'react-router-dom'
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

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

/** The router is supplied by main.tsx in the browser and entry-server.tsx at build time. */
export default function App() {
  usePageSeo()

  return (
    <ThemeProvider>
      <ScrollToTop />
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
