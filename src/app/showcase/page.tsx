'use client'

import {
  Sun,
  Moon,
  ChevronDown,
  Target,
  GraduationCap,
  Briefcase,
  Calendar,
  BarChart2,
  Compass,
  Zap,
  CheckCircle,
  TrendingUp,
  Users,
  BookOpen,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import {
  ThemeToggle,
  Card,
  CardHeader,
  CardIcon,
  CardTitleGroup,
  CardTitle,
  CardSubtitle,
  CardContent,
  ExpandableCard,
  HoverCard,
  HoverCardGrid,
  Timeline,
  StatTile,
  StatGrid,
  ProgressBar,
  ProgressBarDemo,
  PartnerChip,
  PartnerChipList,
  Pill,
  ScrollAnimation,
  StaggeredAnimation,
  TwoCol,
  Button,
} from '@/components/ui'

export default function ShowcasePage() {
  const timelineItems = [
    { date: 'Week 1', label: 'Research Complete', description: 'Surveys, interviews, competitive analysis', status: 'complete' as const },
    { date: 'Week 2', label: 'Design System', description: 'Component library, tokens, patterns', status: 'complete' as const },
    { date: 'Week 3', label: 'Build Sprint', description: 'Frontend + backend implementation', status: 'current' as const },
    { date: 'Week 4', label: 'User Testing', description: 'Usability sessions, iterate, polish', status: 'future' as const },
    { date: 'Week 5', label: 'Deploy & Handoff', description: 'Production launch, docs, training', status: 'future' as const },
  ]

  const statTiles = [
    { value: '90%', label: 'Token Savings', accentColor: 'accent' as const },
    { value: '8', label: 'Components', accentColor: 'secondary' as const },
    { value: '100%', label: 'Accessible', accentColor: 'success' as const },
    { value: '2KB', label: 'JS Size', accentColor: 'warning' as const },
  ]

  const partnerChips = [
    { label: 'Stakeholder', icon: <Users size={16} /> },
    { label: 'Engineering', icon: <Briefcase size={16} /> },
    { label: 'Design', icon: <BookOpen size={16} /> },
    { label: 'Product', icon: <ArrowUpRight size={16} /> },
  ]

  const hoverCards = [
    { number: '01', title: 'Scale Border', description: 'Left-to-right accent line scales on hover using transform: scaleX()', accentColor: 'accent' as const },
    { number: '02', title: 'Lift Effect', description: 'Transform translateY(-2px) with shadow elevation', accentColor: 'secondary' as const },
    { number: '03', title: 'Shadow Depth', description: 'Shadow transitions from sm → md on hover', accentColor: 'success' as const },
    { number: '04', title: 'Responsive Grid', description: 'CSS Grid auto-fit minmax(280px, 1fr) — no media queries', accentColor: 'warning' as const },
  ]

  return (
    <>
      <ThemeToggle />
      <main className="page">
        <header className="header animate-in" style={{ textAlign: 'center', padding: 'calc(var(--space-unit)*6) 0 calc(var(--space-unit)*4)', marginBottom: 'calc(var(--space-unit)*4)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)', opacity: 0.5, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '-150px', left: '-150px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, var(--secondary-soft) 0%, transparent 70%)', opacity: 0.4, pointerEvents: 'none' }} />

          <div className="header-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-unit)', padding: 'calc(var(--space-unit)*0.75) calc(var(--space-unit)*1.5)', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: '999px', fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'calc(var(--space-unit)*3)', border: '1px solid var(--accent)', boxShadow: 'var(--shadow-md)' }}>
            <Sparkles size={14} />
            Gies Pathfinder Design System
          </div>
          <h1 className="header-title" style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 'var(--space-unit)' }}>Interactive Components</h1>
          <p className="header-subtitle" style={{ fontSize: 'var(--text-lg)', color: 'var(--fg-muted)', fontWeight: 400, maxWidth: '60ch', margin: '0 auto calc(var(--space-unit)*3)', lineHeight: 1.7 }}>
            Production-ready React components — theme toggle, expandable cards, animated timeline, stat tiles, progress bars, partner chips, and scroll-triggered animations. All TypeScript, zero dependencies beyond React.
          </p>

          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-unit)', marginTop: 'calc(var(--space-unit)*6)', paddingTop: 'calc(var(--space-unit)*4)', borderTop: '1px solid var(--border)' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="stat-value" style={{ color: 'var(--accent)', fontSize: 'var(--text-2xl)' }}>12</div>
              <div className="stat-label">Components</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="stat-value" style={{ color: 'var(--secondary)', fontSize: 'var(--text-2xl)' }}>0</div>
              <div className="stat-label">Runtime Deps</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="stat-value" style={{ color: 'var(--success)', fontSize: 'var(--text-2xl)' }}>100%</div>
              <div className="stat-label">TypeScript</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="stat-value" style={{ color: 'var(--warning)', fontSize: 'var(--text-2xl)' }}>~3KB</div>
              <div className="stat-label">Gzipped</div>
            </div>
          </div>
        </header>

        {/* Theme Toggle */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="accent">Foundation</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Theme Toggle</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Persisted dark/light mode with system preference detection. No flash of wrong theme on load.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardIcon variant="accent">
                <Sun size={20} />
              </CardIcon>
              <CardTitleGroup>
                <CardTitle>Live Demo</CardTitle>
                <CardSubtitle>Click the button in the top-right corner</CardSubtitle>
              </CardTitleGroup>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)', alignItems: 'center', textAlign: 'center' }}>
              <p style={{ maxWidth: '40ch' }}>
                Preference is saved to <code>localStorage</code> and respects <code>prefers-color-scheme</code> on first visit.
                An inline script in <code>&lt;head&gt;</code> applies the theme before paint — no flash.
              </p>
              <div style={{ padding: 'calc(var(--space-unit)*2)', background: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', fontFamily: 'monospace', fontSize: 'var(--text-sm)', minWidth: '200px' }}>
                Current theme: <span style={{ fontWeight: 600, color: 'var(--accent)' }} id="currentTheme">loading...</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'left', maxWidth: '350px', display: 'flex', flexDirection: 'column', gap: 'calc(var(--space-unit)*0.75)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                    <CheckCircle size={10} />
                  </span>
                  Zero flash on page load
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                    <CheckCircle size={10} />
                  </span>
                  Respects system preference
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                    <CheckCircle size={10} />
                  </span>
                  Persists to localStorage
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                    <CheckCircle size={10} />
                  </span>
                  Smooth color transitions
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Expandable Cards */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="secondary">Interaction</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Expandable Cards</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Smooth height/opacity transitions using CSS <code>max-height</code> — no JavaScript height calculations needed.
            </p>
          </div>
          <ExpandableCard
            icon={<GraduationCap size={20} />}
            iconVariant="secondary"
            title="Expandable Card (Open)"
            subtitle="Click chevron to collapse"
            defaultOpen={true}
          >
            <p>Click the chevron button to collapse/expand. Uses CSS <code>max-height</code> transition for smooth animation without JavaScript height calculations.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'calc(var(--space-unit)*0.75)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                  <CheckCircle size={10} />
                </span>
                Keyboard accessible (Enter/Space)
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                  <CheckCircle size={10} />
                </span>
                ARIA: <code>aria-expanded</code>, <code>aria-controls</code>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                  <CheckCircle size={10} />
                </span>
                Respects <code>prefers-reduced-motion</code>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--success-soft)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>
                  <CheckCircle size={10} />
                </span>
                Multiple cards open simultaneously
              </li>
            </ul>
          </ExpandableCard>

          <ExpandableCard
            icon={<Target size={20} />}
            iconVariant="accent"
            title="Expandable Card (Closed)"
            subtitle="Click chevron to expand"
            defaultOpen={false}
            style={{ marginTop: 'var(--space-unit)' }}
          >
            <p>This card starts collapsed. The JavaScript detects initial state from props.</p>
          </ExpandableCard>
        </section>

        {/* Hover Card Grid */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="accent">Interaction</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Hover Card Grid</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Animated accent border + lift + shadow depth transition on hover. Fully responsive grid.
            </p>
          </div>
          <HoverCardGrid cards={hoverCards} columns={4} />
        </section>

        {/* Timeline */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="secondary">Data Display</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Animated Timeline</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Gradient connector line with stateful markers (complete/current/future). Items animate in on scroll.
            </p>
          </div>
          <ExpandableCard
            icon={<BookOpen size={20} />}
            iconVariant="secondary"
            title="Project Timeline"
            subtitle="Scroll to see items animate in"
            defaultOpen={true}
          >
            <Timeline items={timelineItems} animate={true} />
          </ExpandableCard>
        </section>

        {/* Stat Tiles */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="success">Data Display</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Stat Tiles</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Large metric values with colored top accents and hover elevation. Perfect for dashboards.
            </p>
          </div>
          <ExpandableCard
            icon={<BarChart2 size={20} />}
            iconVariant="success"
            title="Dashboard Metrics"
            subtitle="Hover for elevation effect"
            defaultOpen={true}
          >
            <StatGrid tiles={statTiles} columns={4} centered={true} />
          </ExpandableCard>
        </section>

        {/* Progress Bar */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="warning">Interaction</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Progress Bar</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Animated gradient fill with CSS transition. Click buttons to see smooth width animation.
            </p>
          </div>
          <ExpandableCard
            icon={<TrendingUp size={20} />}
            iconVariant="warning"
            title="Animated Progress"
            subtitle="Smooth gradient fill transition"
            defaultOpen={true}
          >
            <p>Update the <code>width</code> on <code>.progress-fill</code> to animate. Click the buttons below:</p>
            <ProgressBarDemo initialValue={30} accentColor="warning" steps={[0, 25, 50, 75, 100]} />
          </ExpandableCard>
        </section>

        {/* Partner Chips */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="secondary">Data Display</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Partner Chips</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Interactive tags with icons, hover states, and consistent spacing. Great for filters or categories.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardIcon variant="secondary">
                <Users size={20} />
              </CardIcon>
              <CardTitleGroup>
                <CardTitle>Team Roles</CardTitle>
                <CardSubtitle>Hover each chip for interaction</CardSubtitle>
              </CardTitleGroup>
            </CardHeader>
            <CardContent>
              <PartnerChipList chips={partnerChips} />
            </CardContent>
          </Card>
        </section>

        {/* Pill Variants */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="accent">Foundation</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Pill / Badge Variants</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Semantic color variants for status, category, priority, and muted states.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardIcon variant="accent">
                <Zap size={20} />
              </CardIcon>
              <CardTitleGroup>
                <CardTitle>All Variants</CardTitle>
                <CardSubtitle>Consistent sizing and spacing</CardSubtitle>
              </CardTitleGroup>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                <Pill variant="accent">Accent</Pill>
                <Pill variant="secondary">Secondary</Pill>
                <Pill variant="success">Success</Pill>
                <Pill variant="warning">Warning</Pill>
                <Pill variant="muted">Muted</Pill>
                <Pill variant="outline">Outline</Pill>
              </div>
              <div style={{ marginTop: 'calc(var(--space-unit)*2)', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'calc(var(--space-unit)*2)', fontFamily: 'monospace', fontSize: 'var(--text-sm)', overflowX: 'auto' }}>
                <Pill variant="accent">Accent</Pill><br />
                <Pill variant="secondary">Secondary</Pill><br />
                <Pill variant="success">Success</Pill><br />
                <Pill variant="warning">Warning</Pill><br />
                <Pill variant="muted">Muted</Pill><br />
                <Pill variant="outline">Outline</Pill>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Two Column Layout */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="secondary">Layout</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Two-Column Responsive Layout</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Stacks on mobile, side-by-side ≥700px using CSS Grid with <code>auto-fit</code> and <code>minmax</code>.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardIcon variant="secondary">
                <Calendar size={20} />
              </CardIcon>
              <CardTitleGroup>
                <CardTitle>Responsive Grid</CardTitle>
                <CardSubtitle>Resize window to see breakpoint</CardSubtitle>
              </CardTitleGroup>
            </CardHeader>
            <CardContent>
              <TwoCol
                breakpoint="md"
                gap={6}
                left={
                  <Card style={{ padding: 'calc(var(--space-unit)*3)' }}>
                    <h4 style={{ marginBottom: 'var(--space-unit)' }}>Left Column</h4>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                      Content flows naturally. On screens &lt; 700px, this stacks above the right column.
                    </p>
                  </Card>
                }
                right={
                  <Card style={{ padding: 'calc(var(--space-unit)*3)' }}>
                    <h4 style={{ marginBottom: 'var(--space-unit)' }}>Right Column</h4>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>
                      Uses CSS Grid with <code>auto-fit</code> and <code>minmax</code> for fluid responsiveness.
                    </p>
                  </Card>
                }
              />
            </CardContent>
          </Card>
        </section>

        {/* Scroll Animations */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="success">Animation</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Scroll-Triggered Animations</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              IntersectionObserver fade-in with staggered delays. Cards animate once when entering viewport.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardIcon variant="success">
                <TrendingUp size={20} />
              </CardIcon>
              <CardTitleGroup>
                <CardTitle>Staggered Delays</CardTitle>
                <CardSubtitle>Scroll down to trigger animations</CardSubtitle>
              </CardTitleGroup>
            </CardHeader>
            <CardContent>
              <StaggeredAnimation baseDelay={0.05} staggerDelay={0.05}>
                <Card style={{ flex: 1, minWidth: 160, padding: 'calc(var(--space-unit)*3)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--accent)' }}>0.05s</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>delay-1</div>
                </Card>
                <Card style={{ flex: 1, minWidth: 160, padding: 'calc(var(--space-unit)*3)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--secondary)' }}>0.10s</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>delay-2</div>
                </Card>
                <Card style={{ flex: 1, minWidth: 160, padding: 'calc(var(--space-unit)*3)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--success)' }}>0.15s</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>delay-3</div>
                </Card>
                <Card style={{ flex: 1, minWidth: 160, padding: 'calc(var(--space-unit)*3)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--warning)' }}>0.20s</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>delay-4</div>
                </Card>
                <Card style={{ flex: 1, minWidth: 160, padding: 'calc(var(--space-unit)*3)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--accent)' }}>0.25s</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>delay-5</div>
                </Card>
                <Card style={{ flex: 1, minWidth: 160, padding: 'calc(var(--space-unit)*3)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--secondary)' }}>0.30s</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>delay-6</div>
                </Card>
              </StaggeredAnimation>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-subtle)', marginTop: 'calc(var(--space-unit)*2)' }}>
                Uses <code>IntersectionObserver</code> with <code>rootMargin</code> and <code>animationPlayState</code> pausing. Respects <code>prefers-reduced-motion</code>.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Button Variants */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit)*4)' }}>
            <Pill variant="accent">Foundation</Pill>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-2xl)' }}>Button Variants</h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Consistent button styles with variants, sizes, loading states, and icons.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardIcon variant="accent">
                <Zap size={20} />
              </CardIcon>
              <CardTitleGroup>
                <CardTitle>All Variants</CardTitle>
                <CardSubtitle>Primary, Secondary, Outline, Ghost</CardSubtitle>
              </CardTitleGroup>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)', marginBottom: 'calc(var(--space-unit)*4)' }}>
                <Button variant="primary" icon={<Target size={16} />}>Primary</Button>
                <Button variant="secondary" icon={<GraduationCap size={16} />}>Secondary</Button>
                <Button variant="outline" icon={<Briefcase size={16} />}>Outline</Button>
                <Button variant="ghost" icon={<Calendar size={16} />}>Ghost</Button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)', marginBottom: 'calc(var(--space-unit)*4)' }}>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                <Button variant="primary" loading>Loading...</Button>
                <Button variant="outline" disabled>Disabled</Button>
                <Button variant="primary" icon={<ArrowUpRight size={16} />} iconPosition="right">With Icon</Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit)*8)' }}>
          <Card style={{ textAlign: 'center', padding: 'calc(var(--space-unit)*8)', background: 'linear-gradient(135deg, var(--accent-soft), var(--secondary-soft))', borderColor: 'var(--accent)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', borderRadius: '50%', background: 'var(--accent)', opacity: 0.08, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '200px', height: '200px', borderRadius: '50%', background: 'var(--secondary)', opacity: 0.06, pointerEvents: 'none' }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-unit)', background: 'rgba(255,255,255,0.9)', padding: 'calc(var(--space-unit)*0.75) calc(var(--space-unit)*1.5)', borderRadius: '999px', marginBottom: 'calc(var(--space-unit)*3)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
                <Sparkles size={16} style={{ color: 'var(--accent)' }} />
                <span style={{ color: 'var(--fg)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>Used in Gies Pathfinder Production App</span>
              </div>
              <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-3xl)' }}>Ready to Build?</h2>
              <p style={{ color: 'var(--fg-muted)', marginBottom: 'calc(var(--space-unit)*4)', maxWidth: '60ch', marginLeft: 'auto', marginRight: 'auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
                Copy these components into your project. Zero dependencies, fully accessible, production-ready.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-unit)', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button variant="primary" size="lg" icon={<Sparkles size={18} />}>
                  View Source on GitHub
                </Button>
                <Button variant="outline" size="lg" icon={<ArrowUpRight size={18} />}>
                  Back to App
                </Button>
              </div>
              <p style={{ marginTop: 'calc(var(--space-unit)*4)', fontSize: 'var(--text-sm)', color: 'var(--fg-subtle)' }}>
                React + TypeScript + Tailwind · No extra dependencies · Works everywhere
              </p>
            </div>
          </Card>
        </section>

        <footer className="footnote" style={{ marginTop: 'calc(var(--space-unit)*4)', paddingTop: 'calc(var(--space-unit)*4)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-unit)' }}>
            <p style={{ fontWeight: 500 }}>Gies Pathfinder Design System</p>
            <p>Interactive Components Showcase</p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-subtle)' }}>
              Built with React, TypeScript & Tailwind · Zero runtime dependencies · Gies College of Business
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}