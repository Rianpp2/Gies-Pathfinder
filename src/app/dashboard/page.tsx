'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Users,
  TrendingUp,
  BarChart2,
  PieChart,
  GraduationCap,
  Target,
  BookOpen,
  Briefcase,
  Calendar,
  AlertCircle,
  CheckCircle,
  Download,
  Filter,
  Search,
  ChevronRight,
  Menu,
  X,
  Settings,
  Shield,
  Bell,
  UserPlus,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock data for dashboard
const MOCK_STATS = {
  totalStudents: 247,
  activeThisWeek: 89,
  assessmentsCompleted: 156,
  plansCreated: 112,
  majorsExplored: 134,
  avgClarityScore: 4.2,
}

const MAJOR_DISTRIBUTION = [
  { major: 'Finance', count: 52, percentage: 21, color: 'accent' },
  { major: 'Accountancy', count: 38, percentage: 15, color: 'secondary' },
  { major: 'Marketing', count: 31, percentage: 13, color: 'success' },
  { major: 'Information Systems', count: 45, percentage: 18, color: 'warning' },
  { major: 'Supply Chain', count: 28, percentage: 11, color: 'accent' },
  { major: 'Management', count: 24, percentage: 10, color: 'secondary' },
  { major: 'Bus Admin', count: 29, percentage: 12, color: 'success' },
]

const TREND_DATA = [
  { week: 'Week 1', assessments: 12, plans: 8, logins: 45 },
  { week: 'Week 2', assessments: 28, plans: 15, logins: 78 },
  { week: 'Week 3', assessments: 45, plans: 28, logins: 112 },
  { week: 'Week 4', assessments: 38, plans: 32, logins: 95 },
  { week: 'Week 5', assessments: 52, plans: 41, logins: 134 },
  { week: 'Week 6', assessments: 41, plans: 38, logins: 108 },
  { week: 'Week 7', assessments: 35, plans: 31, logins: 92 },
  { week: 'Week 8', assessments: 29, plans: 26, logins: 87 },
]

const STUDENT_ALERTS = [
  { id: 1, name: 'Alex Chen', major: 'Undecided', lastActive: '14 days ago', risk: 'high', reason: 'No assessment started', action: 'Send reminder' },
  { id: 2, name: 'Maria Rodriguez', major: 'Finance', lastActive: '21 days ago', risk: 'high', reason: 'Plan incomplete', action: 'Schedule check-in' },
  { id: 3, name: 'James Wilson', major: 'Marketing', lastActive: '10 days ago', risk: 'medium', reason: 'Low engagement', action: 'Send resources' },
  { id: 4, name: 'Priya Patel', major: 'IS', lastActive: '18 days ago', risk: 'medium', reason: 'Only 1 login', action: 'Outreach email' },
  { id: 5, name: 'Tom Anderson', major: 'Accountancy', lastActive: '7 days ago', risk: 'low', reason: 'On track', action: 'None needed' },
]

