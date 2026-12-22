'use client'

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface ScrollAnimationProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  delay?: number
  threshold?: number
  rootMargin?: string
  once?: boolean
  className?: string
}

export function ScrollAnimation({
  children,
  delay = 0,
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
  once = true,
  className,
  ...props
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      element.style.opacity = '1'
      element.style.transform = 'translateY(0)'
      element.style.animation = 'none'
      return
    }

    // Initially pause animation
    element.style.animationPlayState = 'paused'
    element.style.opacity = '0'

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Use setTimeout to apply delay
            setTimeout(() => {
              (entry.target as HTMLElement).style.animationPlayState = 'running'
            }, delay * 1000)
            if (once) {
              observer.unobserve(entry.target)
            }
          } else if (!once) {
            (entry.target as HTMLElement).style.animationPlayState = 'paused'
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [delay, threshold, rootMargin, once])

  return (
    <div
      ref={ref}
      className={cn('animate-in', className)}
      style={{
        animationDelay: `${delay}s`,
        ...props.style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export interface StaggeredAnimationProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  baseDelay?: number
  staggerDelay?: number
  threshold?: number
  rootMargin?: string
  once?: boolean
  className?: string
}

export function StaggeredAnimation({
  children,
  baseDelay = 0,
  staggerDelay = 0.05,
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
  once = true,
  className,
  ...props
}: StaggeredAnimationProps) {
  const childArray = Array.isArray(children) ? children : [children]

  return (
    <div className={cn('flex flex-wrap gap-2', className)} {...props}>
      {childArray.map((child, index) => (
        <ScrollAnimation
          key={index}
          delay={baseDelay + index * staggerDelay}
          threshold={threshold}
          rootMargin={rootMargin}
          once={once}
        >
          {child}
        </ScrollAnimation>
      ))}
    </div>
  )
}

// Delay utility classes for CSS-based animations
export const delayClasses = [
  'delay-1', // 0.05s
  'delay-2', // 0.1s
  'delay-3', // 0.15s
  'delay-4', // 0.2s
  'delay-5', // 0.25s
  'delay-6', // 0.3s
  'delay-7', // 0.35s
  'delay-8', // 0.4s
  'delay-9', // 0.45s
] as const

export type DelayClass = typeof delayClasses[number]

export function getDelayClass(index: number): DelayClass {
  return delayClasses[Math.min(index, delayClasses.length - 1)]
}