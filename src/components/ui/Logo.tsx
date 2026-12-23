import { Link } from 'react-router-dom'

type LogoProps = {
  variant?: 'compact' | 'full'
  theme?: 'light' | 'dark'
  className?: string
}

/** The gift-box mark from assets/branding/Bday_Logo.png, with the name set beside it. */
export function Logo({ variant = 'full', theme = 'light', className = '' }: LogoProps) {
  const markSize = variant === 'compact' ? 'h-11' : 'h-14'
  const [first, second] = theme === 'dark' ? ['text-[#f58bb0]', 'text-[#7cc6e6]'] : ['text-primary-fg', 'text-secondary-fg']

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus-ring ${className}`}
      aria-label="Birthday Bundles home"
    >
      <img
        src="/images/logo-mark.webp"
        alt=""
        width={176}
        height={171}
        className={`${markSize} w-auto shrink-0 transition-transform duration-300 ease-out group-hover:scale-105`}
      />
      <span className="whitespace-nowrap font-display text-lg leading-tight tracking-wide sm:text-xl">
        <span className={first}>Birthday</span> <span className={second}>Bundles</span>
      </span>
    </Link>
  )
}
