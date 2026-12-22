'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Filter,
  ChevronRight,
  GraduationCap,
  Briefcase,
  BookOpen,
  Users,
  TrendingUp,
  DollarSign,
  Search,
  X,
  ChevronDown,
  Star,
  MapPin,
  Linkedin,
  ExternalLink,
  Clock,
  CheckCircle,
  Calculator,
  Palette,
  Calendar,
  Globe,
  Target,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const MAJORS = [
  {
    id: 'finance',
    name: 'Finance',
    shortDesc: 'Corporate finance, investment banking, asset management, financial planning',
    fullDesc: 'Finance focuses on the management of money, investments, and financial systems. Students learn to analyze financial statements, value assets, manage risk, and make strategic financial decisions for corporations and individuals.',
    icon: DollarSign,
    color: 'accent',
    tags: ['Quantitative', 'High Earning', 'Fast-paced', 'Analytical'],
    courses: [
      { code: 'FIN 300', name: 'Financial Markets', credits: 3 },
      { code: 'FIN 321', name: 'Investments', credits: 3 },
      { code: 'FIN 411', name: 'Corporate Finance', credits: 3 },
      { code: 'FIN 423', name: 'Derivatives & Risk Management', credits: 3 },
      { code: 'FIN 431', name: 'International Finance', credits: 3 },
    ],
    careerPaths: [
      { title: 'Investment Banking Analyst', medianSalary: '$100K+', growth: 'High', companies: ['Goldman Sachs', 'JPMorgan', 'Morgan Stanley'] },
      { title: 'Corporate Financial Analyst', medianSalary: '$70-90K', growth: 'High', companies: ['Fortune 500', 'Tech Companies', 'Consulting'] },
      { title: 'Wealth Management Advisor', medianSalary: '$60-120K', growth: 'High', companies: ['Morgan Stanley', 'Merrill Lynch', 'Independent'] },
      { title: 'FinTech Product Manager', medianSalary: '$90-140K', growth: 'Very High', companies: ['Stripe', 'Robinhood', 'Plaid'] },
    ],
    alumni: [
      { name: 'Sarah Chen', role: 'Investment Banking Analyst', company: 'Goldman Sachs', year: '2022', linkedin: '#' },
      { name: 'Marcus Johnson', role: 'Corporate Finance', company: 'Apple', year: '2021', linkedin: '#' },
      { name: 'Emily Rodriguez', role: 'FinTech PM', company: 'Stripe', year: '2023', linkedin: '#' },
    ],
    stats: { medianSalary: '$78K', employmentRate: '96%', avgInternships: 2.3 },
  },
  {
    id: 'accountancy',
    name: 'Accountancy',
    shortDesc: 'Financial reporting, auditing, taxation, advisory services',
    fullDesc: 'Accountancy provides the foundation for understanding business through financial reporting, auditing, and taxation. Students develop expertise in GAAP, IFRS, tax law, and advisory services, preparing for CPA certification and diverse career paths.',
    icon: Calculator,
    color: 'secondary',
    tags: ['Structured', 'CPA Path', 'Detail-oriented', 'Stable'],
    courses: [
      { code: 'ACCY 301', name: 'Financial Reporting I', credits: 3 },
      { code: 'ACCY 302', name: 'Financial Reporting II', credits: 3 },
      { code: 'ACCY 312', name: 'Cost Accounting', credits: 3 },
      { code: 'ACCY 405', name: 'Auditing Standards', credits: 3 },
      { code: 'ACCY 410', name: 'Taxation', credits: 3 },
    ],
    careerPaths: [
      { title: 'Audit Associate', medianSalary: '$65-75K', growth: 'Steady', companies: ['Big 4', 'Regional Firms'] },
      { title: 'Tax Associate', medianSalary: '$65-80K', growth: 'Steady', companies: ['Big 4', 'Corporate Tax Depts'] },
      { title: 'Corporate Accountant', medianSalary: '$60-85K', growth: 'High', companies: ['Fortune 500', 'Startups'] },
      { title: 'Forensic Accountant', medianSalary: '$75-110K', growth: 'High', companies: ['FBI', 'Consulting Firms', 'Big 4'] },
    ],
    alumni: [
      { name: 'David Park', role: 'Audit Senior', company: 'Deloitte', year: '2021', linkedin: '#' },
      { name: 'Lisa Thompson', role: 'Tax Manager', company: 'PwC', year: '2020', linkedin: '#' },
      { name: 'James Wilson', role: 'Controller', company: 'Startup', year: '2022', linkedin: '#' },
    ],
    stats: { medianSalary: '$68K', employmentRate: '98%', avgInternships: 2.1 },
  },
  {
    id: 'marketing',
    name: 'Marketing',
    shortDesc: 'Brand management, digital marketing, consumer insights, product marketing',
    fullDesc: 'Marketing bridges creativity and analytics to understand consumer behavior and drive business growth. Students master brand strategy, digital marketing, market research, and product marketing across industries from CPG to tech.',
    icon: Palette,
    color: 'success',
    tags: ['Creative', 'Consumer-focused', 'Dynamic', 'Data-driven'],
    courses: [
      { code: 'BADM 320', name: 'Marketing Management', credits: 3 },
      { code: 'BADM 322', name: 'Consumer Behavior', credits: 3 },
      { code: 'BADM 325', name: 'Marketing Research', credits: 3 },
      { code: 'BADM 420', name: 'Digital Marketing', credits: 3 },
      { code: 'BADM 425', name: 'Brand Strategy', credits: 3 },
    ],
    careerPaths: [
      { title: 'Brand Manager', medianSalary: '$80-120K', growth: 'High', companies: ['P&G', 'Unilever', 'PepsiCo'] },
      { title: 'Digital Marketing Specialist', medianSalary: '$55-85K', growth: 'Very High', companies: ['Google', 'Meta', 'Agencies'] },
      { title: 'Product Marketing Manager', medianSalary: '$90-140K', growth: 'Very High', companies: ['Tech Companies', 'SaaS'] },
      { title: 'Growth Marketer', medianSalary: '$70-120K', growth: 'Very High', companies: ['Startups', 'Scale-ups'] },
    ],
    alumni: [
      { name: 'Amanda Foster', role: 'Brand Manager', company: 'Procter & Gamble', year: '2021', linkedin: '#' },
      { name: 'Kevin Liu', role: 'Growth Marketing Lead', company: 'Airbnb', year: '2022', linkedin: '#' },
      { name: 'Rachel Kim', role: 'Product Marketing', company: 'Salesforce', year: '2023', linkedin: '#' },
    ],
    stats: { medianSalary: '$72K', employmentRate: '94%', avgInternships: 1.8 },
  },
  {
    id: 'is',
    name: 'Information Systems',
    shortDesc: 'Business analytics, systems analysis, IT consulting, data management',
    fullDesc: 'Information Systems sits at the intersection of business and technology. Students learn to design, implement, and manage information systems that solve business problems, with focus on analytics, process optimization, and digital transformation.',
    icon: Globe,
    color: 'warning',
    tags: ['Technical', 'High Demand', 'Problem-solving', 'Versatile'],
    courses: [
      { code: 'BADM 350', name: 'IT for Networked Organizations', credits: 3 },
      { code: 'BADM 352', name: 'Database Management', credits: 3 },
      { code: 'BADM 353', name: 'Systems Analysis & Design', credits: 3 },
      { code: 'BADM 452', name: 'Business Analytics', credits: 3 },
      { code: 'BADM 455', name: 'Digital Innovation', credits: 3 },
    ],
    careerPaths: [
      { title: 'Business Analyst', medianSalary: '$70-95K', growth: 'Very High', companies: ['Consulting', 'Tech', 'Finance'] },
      { title: 'IT Consultant', medianSalary: '$75-110K', growth: 'High', companies: ['Deloitte', 'Accenture', 'IBM'] },
      { title: 'Product Manager', medianSalary: '$90-150K', growth: 'Very High', companies: ['Tech Giants', 'Startups'] },
      { title: 'Data Analyst/Scientist', medianSalary: '$80-130K', growth: 'Very High', companies: ['All Industries'] },
    ],
    alumni: [
      { name: 'Michael Chang', role: 'Product Manager', company: 'Microsoft', year: '2021', linkedin: '#' },
      { name: 'Priya Patel', role: 'Business Analyst', company: 'McKinsey', year: '2022', linkedin: '#' },
      { name: 'Alex Rivera', role: 'Data Scientist', company: 'Netflix', year: '2023', linkedin: '#' },
    ],
    stats: { medianSalary: '$85K', employmentRate: '97%', avgInternships: 2.0 },
  },
  {
    id: 'scm',
    name: 'Supply Chain Management',
    shortDesc: 'Logistics, procurement, operations, global supply chain strategy',
    fullDesc: 'Supply Chain Management optimizes the flow of goods, information, and finances from raw materials to end customers. Students master logistics, procurement, demand planning, and global supply chain strategy using analytics and technology.',
    icon: TrendingUp,
    color: 'accent',
    tags: ['Operations', 'Global', 'Analytical', 'Essential'],
    courses: [
      { code: 'BADM 335', name: 'Supply Chain Fundamentals', credits: 3 },
      { code: 'BADM 336', name: 'Logistics & Transportation', credits: 3 },
      { code: 'BADM 435', name: 'Procurement & Sourcing', credits: 3 },
      { code: 'BADM 438', name: 'Supply Chain Analytics', credits: 3 },
      { code: 'BADM 440', name: 'Global SCM Strategy', credits: 3 },
    ],
    careerPaths: [
      { title: 'Supply Chain Analyst', medianSalary: '$65-85K', growth: 'High', companies: ['Manufacturing', 'Retail', 'Logistics'] },
      { title: 'Procurement Specialist', medianSalary: '$60-90K', growth: 'High', companies: ['Fortune 500', 'Consulting'] },
      { title: 'Logistics Manager', medianSalary: '$75-110K', growth: 'High', companies: ['Amazon', 'FedEx', 'Manufacturing'] },
      { title: 'Operations Manager', medianSalary: '$80-120K', growth: 'High', companies: ['Various Industries'] },
    ],
    alumni: [
      { name: 'Tom Anderson', role: 'SCM Analyst', company: 'Caterpillar', year: '2021', linkedin: '#' },
      { name: 'Nina Patel', role: 'Procurement Lead', company: 'Target', year: '2022', linkedin: '#' },
      { name: 'Carlos Mendez', role: 'Operations Manager', company: 'Amazon', year: '2023', linkedin: '#' },
    ],
    stats: { medianSalary: '$71K', employmentRate: '95%', avgInternships: 1.9 },
  },
  {
    id: 'mgmt',
    name: 'Management',
    shortDesc: 'Organizational behavior, HR, entrepreneurship, strategic leadership',
    fullDesc: 'Management develops leaders who understand people, organizations, and strategy. Students explore organizational behavior, human resources, entrepreneurship, and strategic leadership to drive organizational effectiveness and innovation.',
    icon: Users,
    color: 'secondary',
    tags: ['People-focused', 'Versatile', 'Leadership', 'Strategic'],
    courses: [
      { code: 'BADM 310', name: 'Organizational Behavior', credits: 3 },
      { code: 'BADM 311', name: 'Human Resource Management', credits: 3 },
      { code: 'BADM 312', name: 'Strategic Management', credits: 3 },
      { code: 'BADM 410', name: 'Entrepreneurship', credits: 3 },
      { code: 'BADM 415', name: 'Leadership & Teams', credits: 3 },
    ],
    careerPaths: [
      { title: 'HR Generalist', medianSalary: '$55-80K', growth: 'Steady', companies: ['All Industries'] },
      { title: 'Management Consultant', medianSalary: '$85-130K', growth: 'High', companies: ['MBB', 'Big 4', 'Boutique'] },
      { title: 'Operations Manager', medianSalary: '$70-100K', growth: 'High', companies: ['Various'] },
      { title: 'Founder/Entrepreneur', medianSalary: 'Variable', growth: 'High', companies: ['Startups', 'Self-employed'] },
    ],
    alumni: [
      { name: 'Jessica Brown', role: 'HR Business Partner', company: 'Google', year: '2021', linkedin: '#' },
      { name: "Ryan O'Connor", role: 'Consultant', company: 'Bain', year: '2022', linkedin: '#' },
      { name: 'Maria Santos', role: 'Founder', company: 'EdTech Startup', year: '2023', linkedin: '#' },
    ],
    stats: { medianSalary: '$65K', employmentRate: '93%', avgInternships: 1.7 },
  },
  {
    id: 'busadmin',
    name: 'Business Administration',
    shortDesc: 'Broad business foundation, flexible curriculum, interdisciplinary',
    fullDesc: 'Business Administration offers maximum flexibility for students who want a broad business education or have interdisciplinary interests. Students customize their curriculum across concentrations while building a strong general business foundation.',
    icon: BookOpen,
    color: 'success',
    tags: ['Flexible', 'Broad', 'Customizable', 'Interdisciplinary'],
    courses: [
      { code: 'Core Curriculum', name: 'All Business Core Courses', credits: '30+' },
      { code: 'Electives', name: 'Customizable Concentration Courses', credits: '18+' },
      { code: 'Interdisciplinary', name: 'Cross-college Options', credits: '6+' },
    ],
    careerPaths: [
      { title: 'General Management Rotational', medianSalary: '$65-90K', growth: 'High', companies: ['Fortune 500', 'Leadership Programs'] },
      { title: 'Sales/Business Development', medianSalary: '$60-120K', growth: 'High', companies: ['Tech', 'Services', 'Manufacturing'] },
      { title: 'Project Manager', medianSalary: '$70-100K', growth: 'High', companies: ['Various Industries'] },
      { title: 'Entrepreneur', medianSalary: 'Variable', growth: 'High', companies: ['Self-employed', 'Startups'] },
    ],
    alumni: [
      { name: 'Andrew Kim', role: 'Rotational Program', company: 'GE', year: '2021', linkedin: '#' },
      { name: 'Sofia Garcia', role: 'Business Development', company: 'Salesforce', year: '2022', linkedin: '#' },
      { name: 'Tyler Brooks', role: 'Project Manager', company: 'Epic Systems', year: '2023', linkedin: '#' },
    ],
    stats: { medianSalary: '$67K', employmentRate: '92%', avgInternships: 1.6 },
  },
]

