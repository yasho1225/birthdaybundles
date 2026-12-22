import { LINKS } from './links'
import { IMAGES, PLACEHOLDER_IMAGES, imagePair } from './images'

export const SITE = {
  name: 'Birthday Bundles',
  tagline: 'Every child deserves to be celebrated.',
  heroSubtitle:
    'Free homemade birthday cakes, gifts, and handwritten cards for kids and young adults in Atlanta-area shelters.',
  mission: 'No child’s birthday should go unnoticed.',
  missionShort: 'no child’s birthday should go unnoticed.',
  missionDetail:
    'Birthday Bundles makes sure children and young adults staying in Atlanta-area shelters are celebrated. Volunteers bake a homemade cake or cupcakes, add a small gift and a handwritten card, and deliver it all for free.',
  missionBlurb:
    'Birthday Bundles is an official 501(c)(3) student-led nonprofit based in Alpharetta, GA.',
  trustCopy:
    'Free birthday, holiday, milestone, and just-because deliveries for children in the Atlanta area.',
} as const

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Request a bundle', path: '/request' },
  { label: 'Our Story', path: '/about' },
  { label: 'Donate', path: '/donate' },
  { label: 'Volunteer', path: '/volunteer' },
  { label: 'Contact', path: '/contact' },
] as const

export const HOW_IT_WORKS = [
  {
    title: 'Tell us about the child',
    description: 'Fill in the request form: who it’s for, what you’re celebrating, and anything that would make it feel like theirs.',
  },
  {
    title: 'We bake and pack',
    description: 'Volunteers put the bundle together around the birthday, holiday or milestone you told us about.',
  },
  {
    title: 'We arrange the delivery',
    description: 'We deliver around the Atlanta area. If you’re asking for a shelter or a larger group, we’ll plan it with you directly.',
  },
] as const

/** Organization news from Birthday Bundles' original public site. Newest first. */
export const UPDATES = [
  'We delivered celebration supplies to Covenant House Georgia for the young people they serve.',
  'A donation from KitchenAid is helping us bake more.',
  'We’re officially a 501(c)(3), which makes donations tax-deductible.',
] as const

export const PRESS = [
  {
    outlet: 'CBS News Atlanta',
    title: 'Alpharetta teen turns love of baking into birthday celebrations for families in need',
    href: LINKS.cbsArticle,
  },
  {
    outlet: 'SaportaReport',
    title: 'Georgia’s children are going hungry, and cake can’t fix it',
    href: LINKS.saportaArticle,
  },
] as const

export const VOLUNTEER_ROLES = [
  {
    title: 'Pack and deliver',
    description:
      'Put the boxes together, help with deliveries, and lend a hand around the community.',
  },
  {
    title: 'Bake',
    description:
      'Make a cake, cupcakes or treats for an upcoming birthday. You’ll need a kitchen you can use.',
  },
] as const

export const VOLUNTEER_FAQ = [
  {
    question: 'Who can volunteer?',
    answer:
      'Anyone aged 14 or older. Tell us on the form how you’d like to help.',
  },
  {
    question: 'Do volunteer bakers need kitchen access?',
    answer:
      'To bake, yes. The form asks you to confirm it. You don’t need one to pack boxes or deliver.',
  },
  {
    question: 'What can I help with?',
    answer:
      'Baking cakes, cupcakes and treats, putting boxes together, or helping with deliveries.',
  },
  {
    question: 'How do I share my availability?',
    answer:
      'The form asks which neighborhood you’re in and how many deliveries or celebrations you can take on each month.',
  },
] as const

export const REQUEST_SERVICES = [
  {
    title: 'Birthday bundles',
    description: 'A birthday box made for one child living in a shelter.',
  },
  {
    title: 'Special occasions',
    description: 'For milestones, from a good report card to a first job.',
  },
  {
    title: 'Holiday bundles',
    description: 'Treats and cards for holidays.',
  },
  {
    title: 'Just because',
    description: 'No occasion. Sometimes a kid just needs a good day.',
  },
] as const

