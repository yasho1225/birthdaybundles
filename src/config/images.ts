/**
 * Central image paths. To add a photo, put it in assets/photos/ and run `npm run images`,
 * then use /images/photos/<name>.webp here.
 */
export const IMAGES = {
  hero: '/images/photos/hero-celebration.webp',
  mission: '/images/photos/gallery-6.webp',
  volunteer: {
    packing: '/images/photos/volunteer-packing.webp',
    baking: '/images/photos/volunteer-baking.webp',
  },
  testimonials: [
    '/images/photos/testimonial-1.webp',
    '/images/photos/testimonial-2.webp',
    '/images/photos/testimonial-3.webp',
  ],
  team: [
    '/images/photos/reyha.webp',
    '/images/photos/saira.webp',
    '/images/photos/aarav.webp',
  ],
  story: '/images/photos/cake-stand.webp',
  press: '/images/photos/kitchen-filming.webp',
  gallery: [
    '/images/photos/cake-boxed.webp',
    '/images/photos/gallery-3.webp',
    '/images/photos/gallery-2.webp',
    '/images/photos/gallery-4.webp',
    '/images/photos/chocolate-cupcakes.webp',
    '/images/photos/gallery-5.webp',
    '/images/photos/gallery-6.webp',
    '/images/photos/gallery-1.webp',
  ],
} as const

export const PLACEHOLDER_IMAGES = {
  hero: '/images/placeholders/mission.svg',
  mission: '/images/placeholders/mission.svg',
  volunteer: {
    packing: '/images/placeholders/volunteer-1.svg',
    baking: '/images/placeholders/volunteer-2.svg',
  },
  testimonials: [
    '/images/placeholders/testimonial-1.svg',
    '/images/placeholders/testimonial-2.svg',
    '/images/placeholders/testimonial-3.svg',
  ],
  team: [
    '/images/placeholders/team-1.svg',
    '/images/placeholders/team-2.svg',
    '/images/placeholders/team-3.svg',
  ],
  gallery: [
    '/images/placeholders/gallery-1.svg',
    '/images/placeholders/gallery-2.svg',
    '/images/placeholders/gallery-3.svg',
    '/images/placeholders/gallery-1.svg',
    '/images/placeholders/gallery-2.svg',
    '/images/placeholders/gallery-3.svg',
    '/images/placeholders/gallery-1.svg',
    '/images/placeholders/gallery-2.svg',
  ],
} as const

/** Pair a real photo path with its SVG fallback for OptimizedImage */
export function imagePair(real: string, fallback: string) {
  return { src: real, fallback }
}
