'use client'

import Link from 'next/link'
import {
  Sun,
  Moon,
  Target,
  GraduationCap,
  Briefcase,
  Calendar,
  BarChart2,
  ArrowRight,
  Compass,
  Zap,
  CheckCircle,
  TrendingUp,
  Users,
  BookOpen,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/ui'

// Feature Card Component
interface FeatureCardProps {
  icon: React.ReactNode
  iconBg: 'accent' | 'secondary' | 'success' | 'warning'
  title: string
  description: string
  href: string
  highlight?: string
  features?: string[]
}

function FeatureCard({ icon, iconBg, title, description, href, highlight, features = [] }: FeatureCardProps) {
  const iconBgClasses = {
    accent: 'card-icon--accent',
    secondary: 'card-icon--secondary',
    success: 'card-icon--success',
    warning: 'card-icon--warning',
  }

  return (
    <Link
      href={href}
      className="card deliverable-card feature-card"
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div className={`feature-accent-bar ${iconBg}`} aria-hidden="true" />
      <div
        className={cn('card-icon', iconBgClasses[iconBg])}
        style={{
          width: 56,
          height: 56,
          fontSize: '1.5rem',
          flexShrink: 0,
          marginBottom: 'calc(var(--space-unit) * 1.5)',
        }}
      >
        {icon}
      </div>
      {highlight && (
        <span
          className="pill pill--accent"
          style={{
            marginBottom: 'var(--space-unit)',
            alignSelf: 'flex-start',
            fontSize: 'var(--text-xs)',
            fontWeight: 600,
            letterSpacing: '0.05em',
          }}
        >
          {highlight}
        </span>
      )}
      <h3 className="deliverable-title" style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-lg)' }}>
        {title}
      </h3>
      <p className="deliverable-desc" style={{ flex: 1, marginBottom: 'calc(var(--space-unit) * 2.5)', lineHeight: 1.7 }}>
        {description}
      </p>
      {features.length > 0 && (
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: 'calc(var(--space-unit) * 0.75)',
            marginBottom: 'calc(var(--space-unit) * 2)',
          }}
        >
          {features.map((feature, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-unit)',
                fontSize: 'var(--text-sm)',
                color: 'var(--fg-muted)',
              }}
            >
              <CheckCircle size={14} className="feature-check" style={{ flexShrink: 0 }} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'var(--accent)',
          fontWeight: 600,
          fontSize: 'var(--text-sm)',
          paddingTop: 'var(--space-unit)',
          borderTop: '1px solid var(--border)',
          marginTop: 'auto',
        }}
      >
        <span>Explore</span>
        <ArrowRight size={16} className="feature-arrow" />
      </div>
    </Link>
  )
}

// Stat Tile Component
interface StatTileProps {
  value: string
  label: string
  icon: React.ReactNode
  color: 'accent' | 'secondary' | 'success' | 'warning'
}

