import { useEffect, useState } from 'react'
import { useBackToTopBottomOffset } from '../../hooks/useCookieConsent'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const SCROLL_THRESHOLD = 400

export function BackToTopButton() {
  const [visible, setVisible] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()
  const bottomOffset = useBackToTopBottomOffset()

  useEffect(() => {
    // Shown while scrolling up, so it never sits on top of content being read.
    let last = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      if (current <= SCROLL_THRESHOLD) setVisible(false)
      else if (Math.abs(current - last) > 4) setVisible(current < last)
      last = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`site-back-to-top fixed right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-secondary text-white shadow-lg transition-[bottom,transform] duration-200 hover:-translate-y-0.5 hover:bg-secondary/90 focus-ring no-print md:right-8 ${bottomOffset}`}
      aria-label="Back to top"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  )
}
