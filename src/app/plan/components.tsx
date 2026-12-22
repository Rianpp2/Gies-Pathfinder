'use client'

import { cn } from '@/lib/utils'
import { CheckCircle, AlertCircle, Trash2 } from 'lucide-react'
import { ALL_COURSES } from './data'

const categoryColors = {
  Core: 'pill--accent',
  Elective: 'pill--secondary',
  Capstone: 'pill--warning',
};

export function StatCard({ icon, label, value, detail, color }: { icon: React.ReactNode; label: string; value: number | string; detail: string; color: 'accent' | 'success' | 'secondary' | 'warning' }) {
  return (
    <div className="card" style={{ flex: 1, minWidth: '160px', textAlign: 'center', padding: 'calc(var(--space-unit) * 3)' }}>
      <div className={cn('p-2 rounded-lg mx-auto mb-2 w-fit', `bg-${color}-soft text-${color}`)}>
        {icon}
      </div>
      <div className="text-3xl font-bold" style={{ color: `var(--${color})` }}>{value}</div>
      <div className="text-sm text-fg-muted">{label}</div>
      <div className="text-xs text-fg-subtle">{detail}</div>
    </div>
  )
}

export const CourseRow = ({ course, planned, prereqsMet, onToggle, isCustom, showSemester }: any) => {
  return (
    <div className="card" style={{ flex: 1, minWidth: '160px', textAlign: 'center', padding: 'calc(var(--space-unit) * 3)' }}>
      <button
        onClick={onToggle}
        className={cn(
          'w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors',
          planned ? 'bg-accent border-accent text-white' : 'border-border text-transparent hover:border-accent/50'
        )}
        aria-label={planned ? 'Remove from plan' : 'Add to plan'}
        disabled={!prereqsMet && !planned}
      >
        <CheckCircle size={14} className={cn(planned ? 'text-white' : 'text-transparent')} />
      </button>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', flexWrap: 'wrap', marginBottom: '4px' }}>
          <span className="font-medium truncate">{course.code}: {course.name}</span>
          {course.category && <span className={cn('pill', categoryColors[course.category as keyof typeof categoryColors])}>{course.category}</span>}
          {isCustom && <span className="pill pill--muted">Custom</span>}
          {!prereqsMet && !planned && <span title="Prerequisites not met"><AlertCircle size={14} className="text-warning" /></span>}
        </div>
        {showSemester && course.semester && (
          <div className="text-sm text-fg-muted">{course.semester} &bull; {course.credits} credits</div>
        )}
        {!showSemester && !course.semester && (
          <div className="text-sm text-fg-muted">{course.credits} credits</div>
        )}
        {!prereqsMet && course.prereqs && course.prereqs.length > 0 && (
          <div className="text-xs text-warning mt-1">
            Prereqs: {course.prereqs.join(', ')}
          </div>
        )}
      </div>

      {isCustom && (
        <button onClick={onToggle} className="btn btn-ghost p-1" aria-label="Remove custom course">
          <Trash2 size={16} className="text-warning" />
        </button>
      )}
    </div>
  )
}