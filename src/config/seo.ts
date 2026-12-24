import { SITE } from './content'

export const SITE_URL = 'https://birthdaybundles.org'

export type PageSeo = { path: string; title: string; description: string }

const DESCRIPTION =
  'Youth-led 501(c)(3) delivering free homemade birthday cakes, gifts, and handwritten cards to kids and young adults experiencing homelessness, through Atlanta-area shelters.'

/** Every page listed here is prerendered at build time. Keep public/sitemap.xml in step. */
export const PAGES: PageSeo[] = [
  {
    path: '/',
    title: `${SITE.name} — Every Kid Deserves a Birthday to Remember`,
    description: DESCRIPTION,
  },
  {
    path: '/about',
    title: `Our Story — ${SITE.name}`,
    description:
      'Meet the student-led team behind Birthday Bundles, a 501(c)(3) nonprofit based in Alpharetta, GA, bringing birthday celebrations to children in Atlanta-area shelters.',
  },
  {
    path: '/donate',
    title: `Donate — ${SITE.name}`,
    description:
      'Help fund homemade birthday cakes, gifts, and celebration supplies for kids in Atlanta-area shelters. Birthday Bundles is a 501(c)(3); donations are tax-deductible.',
  },
  {
    path: '/volunteer',
    title: `Volunteer & Bake — ${SITE.name}`,
    description:
      'Bake birthday cakes and treats, help with deliveries, write cards, or assemble bundles for kids in Atlanta-area shelters. You don’t need to bake to help. Volunteers ages 14 and up are welcome.',
  },
  {
    path: '/contact',
    title: `Contact — ${SITE.name}`,
    description:
      'Get in touch with Birthday Bundles about shelter partnerships, group requests, volunteering, sponsorships, or general questions in the Atlanta area.',
  },
  {
    path: '/request',
    title: `Request a Free Bundle — ${SITE.name}`,
    description:
      'Request a free birthday, holiday, milestone, or just-because bundle for a child in the Atlanta area. Please send requests at least one week ahead.',
  },
]

export const NOT_FOUND_SEO = {
  title: `Page not found — ${SITE.name}`,
  description: DESCRIPTION,
}

export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/'
}

export function findPage(pathname: string): PageSeo | undefined {
  const path = normalizePath(pathname)
  return PAGES.find((page) => page.path === path)
}
