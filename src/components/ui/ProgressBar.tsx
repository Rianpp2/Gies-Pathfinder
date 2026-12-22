'use client'

import { useState, forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  showValue?: boolean
  accentColor?: 'accent' | 'secondary' | 'success' | 'warning'
  animated?: boolean
}

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, value, max = 100, showValue = false, accentColor = 'accent', animated = true, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        <div
          className="progress-bar relative overflow-hidden"
          style={{
            height: '8px',
            background: 'var(--bg-muted)',
            borderRadius: '4px',
          }}
        >
          <div
            className="progress-fill"
            style={{
              width: `${percentage}%`,
              height: '100%',
              background: `linear-gradient(90deg, var(--${accentColor}), var(--secondary))`,
              borderRadius: '4px',
              transition: animated ? 'width var(--transition-slow)' : 'none',
            }}
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            role="progressbar"
          />
        </div>
        {showValue && (
          <div className="text-sm text-fg-muted mt-2 text-right">
            {Math.round(percentage)}%
          </div>
        )}
      </div>
    )
  }
)
ProgressBar.displayName = 'ProgressBar'

export interface ProgressBarDemoProps extends HTMLAttributes<HTMLDivElement> {
  initialValue?: number
  accentColor?: 'accent' | 'secondary' | 'success' | 'warning'
  steps?: number[]
}

export function ProgressBarDemo({ className, initialValue = 30, accentColor = 'warning', steps = [0, 25, 50, 75, 100], ...props }: ProgressBarDemoProps) {
  const [value, setValue] = useState(initialValue)

  return (
    <div className={cn('space-y-4', className)} {...props}>
      <ProgressBar value={value} accentColor={accentColor} showValue animated />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Progress controls">
        {steps.map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => setValue(step)}
            className="progress-btn px-3 py-1 text-sm border rounded-md transition-colors"
            style={{
              background: 'var(--bg)',
              color: 'var(--fg)',
              borderColor: 'var(--border)',
            }}
            aria-pressed={value === step}
          >
            {step}%
          </button>
        ))}
      </div>
    </div>
  )
}