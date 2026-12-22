import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined'
  hover?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'card',
          hover && 'hover:shadow-md hover:border-border-strong transition-all duration-200',
          variant === 'elevated' && 'shadow-md',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Card.displayName = 'Card'

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('card-header', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CardHeader.displayName = 'CardHeader'

export interface CardIconProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'accent' | 'secondary' | 'success' | 'warning'
  size?: 'sm' | 'md' | 'lg'
}

export const CardIcon = forwardRef<HTMLDivElement, CardIconProps>(
  ({ className, variant = 'accent', size = 'md', children, ...props }, ref) => {
    const sizeClasses = {
      sm: 'w-10 h-10 text-base',
      md: 'w-11 h-11 text-xl',
      lg: 'w-14 h-14 text-2xl',
    }
    return (
      <div
        ref={ref}
        className={cn(
          'card-icon flex-shrink-0 rounded-lg flex items-center justify-center',
          `card-icon--${variant}`,
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CardIcon.displayName = 'CardIcon'

export interface CardTitleGroupProps extends HTMLAttributes<HTMLDivElement> {}

export const CardTitleGroup = forwardRef<HTMLDivElement, CardTitleGroupProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('card-title-group flex-1 min-w-[120px]', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CardTitleGroup.displayName = 'CardTitleGroup'

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h2 ref={ref} className={cn('card-title text-xl', className)} {...props}>
        {children}
      </h2>
    )
  }
)
CardTitle.displayName = 'CardTitle'

export interface CardSubtitleProps extends HTMLAttributes<HTMLParagraphElement> {}

export const CardSubtitle = forwardRef<HTMLParagraphElement, CardSubtitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p ref={ref} className={cn('card-subtitle text-sm text-fg-muted', className)} {...props}>
        {children}
      </p>
    )
  }
)
CardSubtitle.displayName = 'CardSubtitle'

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('card-content', className)} {...props}>
        {children}
      </div>
    )
  }
)
CardContent.displayName = 'CardContent'