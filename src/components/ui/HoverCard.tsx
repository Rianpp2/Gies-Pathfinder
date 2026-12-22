import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface HoverCardProps extends HTMLAttributes<HTMLElement> {
  number?: string
  title: string
  description: string
  accentColor?: 'accent' | 'secondary' | 'success' | 'warning'
}

export const HoverCard = forwardRef<HTMLElement, HoverCardProps>(
  ({ className, number, title, description, accentColor = 'accent', children, ...props }, ref) => {
    return (
      <article
        ref={ref}
        className={cn(
          'demo-card relative overflow-hidden transition-all duration-200',
          'hover:shadow-md hover:-translate-y-[2px]',
          className
        )}
        {...props}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px] transform origin-left transition-transform duration-200"
          style={{
            background: `var(--${accentColor})`,
            transform: 'scaleX(0)',
          }}
          aria-hidden="true"
        />
        {number && (
          <div
            className="demo-number font-space-grotesk text-3xl font-bold opacity-[0.15] leading-none mb-2"
            style={{ color: `var(--${accentColor})` }}
          >
            {number}
          </div>
        )}
        <h3 className="demo-title text-lg font-semibold mb-2">{title}</h3>
        <p className="demo-desc text-sm text-fg-muted leading-relaxed">{description}</p>
        {children}
      </article>
    )
  }
)
HoverCard.displayName = 'HoverCard'

export interface HoverCardGridProps extends HTMLAttributes<HTMLDivElement> {
  cards: Array<{
    number?: string
    title: string
    description: string
    accentColor?: 'accent' | 'secondary' | 'success' | 'warning'
  }>
  columns?: number
}

export function HoverCardGrid({ className, cards, columns = 4, ...props }: HoverCardGridProps) {
  return (
    <div
      className={cn(
        'demo-grid grid gap-4',
        { 'grid-cols-1': columns === 1, 'sm:grid-cols-2': columns >= 2, 'lg:grid-cols-3': columns >= 3, 'xl:grid-cols-4': columns >= 4 },
        className
      )}
      {...props}
    >
      {cards.map((card, index) => (
        <HoverCard key={index} {...card} />
      ))}
    </div>
  )
}