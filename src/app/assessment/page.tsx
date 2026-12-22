'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Target,
  Heart,
  Brain,
  Users,
  Zap,
  Shield,
  Globe,
  Palette,
  Calculator,
  BookOpen,
  Briefcase,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Calendar,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const VALUES = [
  { id: 'impact', label: 'Impact', desc: 'Making a meaningful difference', icon: Target },
  { id: 'creativity', label: 'Creativity', desc: 'Expressing original ideas', icon: Palette },
  { id: 'stability', label: 'Stability', desc: 'Predictable, secure career path', icon: Shield },
  { id: 'growth', label: 'Growth', desc: 'Continuous learning & advancement', icon: Zap },
  { id: 'collaboration', label: 'Collaboration', desc: 'Working closely with others', icon: Users },
  { id: 'autonomy', label: 'Autonomy', desc: 'Independence in decision-making', icon: Globe },
  { id: 'analysis', label: 'Analysis', desc: 'Data-driven problem solving', icon: Calculator },
  { id: 'leadership', label: 'Leadership', desc: 'Guiding and inspiring teams', icon: Briefcase },
]

const INTERESTS = [
  { id: 'finance', label: 'Finance & Investing', icon: Calculator, color: 'accent' },
  { id: 'marketing', label: 'Marketing & Brand', icon: Palette, color: 'secondary' },
  { id: 'analytics', label: 'Data Analytics', icon: Brain, color: 'success' },
  { id: 'operations', label: 'Operations & Strategy', icon: Zap, color: 'warning' },
  { id: 'entrepreneurship', label: 'Entrepreneurship', icon: Sparkles, color: 'accent' },
  { id: 'consulting', label: 'Consulting', icon: Briefcase, color: 'secondary' },
  { id: 'tech', label: 'Technology & Innovation', icon: Globe, color: 'success' },
  { id: 'sustainability', label: 'Sustainability & Impact', icon: Heart, color: 'warning' },
]

const SKILLS = [
  { id: 'quantitative', label: 'Quantitative Analysis', icon: Calculator },
  { id: 'communication', label: 'Communication', icon: Users },
  { id: 'critical-thinking', label: 'Critical Thinking', icon: Brain },
  { id: 'creativity', label: 'Creative Problem Solving', icon: Palette },
  { id: 'leadership', label: 'Leadership', icon: Briefcase },
  { id: 'technical', label: 'Technical Proficiency', icon: Globe },
  { id: 'organization', label: 'Organization & Planning', icon: BookOpen },
  { id: 'adaptability', label: 'Adaptability', icon: Zap },
]

const MAJORS = [
  {
    id: 'finance',
    name: 'Finance',
    description: 'Corporate finance, investment banking, asset management, financial planning',
    match: 92,
    tags: ['Quantitative', 'High Earning', 'Fast-paced'],
    courses: ['FIN 300', 'FIN 321', 'FIN 411', 'FIN 423'],
    careers: ['Investment Banking', 'Corporate Finance', 'Wealth Management', 'FinTech'],
  },
  {
    id: 'accountancy',
    name: 'Accountancy',
    description: 'Financial reporting, auditing, taxation, advisory services',
    match: 78,
    tags: ['Structured', 'CPA Path', 'Detail-oriented'],
    courses: ['ACCY 301', 'ACCY 302', 'ACCY 312', 'ACCY 405'],
    careers: ['Public Accounting', 'Corporate Accounting', 'Internal Audit', 'Tax Advisory'],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description: 'Brand management, digital marketing, consumer insights, product marketing',
    match: 85,
    tags: ['Creative', 'Consumer-focused', 'Dynamic'],
    courses: ['BADM 320', 'BADM 322', 'BADM 325', 'BADM 420'],
    careers: ['Brand Management', 'Digital Marketing', 'Market Research', 'Product Marketing'],
  },
  {
    id: 'is',
    name: 'Information Systems',
    description: 'Business analytics, systems analysis, IT consulting, data management',
    match: 88,
    tags: ['Technical', 'High Demand', 'Problem-solving'],
    courses: ['BADM 350', 'BADM 352', 'BADM 353', 'BADM 452'],
    careers: ['Business Analyst', 'IT Consultant', 'Data Analyst', 'Product Manager'],
  },
  {
    id: 'scm',
    name: 'Supply Chain Management',
    description: 'Logistics, procurement, operations, global supply chain strategy',
    match: 72,
    tags: ['Operations', 'Global', 'Analytical'],
    courses: ['BADM 335', 'BADM 336', 'BADM 435', 'BADM 438'],
    careers: ['Supply Chain Analyst', 'Logistics Manager', 'Procurement', 'Operations'],
  },
  {
    id: 'mgmt',
    name: 'Management',
    description: 'Organizational behavior, HR, entrepreneurship, strategic leadership',
    match: 65,
    tags: ['People-focused', 'Versatile', 'Leadership'],
    courses: ['BADM 310', 'BADM 311', 'BADM 312', 'BADM 410'],
    careers: ['HR Generalist', 'Management Consulting', 'Operations Manager', 'Founder'],
  },
  {
    id: 'busadmin',
    name: 'Business Administration',
    description: 'Broad business foundation, flexible curriculum, interdisciplinary',
    match: 70,
    tags: ['Flexible', 'Broad', 'Customizable'],
    courses: ['Core + Electives', 'Customizable Path', 'Interdisciplinary'],
    careers: ['General Management', 'Sales', 'Business Development', 'Various'],
  },
]

