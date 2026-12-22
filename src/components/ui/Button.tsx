import { type ComponentPropsWithoutRef, type ElementType } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'white' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps<T extends ElementType = 'button'> = {
  as?: T
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: React.ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white btn-shadow hover:bg-[#c02a5f]',
  secondary:
    'bg-[var(--color-secondary-surface)] text-white btn-shadow hover:bg-[#126c93]',
  accent:
    'bg-accent text-[#302018] btn-shadow hover:bg-[#f2b03a]',
  ghost:
    'bg-transparent text-secondary-fg hover:bg-secondary/8',
  white:
    'bg-white text-[#b0265a] btn-shadow hover:bg-[#fff6ec]',
  outline:
    'border-2 border-ink/15 bg-transparent text-ink hover:border-secondary hover:text-secondary-fg dark:border-white/20',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 py-2 text-sm whitespace-nowrap',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3.5 text-lg',
}

export function Button<T extends ElementType = 'button'>({
  as,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps<T>) {
  const Component = as ?? 'button'
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-ui font-heading font-semibold transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out motion-safe:active:translate-y-px motion-safe:active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <Component
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
