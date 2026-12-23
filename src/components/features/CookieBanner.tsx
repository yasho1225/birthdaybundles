import { useEffect, useState } from 'react'
import { setCookieConsent } from '../../hooks/useCookieConsent'
import { Button } from '../ui/Button'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('bb-cookie-consent')
    if (consent) return
    const show = () => setVisible(true)
    // On phones, wait for the first scroll so the notice doesn't cover the main button.
    if (window.matchMedia('(min-width: 640px)').matches) {
      show()
      return
    }
    window.addEventListener('scroll', show, { once: true, passive: true })
    return () => window.removeEventListener('scroll', show)
  }, [])

  const dismiss = () => {
    setCookieConsent()
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed bottom-3 left-3 right-3 z-40 flex items-center gap-3 rounded-ui border border-ink/10 bg-surface p-3 pl-4 shadow-lift no-print sm:right-auto sm:max-w-md"
    >
      <p className="font-body text-sm leading-snug text-muted">
        We remember your preferences on this device. No tracking cookies.
      </p>
      <Button type="button" onClick={dismiss} size="sm" variant="secondary" className="shrink-0">
        Got it
      </Button>
    </div>
  )
}
