import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface StatTileProps extends HTMLAttributes<HTMLDivElement> {
  value: string | number
  label: string
  accentColor?: 'accent' | 'secondary' | 'success' | 'warning'
  centered?: boolean
}

export const StatTile = forwardRef<HTMLDivElement, StatTileProps>(
  ({ className, value, label, accentColor = 'accent', centered = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'stat-tile relative overflow-hidden transition-all duration-200 hover:shadow-md',
          centered ? 'text-center' : 'text-left',
          className
        )}
        style={{ '--accent': `var(--${accentColor})` } as React.CSSProperties}
        {...props}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ background: `var(--${accentColor})` }}
          aria-hidden="true"
        />
        <div
          className={cn('stat-value font-space-grotesk text-3xl font-bold leading-tight', centered ? 'mx-auto' : '')}
          style={{ color: `var(--${accentColor})` }}
        >
          {value}
        </div>
        <div className={cn('stat-label text-sm text-fg-muted mt-2', centered ? 'mx-auto' : '')}>
          {label}
        </div>
        {children}
      </div>
    )
  }
)
StatTile.displayName = 'StatTile'

export interface StatGridProps extends HTMLAttributes<HTMLDivElement> {
  tiles: Array<{
    value: string | number
    label: string
    accentColor?: 'accent' | 'secondary' | 'success' | 'warning'
  }>
  columns?: number
  centered?: boolean
}

export function StatGrid({ className, tiles, columns = 4, centered = true, ...props }: StatGridProps) {
  return (
    <div
      className={cn(
        'stats-grid grid gap-2',
        { 'grid-cols-1': columns === 1, 'sm:grid-cols-2': columns >= 2, 'md:grid-cols-3': columns >= 3, 'lg:grid-cols-4': columns >= 4 },
        className
      )}
      {...props}
    >
      {tiles.map((tile, index) => (
        <StatTile key={index} centered={centered} {...tile} />
      ))}
    </div>
  )
}