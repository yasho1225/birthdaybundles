import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { NOT_FOUND_SEO, SITE_URL, findPage } from '../config/seo'

/** Keeps the title, description and canonical link right as visitors move between pages. */
export function usePageSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = findPage(pathname)
    const { title, description } = page ?? NOT_FOUND_SEO
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!page) {
      canonical?.remove()
      return
    }
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = `${SITE_URL}${page.path}`
  }, [pathname])
}
