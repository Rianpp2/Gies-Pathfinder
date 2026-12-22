import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type PillVariant = 'accent' | 'secondary' | 'success' | 'warning' | 'muted' | 'outline'

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: PillVariant
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

const variantStyles: Record<PillVariant, string> = {
  accent: 'bg-accent-soft text-accent',
  secondary: 'bg-secondary-soft text-secondary',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  muted: 'bg-bg-muted text-fg-muted',
  outline: 'bg-transparent border border-border text-fg-muted hover:bg-bg-muted',
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[0.65rem]',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-1.5 text-sm',
}

export const Pill = forwardRef<HTMLSpanElement, PillProps>(
  ({ className, variant = 'accent', size = 'md', icon, iconPosition = 'left', children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'pill inline-flex items-center gap-1.5 font-medium rounded-full uppercase tracking-wide',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
      </span>
    )
  }
)
Pill.displayName = 'Pill'