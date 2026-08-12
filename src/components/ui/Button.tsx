import { type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  disabled?: boolean
  showArrow?: boolean
  ariaLabel?: string
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-teal-600 text-white shadow-lg shadow-teal-600/25 hover:bg-teal-500 hover:shadow-teal-500/30 hover:-translate-y-0.5',
  secondary:
    'bg-medical-500 text-white shadow-lg shadow-medical-500/20 hover:bg-medical-400 hover:-translate-y-0.5',
  outline:
    'border border-white/30 bg-white/5 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/10 hover:-translate-y-0.5',
  ghost:
    'border border-navy-900/15 bg-white text-navy-900 hover:border-teal-600/40 hover:bg-surface-50 hover:-translate-y-0.5',
  light:
    'bg-white text-navy-900 shadow-lg shadow-navy-900/10 hover:bg-surface-50 hover:-translate-y-0.5',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
}

export function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  showArrow = false,
  ariaLabel,
}: ButtonProps) {
  const classes = [
    'group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  ].join(' ')

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  )
}
