'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Users,
  TrendingUp,
  MapPin,
  Linkedin,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Filter,
  X,
  Star,
  Clock,
  CheckCircle,
  BookOpen,
  Target,
  Zap,
  Building2,
  Search,
  Share2,
  Download,
  DollarSign,
  Calculator,
  Palette,
  Globe,
  MessageSquare,
  Calendar,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Reusing the same majors data from explorer
const MAJORS = [
  {
    id: 'finance',
    name: 'Finance',
    icon: DollarSign,
    color: 'accent',
    careerPaths: [
      { title: 'Investment Banking Analyst', description: 'Advise corporations on M&A, capital raising, and strategic transactions', medianSalary: '$100-150K', growth: 'High', skills: ['Financial Modeling', 'Valuation', 'Deal Execution', 'Client Management'], certifications: ['CFA Level 1', 'Series 79'], alumni: ['Sarah Chen (Goldman Sachs \'22)', 'Marcus Johnson (Apple \'21)'] },
      { title: 'Corporate Financial Analyst', description: 'Support financial planning, analysis, and decision-making for corporations', medianSalary: '$70-95K', growth: 'High', skills: ['FP&A', 'Budgeting', 'Forecasting', 'Strategic Analysis'], certifications: ['CFA', 'FP&A'], alumni: ['Emily Rodriguez (Stripe \'23)', 'David Park (Deloitte \'21)'] },
      { title: 'Wealth Management Advisor', description: 'Help high-net-worth clients manage investments and plan financial futures', medianSalary: '$60-200K+', growth: 'High', skills: ['Portfolio Management', 'Client Relations', 'Tax Planning', 'Estate Planning'], certifications: ['CFP', 'CFA', 'Series 66'], alumni: ['Lisa Thompson (Morgan Stanley \'22)'] },
      { title: 'FinTech Product Manager', description: 'Build financial technology products for payments, lending, investing', medianSalary: '$100-180K', growth: 'Very High', skills: ['Product Strategy', 'Data Analysis', 'Regulatory Knowledge', 'User Research'], certifications: ['PMP', 'CSPO'], alumni: ['Kevin Liu (Stripe \'23)', 'Rachel Kim (Plaid \'22)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['FIN 300: Financial Markets', 'FIN 321: Investments', 'BADM 350: IT for Networked Orgs'] },
      { semester: 'Spring Junior', courses: ['FIN 411: Corporate Finance', 'FIN 423: Derivatives', 'ACCY 312: Cost Accounting'] },
      { semester: 'Fall Senior', courses: ['FIN 431: International Finance', 'FIN 445: Fixed Income', 'Elective: FinTech/Real Estate'] },
      { semester: 'Spring Senior', courses: ['FIN 490: Capstone', 'Elective: Advanced Topics', 'Career Prep/Interviewing'] },
    ],
    alumni: [
      { name: 'Sarah Chen', role: 'Investment Banking Analyst', company: 'Goldman Sachs', year: '2022', location: 'New York, NY', linkedin: '#', willingToChat: true, advice: 'Start networking early. Coffee chats with alumni were the single biggest factor in landing my role.' },
      { name: 'Marcus Johnson', role: 'Corporate Finance', company: 'Apple', year: '2021', location: 'Cupertino, CA', linkedin: '#', willingToChat: true, advice: 'Don\'t just focus on technical skills. Your ability to communicate complex financial concepts to non-finance stakeholders sets you apart.' },
      { name: 'Emily Rodriguez', role: 'FinTech Product Manager', company: 'Stripe', year: '2023', location: 'San Francisco, CA', linkedin: '#', willingToChat: true, advice: 'Build a portfolio of projects. Even simple financial models or analyses show initiative and practical application.' },
      { name: 'David Park', role: 'Audit Senior', company: 'Deloitte', year: '2021', location: 'Chicago, IL', linkedin: '#', willingToChat: false, advice: '' },
      { name: 'Lisa Thompson', role: 'Wealth Management', company: 'Morgan Stanley', year: '2022', location: 'Chicago, IL', linkedin: '#', willingToChat: true, advice: 'Get your CFP early. Clients trust credentials, and the knowledge base is genuinely useful day-to-day.' },
      { name: 'Kevin Liu', role: 'Product Manager', company: 'Stripe', year: '2023', location: 'New York, NY', linkedin: '#', willingToChat: true, advice: 'Learn SQL and Python. Being able to pull your own data makes you 10x more effective as a PM.' },
    ],
  },
  {
    id: 'accountancy',
    name: 'Accountancy',
    icon: Calculator,
    color: 'secondary',
    careerPaths: [
      { title: 'Audit Associate', description: 'Examine financial statements for accuracy and compliance', medianSalary: '$65-80K', growth: 'Steady', skills: ['GAAP/IFRS', 'Audit Testing', 'Risk Assessment', 'Documentation'], certifications: ['CPA (in progress)'], alumni: ['David Park (Deloitte \'21)', 'James Wilson (Startup \'22)'] },
      { title: 'Tax Associate', description: 'Prepare tax returns and advise on tax strategy for individuals/corporations', medianSalary: '$65-85K', growth: 'Steady', skills: ['Tax Law', 'Research', 'Compliance', 'Planning'], certifications: ['CPA', 'Enrolled Agent'], alumni: ['Lisa Thompson (PwC \'20)'] },
      { title: 'Corporate Accountant', description: 'Manage internal financial reporting, controls, and analysis', medianSalary: '$60-95K', growth: 'High', skills: ['Financial Reporting', 'SOX Compliance', 'ERP Systems', 'Process Improvement'], certifications: ['CPA', 'CMA'], alumni: ['Maria Santos (EdTech \'23)'] },
      { title: 'Forensic Accountant', description: 'Investigate financial fraud, disputes, and litigation support', medianSalary: '$75-120K', growth: 'High', skills: ['Fraud Investigation', 'Data Analytics', 'Legal Procedures', 'Expert Testimony'], certifications: ['CPA', 'CFE', 'CFF'], alumni: ['Robert Kim (FBI \'22)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['ACCY 301: Financial Reporting I', 'ACCY 312: Cost Accounting', 'BADM 310: Org Behavior'] },
      { semester: 'Spring Junior', courses: ['ACCY 302: Financial Reporting II', 'ACCY 405: Auditing', 'ACCY 410: Taxation I'] },
      { semester: 'Fall Senior', courses: ['ACCY 402: Advanced Reporting', 'ACCY 411: Taxation II', 'ACCY 420: Accounting Info Systems'] },
      { semester: 'Spring Senior', courses: ['ACCY 490: Capstone', 'CPA Review Course', 'Elective: Forensic/International'] },
    ],
    alumni: [
      { name: 'David Park', role: 'Audit Senior', company: 'Deloitte', year: '2021', location: 'Chicago, IL', linkedin: '#', willingToChat: false, advice: '' },
      { name: 'Lisa Thompson', role: 'Tax Manager', company: 'PwC', year: '2020', location: 'New York, NY', linkedin: '#', willingToChat: true, advice: 'Busy seasons are real but temporary. The technical foundation you build pays dividends for your entire career.' },
      { name: 'James Wilson', role: 'Controller', company: 'Series A Startup', year: '2022', location: 'Austin, TX', linkedin: '#', willingToChat: true, advice: 'Don\'t pigeonhole yourself. Accounting skills transfer to FP&A, corp dev, and entrepreneurship.' },
      { name: 'Maria Santos', role: 'Founder', company: 'EdTech Startup', year: '2023', location: 'Chicago, IL', linkedin: '#', willingToChat: true, advice: 'Accounting is the language of business. Fluency opens every door.' },
      { name: 'Robert Kim', role: 'Forensic Accountant', company: 'FBI', year: '2022', location: 'Washington, DC', linkedin: '#', willingToChat: false, advice: '' },
    ],
  },
  // Adding abbreviated versions for other majors to keep file manageable
  {
    id: 'marketing',
    name: 'Marketing',
    icon: Palette,
    color: 'success',
    careerPaths: [
      { title: 'Brand Manager', description: 'Own brand strategy, positioning, and P&L for product lines', medianSalary: '$85-130K', growth: 'High', skills: ['Brand Strategy', 'Consumer Insights', 'P&L Management', 'Creative Direction'], certifications: ['Pragmatic Marketing', 'Google Analytics'], alumni: ['Amanda Foster (P&G \'21)'] },
      { title: 'Digital Marketing Specialist', description: 'Execute and optimize digital campaigns across channels', medianSalary: '$55-90K', growth: 'Very High', skills: ['SEM/SEO', 'Social Media', 'Email Marketing', 'Analytics'], certifications: ['Google Ads', 'Meta Blueprint', 'HubSpot'], alumni: ['Kevin Liu (Airbnb \'22)'] },
      { title: 'Product Marketing Manager', description: 'Bridge product and market through positioning, launch, and enablement', medianSalary: '$95-150K', growth: 'Very High', skills: ['Go-to-Market', 'Competitive Intelligence', 'Sales Enablement', 'Messaging'], certifications: ['PMM Certified', 'Pragmatic'], alumni: ['Rachel Kim (Salesforce \'23)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['BADM 320: Marketing Mgmt', 'BADM 322: Consumer Behavior', 'BADM 350: IT for Networked Orgs'] },
      { semester: 'Spring Junior', courses: ['BADM 325: Marketing Research', 'BADM 420: Digital Marketing', 'PSYC 245: Social Psych'] },
      { semester: 'Fall Senior', courses: ['BADM 425: Brand Strategy', 'BADM 428: Marketing Analytics', 'Elective: Product/Retail'] },
      { semester: 'Spring Senior', courses: ['BADM 490: Capstone', 'Portfolio Development', 'Interview Prep'] },
    ],
    alumni: [
      { name: 'Amanda Foster', role: 'Brand Manager', company: 'Procter & Gamble', year: '2021', location: 'Cincinnati, OH', linkedin: '#', willingToChat: true, advice: 'Rotate through different brands early. P&G\'s brand management rotation is incredible training.' },
      { name: 'Kevin Liu', role: 'Growth Marketing Lead', company: 'Airbnb', year: '2022', location: 'San Francisco, CA', linkedin: '#', willingToChat: true, advice: 'Growth is a science. Learn experimentation frameworks, SQL, and statistical significance.' },
      { name: 'Rachel Kim', role: 'Product Marketing', company: 'Salesforce', year: '2023', location: 'San Francisco, CA', linkedin: '#', willingToChat: true, advice: 'PMM is the glue between product, sales, and marketing. Master storytelling with data.' },
    ],
  },
  {
    id: 'is',
    name: 'Information Systems',
    icon: Globe,
    color: 'warning',
    careerPaths: [
      { title: 'Business Analyst', description: 'Bridge business needs and technical solutions through requirements analysis', medianSalary: '$70-100K', growth: 'Very High', skills: ['Requirements Gathering', 'Process Modeling', 'SQL', 'Stakeholder Management'], certifications: ['CBAP', 'PMI-PBA', 'Scrum Master'], alumni: ['Michael Chang (Microsoft \'21)'] },
      { title: 'IT Consultant', description: 'Advise clients on technology strategy, implementation, and transformation', medianSalary: '$75-120K', growth: 'High', skills: ['Client Management', 'Project Management', 'System Design', 'Change Management'], certifications: ['PMP', 'AWS/Azure Certs', 'ITIL'], alumni: ['Priya Patel (McKinsey \'22)'] },
      { title: 'Product Manager', description: 'Own product vision, roadmap, and execution for software products', medianSalary: '$95-160K', growth: 'Very High', skills: ['Product Strategy', 'User Research', 'Data Analysis', 'Technical Communication'], certifications: ['CSPO', 'Pragmatic', 'Google PM Cert'], alumni: ['Alex Rivera (Netflix \'23)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['BADM 350: IT for Networked Orgs', 'BADM 352: Database Mgmt', 'CS 105/125: Programming'] },
      { semester: 'Spring Junior', courses: ['BADM 353: Systems Analysis', 'BADM 452: Business Analytics', 'CS 225: Data Structures'] },
      { semester: 'Fall Senior', courses: ['BADM 455: Digital Innovation', 'BADM 458: Cloud Computing', 'Elective: AI/Cybersecurity'] },
      { semester: 'Spring Senior', courses: ['BADM 490: Capstone Project', 'Technical Interview Prep', 'Portfolio Review'] },
    ],
    alumni: [
      { name: 'Michael Chang', role: 'Product Manager', company: 'Microsoft', year: '2021', location: 'Redmond, WA', linkedin: '#', willingToChat: true, advice: 'IS gives you the perfect hybrid. Technical enough to earn engineering respect, business-focused enough to drive product decisions.' },
      { name: 'Priya Patel', role: 'Business Analyst', company: 'McKinsey', year: '2022', location: 'Chicago, IL', linkedin: '#', willingToChat: true, advice: 'Case interview prep starts day one. Join consulting club, practice with alumni weekly.' },
      { name: 'Alex Rivera', role: 'Data Scientist', company: 'Netflix', year: '2023', location: 'Los Gatos, CA', linkedin: '#', willingToChat: true, advice: 'Your IS capstone project is your best portfolio piece. Make it real, deploy it, document it.' },
    ],
  },
  {
    id: 'scm',
    name: 'Supply Chain Management',
    icon: TrendingUp,
    color: 'accent',
    careerPaths: [
      { title: 'Supply Chain Analyst', description: 'Analyze and optimize supply chain operations using data', medianSalary: '$65-90K', growth: 'High', skills: ['Demand Planning', 'Inventory Optimization', 'SQL/Tableau', 'ERP Systems'], certifications: ['CSCP', 'CPIM', 'Six Sigma'], alumni: ['Tom Anderson (Caterpillar \'21)'] },
      { title: 'Procurement Specialist', description: 'Manage supplier relationships, sourcing, and contract negotiations', medianSalary: '$60-95K', growth: 'High', skills: ['Strategic Sourcing', 'Negotiation', 'Contract Management', 'Supplier Risk'], certifications: ['CPSM', 'CPP'], alumni: ['Nina Patel (Target \'22)'] },
      { title: 'Logistics Manager', description: 'Oversee transportation, warehousing, and distribution networks', medianSalary: '$75-115K', growth: 'High', skills: ['Network Design', 'Carrier Management', 'WMS/TMS', 'Continuous Improvement'], certifications: ['CSCP', 'CLTD'], alumni: ['Carlos Mendez (Amazon \'23)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['BADM 335: SCM Fundamentals', 'BADM 336: Logistics', 'ECON 302: Intermediate Micro'] },
      { semester: 'Spring Junior', courses: ['BADM 435: Procurement', 'BADM 438: SCM Analytics', 'BADM 352: Database Mgmt'] },
      { semester: 'Fall Senior', courses: ['BADM 440: Global SCM', 'BADM 442: Supply Chain Risk', 'Elective: Sustainability'] },
      { semester: 'Spring Senior', courses: ['BADM 490: Capstone', 'Industry Project', 'Certification Prep'] },
    ],
    alumni: [
      { name: 'Tom Anderson', role: 'SCM Analyst', company: 'Caterpillar', year: '2021', location: 'Deerfield, IL', linkedin: '#', willingToChat: true, advice: 'Get your CSCP certification before graduating. It signals seriousness to employers immediately.' },
      { name: 'Nina Patel', role: 'Procurement Lead', company: 'Target', year: '2022', location: 'Minneapolis, MN', linkedin: '#', willingToChat: true, advice: 'Procurement is relationship-driven. Your negotiation skills matter as much as your analytics.' },
      { name: 'Carlos Mendez', role: 'Operations Manager', company: 'Amazon', year: '2023', location: 'Seattle, WA', linkedin: '#', willingToChat: true, advice: 'Amazon\'s scale teaches you systems thinking. Every decision impacts millions of packages.' },
    ],
  },
  {
    id: 'mgmt',
    name: 'Management',
    icon: Users,
    color: 'secondary',
    careerPaths: [
      { title: 'HR Business Partner', description: 'Align HR strategy with business objectives for assigned client groups', medianSalary: '$65-95K', growth: 'Steady', skills: ['Employee Relations', 'Talent Acquisition', 'Org Design', 'Change Management'], certifications: ['SHRM-CP', 'PHR'], alumni: ['Jessica Brown (Google \'21)'] },
      { title: 'Management Consultant', description: 'Solve complex business problems for clients across industries', medianSalary: '$85-140K', growth: 'High', skills: ['Problem Solving', 'Client Management', 'Data Analysis', 'Presentation'], certifications: ['PMP', 'Six Sigma'], alumni: ['Ryan O\'Connor (Bain \'22)'] },
      { title: 'Founder/Entrepreneur', description: 'Build and scale new ventures from idea to execution', medianSalary: 'Variable', growth: 'High', skills: ['Vision', 'Fundraising', 'Product-Market Fit', 'Team Building'], certifications: ['Y Combinator', 'Various Accelerators'], alumni: ['Maria Santos (EdTech \'23)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['BADM 310: Org Behavior', 'BADM 311: HR Mgmt', 'PSYC 245: Social Psych'] },
      { semester: 'Spring Junior', courses: ['BADM 312: Strategic Mgmt', 'BADM 410: Entrepreneurship', 'ECON 302: Intermediate Micro'] },
      { semester: 'Fall Senior', courses: ['BADM 415: Leadership', 'BADM 418: Negotiation', 'Elective: Consulting/HR'] },
      { semester: 'Spring Senior', courses: ['BADM 490: Capstone', 'Venture Pitch/Case Comp', 'Networking'] },
    ],
    alumni: [
      { name: 'Jessica Brown', role: 'HR Business Partner', company: 'Google', year: '2021', location: 'Mountain View, CA', linkedin: '#', willingToChat: true, advice: 'HRBP is strategic, not administrative. You need business acumen + people science.' },
      { name: 'Ryan O\'Connor', role: 'Consultant', company: 'Bain & Company', year: '2022', location: 'Chicago, IL', linkedin: '#', willingToChat: true, advice: 'Case interviews are learnable. Practice 50+ cases before recruiting season.' },
      { name: 'Maria Santos', role: 'Founder', company: 'EdTech Startup', year: '2023', location: 'Chicago, IL', linkedin: '#', willingToChat: true, advice: 'Management teaches you how organizations work. That\'s the ultimate founder skill.' },
    ],
  },
  {
    id: 'busadmin',
    name: 'Business Administration',
    icon: BookOpen,
    color: 'success',
    careerPaths: [
      { title: 'Leadership Development Program', description: 'Rotational programs across functions at major corporations', medianSalary: '$65-95K', growth: 'High', skills: ['Adaptability', 'Cross-functional', 'Leadership', 'Strategic Thinking'], certifications: ['Company-specific'], alumni: ['Andrew Kim (GE \'21)'] },
      { title: 'Sales/Business Development', description: 'Drive revenue growth through client acquisition and relationship management', medianSalary: '$60-150K+', growth: 'High', skills: ['Sales Process', 'Negotiation', 'CRM', 'Pipeline Management'], certifications: ['Salesforce', 'MEDDIC'], alumni: ['Sofia Garcia (Salesforce \'22)'] },
      { title: 'Project Manager', description: 'Plan, execute, and deliver projects on time and within scope', medianSalary: '$70-110K', growth: 'High', skills: ['Project Planning', 'Risk Management', 'Stakeholder Communication', 'Agile/Waterfall'], certifications: ['PMP', 'CSM', 'PSM'], alumni: ['Tyler Brooks (Epic \'23)'] },
    ],
    courseSequence: [
      { semester: 'Fall Junior', courses: ['Core Concentration Course 1', 'Core Concentration Course 2', 'Elective: Cross-college'] },
      { semester: 'Spring Junior', courses: ['Core Concentration Course 3', 'Core Concentration Course 4', 'BADM 350: IT for Networked Orgs'] },
      { semester: 'Fall Senior', courses: ['Advanced Elective 1', 'Advanced Elective 2', 'BADM 312: Strategic Mgmt'] },
      { semester: 'Spring Senior', courses: ['BADM 490: Capstone', 'Advanced Elective 3', 'Career Transition'] },
    ],
    alumni: [
      { name: 'Andrew Kim', role: 'Rotational Program', company: 'GE', year: '2021', location: 'Boston, MA', linkedin: '#', willingToChat: true, advice: 'Rotations let you test-drive careers. Treat each rotation like a 6-month interview.' },
      { name: 'Sofia Garcia', role: 'Business Development', company: 'Salesforce', year: '2022', location: 'San Francisco, CA', linkedin: '#', willingToChat: true, advice: 'Sales is the best training for any business role. You learn resilience, communication, and value creation.' },
      { name: 'Tyler Brooks', role: 'Project Manager', company: 'Epic Systems', year: '2023', location: 'Verona, WI', linkedin: '#', willingToChat: true, advice: 'Epic\'s PM role is unique—you own the full lifecycle of healthcare software implementations.' },
    ],
  },
]

export default function MapperPage() {
  const [selectedMajor, setSelectedMajor] = useState<typeof MAJORS[0] | null>(null)
  const [viewMode, setViewMode] = useState<'overview' | 'careers' | 'courses' | 'alumni'>('overview')
  const [searchAlumni, setSearchAlumni] = useState('')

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
              <h1 style={{ marginBottom: 'var(--space-unit)' }}>Career Mapper</h1>
              <p style={{ color: 'var(--fg-muted)' }}>Explore real alumni outcomes, course sequences, and career paths for each major</p>
            </div>
            <Link href="/explorer" className="btn btn-outline"><GraduationCap size={18} /> Browse Majors</Link>
          </div>

          {/* Major Selector */}
          <div className="card" style={{ padding: 'calc(var(--space-unit) * 3)' }}>
            <label className="label" style={{ marginBottom: 'var(--space-unit)', display: 'block' }}>Select a Major to Explore</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
              {MAJORS.map(major => {
                const Icon = major.icon
                const colorClasses = {
                  accent: 'bg-accent-soft text-accent border-accent',
                  secondary: 'bg-secondary-soft text-secondary border-secondary',
                  success: 'bg-success-soft text-success border-success',
                  warning: 'bg-warning-soft text-warning border-warning',
                }
                return (
                  <button
                    key={major.id}
                    onClick={() => { setSelectedMajor(major); setViewMode('overview') }}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg border transition-all var(--transition-base)',
                      'hover:border-accent hover:bg-accent-soft',
                      selectedMajor?.id === major.id
                        ? colorClasses[major.color as keyof typeof colorClasses]
                        : 'border-border bg-bg text-fg'
                    )}
                    style={{ minWidth: '160px' }}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{major.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {selectedMajor && (
          <>
            {/* Tab Navigation */}
            <div className="section animate-in" style={{ marginBottom: 'calc(var(--space-unit) * 3)' }}>
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
                  {[
                    { id: 'overview', label: 'Overview', icon: Target },
                    { id: 'careers', label: 'Career Paths', icon: Briefcase },
                    { id: 'courses', label: 'Course Sequence', icon: BookOpen },
                    { id: 'alumni', label: 'Alumni Network', icon: Users },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setViewMode(tab.id as typeof viewMode)}
                      className={cn(
                        'flex items-center gap-2 px-4 py-3 border-b-2 transition-colors',
                        'hover:bg-bg-muted',
                        viewMode === tab.id
                          ? 'border-accent text-accent bg-accent-soft/50'
                          : 'border-transparent text-fg-muted'
                      )}
                      style={{ borderBottomWidth: '2px' }}
                    >
                      <tab.icon size={16} />
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Overview Tab */}
            {viewMode === 'overview' && (
              <section className="section animate-in">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'calc(var(--space-unit) * 3)' }}>
                  {/* Quick Stats */}
                  <div className="card">
                    <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Quick Stats</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--space-unit) * 2)' }}>
                      <StatRow icon={<DollarSign size={20} />} label="Median Starting Salary" value="~$75K" detail="Varies by role ($55K-$150K+)" />
                      <StatRow icon={<TrendingUp size={20} />} label="Employment Rate" value="94%" detail="Within 6 months of graduation" />
                      <StatRow icon={<Clock size={20} />} label="Avg Internships" value="1.8" detail="Before graduation" />
                      <StatRow icon={<Star size={20} />} label="Top Industries" value="Finance, Tech, Consulting" detail="Plus CPG, Healthcare, Manufacturing" />
                    </div>
                  </div>

                  {/* Career Path Summary */}
                  <div className="card">
                    <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Top Career Paths</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                      {selectedMajor.careerPaths.slice(0, 3).map((path, i) => (
                        <Link
                          key={i}
                          href={`/mapper?major=${selectedMajor.id}&view=careers#${path.title.replace(/\s+/g, '-').toLowerCase()}`}
                          className="p-3 rounded-lg border border-border bg-bg hover:border-accent hover:bg-accent-soft transition-colors"
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                              <div className="font-medium">{path.title}</div>
                              <div className="text-sm text-fg-muted mt-1">{path.description}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-accent">{path.medianSalary}</div>
                              <span className="pill pill--muted">{path.growth} Growth</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <Link href={`/mapper?major=${selectedMajor.id}&view=careers`} className="btn btn-outline w-full mt-3">
                      View All Career Paths <ChevronRight size={16} />
                    </Link>
                  </div>

                  {/* Course Sequence Preview */}
                  <div className="card">
                    <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Course Sequence</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                      {selectedMajor.courseSequence.slice(0, 2).map((sem, i) => (
                        <div key={i} className="p-3 rounded-lg border border-border bg-bg">
                          <div className="font-medium text-accent mb-1">{sem.semester}</div>
                          <div className="text-sm text-fg-muted space-y-1">
                            {sem.courses.map((c, j) => (
                              <div key={j} className="flex items-center gap-2">
                                <CheckCircle size={12} className="text-success" />
                                {c}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link href={`/mapper?major=${selectedMajor.id}&view=courses`} className="btn btn-outline w-full mt-3">
                      View Full Sequence <ChevronRight size={16} />
                    </Link>
                  </div>

                  {/* Alumni Spotlight */}
                  <div className="card">
                    <h3 style={{ marginBottom: 'calc(var(--space-unit) * 2)' }}>Alumni Spotlight</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                      {selectedMajor.alumni.filter(a => a.willingToChat).slice(0, 2).map((alum, i) => (
                        <Link
                          key={i}
                          href={`/mapper?major=${selectedMajor.id}&view=alumni#${alum.name.replace(/\s+/g, '-').toLowerCase()}`}
                          className="p-3 rounded-lg border border-border bg-bg hover:border-accent hover:bg-accent-soft transition-colors"
                        >
                          <div style={{ display: 'flex', gap: 'var(--space-unit)' }}>
                            <div className="w-10 h-10 rounded-full bg-accent-soft text-accent flex items-center justify-center font-medium flex-shrink-0">
                              {alum.name.split(' ').map((n: string) => n[0]).join('')}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div className="font-medium truncate">{alum.name}</div>
                              <div className="text-sm text-fg-muted truncate">{alum.role} at {alum.company}</div>
                              <div className="text-xs text-fg-subtle">{alum.location} • Class of {alum.year}</div>
                            </div>
                            {alum.willingToChat && <span className="pill pill--success">Available to Chat</span>}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <Link href={`/mapper?major=${selectedMajor.id}&view=alumni`} className="btn btn-outline w-full mt-3">
                      View All Alumni <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </section>
            )}

            {/* Career Paths Tab */}
            {viewMode === 'careers' && (
              <section className="section animate-in">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--space-unit) * 3)' }}>
                  {selectedMajor.careerPaths.map((path, i) => (
                    <CareerPathCard key={i} path={path} major={selectedMajor} index={i} />
                  ))}
                </div>
              </section>
            )}

            {/* Courses Tab */}
            {viewMode === 'courses' && (
              <section className="section animate-in">
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 3)' }}>
                    <h2 style={{ margin: 0 }}>{selectedMajor.name} Course Sequence</h2>
                    <div style={{ display: 'flex', gap: 'var(--space-unit)' }}>
                      <button className="btn btn-outline"><Download size={16} /> Export Plan</button>
                      <button className="btn btn-outline"><Share2 size={16} /> Share</button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--space-unit) * 2)' }}>
                    {selectedMajor.courseSequence.map((sem, i) => (
                      <div key={i} className="p-4 rounded-lg border border-border bg-bg">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-unit)' }}>
                          <h3 className="text-lg font-semibold text-accent">{sem.semester}</h3>
                          <span className="pill pill--muted">{sem.courses.length} courses</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                          {sem.courses.map((course, j) => (
                            <div key={j} className="flex items-center gap-3 p-3 rounded-lg bg-bg-muted border border-border">
                              <input type="checkbox" className="w-4 h-4 accent-accent" />
                              <div className="flex-1">
                                <div className="font-medium">{course}</div>
                                <div className="text-sm text-fg-muted">Required for {selectedMajor.name} concentration</div>
                              </div>
                              <Link href={`/explorer/${selectedMajor.id}`} className="btn btn-ghost text-sm">Details</Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Alumni Tab */}
            {viewMode === 'alumni' && (
              <section className="section animate-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'calc(var(--space-unit) * 3)', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
                  <h2>{selectedMajor.name} Alumni Network</h2>
                  <div style={{ position: 'relative', minWidth: 250 }}>
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" size={18} />
                    <input
                      type="text"
                      placeholder="Search alumni by name, role, company..."
                      value={searchAlumni}
                      onChange={e => setSearchAlumni(e.target.value)}
                      className="input pl-10"
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)' }}>
                  {selectedMajor.alumni
                    .filter(a => a.name.toLowerCase().includes(searchAlumni.toLowerCase()) ||
                        a.role.toLowerCase().includes(searchAlumni.toLowerCase()) ||
                        a.company.toLowerCase().includes(searchAlumni.toLowerCase()))
                    .map((alum, i) => (
                      <AlumniCard key={i} alum={alum} major={selectedMajor} />
                    ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* No Major Selected */}
        {!selectedMajor && (
          <section className="section animate-in">
            <div className="card" style={{ textAlign: 'center', padding: 'calc(var(--space-unit) * 8)' }}>
              <Briefcase size={64} className="mx-auto text-fg-subtle mb-4" />
              <h2 style={{ marginBottom: 'var(--space-unit)' }}>Select a Major to Begin</h2>
              <p style={{ color: 'var(--fg-muted)', maxWidth: '500px', margin: '0 auto calc(var(--space-unit) * 4)' }}>
                Choose a concentration above to explore career paths, course sequences, and connect with alumni.
              </p>
              <Link href="/explorer" className="btn btn-primary">
                <GraduationCap size={18} /> Browse All Majors
              </Link>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="footnote">
          <p>Gies Pathfinder &nbsp;|&nbsp; Career Mapper &nbsp;|&nbsp; BUS 401 Purpose Project</p>
        </footer>
      </main>
    </>
  )
}

// Helper Components
function StatRow({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: string; detail: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-unit)' }}>
      <div className="p-2 rounded-lg bg-accent-soft text-accent">{icon}</div>
      <div>
        <div className="font-medium">{label}</div>
        <div className="text-2xl font-bold text-accent">{value}</div>
        <div className="text-sm text-fg-muted">{detail}</div>
      </div>
    </div>
  )
}

function CareerPathCard({ path, major, index }: { path: any; major: typeof MAJORS[0]; index: number }) {
  return (
    <div className="card" id={path.title.replace(/\s+/g, '-').toLowerCase()}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'calc(var(--space-unit) * 2)', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
        <div>
          <h3 style={{ marginBottom: 'var(--space-unit)' }}>{path.title}</h3>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 1.6 }}>{path.description}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-unit)' }}>
          <div className="font-semibold text-accent text-xl">{path.medianSalary}</div>
          <span className={cn('pill', path.growth === 'Very High' ? 'pill--warning' : path.growth === 'High' ? 'pill--accent' : 'pill--secondary')}>
            {path.growth} Growth
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'calc(var(--space-unit) * 3)', marginBottom: 'calc(var(--space-unit) * 3)' }}>
        <div>
          <h4 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Key Skills</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
            {path.skills.map((skill: string, i: number) => (
              <span key={i} className="pill pill--muted">{skill}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Certifications</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-unit)' }}>
            {path.certifications.map((cert: string, i: number) => (
              <span key={i} className="pill pill--secondary">{cert}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ marginBottom: 'var(--space-unit)', fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>Notable Alumni</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {path.alumni.map((alum: string, i: number) => (
              <div key={i} className="text-sm text-fg-muted">{alum}</div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ paddingTop: 'calc(var(--space-unit) * 2)', borderTop: '1px solid var(--border)', display: 'flex', gap: 'var(--space-unit)', flexWrap: 'wrap' }}>
        <Link href={`/plan?major=${major.id}&career=${path.title}`} className="btn btn-primary">
          <Calendar size={16} /> Build Plan for This Role
        </Link>
        <Link href={`/explorer/${major.id}`} className="btn btn-outline">
          <ArrowLeft size={16} /> Back to Major
        </Link>
      </div>
    </div>
  )
}

function AlumniCard({ alum, major }: { alum: any; major: typeof MAJORS[0] }) {
  return (
    <div className="card" id={alum.name.replace(/\s+/g, '-').toLowerCase()}>
      <div style={{ display: 'flex', gap: 'calc(var(--space-unit) * 2)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)' }}>
          <div className="w-16 h-16 rounded-full bg-accent-soft text-accent flex items-center justify-center font-bold text-xl flex-shrink-0">
            {alum.name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0 }}>{alum.name}</h3>
              {alum.willingToChat && <span className="pill pill--success">Available for Coffee Chat</span>}
            </div>
            <div className="text-fg-muted">{alum.role} at {alum.company}</div>
            <div className="text-sm text-fg-subtle">{alum.location} • Class of {alum.year}</div>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          {alum.advice && (
            <div style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-md)', padding: 'calc(var(--space-unit) * 2)', marginTop: 'var(--space-unit)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-unit)', marginBottom: 'var(--space-unit)' }}>
                <span className="text-accent font-medium">💡 Advice</span>
              </div>
              <p style={{ margin: 0, color: 'var(--fg)', lineHeight: 1.6 }}>"{alum.advice}"</p>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-unit)', alignItems: 'flex-end' }}>
          <a href={alum.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ minWidth: '160px' }}>
            <Linkedin size={16} /> Connect on LinkedIn
          </a>
          <Link href={`/plan?major=${major.id}&mentor=${alum.name}`} className="btn btn-ghost" style={{ minWidth: '160px' }}>
            <MessageSquare size={16} /> Request Mentorship
          </Link>
        </div>
      </div>
    </div>
  )
}