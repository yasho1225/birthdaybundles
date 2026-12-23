import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchContent } from '../../utils/searchIndex'

type SearchModalProps = {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const results = searchContent(query)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement as HTMLElement | null
    inputRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      const panel = panelRef.current
      if (!panel) return

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const stops = [inputRef.current, ...panel.querySelectorAll<HTMLElement>('[data-search-result]')]
        const current = stops.indexOf(document.activeElement as HTMLInputElement)
        if (current === -1) return
        event.preventDefault()
        const step = event.key === 'ArrowDown' ? 1 : -1
        stops[(current + step + stops.length) % stops.length]?.focus()
      } else if (event.key === 'Tab') {
        const stops = panel.querySelectorAll<HTMLElement>('input, button')
        const edge = event.shiftKey ? stops[0] : stops[stops.length - 1]
        if (document.activeElement === edge) {
          event.preventDefault()
          ;(event.shiftKey ? stops[stops.length - 1] : stops[0]).focus()
        }
      }
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus({ preventScroll: true })
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) setQuery('')
  }, [isOpen])

  const goTo = (path: string) => {
    navigate(path)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Site search">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        tabIndex={-1}
        onClick={onClose}
        aria-label="Close search"
      />
      <div ref={panelRef} className="birthday-search surface relative w-full max-w-xl overflow-hidden shadow-lift">
        <div className="birthday-search-heading">
          <p>Find your way around</p>
          <span>Stories, ways to help, and answers.</span>
          <button type="button" onClick={onClose} className="birthday-search-close focus-ring" aria-label="Close search">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <form
          className="border-b border-ink/8 p-4 dark:border-white/10"
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            if (results[0]) goTo(results[0].path)
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search the site
          </label>
          <input
            ref={inputRef}
            id="site-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What can we help you find?"
            className="input-field"
            autoComplete="off"
          />
        </form>
        <ul data-lenis-prevent className="max-h-[min(20rem,45svh)] overflow-y-auto overscroll-contain scroll-py-2 p-2">
          {query && results.length === 0 && (
            <li className="px-4 py-6 text-center font-body text-sm text-subtle">
              Nothing found for &ldquo;{query}&rdquo;. Try &ldquo;volunteer&rdquo; or &ldquo;donate&rdquo;, or{' '}
              <button type="button" onClick={() => goTo('/contact')} className="font-bold text-secondary-fg underline underline-offset-4 focus-ring">
                contact us
              </button>
              .
            </li>
          )}
          {results.map((result) => (
            <li key={`${result.path}-${result.title}`}>
              <button
                type="button"
                data-search-result
                onClick={() => goTo(result.path)}
                className="w-full rounded-ui px-4 py-3 text-left transition-colors duration-200 ease-out hover:bg-cream focus-ring dark:hover:bg-white/5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-bold text-ink">
                    {result.title}
                  </span>
                  <span className="shrink-0 bg-secondary/10 px-2 py-0.5 font-body text-xs font-bold text-secondary-fg">
                    {result.category}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 font-body text-xs text-muted">
                  {result.excerpt}
                </p>
              </button>
            </li>
          ))}
          {!query && (
            <li className="px-4 py-6 text-center font-body text-sm text-subtle">
              Type to search site content
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
