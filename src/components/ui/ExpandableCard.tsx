'use client'

import { useState, useEffect, useRef, forwardRef, type HTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardHeader, CardIcon, CardTitleGroup, CardTitle, CardSubtitle, CardContent } from './Card'

export interface ExpandableCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  icon?: React.ReactNode
  iconVariant?: 'accent' | 'secondary' | 'success' | 'warning'
  title: string
  subtitle?: string
  defaultOpen?: boolean
  children: React.ReactNode
}

export const ExpandableCard = forwardRef<HTMLDivElement, ExpandableCardProps>(
  ({ className, icon, iconVariant = 'secondary', title, subtitle, defaultOpen = false, children, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(defaultOpen)
    const [mounted, setMounted] = useState(false)
    const contentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      setMounted(true)
    }, [])

    useEffect(() => {
      if (contentRef.current) {
        contentRef.current.style.maxHeight = isOpen ? '2000px' : '0'
        contentRef.current.style.opacity = isOpen ? '1' : '0'
        contentRef.current.style.marginTop = isOpen ? '0' : 'calc(var(--space-unit) * -2)'
      }
    }, [isOpen])

    // Check for prefers-reduced-motion
    useEffect(() => {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      const handleChange = () => {
        // The CSS handles this via @media (prefers-reduced-motion: reduce)
      }
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    return (
      <Card
        ref={ref}
        className={cn('card-expandable overflow-hidden relative', className)}
        {...props}
      >
        <CardHeader>
          {icon && <CardIcon variant={iconVariant}>{icon}</CardIcon>}
          <CardTitleGroup>
            <CardTitle>{title}</CardTitle>
            {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
          </CardTitleGroup>
          <button
            className={cn('expand-btn', isOpen && 'rotate-180')}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls={`expandable-content-${title.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <ChevronDown className="w-4 h-4 transition-transform duration-200" />
          </button>
        </CardHeader>
        <CardContent
          ref={contentRef}
          id={`expandable-content-${title.replace(/\s+/g, '-').toLowerCase()}`}
          className={cn(
            'transition-all duration-300 ease-out overflow-hidden',
            isOpen ? 'max-h-[2000px] opacity-100 mt-0' : 'max-h-0 opacity-0 -mt-2'
          )}
          style={{
            maxHeight: isOpen ? '2000px' : '0',
            opacity: isOpen ? 1 : 0,
            marginTop: isOpen ? 0 : 'calc(var(--space-unit) * -2)',
            transition: 'max-height var(--transition-slow), opacity var(--transition-base), margin-top var(--transition-base)',
          }}
        >
          {children}
        </CardContent>
      </Card>
    )
  }
)
ExpandableCard.displayName = 'ExpandableCard'