const RECENT_ACTIVITY = [
  { id: 1, student: 'Sarah Kim', action: 'Completed Self-Assessment', major: 'Finance', time: '2 hours ago', type: 'assessment' },
  { id: 2, student: 'Michael Chang', action: 'Created Action Plan', major: 'IS', time: '4 hours ago', type: 'plan' },
  { id: 3, student: 'Emily Davis', action: 'Explored Marketing', major: 'Undecided', time: '5 hours ago', type: 'explorer' },
  { id: 4, student: 'David Park', action: 'Saved Career Path', major: 'Accountancy', time: '6 hours ago', type: 'mapper' },
  { id: 5, student: 'Lisa Thompson', action: 'Completed Assessment', major: 'Marketing', time: '8 hours ago', type: 'assessment' },
  { id: 6, student: 'Ryan O\'Connor', action: 'Built Semester Plan', major: 'Management', time: '1 day ago', type: 'plan' },
  { id: 7, student: 'Amanda Foster', action: 'Viewed Alumni Profiles', major: 'Finance', time: '1 day ago', type: 'mapper' },
  { id: 8, student: 'Kevin Liu', action: 'Compared Majors', major: 'IS', time: '1 day ago', type: 'explorer' },
]

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month')
  const [selectedMajorFilter, setSelectedMajorFilter] = useState<string>('all')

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

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed top-0 left-0 z-50 h-full w-64 bg-bg-elevated border-r border-border transform transition-transform duration-300 lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="p-4 border-b border-border">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
            <Target size={24} className="text-accent" />
            <span className="font-semibold text-lg">Gies Pathfinder</span>
          </div>
          <p className="text-xs text-fg-muted mt-1">Advisor Dashboard v2</p>
        </div>
        <nav className="p-4 space-y-1">
          <DashboardNavItem icon={<BarChart2 size={18} />} label="Overview" active={true} />
          <DashboardNavItem icon={<Users size={18} />} label="Students" />
          <DashboardNavItem icon={<BookOpen size={18} />} label="Assessments" />
          <DashboardNavItem icon={<Calendar size={18} />} label="Action Plans" />
          <DashboardNavItem icon={<GraduationCap size={18} />} label="Major Trends" />
          <DashboardNavItem icon={<AlertCircle size={18} />} label="Alerts" />
          <DashboardNavItem icon={<Settings size={18} />} label="Settings" />
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-bg-muted">
            <div className="w-8 h-8 rounded-full bg-accent-soft text-accent flex items-center justify-center">
              <UserPlus size={16} />
            </div>
            <div>
              <p className="font-medium text-sm">Dr. Sarah Mitchell</p>
              <p className="text-xs text-fg-muted">Academic Advisor</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="page lg:pl-64">
        {/* Top Bar */}
        <header className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit) * 4)', paddingTop: 'calc(var(--space-unit) * 2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
            <div>
              <button
                onClick={() => setSidebarOpen(true)}
                className="btn btn-ghost lg:hidden"
                aria-label="Open sidebar"
              >
                <Menu size={20} />
              </button>
              <h1 style={{ marginTop: 'var(--space-unit)', display: 'inline-block' }}>Advisor Dashboard</h1>
              <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', marginTop: '4px' }}>Anonymous aggregated trends for advising office</p>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-unit)', alignItems: 'center' }}>
              <select value={timeRange} onChange={e => setTimeRange(e.target.value as typeof timeRange)} className="input w-auto">
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button className="btn btn-outline"><Download size={16} /> Export Report</button>
              <button className="btn btn-ghost"><Bell size={18} /></button>
              <button className="btn btn-ghost"><LogOut size={18} /></button>
            </div>
          </div>
        </header>

        {/* Key Metrics */}
        <section className="section animate-in delay-1">
          <div className="stats-grid">
            <MetricCard
              icon={<Users size={24} />}
              label="Total Students"
              value={MOCK_STATS.totalStudents.toLocaleString()}
              change="+12% vs last month"
              changePositive={true}
              color="accent"
            />
            <MetricCard
              icon={<Target size={24} />}
              label="Active This Week"
              value={MOCK_STATS.activeThisWeek.toLocaleString()}
              change="+8% vs last week"
              changePositive={true}
              color="secondary"
            />
            <MetricCard
              icon={<CheckCircle size={24} />}
              label="Assessments Completed"
              value={MOCK_STATS.assessmentsCompleted.toLocaleString()}
              change="+23% vs last month"
              changePositive={true}
              color="success"
            />
            <MetricCard
              icon={<Calendar size={24} />}
              label="Action Plans Created"
              value={MOCK_STATS.plansCreated.toLocaleString()}
              change="+15% vs last month"
              changePositive={true}
              color="warning"
            />
          </div>
        </section>

        {/* Charts Row */}
        <section className="section animate-in delay-2">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'calc(var(--space-unit) * 3)' }}>
            {/* Major Distribution */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 3)' }}>
                <h3 style={{ margin: 0 }}>Major Interest Distribution</h3>
                <select value={selectedMajorFilter} onChange={e => setSelectedMajorFilter(e.target.value)} className="input w-auto">
                  <option value="all">All Students</option>
                  <option value="completed">Completed Assessment</option>
                  <option value="in-progress">In Progress</option>
                  <option value="not-started">Not Started</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                {MAJOR_DISTRIBUTION.map((item, i) => (
                  <div key={item.major} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                    <div className={cn('w-3 h-3 rounded', `bg-${item.color}`)} />
                    <span style={{ minWidth: '100px', fontWeight: 500 }}>{item.major}</span>
                    <div style={{ flex: 1, height: '8px', background: 'var(--bg-muted)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        className={cn('h-full rounded', `bg-${item.color}`)}
                        style={{ width: `${item.percentage}%`, transition: 'width 0.5s ease' }}
                      />
                    </div>
                    <span className="font-mono text-sm text-fg-muted w-16 text-right">{item.count} ({item.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement Trend */}
            <div className="card">
              <h3 style={{ marginBottom: 'calc(var(--space-unit) * 3)' }}>Engagement Trends</h3>
              <div style={{ height: '280px', display: 'flex', alignItems: 'flex-end', gap: 'var(--space-unit)', paddingBottom: 'var(--space-unit)' }}>
                {TREND_DATA.map((week, i) => (
                  <div key={week.week} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '200px', width: '100%' }}>
                      <div
                        className="bg-accent/60 hover:bg-accent transition-colors rounded-t"
                        style={{ width: '100%', height: `${(week.assessments / 52) * 100}%`, minHeight: '4px' }}
                        title={`Assessments: ${week.assessments}`}
                      />
                      <div
                        className="bg-secondary/60 hover:bg-secondary transition-colors rounded-t ml-1"
                        style={{ width: '100%', height: `${(week.plans / 41) * 100}%`, minHeight: '4px' }}
                        title={`Plans: ${week.plans}`}
                      />
                    </div>
                    <span className="text-xs text-fg-muted">{week.week}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 'calc(var(--space-unit) * 3)', marginTop: 'calc(var(--space-unit) * 2)', fontSize: 'var(--text-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <div className="w-3 h-3 rounded bg-accent/60" />
                  <span>Assessments</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <div className="w-3 h-3 rounded bg-secondary/60" />
                  <span>Action Plans</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <div className="w-3 h-3 rounded bg-fg-muted/30" />
                  <span>Logins</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts & Recent Activity */}
        <section className="section animate-in delay-3">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'calc(var(--space-unit) * 3)' }}>
            {/* Student Alerts */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 2)' }}>
                <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <AlertCircle size={20} className="text-warning" />
                  Students Needing Attention
                </h3>
                <span className="pill pill--warning">5 Alerts</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                {STUDENT_ALERTS.map(alert => (
                  <div key={alert.id} className="p-3 rounded-lg border border-border bg-bg">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-unit)' }}>
                      <div>
                        <div className="font-medium">{alert.name}</div>
                        <div className="text-sm text-fg-muted">{alert.major} • Last active: {alert.lastActive}</div>
                      </div>
                      <span className={cn('pill', alert.risk === 'high' ? 'pill--warning' : alert.risk === 'medium' ? 'pill--secondary' : 'pill--success')}>
                        {alert.risk.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="text-sm text-fg-muted">{alert.reason}</span>
                      <button className="btn btn-primary btn-sm">{alert.action}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Recent Student Activity</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                {RECENT_ACTIVITY.map(activity => {
                  const typeIcons = {
                    assessment: { icon: Target, color: 'accent' },
                    plan: { icon: Calendar, color: 'success' },
                    explorer: { icon: GraduationCap, color: 'secondary' },
                    mapper: { icon: Briefcase, color: 'warning' },
                  }
                  const { icon: Icon, color } = typeIcons[activity.type as keyof typeof typeIcons] || { icon: Target, color: 'accent' }
                  return (
                    <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-bg-muted transition-colors">
                      <div className={cn('p-2 rounded-lg', `bg-${color}-soft text-${color}`)}>
                        <Icon size={18} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="font-medium">{activity.student}</div>
                        <div className="text-sm text-fg-muted">{activity.action} • {activity.major}</div>
                      </div>
                      <span className="text-xs text-fg-subtle whitespace-nowrap">{activity.time}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footnote">
          <p>Gies Pathfinder &nbsp;|&nbsp; Advisor Dashboard v2 &nbsp;|&nbsp; BUS 401 Purpose Project &nbsp;|&nbsp; Data anonymized & aggregated</p>
        </footer>
      </main>
    </>
  )
}

// Helper Components
function DashboardNavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors',
        active
          ? 'bg-accent-soft text-accent'
          : 'text-fg-muted hover:bg-bg-muted hover:text-fg'
      )}
    >
      {icon}
      <span className={cn(active && 'font-medium')}>{label}</span>
    </button>
  )
}

function MetricCard({ icon, label, value, change, changePositive, color }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  changePositive: boolean;
  color: 'accent' | 'success' | 'secondary' | 'warning'
}) {
  return (
    <div className="stat-tile">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-unit)' }}>
        <div className={cn('p-2 rounded-lg', `bg-${color}-soft text-${color}`)}>
          {icon}
        </div>
        <span className={cn('text-xs font-medium', changePositive ? 'text-success' : 'text-warning')}>
          {changePositive ? '↑' : '↓'} {change.split(' ')[0]}
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="text-xs text-fg-subtle mt-1">{change.replace(/^[+-]\d+%\s/, '')}</div>
    </div>
  )
}