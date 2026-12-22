'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Plus,
  Download,
  Share2,
  Target,
  BookOpen,
  CheckCircle,
  Zap,
  Users,
  Globe,
  Palette,
  Calculator,
  GraduationCap,
  Calendar,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { StatCard, CourseRow } from './components'
import { ALL_COURSES, SEMESTERS, MAJOR_INFO } from './data'

export default function PlanPage() {
  const [selectedMajor, setSelectedMajor] = useState<'finance' | 'accountancy' | 'marketing' | 'is' | 'scm' | 'mgmt' | 'busadmin'>('finance')
  const [plannedCourses, setPlannedCourses] = useState<Record<string, string[]>>({})
  const [customCourses, setCustomCourses] = useState<Array<{id: string, code: string, name: string, credits: number, semester: string}>>([])
  const [viewMode, setViewMode] = useState<'timeline' | 'checklist'>('timeline')
  const [editingCustom, setEditingCustom] = useState<string | null>(null)
  const [showAddCustom, setShowAddCustom] = useState(false)
  const [newCustomCourse, setNewCustomCourse] = useState({ code: '', name: '', credits: 3, semester: 'Fall Junior' })

  // Initialize planned courses from localStorage or default
  useEffect(() => {
    const saved = localStorage.getItem(`plan-${selectedMajor}`)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setPlannedCourses(parsed.planned || {})
        setCustomCourses(parsed.custom || [])
      } catch (e) {
        console.error('Failed to parse plan', e)
      }
    }
  }, [selectedMajor])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(`plan-${selectedMajor}`, JSON.stringify({ planned: plannedCourses, custom: customCourses }))
  }, [selectedMajor, plannedCourses, customCourses])

  const courses = ALL_COURSES[selectedMajor]
  const majorInfo = MAJOR_INFO[selectedMajor]
  const Icon = majorInfo.icon

  const totalCredits = useMemo(() => {
    const plannedCredits = Object.values(plannedCourses).flat().reduce((sum, courseId) => {
      const course = courses.find(c => c.id === courseId)
      return sum + (course?.credits || 0)
    }, 0)
    const customCredits = customCourses.reduce((sum, c) => sum + c.credits, 0)
    return plannedCredits + customCredits
  }, [plannedCourses, customCourses, courses])

  const completedCredits = useMemo(() => {
    return Object.values(plannedCourses).flat().filter(id => {
      const course = courses.find(c => c.id === id)
      return course && plannedCourses[course.semester]?.includes(course.id)
    }).length
  }, [plannedCourses, courses])

  const toggleCourse = (semester: string, courseId: string) => {
    setPlannedCourses(prev => {
      const semesterCourses = prev[semester] || []
      const isPlanned = semesterCourses.includes(courseId)
      return {
        ...prev,
        [semester]: isPlanned
          ? semesterCourses.filter(id => id !== courseId)
          : [...semesterCourses, courseId],
      }
    })
  }

  const isCoursePlanned = (semester: string, courseId: string) => {
    return plannedCourses[semester]?.includes(courseId) || false
  }

  const isPrereqMet = (course: typeof courses[0]) => {
    return course.prereqs.every(prereqId => {
      const prereqCourse = courses.find(c => c.id === prereqId)
      if (!prereqCourse) return true
      return Object.values(plannedCourses).flat().includes(prereqId)
    })
  }

  const addCustomCourse = () => {
    if (!newCustomCourse.code || !newCustomCourse.name) return
    const id = `custom-${Date.now()}`
    setCustomCourses(prev => [...prev, { ...newCustomCourse, id }])
    setNewCustomCourse({ code: '', name: '', credits: 3, semester: 'Fall Junior' })
    setShowAddCustom(false)
  }

  const deleteCustomCourse = (id: string) => {
    setCustomCourses(prev => prev.filter(c => c.id !== id))
  }

  const exportToCalendar = () => {
    // Generate ICS file content
    let icsContent = 'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Gies Pathfinder//Action Plan//EN\n'

    SEMESTERS.forEach((semester, semIndex) => {
      const semesterCourses = [...(plannedCourses[semester] || []), ...customCourses.filter(c => c.semester === semester).map(c => c.id)]
      semesterCourses.forEach(courseId => {
        const course = courses.find(c => c.id === courseId) || customCourses.find(c => c.id === courseId)
        if (!course) return

        const startDate = new Date(2025, semIndex * 3 + 8, 1) // Approximate semester start
        const endDate = new Date(startDate.getTime() + 15 * 24 * 60 * 60 * 1000) // ~15 weeks

        const formatDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

        icsContent += `BEGIN:VEVENT\n`
        icsContent += `UID:${course.id}@gies-pathfinder\n`
        icsContent += `DTSTART:${formatDate(startDate)}\n`
        icsContent += `DTEND:${formatDate(endDate)}\n`
        icsContent += `SUMMARY:${course.code}: ${course.name}\n`
        icsContent += `DESCRIPTION:${selectedMajor.toUpperCase()} - ${semester} - ${course.credits} credits\n`
        icsContent += `END:VEVENT\n`
      })
    })

    icsContent += 'END:VCALENDAR'

    const blob = new Blob([icsContent], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${selectedMajor}-action-plan.ics`
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportToJSON = () => {
    const data = {
      major: selectedMajor,
      plannedCourses,
      customCourses,
      totalCredits,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${selectedMajor}-action-plan.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <button
        className="theme-toggle"
        onClick={() => {
          const root = document.documentElement
          const isDark = root.getAttribute('data-theme') === 'dark'
          root.setAttribute('data-theme', isDark ? 'light' : 'dark')
          localStorage.setItem('theme', isDark ? 'light' : 'dark')
        }}
        aria-label="Toggle theme"
      >
        <svg className="icon-moon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        <svg className="icon-sun" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
      </button>

      <main className="page">
        {/* Header */}
        <div className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit) * 4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', marginBottom: 'calc(var(--space-unit) * 3)', flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn-ghost"><ArrowLeft size={18} /> Back</Link>
            <div style={{ flex: 1, minWidth: 200 }}>
              <h1 style={{ marginBottom: 'var(--space-unit)' }}>Action Plan</h1>
              <p style={{ color: 'var(--fg-muted)' }}>Build your personalized semester-by-semester roadmap</p>
            </div>
            <Link href="/explorer" className="btn btn-outline"><GraduationCap size={18} /> Browse Majors</Link>
          </div>

          {/* Major Selector & Stats */}
          <div style={{ display: 'flex', gap: 'calc(var(--space-unit) * 3)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <div className="card" style={{ padding: 'calc(var(--space-unit) * 3)', flex: 1, minWidth: 280 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', marginBottom: 'calc(var(--space-unit) * 2)' }}>
                <div className={cn('p-3 rounded-xl', `bg-${majorInfo.color}-soft text-${majorInfo.color}`)}>
                  <Icon size={28} />
                </div>
                <div>
                  <h2 style={{ margin: 0 }}>{majorInfo.name}</h2>
                  <p style={{ margin: 0, color: 'var(--fg-muted)', fontSize: 'var(--text-sm)' }}>Concentration</p>
                </div>
              </div>
              <select
                value={selectedMajor}
                onChange={e => setSelectedMajor(e.target.value as typeof selectedMajor)}
                className="input w-full"
              >
                {Object.entries(MAJOR_INFO).map(([key, info]) => (
                  <option key={key} value={key}>{info.name}</option>
                ))}
              </select>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'flex', gap: 'var(--space-unit)', flexWrap: 'wrap' }}>
              <StatCard icon={<BookOpen size={20} />} label="Total Credits" value={totalCredits} detail="Planned" color="accent" />
              <StatCard icon={<CheckCircle size={20} />} label="Courses Planned" value={Object.values(plannedCourses).flat().length + customCourses.length} detail="Of ~24 required" color="success" />
              <StatCard icon={<Target size={20} />} label="Core Complete" value={`${Math.round((Object.values(plannedCourses).flat().filter(id => courses.find(c => c.id === id)?.category === 'Core').length / courses.filter(c => c.category === 'Core').length) * 100)}%`} detail="Core requirements" color="secondary" />
              <StatCard icon={<Zap size={20} />} label="Electives" value={Object.values(plannedCourses).flat().filter(id => courses.find(c => c.id === id)?.category === 'Elective').length + customCourses.length} detail="Selected" color="warning" />
            </div>
          </div>
        </div>

        {/* View Toggle & Actions */}
        <div className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit) * 3)' }}>
          <div className="card" style={{ padding: 'calc(var(--space-unit) * 2) calc(var(--space-unit) * 3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-unit)' }}>
                <button
                  onClick={() => setViewMode('timeline')}
                  className={cn('btn', viewMode === 'timeline' ? 'btn-primary' : 'btn-outline')}
                >
                  <Calendar size={16} /> Timeline View
                </button>
                <button
                  onClick={() => setViewMode('checklist')}
                  className={cn('btn', viewMode === 'checklist' ? 'btn-primary' : 'btn-outline')}
                >
                  <CheckCircle size={16} /> Checklist View
                </button>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-unit)' }}>
                <button onClick={exportToCalendar} className="btn btn-outline">
                  <Download size={16} /> Export Calendar (.ics)
                </button>
                <button onClick={exportToJSON} className="btn btn-outline">
                  <Download size={16} /> Export JSON
                </button>
                <button onClick={() => { /* share logic */ }} className="btn btn-outline">
                  <Share2 size={16} /> Share Plan
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <section className="section animate-in">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--space-unit) * 2)' }}>
              {SEMESTERS.map((semester, semIndex) => {
                const semesterCourses = courses.filter(c => c.semester === semester)
                const plannedInSemester = plannedCourses[semester] || []
                const customInSemester = customCourses.filter(c => c.semester === semester)
                const allPlannedInSemester = [...plannedInSemester, ...customInSemester.map(c => c.id)]
                const semesterCredits = [...semesterCourses.filter(c => plannedInSemester.includes(c.id)), ...customInSemester]
                  .reduce((sum, c) => sum + c.credits, 0)

                return (
                  <div key={semester} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 2)', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                      <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                        <span className={cn('w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold', semesterCredits > 0 ? 'bg-accent text-white' : 'bg-bg-muted text-fg-subtle')}>
                          {semIndex + 1}
                        </span>
                        {semester}
                      </h3>
                      <div style={{ display: 'flex', gap: 'var(--space-unit)', alignItems: 'center' }}>
                        <span className={cn('pill', semesterCredits >= 15 ? 'pill--success' : semesterCredits > 0 ? 'pill--warning' : 'pill--muted')}>
                          {semesterCredits} credits
                        </span>
                        <button
                          onClick={() => { setShowAddCustom(true); setNewCustomCourse(prev => ({ ...prev, semester })) }}
                          className="btn btn-ghost btn-sm"
                        >
                          <Plus size={16} /> Add Course
                        </button>
                      </div>
                    </div>

                    {semesterCourses.length === 0 && customInSemester.length === 0 && (
                      <p style={{ color: 'var(--fg-muted)', textAlign: 'center', padding: 'calc(var(--space-unit) * 3)' }}>
                        No courses defined for this semester. Add custom courses or adjust your major.
                      </p>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                      {semesterCourses.map(course => {
                        const planned = plannedInSemester.includes(course.id)
                        const prereqsMet = isPrereqMet(course)
                        return (
                          <CourseRow
                            key={course.id}
                            course={course}
                            planned={planned}
                            prereqsMet={prereqsMet}
                            onToggle={() => toggleCourse(semester, course.id)}
                            isCustom={false}
                          />
                        )
                      })}
                      {customInSemester.map(custom => (
                        <CourseRow
                          key={custom.id}
                          course={custom}
                          planned={true}
                          prereqsMet={true}
                          onToggle={() => deleteCustomCourse(custom.id)}
                          isCustom={true}
                        />
                      ))}
                    </div>

                    {semesterCourses.length === 0 && customInSemester.length === 0 && (
                      <div style={{ textAlign: 'center', padding: 'calc(var(--space-unit) * 2)' }}>
                        <button
                          onClick={() => { setShowAddCustom(true); setNewCustomCourse(prev => ({ ...prev, semester })) }}
                          className="btn btn-outline"
                        >
                          <Plus size={16} /> Add First Course
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Checklist View */}
        {viewMode === 'checklist' && (
          <section className="section animate-in">
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 2)' }}>
                <h2 style={{ margin: 0 }}>All Requirements Checklist</h2>
                <span className="pill pill--accent">{Object.values(plannedCourses).flat().length + customCourses.length} / {courses.length + customCourses.length} Complete</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                {courses.map(course => {
                  const planned = Object.values(plannedCourses).flat().includes(course.id)
                  const prereqsMet = isPrereqMet(course)
                  return (
                    <CourseRow
                      key={course.id}
                      course={course}
                      planned={planned}
                      prereqsMet={prereqsMet}
                      onToggle={() => toggleCourse(course.semester, course.id)}
                      isCustom={false}
                      showSemester={true}
                    />
                  )
                })}
                {customCourses.map(custom => (
                  <CourseRow
                    key={custom.id}
                    course={custom}
                    planned={true}
                    prereqsMet={true}
                    onToggle={() => deleteCustomCourse(custom.id)}
                    isCustom={true}
                    showSemester={true}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Add Custom Course Modal */}
        {showAddCustom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowAddCustom(false)}>
            <div className="card w-full max-w-md" onClick={e => e.stopPropagation()}>
              <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Add Custom Course</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                <div>
                  <label className="label">Course Code</label>
                  <input
                    type="text"
                    value={newCustomCourse.code}
                    onChange={e => setNewCustomCourse(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                    placeholder="e.g., FIN 450"
                    className="input"
                    maxLength={10}
                  />
                </div>
                <div>
                  <label className="label">Course Name</label>
                  <input
                    type="text"
                    value={newCustomCourse.name}
                    onChange={e => setNewCustomCourse(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Advanced Corporate Finance"
                    className="input"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-unit)' }}>
                  <div>
                    <label className="label">Credits</label>
                    <select
                      value={newCustomCourse.credits}
                      onChange={e => setNewCustomCourse(prev => ({ ...prev, credits: parseInt(e.target.value) }))}
                      className="input"
                    >
                      <option value={1}>1 Credit</option>
                      <option value={2}>2 Credits</option>
                      <option value={3}>3 Credits</option>
                      <option value={4}>4 Credits</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Semester</label>
                    <select
                      value={newCustomCourse.semester}
                      onChange={e => setNewCustomCourse(prev => ({ ...prev, semester: e.target.value }))}
                      className="input"
                    >
                      {SEMESTERS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-unit)', justifyContent: 'flex-end', marginTop: 'var(--space-unit)' }}>
                  <button onClick={() => setShowAddCustom(false)} className="btn btn-outline">Cancel</button>
                  <button onClick={addCustomCourse} className="btn btn-primary">Add Course</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="footnote">
          <p>Gies Pathfinder &nbsp;|&nbsp; Action Plan &nbsp;|&nbsp; BUS 401 Purpose Project</p>
        </footer>
      </main>
    </>
  )
}