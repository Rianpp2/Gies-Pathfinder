'use client'

import { useEffect, useRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type TimelineItemStatus = 'complete' | 'current' | 'future'

export interface TimelineItemProps extends HTMLAttributes<HTMLDivElement> {
  date: string
  label: string
  description: string
  status?: TimelineItemStatus
  animate?: boolean
}

export function TimelineItem({ className, date, label, description, status = 'future', animate = true, ...props }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement
            target.style.opacity = '1'
            target.style.transform = 'translateX(0)'
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -20% 0px', threshold: 0.1 }
    )
    if (ref.current) {
      ref.current.style.opacity = '0'
      ref.current.style.transform = 'translateX(-20px)'
      ref.current.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
      observer.observe(ref.current)
    }
    return () => observer.disconnect()
  }, [animate])

  return (
    <div
      ref={ref}
      className={cn('timeline-item relative pb-8 last:pb-0', className)}
      {...props}
    >
      <div
        className={cn(
          'timeline-marker absolute w-3 h-3 rounded-full border-3 shadow-sm transition-all duration-200',
          'left-[calc(var(--space-unit)*-3.75)] top-1',
          status === 'current' && 'bg-accent shadow-[0_0_0_4px_var(--accent-soft)]',
          status === 'complete' && 'bg-accent border-accent',
          status === 'future' && 'bg-bg-elevated border-border-strong'
        )}
        style={{ borderColor: 'var(--accent)' }}
        aria-hidden="true"
      />
      <div className="timeline-date font-space-grotesk text-sm font-semibold mb-1" style={{ color: 'var(--accent)' }}>
        {date}
      </div>
      <div className="timeline-label font-medium mb-1">{label}</div>
      <div className="timeline-desc text-sm text-fg-muted">{description}</div>
    </div>
  )
}

export interface TimelineProps extends HTMLAttributes<HTMLDivElement> {
  items: Array<{
    date: string
    label: string
    description: string
    status?: TimelineItemStatus
  }>
  animate?: boolean
}

export function Timeline({ className, items, animate = true, ...props }: TimelineProps) {
  return (
    <div className={cn('timeline relative pl-12 mt-4', className)} {...props}>
      <div
        className="absolute left-[calc(var(--space-unit)*1.5)] top-0 bottom-0 w-[2px] rounded"
        style={{ background: 'linear-gradient(to bottom, var(--accent), var(--secondary))' }}
        aria-hidden="true"
      />
      {items.map((item, index) => (
        <TimelineItem key={index} animate={animate} {...item} style={{ animationDelay: `${index * 0.1}s` }} />
      ))}
    </div>
  )
}