export const REQUEST_GUIDANCE = {
  availability: 'All Birthday Bundles services are free and available in the Atlanta area.',
  timing: 'Ask at least one week before the day you need it.',
  bulk: 'For orders for more than three recipients and shelter bulk orders, email info@birthdaybundles.org.',
  signIn: 'You’ll need to sign in with a Google account to send the form.',
} as const

export const TEAM_MEMBERS = [
  {
    name: 'Reyha Raghavaraju',
    role: 'Founder & Executive Director',
    bio: '',
    ...imagePair(IMAGES.team[0], PLACEHOLDER_IMAGES.team[0]),
  },
  {
    name: 'Saira Sharma',
    role: 'Content Manager',
    bio: '',
    ...imagePair(IMAGES.team[1], PLACEHOLDER_IMAGES.team[1]),
  },
  {
    name: 'Aarav Gautam',
    role: 'Content Strategist',
    bio: '',
    ...imagePair(IMAGES.team[2], PLACEHOLDER_IMAGES.team[2]),
  },
] as const

/** Same order as IMAGES.gallery in images.ts. */
const GALLERY_TEXT = [
  { caption: 'Red velvet, ready to go', alt: 'A homemade cake with cream frosting and red velvet crumbs in an open bakery box' },
  { caption: 'Frosting the cupcakes', alt: 'Pale green frosting being piped onto a tray of chocolate cupcakes' },
  { caption: 'Writing cards by hand', alt: 'A volunteer writing a card at a table beside a crate of boxed treats' },
  { caption: 'Boxed and ready to go', alt: 'White treat boxes with floral cards packed in a green crate for delivery' },
  { caption: 'An Easter bundle in progress', alt: 'Frosted cupcakes, treat boxes, and “Happy Easter” cards laid out on a table' },
  { caption: 'Cookies in the oven', alt: 'Two trays of cookies baking in a home oven' },
  { caption: 'Cards, freshly printed', alt: 'A hand holding a floral “Happy Easter” card outside a FedEx Office store' },
] as const

export const GALLERY_IMAGES = IMAGES.gallery.map((src, i) => ({
  ...imagePair(src, PLACEHOLDER_IMAGES.gallery[i]),
  ...GALLERY_TEXT[i],
}))

export const CONTACT_INFO = {
  email: 'info@birthdaybundles.org',
  volunteerEmail: 'volunteer@birthdaybundles.org',
  sponsorEmail: 'birthdaybundlesalpharetta@gmail.com',
  phone: '470-840-5456',
  location: 'Based in Alpharetta, GA',
  address: 'Based in Alpharetta, GA',
  charityId: '41-4325837',
} as const

/** Founding details and reach as reported by CBS News Atlanta in August 2026. Update the number as it grows. */
export const FOUNDER_STORY = {
  heading: 'It started with a student who loved to bake.',
  summary:
    'Reyha Raghavaraju, a high school student in Alpharetta, founded Birthday Bundles after an experience volunteering at a food distribution, turning a love of baking into birthday celebrations for families in need.',
  reach: 'So far, we have reached more than 136 families across metro Atlanta.',
} as const

export const ORIGIN_STORY = [
  {
    title: 'How it started',
    body: FOUNDER_STORY.summary,
  },
  {
    title: 'Why birthdays',
    body: 'When a family is staying in a shelter, a birthday can easily go unnoticed. We believe every child deserves to be celebrated, wherever they are living.',
  },
  {
    title: 'What we do',
    body: 'Volunteers bake a homemade cake or cupcakes, add a small gift and a handwritten card, and deliver the bundle for free. We celebrate holidays and milestones too.',
  },
  {
    title: 'Where we are now',
    body: 'Birthday Bundles is an official 501(c)(3) nonprofit, led by students in Alpharetta, GA. We have reached more than 136 families across metro Atlanta.',
  },
] as const
