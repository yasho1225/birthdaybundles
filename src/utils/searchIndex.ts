import {
  ABOUT_VALUES,
  BUNDLE_ITEMS,
  CONTACT_INFO,
  ORIGIN_STORY,
  REQUEST_SERVICES,
  SITE,
  TEAM_MEMBERS,
  VOLUNTEER_FAQ,
  VOLUNTEER_ROLES,
} from '../config/content'

export type SearchResult = {
  title: string
  excerpt: string
  path: string
  category: string
}

export const SEARCH_INDEX: SearchResult[] = [
  { title: 'Home', excerpt: SITE.tagline, path: '/', category: 'Page' },
  {
    title: 'Request a free bundle',
    excerpt: 'Free birthday, holiday, milestone, and just-because bundles for the Atlanta area.',
    path: '/request',
    category: 'Page',
  },
  { title: 'Donate', excerpt: 'Give through GoFundMe. Donations are tax-deductible.', path: '/donate', category: 'Page' },
  { title: 'Volunteer & Bake', excerpt: 'Join our community of volunteers and bakers.', path: '/volunteer', category: 'Page' },
  { title: 'Our Story', excerpt: SITE.missionBlurb, path: '/about', category: 'Page' },
  { title: 'Contact', excerpt: `Email ${CONTACT_INFO.email}, phone ${CONTACT_INFO.phone}, or message us on Instagram.`, path: '/contact', category: 'Page' },
  ...BUNDLE_ITEMS.map((item) => ({
    title: item.label,
    excerpt: item.description,
    path: '/request',
    category: 'Bundle',
  })),
  ...REQUEST_SERVICES.map((service) => ({
    title: service.title,
    excerpt: service.description,
    path: '/request',
    category: 'Services',
  })),
  ...VOLUNTEER_ROLES.map((role) => ({
    title: role.title,
    excerpt: role.description,
    path: '/volunteer',
    category: 'Volunteer',
  })),
  ...VOLUNTEER_FAQ.map((item) => ({
    title: item.question,
    excerpt: item.answer,
    path: '/volunteer',
    category: 'FAQ',
  })),
  ...ABOUT_VALUES.map((value) => ({
    title: value.title,
    excerpt: value.description,
    path: '/about',
    category: 'Values',
  })),
  ...ORIGIN_STORY.map((section) => ({
    title: section.title,
    excerpt: section.body,
    path: '/about',
    category: 'Story',
  })),
  ...TEAM_MEMBERS.map((member) => ({
    title: member.name,
    excerpt: member.role,
    path: '/about',
    category: 'Team',
  })),
]

/** Words in the text that begin with the search term, so "age" finds "ages" but not "message". */
function matchesWord(text: string, term: string): boolean {
  return ` ${text.toLowerCase().replace(/[^\p{L}\p{N}@.-]+/gu, ' ')}`.includes(` ${term}`)
}

export function searchContent(query: string, limit = 8): SearchResult[] {
  const terms = query.toLowerCase().split(/[^\p{L}\p{N}@.-]+/u).filter(Boolean)
  if (!terms.length) return []

  return SEARCH_INDEX.filter((item) => terms.every((term) => matchesWord(`${item.title} ${item.excerpt}`, term)))
    .map((item) => ({ item, score: terms.filter((term) => matchesWord(item.title, term)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item)
}