const FILTER_OPTIONS = {
  categories: ['All', 'Quantitative', 'Creative', 'Technical', 'Operations', 'People-focused', 'Flexible'],
  salaryRanges: ['All', '$50-70K', '$70-90K', '$90-120K', '$120K+'],
  growthRates: ['All', 'Steady', 'High', 'Very High'],
}

export default function ExplorerPage() {
  const [selectedMajor, setSelectedMajor] = useState<typeof MAJORS[0] | null>(null)
  const [filters, setFilters] = useState({ category: 'All', salary: 'All', growth: 'All', search: '' })
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [compareIds, setCompareIds] = useState<string[]>([])

  const filteredMajors = useMemo(() => {
    return MAJORS.filter(major => {
      if (filters.search && !major.name.toLowerCase().includes(filters.search.toLowerCase()) &&
          !major.shortDesc.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      if (filters.category !== 'All' && !major.tags.includes(filters.category)) {
        return false
      }
      if (filters.salary !== 'All') {
        const salary = parseInt(major.stats.medianSalary.replace(/[^0-9]/g, ''))
        const [min, max] = filters.salary.split('-').map(s => parseInt(s.replace(/[^0-9]/g, '')))
        if (salary < min || (max && salary > max)) return false
      }
      if (filters.growth !== 'All' && !major.careerPaths.some(cp => cp.growth === filters.growth)) {
        return false
      }
      return true
    })
  }, [filters])

  const toggleCompare = (id: string) => {
    setCompareIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id].slice(0, 3))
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
              <h1 style={{ marginBottom: 'var(--space-unit)' }}>Major Explorer</h1>
              <p style={{ color: 'var(--fg-muted)' }}>Compare all Gies concentrations side by side</p>
            </div>
            <Link href="/assessment" className="btn btn-primary"><Target size={18} /> Start Assessment</Link>
          </div>

          {/* Filters */}
          <div className="card" style={{ padding: 'calc(var(--space-unit) * 3)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)', alignItems: 'flex-end' }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <label className="label">Search Majors</label>
                <div style={{ position: 'relative' }}>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" size={18} />
                  <input
                    type="text"
                    placeholder="Search by name, description..."
                    value={filters.search}
                    onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="input pl-10"
                  />
                </div>
              </div>
              <div style={{ minWidth: 160 }}>
                <label className="label">Category</label>
                <select value={filters.category} onChange={e => setFilters(prev => ({ ...prev, category: e.target.value }))} className="input">
                  {FILTER_OPTIONS.categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ minWidth: 160 }}>
                <label className="label">Median Salary</label>
                <select value={filters.salary} onChange={e => setFilters(prev => ({ ...prev, salary: e.target.value }))} className="input">
                  {FILTER_OPTIONS.salaryRanges.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ minWidth: 140 }}>
                <label className="label">Growth Rate</label>
                <select value={filters.growth} onChange={e => setFilters(prev => ({ ...prev, growth: e.target.value }))} className="input">
                  {FILTER_OPTIONS.growthRates.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              {(filters.category !== 'All' || filters.salary !== 'All' || filters.growth !== 'All' || filters.search) && (
                <button onClick={() => setFilters({ category: 'All', salary: 'All', growth: 'All', search: '' })} className="btn btn-ghost h-fit">
                  <X size={16} /> Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Compare Bar */}
        {compareIds.length > 0 && (
          <div className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit) * 4)' }}>
            <div className="card" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <span className="font-medium text-accent">Comparing {compareIds.length} of 3:</span>
                  {compareIds.map(id => {
                    const major = MAJORS.find(m => m.id === id)
                    return major && (
                      <span key={id} className="pill pill--accent" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {major.name}
                        <button onClick={() => toggleCompare(id)} className="ml-1 hover:text-accent-hover"><X size={12} /></button>
                      </span>
                    )
                  })}
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-unit)' }}>
                  <Link href={`/explorer/compare?ids=${compareIds.join(',')}`} className="btn btn-primary">
                    <ChevronRight size={18} /> Compare Side-by-Side
                  </Link>
                  <button onClick={() => setCompareIds([])} className="btn btn-ghost">Clear</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Majors Grid/List */}
        <section className="section animate-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 3)', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
            <h2 style={{ margin: 0 }}>{filteredMajors.length} Concentrations</h2>
            <div style={{ display: 'flex', gap: 'var(--space-unit)' }}>
              <button onClick={() => setViewMode('grid')} className={cn('btn', viewMode === 'grid' ? 'btn-primary' : 'btn-outline')}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  <div className="w-2 h-2 rounded bg-current"></div>
                  <div className="w-2 h-2 rounded bg-current"></div>
                  <div className="w-2 h-2 rounded bg-current"></div>
                </div>
              </button>
              <button onClick={() => setViewMode('list')} className={cn('btn', viewMode === 'list' ? 'btn-primary' : 'btn-outline')}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <div className="w-6 h-2 rounded bg-current"></div>
                  <div className="w-6 h-2 rounded bg-current"></div>
                  <div className="w-6 h-2 rounded bg-current"></div>
                </div>
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="deliverables-grid">
              {filteredMajors.map(major => (
                <MajorCard
                  key={major.id}
                  major={major}
                  onClick={() => setSelectedMajor(major)}
                  onCompareClick={(e) => { e.stopPropagation(); toggleCompare(major.id) }}
                  isCompared={compareIds.includes(major.id)}
                />
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
              {filteredMajors.map(major => (
                <MajorListItem
                  key={major.id}
                  major={major}
                  onClick={() => setSelectedMajor(major)}
                  onCompareClick={(e) => { e.stopPropagation(); toggleCompare(major.id) }}
                  isCompared={compareIds.includes(major.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="footnote">
          <p>Gies Pathfinder &nbsp;|&nbsp; Major Explorer &nbsp;|&nbsp; BUS 401 Purpose Project</p>
        </footer>

        {/* Major Detail Modal */}
        {selectedMajor && (
          <MajorDetailModal major={selectedMajor} onClose={() => setSelectedMajor(null)} />
        )}
      </main>
    </>
  )
}

// Major Card Component
function MajorCard({ major, onClick, onCompareClick, isCompared }: { major: typeof MAJORS[0]; onClick: () => void; onCompareClick: (e: React.MouseEvent) => void; isCompared: boolean }) {
  const Icon = major.icon
  const colorClasses = {
    accent: 'bg-accent-soft text-accent border-accent',
    secondary: 'bg-secondary-soft text-secondary border-secondary',
    success: 'bg-success-soft text-success border-success',
    warning: 'bg-warning-soft text-warning border-warning',
  }

  return (
    <article
      className={cn(
        'deliverable-card cursor-pointer relative overflow-visible',
        isCompared && 'ring-2 ring-accent'
      )}
      onClick={onClick}
    >
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={onCompareClick}
          className={cn(
            'p-2 rounded-full transition-colors',
            isCompared ? 'bg-accent text-white' : 'bg-bg-elevated text-fg-muted hover:bg-accent-soft hover:text-accent border border-border'
          )}
          aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
        >
          <CheckCircle size={16} className={cn(isCompared ? 'text-white' : 'text-transparent')} />
        </button>
      </div>

      <div className="deliverable-number" style={{ opacity: 0.1 }}>{MAJORS.findIndex(m => m.id === major.id) + 1}</div>

      <div className={cn('p-3 rounded-lg mb-3 w-fit', colorClasses[major.color as keyof typeof colorClasses])}>
        <Icon size={28} />
      </div>

      <h3 className="deliverable-title">{major.name}</h3>
      <p className="deliverable-desc">{major.shortDesc}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)', marginTop: 'var(--space-unit)' }}>
        {major.tags.slice(0, 3).map(tag => (
          <span key={tag} className="pill pill--muted">{tag}</span>
        ))}
      </div>

      <div style={{ marginTop: 'calc(var(--space-unit) * 2)', paddingTop: 'calc(var(--space-unit) * 2)', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
        <span>{major.stats.medianSalary} median</span>
        <span>{major.stats.employmentRate} employed</span>
      </div>
    </article>
  )
}

// Major List Item Component
function MajorListItem({ major, onClick, onCompareClick, isCompared }: { major: typeof MAJORS[0]; onClick: () => void; onCompareClick: (e: React.MouseEvent) => void; isCompared: boolean }) {
  const Icon = major.icon
  const colorClasses = {
    accent: 'bg-accent-soft text-accent',
    secondary: 'bg-secondary-soft text-secondary',
    success: 'bg-success-soft text-success',
    warning: 'bg-warning-soft text-warning',
  }

  return (
    <article
      className={cn(
        'card flex items-center gap-4 cursor-pointer p-4',
        isCompared && 'ring-2 ring-accent'
      )}
      onClick={onClick}
      style={{ minHeight: '120px' }}
    >
      <div className="flex-shrink-0">
        <div className={cn('p-3 rounded-lg w-14 h-14 flex items-center justify-center', colorClasses[major.color as keyof typeof colorClasses])}>
          <Icon size={28} />
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 className="text-lg font-semibold mb-1">{major.name}</h3>
        <p className="text-fg-muted text-sm mb-2">{major.shortDesc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
          {major.tags.map(tag => (
            <span key={tag} className="pill pill--muted">{tag}</span>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'right', minWidth: '160px' }}>
        <div className="font-semibold text-accent">{major.stats.medianSalary}</div>
        <div className="text-xs text-fg-muted">{major.stats.employmentRate} employed</div>
      </div>

      <button
        onClick={onCompareClick}
        className={cn(
          'p-2 rounded-lg transition-colors flex-shrink-0',
          isCompared ? 'bg-accent text-white' : 'bg-bg-muted text-fg-muted hover:bg-accent-soft hover:text-accent'
        )}
        aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
      >
        <CheckCircle size={18} className={cn(isCompared ? 'text-white' : 'text-transparent')} />
      </button>
    </article>
  )
}

// Major Detail Modal Component
function MajorDetailModal({ major, onClose }: { major: typeof MAJORS[0]; onClose: () => void }) {
  const Icon = major.icon
  const colorClasses = {
    accent: 'bg-accent-soft text-accent border-accent',
    secondary: 'bg-secondary-soft text-secondary border-secondary',
    success: 'bg-success-soft text-success border-success',
    warning: 'bg-warning-soft text-warning border-warning',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="card w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'calc(var(--space-unit) * 3)', paddingBottom: 'calc(var(--space-unit) * 3)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit) * 2' }}>
            <div className={cn('p-4 rounded-xl', colorClasses[major.color as keyof typeof colorClasses])}>
              <Icon size={32} />
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-unit)' }}>{major.name}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                {major.tags.map(tag => (
                  <span key={tag} className="pill pill--muted">{tag}</span>
                ))}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost p-2"><X size={20} /></button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'calc(var(--space-unit) * 4)' }}>
          {/* Left Column */}
          <div>
            <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Overview</h3>
            <p style={{ color: 'var(--fg-muted)', lineHeight: 1.7, marginBottom: 'calc(var(--space-unit) * 4)' }}>{major.fullDesc}</p>

            <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Key Courses</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
              {major.courses.map((course, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-bg-muted border border-border">
                  <div>
                    <div className="font-medium">{course.code}</div>
                    <div className="text-sm text-fg-muted">{course.name}</div>
                  </div>
                  <span className="pill pill--muted">{course.credits} credits</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Career Outcomes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)', marginBottom: 'calc(var(--space-unit) * 4)' }}>
              {major.careerPaths.map((path, i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-bg">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-unit)' }}>
                    <div>
                      <div className="font-medium">{path.title}</div>
                      <div className="text-sm text-fg-muted">{path.companies.join(' • ')}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-accent">{path.medianSalary}</div>
                      <span className="pill pill--muted">{path.growth} Growth</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Alumni Network</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
              {major.alumni.map((alum, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-bg-muted border border-border">
                  <div className="w-10 h-10 rounded-full bg-accent-soft text-accent flex items-center justify-center font-medium">
                    {alum.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="font-medium truncate">{alum.name}</div>
                    <div className="text-sm text-fg-muted truncate">{alum.role} at {alum.company} • Class of {alum.year}</div>
                  </div>
                  <a href={alum.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost p-2" aria-label="Connect on LinkedIn">
                    <Linkedin size={18} />
                  </a>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'calc(var(--space-unit) * 4)', display: 'flex', gap: 'var(--space-unit)', flexWrap: 'wrap' }}>
              <Link href={`/plan?major=${major.id}`} className="btn btn-primary">
                <Calendar size={18} /> Build Plan for {major.name}
              </Link>
              <Link href={`/mapper?major=${major.id}`} className="btn btn-outline">
                <Briefcase size={18} /> View Career Map
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}