export default function AssessmentPage() {
  const [step, setStep] = useState(1)
  const [values, setValues] = useState<string[]>([])
  const [interests, setInterests] = useState<string[]>([])
  const [skills, setSkills] = useState<string[]>([])
  const [results, setResults] = useState<typeof MAJORS | null>(null)

  const toggleValue = (id: string) => {
    setValues(prev => prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id])
  }

  const toggleInterest = (id: string) => {
    setInterests(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const toggleSkill = (id: string) => {
    setSkills(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])
  }

  const calculateMatches = () => {
    const scored = MAJORS.map(major => {
      let score = 50 // base

      // Value matching
      const valueMap: Record<string, string[]> = {
        finance: ['impact', 'stability', 'analysis', 'growth'],
        accountancy: ['stability', 'analysis', 'growth'],
        marketing: ['creativity', 'impact', 'collaboration', 'growth'],
        is: ['analysis', 'growth', 'autonomy', 'leadership'],
        scm: ['analysis', 'collaboration', 'impact', 'stability'],
        mgmt: ['leadership', 'collaboration', 'growth', 'autonomy'],
        busadmin: ['autonomy', 'growth', 'collaboration'],
      }

      values.forEach(v => {
        if (valueMap[major.id]?.includes(v)) score += 5
      })

      // Interest matching
      const interestMap: Record<string, string[]> = {
        finance: ['finance', 'analytics'],
        accountancy: ['finance', 'analytics'],
        marketing: ['marketing', 'entrepreneurship'],
        is: ['analytics', 'tech', 'entrepreneurship'],
        scm: ['operations', 'analytics', 'sustainability'],
        mgmt: ['consulting', 'entrepreneurship', 'marketing'],
        busadmin: ['entrepreneurship', 'consulting'],
      }

      interests.forEach(i => {
        if (interestMap[major.id]?.includes(i)) score += 8
      })

      // Skill matching
      const skillMap: Record<string, string[]> = {
        finance: ['quantitative', 'critical-thinking', 'organization'],
        accountancy: ['quantitative', 'organization', 'critical-thinking'],
        marketing: ['creativity', 'communication', 'critical-thinking'],
        is: ['technical', 'quantitative', 'critical-thinking'],
        scm: ['quantitative', 'organization', 'critical-thinking'],
        mgmt: ['leadership', 'communication', 'adaptability'],
        busadmin: ['adaptability', 'communication', 'organization'],
      }

      skills.forEach(s => {
        if (skillMap[major.id]?.includes(s)) score += 4
      })

      return { ...major, match: Math.min(99, score) }
    })

    scored.sort((a, b) => b.match - a.match)
    setResults(scored)
    setStep(4)
  }

  const progress = [1, 2, 3, 4].map((s, i) => ({
    step: s,
    label: ['Values', 'Interests', 'Skills', 'Results'][i],
    active: step === s,
    complete: step > s,
  }))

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
        {/* Progress Header */}
        <div className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit) * 4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', marginBottom: 'calc(var(--space-unit) * 3)' }}>
            <Link href="/" className="btn btn-ghost">
              <ArrowLeft size={18} />
              Back
            </Link>
            <div style={{ flex: 1 }}>
              <h1 style={{ marginBottom: 'var(--space-unit)' }}>Self-Assessment</h1>
              <p style={{ color: 'var(--fg-muted)' }}>Discover your profile through values, interests, and skills</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div style={{ display: 'flex', gap: 'var(--space-unit)', overflowX: 'auto', paddingBottom: 'var(--space-unit)' }}>
            {progress.map((p, i) => (
              <div key={p.step} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', minWidth: 'fit-content' }}>
                <div
                  className={cn(
                    'flex items-center justify-center',
                    'w-10 h-10 rounded-full',
                    'font-medium text-sm',
                    'transition-all var(--transition-base)',
                    p.active ? 'bg-accent text-white' : p.complete ? 'bg-success text-white' : 'bg-bg-muted text-fg-subtle border border-border'
                  )}
                >
                  {p.complete && step !== p.step ? <CheckCircle size={16} /> : p.step}
                </div>
                {i < progress.length - 1 && (
                  <div
                    className={cn(
                      'h-1 flex-1 max-w-[100px] rounded',
                      'transition-all var(--transition-base)',
                      step > i + 1 ? 'bg-gradient-to-r from-accent to-secondary' : 'bg-border'
                    )}
                  />
                )}
                <span className={cn('text-xs font-medium whitespace-nowrap', p.active ? 'text-fg' : 'text-fg-muted')}>
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Values */}
        {step === 1 && (
          <section className="section animate-in">
            <div className="card">
              <div className="card-header">
                <div className="card-icon card-icon--accent"><Target size={20} /></div>
                <div className="card-title-group">
                  <h2 className="card-title">Step 1: Core Values</h2>
                  <p className="card-subtitle">Select 3–5 values that matter most to you in your career</p>
                </div>
              </div>
              <div className="card-content" style={{ maxHeight: '2000px', opacity: 1, marginTop: 0 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-unit)' }}>
                  {VALUES.map(({ id, label, desc, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => toggleValue(id)}
                      className={cn(
                        'p-4 rounded-lg border-2 transition-all var(--transition-base) text-left',
                        'hover:border-accent hover:bg-accent-soft',
                        values.includes(id)
                          ? 'border-accent bg-accent-soft'
                          : 'border-border bg-bg'
                      )}
                      style={{ minHeight: '100px' }}
                    >
                      <Icon size={24} className={cn('mb-2', values.includes(id) ? 'text-accent' : 'text-fg-muted')} />
                      <div className="font-semibold">{label}</div>
                      <div className="text-xs text-fg-subtle mt-1">{desc}</div>
                      {values.includes(id) && <CheckCircle size={16} className="text-accent mt-2" />}
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 'calc(var(--space-unit) * 3)', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setStep(2)}
                    disabled={values.length < 3}
                    className="btn btn-primary"
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Step 2: Interests */}
        {step === 2 && (
          <section className="section animate-in">
            <div className="card">
              <div className="card-header">
                <div className="card-icon card-icon--secondary"><Heart size={20} /></div>
                <div className="card-title-group">
                  <h2 className="card-title">Step 2: Interests</h2>
                  <p className="card-subtitle">Choose areas that excite you (select 3+)</p>
                </div>
              </div>
              <div className="card-content" style={{ maxHeight: '2000px', opacity: 1, marginTop: 0 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-unit)' }}>
                  {INTERESTS.map(({ id, label, icon: Icon, color }) => (
                    <button
                      key={id}
                      onClick={() => toggleInterest(id)}
                      className={cn(
                        'p-4 rounded-lg border-2 transition-all var(--transition-base) text-left flex items-center gap-3',
                        'hover:border-accent hover:bg-accent-soft',
                        interests.includes(id)
                          ? 'border-accent bg-accent-soft'
                          : 'border-border bg-bg'
                      )}
                    >
                      <div className={cn(
                        'p-3 rounded-lg',
                        color === 'accent' && 'bg-accent-soft text-accent',
                        color === 'secondary' && 'bg-secondary-soft text-secondary',
                        color === 'success' && 'bg-success-soft text-success',
                        color === 'warning' && 'bg-warning-soft text-warning'
                      )}>
                        <Icon size={24} />
                      </div>
                      <span className="font-medium">{label}</span>
                      {interests.includes(id) && <CheckCircle size={18} className="text-accent ml-auto" />}
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 'calc(var(--space-unit) * 3)', display: 'flex', gap: 'var(--space-unit)', justifyContent: 'flex-end' }}>
                  <button onClick={() => setStep(1)} className="btn btn-outline"><ArrowLeft size={18} /> Back</button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={interests.length < 3}
                    className="btn btn-primary"
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Step 3: Skills */}
        {step === 3 && (
          <section className="section animate-in">
            <div className="card">
              <div className="card-header">
                <div className="card-icon card-icon--success"><Brain size={20} /></div>
                <div className="card-title-group">
                  <h2 className="card-title">Step 3: Skills</h2>
                  <p className="card-subtitle">Rate your current proficiency (select 3+ strengths)</p>
                </div>
              </div>
              <div className="card-content" style={{ maxHeight: '2000px', opacity: 1, marginTop: 0 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-unit)' }}>
                  {SKILLS.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => toggleSkill(id)}
                      className={cn(
                        'p-4 rounded-lg border-2 transition-all var(--transition-base) text-left flex items-center gap-3',
                        'hover:border-secondary hover:bg-secondary-soft',
                        skills.includes(id)
                          ? 'border-secondary bg-secondary-soft'
                          : 'border-border bg-bg'
                      )}
                    >
                      <div className="p-3 rounded-lg bg-secondary-soft text-secondary">
                        <Icon size={24} />
                      </div>
                      <span className="font-medium">{label}</span>
                      {skills.includes(id) && <CheckCircle size={18} className="text-secondary ml-auto" />}
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 'calc(var(--space-unit) * 3)', display: 'flex', gap: 'var(--space-unit)', justifyContent: 'flex-end' }}>
                  <button onClick={() => setStep(2)} className="btn btn-outline"><ArrowLeft size={18} /> Back</button>
                  <button
                    onClick={calculateMatches}
                    disabled={skills.length < 3}
                    className="btn btn-primary"
                  >
                    See My Matches <Sparkles size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Step 4: Results */}
        {step === 4 && results && (
          <section className="section animate-in">
            <div className="card">
              <div className="card-header">
                <div className="card-icon card-icon--accent"><Sparkles size={20} /></div>
                <div className="card-title-group">
                  <h2 className="card-title">Your Major Matches</h2>
                  <p className="card-subtitle">Ranked by alignment with your values, interests, and skills</p>
                </div>
              </div>
              <div className="card-content" style={{ maxHeight: '2000px', opacity: 1, marginTop: 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                  {results.slice(0, 4).map((major, index) => (
                    <Link
                      key={major.id}
                      href={`/explorer/${major.id}`}
                      className={cn(
                        'p-4 rounded-lg border transition-all var(--transition-base) flex items-start gap-4',
                        'hover:border-accent hover:bg-accent-soft hover:shadow-md',
                        index === 0 ? 'border-accent bg-accent-soft' : 'border-border bg-bg'
                      )}
                    >
                      <div className={cn(
                        'flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl',
                        index === 0 ? 'bg-accent text-white' : 'bg-bg-muted text-fg-muted border border-border'
                      )}>
                        {index + 1}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', marginBottom: 'var(--space-unit)' }}>
                          <h3 className="text-lg font-semibold">{major.name}</h3>
                          <span className={cn(
                            'px-2 py-1 rounded-full text-xs font-medium',
                            index === 0 ? 'bg-accent-soft text-accent' : 'bg-bg-muted text-fg-muted'
                          )}>
                            {major.match}% Match
                          </span>
                        </div>
                        <p className="text-sm text-fg-muted mb-2">{major.description}</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                          {major.tags.map(tag => (
                            <span key={tag} className="pill pill--muted">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-fg-subtle flex-shrink-0 mt-1" />
                    </Link>
                  ))}
                </div>

                <div style={{ marginTop: 'calc(var(--space-unit) * 4)', paddingTop: 'calc(var(--space-unit) * 3)', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-unit)', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Link href="/explorer" className="btn btn-outline">
                      <GraduationCap size={18} />
                      Explore All Majors
                    </Link>
                    <Link href="/plan" className="btn btn-primary">
                      <Calendar size={18} />
                      Build Action Plan
                    </Link>
                    <button
                      onClick={() => { setStep(1); setValues([]); setInterests([]); setSkills([]); }}
                      className="btn btn-ghost"
                    >
                      <ArrowLeft size={18} />
                      Retake Assessment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="footnote">
          <p>Gies Pathfinder &nbsp;|&nbsp; Self-Assessment &nbsp;|&nbsp; BUS 401 Purpose Project</p>
        </footer>
      </main>
    </>
  )
}