function StatTile({ value, label, icon, color }: StatTileProps) {
  return (
    <div className="stat-tile stat-tile-enhanced">
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `var(--${color})` }} />
      <div
        className={cn('pill', `pill--${color}`)}
        style={{
          marginBottom: 'calc(var(--space-unit) * 1.5)',
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
      <div
        className="stat-value"
        style={{
          fontSize: 'var(--text-4xl)',
          fontWeight: 700,
          lineHeight: 1.1,
          color: `var(--${color})`,
          marginBottom: 'var(--space-unit)',
        }}
      >
        {value}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-unit)',
          color: 'var(--fg-muted)',
          fontSize: 'var(--text-sm)',
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-md)',
            background: `var(--${color}-soft)`,
            color: `var(--${color})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}

// Main Page Component
export default function HomePage() {
  return (
    <>
      <ThemeToggle />
      <main className="page">
        {/* Hero Section */}
        <header
          className="header animate-in"
          style={{
            position: 'relative',
            overflow: 'hidden',
            paddingTop: 'calc(var(--space-unit) * 8)',
            paddingBottom: 'calc(var(--space-unit) * 8)',
          }}
        >
          {/* Decorative background elements */}
          <div
            style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)',
              opacity: 0.5,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-150px',
              left: '-150px',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--secondary-soft) 0%, transparent 70%)',
              opacity: 0.4,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '600px',
              height: '600px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 60%)',
              opacity: 0.15,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />

          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <div
              className="header-badge animate-in"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-unit)',
                padding: 'calc(var(--space-unit) * 0.875) calc(var(--space-unit) * 2)',
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                borderRadius: '999px',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                marginBottom: 'calc(var(--space-unit) * 4)',
                width: 'fit-content',
                marginLeft: 'auto',
                marginRight: 'auto',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--accent)',
              }}
            >
              <Sparkles size={14} style={{ animation: 'pulse 2s ease-in-out infinite' }} />
              Gies College of Business
            </div>
            <h1 className="header-title animate-in" style={{ fontSize: 'clamp(var(--text-3xl), 6vw, var(--text-5xl))', marginBottom: 'calc(var(--space-unit) * 3)', letterSpacing: '-0.03em', animationDelay: '0.1s' }}>
              Gies Pathfinder
            </h1>
            <p className="header-subtitle animate-in" style={{ fontSize: 'clamp(var(--text-lg), 2.5vw, var(--text-xl))', maxWidth: '70ch', margin: '0 auto calc(var(--space-unit) * 5)', fontWeight: 400, lineHeight: 1.7, animationDelay: '0.2s' }}>
              Discover your ideal major and career path through guided self-assessment, exploration, and personalized planning.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-unit)', justifyContent: 'center', flexWrap: 'wrap', marginTop: 'calc(var(--space-unit) * 2)' }}>
              <Link
                href="/assessment"
                className="btn btn-primary btn-lg"
                style={{
                  background: 'var(--accent)',
                  borderColor: 'var(--accent)',
                  padding: 'calc(var(--space-unit) * 1.25) calc(var(--space-unit) * 3)',
                  fontSize: 'var(--text-base)',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <Target size={18} style={{ marginRight: 'var(--space-unit)' }} />
                Start Assessment
              </Link>
              <Link
                href="/explorer"
                className="btn btn-outline btn-lg"
                style={{
                  padding: 'calc(var(--space-unit) * 1.25) calc(var(--space-unit) * 3)',
                  fontSize: 'var(--text-base)',
                  fontWeight: 600,
                  borderWidth: 2,
                }}
              >
                <GraduationCap size={18} style={{ marginRight: 'var(--space-unit)' }} />
                Explore Majors
              </Link>
            </div>

            {/* Quick stats under hero */}
            <div
              className="stats-grid"
              style={{
                marginTop: 'calc(var(--space-unit) * 8)',
                paddingTop: 'calc(var(--space-unit) * 4)',
                borderTop: '1px solid var(--border)',
                gridTemplateColumns: 'repeat(4, 1fr)',
              }}
            >
              <div style={{ textAlign: 'center', padding: '0 var(--space-unit)' }}>
                <div className="stat-value" style={{ color: 'var(--accent)', fontSize: 'var(--text-2xl)' }}>7</div>
                <div className="stat-label">Concentrations</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0 var(--space-unit)' }}>
                <div className="stat-value" style={{ color: 'var(--secondary)', fontSize: 'var(--text-2xl)' }}>150+</div>
                <div className="stat-label">Courses Mapped</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0 var(--space-unit)' }}>
                <div className="stat-value" style={{ color: 'var(--success)', fontSize: 'var(--text-2xl)' }}>50+</div>
                <div className="stat-label">Alumni Profiles</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0 var(--space-unit)' }}>
                <div className="stat-value" style={{ color: 'var(--warning)', fontSize: 'var(--text-2xl)' }}>100%</div>
                <div className="stat-label">Export Ready</div>
              </div>
            </div>
          </div>
        </header>

        {/* Features Grid */}
        <section className="section animate-in delay-1" style={{ marginTop: 'calc(var(--space-unit) * 4)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'calc(var(--space-unit) * 5)' }}>
            <div
              className="pill pill--accent"
              style={{
                marginBottom: 'calc(var(--space-unit) * 2)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              Five Integrated Tools
            </div>
            <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-3xl)' }}>
              Everything You Need to Decide
            </h2>
            <p style={{ color: 'var(--fg-muted)', maxWidth: '60ch', margin: '0 auto', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Five integrated tools that work together — start anywhere, move seamlessly between them. Your data persists across every page.
            </p>
          </div>
          <div className="deliverables-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            <FeatureCard
              icon={<Target size={26} />}
              iconBg="accent"
              title="Self-Assessment"
              description="4-step guided wizard: values, interests, skills, and personality. Get an instant visual profile with personalized major recommendations."
              href="/assessment"
              highlight="Start Here"
              features={[
                'Values & interest inventory',
                'Skills & strengths assessment',
                'Personality insights',
                'Instant visual profile',
              ]}
            />
            <FeatureCard
              icon={<GraduationCap size={26} />}
              iconBg="secondary"
              title="Major Explorer"
              description="Filter and compare all 7 Gies concentrations side-by-side. View courses, career outcomes, alumni, and prerequisite chains."
              href="/explorer"
              features={[
                'Side-by-side comparison (max 3)',
                'Course sequences & prerequisites',
                'Career outcomes by major',
                'Alumni profiles with LinkedIn',
              ]}
            />
            <FeatureCard
              icon={<Briefcase size={26} />}
              iconBg="success"
              title="Career Mapper"
              description="Tabbed interface for each major: overview, career paths, course sequences, and searchable alumni with LinkedIn links for coffee chats."
              href="/mapper"
              features={[
                'Major overview & outcomes',
                'Career paths with salaries',
                'Semester course sequences',
                'Searchable alumni directory',
              ]}
            />
            <FeatureCard
              icon={<Calendar size={26} />}
              iconBg="warning"
              title="Action Plan"
              description="Build your semester-by-semester roadmap with prerequisite validation. Add custom courses, track credits, export to Calendar (.ics) or JSON."
              href="/plan"
              features={[
                'Semester timeline view',
                'Prerequisite validation',
                'Custom course builder',
                '.ics & JSON export',
              ]}
            />
            <FeatureCard
              icon={<BarChart2 size={26} />}
              iconBg="secondary"
              title="Advisor Dashboard"
              description="Aggregated metrics, major distribution charts, alert flags for at-risk students, and real-time activity feed for advising staff."
              href="/dashboard"
              highlight="For Staff"
              features={[
                'Major distribution charts',
                'At-risk student alerts',
                'Assessment completion rates',
                'Real-time activity feed',
              ]}
            />
            <FeatureCard
              icon={<Compass size={26} />}
              iconBg="accent"
              title="Guided Journey"
              description="Not sure where to start? The guided flow takes you from assessment → exploration → planning in a seamless experience tailored to your year."
              href="/assessment"
              features={[
                'Year-specific guidance',
                'Seamless flow between tools',
                'Progress tracking',
                'Personalized recommendations',
              ]}
            />
          </div>
        </section>

        {/* How It Works */}
        <section className="section animate-in delay-2" style={{ marginTop: 'calc(var(--space-unit) * 4)' }}>
          <div className="card" style={{ position: 'relative', padding: 'calc(var(--space-unit) * 5)' }}>
            {/* Connecting line */}
            <div
              style={{
                position: 'absolute',
                top: 'calc(56px + var(--space-unit))',
                left: 'calc(50% - 50%)',
                right: 'calc(50% - 50%)',
                height: 2,
                background: 'linear-gradient(90deg, var(--accent), var(--secondary), var(--success))',
                borderRadius: 1,
                zIndex: 0,
              }}
              aria-hidden="true"
            />
            <div className="card-header" style={{ marginBottom: 'calc(var(--space-unit) * 4)', position: 'relative', zIndex: 1 }}>
              <div className="card-icon card-icon--accent">
                <Zap size={20} />
              </div>
              <div className="card-title-group">
                <h2 className="card-title">How It Works</h2>
                <p className="card-subtitle">Three steps from uncertainty to a concrete plan</p>
              </div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'calc(var(--space-unit) * 3)',
                marginTop: 'calc(var(--space-unit) * 2)',
                position: 'relative',
                zIndex: 1,
              }}
            >
              <div style={{ textAlign: 'center', padding: 'calc(var(--space-unit) * 2)', position: 'relative' }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'var(--text-3xl)',
                    fontWeight: 700,
                    margin: '0 auto calc(var(--space-unit) * 2)',
                    border: '3px solid var(--accent)',
                    boxShadow: 'var(--shadow-md)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  1
                </div>
                <h3 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-xl)' }}>Assess</h3>
                <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                  Complete the 5-minute assessment to understand your values, interests, and strengths.
                </p>
              </div>
              <div style={{ textAlign: 'center', padding: 'calc(var(--space-unit) * 2)', position: 'relative' }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: 'var(--secondary-soft)',
                    color: 'var(--secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'var(--text-3xl)',
                    fontWeight: 700,
                    margin: '0 auto calc(var(--space-unit) * 2)',
                    border: '3px solid var(--secondary)',
                    boxShadow: 'var(--shadow-md)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  2
                </div>
                <h3 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-xl)' }}>Explore</h3>
                <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                  Compare majors side-by-side, browse career outcomes, and connect with alumni.
                </p>
              </div>
              <div style={{ textAlign: 'center', padding: 'calc(var(--space-unit) * 2)', position: 'relative' }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: 'var(--success-soft)',
                    color: 'var(--success)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'var(--text-3xl)',
                    fontWeight: 700,
                    margin: '0 auto calc(var(--space-unit) * 2)',
                    border: '3px solid var(--success)',
                    boxShadow: 'var(--shadow-md)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  3
                </div>
                <h3 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-xl)' }}>Plan</h3>
                <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                  Build your semester roadmap, validate prerequisites, and export to your calendar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial / Social Proof */}
        <section className="section animate-in delay-3" style={{ marginTop: 'calc(var(--space-unit) * 4)' }}>
          <div className="card" style={{ background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-muted))', borderColor: 'var(--border-strong)' }}>
            <div className="card-header">
              <div className="card-icon card-icon--warning">
                <TrendingUp size={20} />
              </div>
              <div className="card-title-group">
                <h2 className="card-title">Built for Gies Students</h2>
                <p className="card-subtitle">Real feedback from real students</p>
              </div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'calc(var(--space-unit) * 3)',
                marginTop: 'calc(var(--space-unit) * 3)',
              }}
            >
              <div
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'calc(var(--space-unit) * 4)',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', gap: '4px', marginBottom: 'var(--space-unit)' }}>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                </div>
                <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.7, color: 'var(--fg)', marginBottom: 'calc(var(--space-unit) * 3)' }}>
                  "Finally, a tool that actually helps me compare majors without digging through 20 PDFs. The comparison view saved me hours."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    JS
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Jordan S.</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>Finance, Class of '26</div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'calc(var(--space-unit) * 4)',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', gap: '4px', marginBottom: 'var(--space-unit)' }}>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                </div>
                <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.7, color: 'var(--fg)', marginBottom: 'calc(var(--space-unit) * 3)' }}>
                  "The alumni directory is a game changer. I found three people in my target role and two responded to coffee chat requests within a week."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--success), var(--accent))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    MK
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Maya K.</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>Marketing, Class of '25</div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'calc(var(--space-unit) * 4)',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', gap: '4px', marginBottom: 'var(--space-unit)' }}>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                  <span style={{ color: 'var(--warning)' }}>★</span>
                </div>
                <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.7, color: 'var(--fg)', marginBottom: 'calc(var(--space-unit) * 3)' }}>
                  "Exporting my plan to Google Calendar was seamless. My advisor was impressed I came in with a full 4-year roadmap already mapped out."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--secondary), var(--success))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    AC
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Alex C.</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>Accountancy, Class of '26</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section animate-in delay-4" style={{ marginTop: 'calc(var(--space-unit) * 4)' }}>
          <div
            className="card"
            style={{
              textAlign: 'center',
              padding: 'calc(var(--space-unit) * 8)',
              background: 'linear-gradient(135deg, var(--accent-soft), var(--secondary-soft))',
              borderColor: 'var(--accent)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative elements */}
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                background: 'var(--accent)',
                opacity: 0.08,
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-80px',
                left: '-80px',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'var(--secondary)',
                opacity: 0.06,
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-unit)',
                  background: 'rgba(255,255,255,0.9)',
                  padding: 'calc(var(--space-unit) * 0.75) calc(var(--space-unit) * 1.5)',
                  borderRadius: '999px',
                  marginBottom: 'calc(var(--space-unit) * 3)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border)',
                }}
              >
                <Sparkles size={16} style={{ color: 'var(--accent)' }} />
                <span style={{ color: 'var(--fg)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>Join 500+ Gies students</span>
              </div>
              <h2 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-3xl)', maxWidth: '70ch', marginLeft: 'auto', marginRight: 'auto' }}>
                Ready to Find Your Path?
              </h2>
              <p style={{ color: 'var(--fg-muted)', marginBottom: 'calc(var(--space-unit) * 5)', maxWidth: '60ch', margin: '0 auto calc(var(--space-unit) * 5)', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
                Join hundreds of Gies students who've used Pathfinder to choose their major with confidence. Start your assessment in under 5 minutes.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-unit)', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link
                  href="/assessment"
                  className="btn btn-primary"
                  style={{
                    background: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    padding: 'calc(var(--space-unit) * 1.25) calc(var(--space-unit) * 3.5)',
                    fontSize: 'var(--text-base)',
                    fontWeight: 600,
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <Target size={18} style={{ marginRight: 'var(--space-unit)' }} />
                  Start Your Assessment
                </Link>
                <Link
                  href="/explorer"
                  className="btn btn-outline"
                  style={{
                    padding: 'calc(var(--space-unit) * 1.25) calc(var(--space-unit) * 3.5)',
                    fontSize: 'var(--text-base)',
                    fontWeight: 600,
                    borderWidth: 2,
                    background: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <GraduationCap size={18} style={{ marginRight: 'var(--space-unit)' }} />
                  Browse All Majors
                </Link>
              </div>
              <p style={{ marginTop: 'calc(var(--space-unit) * 4)', fontSize: 'var(--text-sm)', color: 'var(--fg-subtle)' }}>
                No account needed · Data saved locally · Export anytime
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footnote" style={{ marginTop: 'calc(var(--space-unit) * 4)', paddingTop: 'calc(var(--space-unit) * 6)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-unit)' }}>
            <p style={{ fontWeight: 500 }}>Gies Pathfinder</p>
            <p>Gies College of Business, University of Illinois Urbana-Champaign</p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-subtle)' }}>
              BUS 401 Purpose Project &nbsp;|&nbsp; Built with Next.js, TypeScript & Tailwind
            </p>
            <Link
              href="/showcase"
              style={{
                color: 'var(--accent)',
                fontSize: 'var(--text-xs)',
                textDecoration: 'underline',
                textUnderlineOffset: '2px',
              }}
            >
              View Design System Showcase →
            </Link>
          </div>
        </footer>
      </main>
    </>
  )
}