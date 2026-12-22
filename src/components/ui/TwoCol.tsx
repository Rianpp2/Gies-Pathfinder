import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface TwoColProps extends HTMLAttributes<HTMLDivElement> {
  left: ReactNode
  right: ReactNode
  gap?: number
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl'
  reverse?: boolean
  className?: string
}

const breakpointClasses = {
  sm: 'sm:grid-cols-2',
  md: 'md:grid-cols-2',
  lg: 'lg:grid-cols-2',
  xl: 'xl:grid-cols-2',
}

const gapClasses = {
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
}

export const TwoCol = forwardRef<HTMLDivElement, TwoColProps>(
  ({ className, left, right, gap = 6, breakpoint = 'md', reverse = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'two-col grid',
          breakpointClasses[breakpoint],
          gapClasses[gap as keyof typeof gapClasses] || `gap-[calc(var(--space-unit)*${gap})]`,
          className
        )}
        {...props}
      >
        {!reverse && <div>{left}</div>}
        {!reverse && <div>{right}</div>}
        {reverse && <div>{right}</div>}
        {reverse && <div>{left}</div>}
      </div>
    )
  }
)
TwoCol.displayName = 'TwoCol'

// Convenience wrapper for two cards side by side
export interface TwoColCardProps extends HTMLAttributes<HTMLDivElement> {
  leftTitle: string
  leftContent: ReactNode
  rightTitle: string
  rightContent: ReactNode
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  leftIconVariant?: 'accent' | 'secondary' | 'success' | 'warning'
  rightIconVariant?: 'accent' | 'secondary' | 'success' | 'warning'
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl'
  gap?: number
  className?: string
}

import { Card, CardHeader, CardIcon, CardTitleGroup, CardTitle, CardSubtitle, CardContent } from './Card'

export function TwoColCard({
  className,
  leftTitle,
  leftContent,
  rightTitle,
  rightContent,
  leftIcon,
  rightIcon,
  leftIconVariant = 'accent',
  rightIconVariant = 'secondary',
  breakpoint = 'md',
  gap = 6,
  ...props
}: TwoColCardProps) {
  return (
    <TwoCol
      breakpoint={breakpoint}
      gap={gap}
      className={className}
      left={
        <Card>
          <CardHeader>
            {leftIcon && <CardIcon variant={leftIconVariant}>{leftIcon}</CardIcon>}
            <CardTitleGroup>
              <CardTitle>{leftTitle}</CardTitle>
            </CardTitleGroup>
          </CardHeader>
          <CardContent>{leftContent}</CardContent>
        </Card>
      }
      right={
        <Card>
          <CardHeader>
            {rightIcon && <CardIcon variant={rightIconVariant}>{rightIcon}</CardIcon>}
            <CardTitleGroup>
              <CardTitle>{rightTitle}</CardTitle>
            </CardTitleGroup>
          </CardHeader>
          <CardContent>{rightContent}</CardContent>
        </Card>
      }
      {...props}
    />
  )
}