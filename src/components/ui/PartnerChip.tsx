import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface PartnerChipProps extends HTMLAttributes<HTMLElement> {
  icon?: React.ReactNode
  variant?: 'default' | 'accent' | 'secondary' | 'success' | 'warning'
  clickable?: boolean
  onClick?: () => void
}

export function PartnerChip({ className, icon, variant = 'default', clickable = false, onClick, children, ...props }: PartnerChipProps) {
  const variantStyles = {
    default: 'bg-bg-elevated border-border text-fg hover:border-accent hover:text-accent hover:shadow-sm',
    accent: 'bg-accent-soft border-accent text-accent',
    secondary: 'bg-secondary-soft border-secondary text-secondary',
    success: 'bg-success-soft border-success text-success',
    warning: 'bg-warning-soft border-warning text-warning',
  }

  const Component = clickable ? 'button' : 'span'

  return (
    <Component
      className={cn(
        'partner-chip inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border transition-all duration-150',
        variantStyles[variant],
        clickable && 'cursor-pointer focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2',
        className
      )}
      onClick={onClick}
      {...(!clickable ? props : {})}
    >
      {icon && <span style={{ color: 'var(--fg-subtle)' }}>{icon}</span>}
      {children}
    </Component>
  )
}

export interface PartnerChipListProps extends HTMLAttributes<HTMLDivElement> {
  chips: Array<{
    label: string
    icon?: React.ReactNode
    variant?: 'default' | 'accent' | 'secondary' | 'success' | 'warning'
    clickable?: boolean
    onClick?: () => void
  }>
}

export function PartnerChipList({ className, chips, ...props }: PartnerChipListProps) {
  return (
    <div className={cn('partner-list flex flex-wrap gap-2 mt-4', className)} {...props}>
      {chips.map((chip, index) => (
        <PartnerChip key={index} {...chip} />
      ))}
    </div>
  )
}