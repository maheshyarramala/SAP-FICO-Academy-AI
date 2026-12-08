import { useMemo, useState, type ReactNode } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowRight, Bell, BookOpenCheck, CheckCircle2, ChevronDown, CircleHelp,
  Clock3, Command, GraduationCap, Menu, Play, Search, Sparkles, Target, X,
} from 'lucide-react'
import { navigationGroups } from './data/navigation'

const modules = [
  { title: 'Accounting Fundamentals', subtitle: 'Start with the language of business', lessons: 18, progress: 0, tag: 'START HERE', color: 'blue', icon: '01' },
  { title: 'SAP & ERP Foundations', subtitle: 'Understand the SAP ecosystem', lessons: 14, progress: 0, tag: 'BEGINNER', color: 'violet', icon: '02' },
  { title: 'Financial Accounting (FI)', subtitle: 'Master the core FI processes', lessons: 42, progress: 0, tag: 'CORE MODULE', color: 'cyan', icon: '03' },
  { title: 'Controlling (CO)', subtitle: 'Connect costs, planning and profitability', lessons: 28, progress: 0, tag: 'CORE MODULE', color: 'amber', icon: '04' },
]

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const pageTitle = useMemo(() => {
    for (const group of navigationGroups) {
      const item = group.items.find((entry) => entry.path === location.pathname)
      if (item) return item.label
    }
    return 'Dashboard'
  }, [location.pathname])

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><GraduationCap size={21} /></div>
          <div><strong>SAP FICO</strong><span>ACADEMY <i>AI</i></span></div>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <div className="workspace-pill"><span className="status-dot" /> PERSONAL LEARNING SPACE <ChevronDown size={13} /></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigationGroups.map((group) => (
            <section className="nav-group" key={group.label}>
              <p className="nav-label">{group.label}</p>
              {group.items.map((item) => {
                const Icon = item.icon
                return <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  <Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>
                  {item.path === '/ai-tutor' && <span className="nav-new">AI</span>}
                </NavLink>
              })}
            </section>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>New to SAP FICO?</strong><p>Your journey starts with accounting basics. No prior experience needed.</p><NavLink to="/learning-path">Explore learning path <ArrowRight size={13} /></NavLink></div>
          <div className="profile-row"><div className="avatar">L</div><div className="profile-copy"><strong>My Learning</strong><span>Personal workspace</span></div><button className="icon-button" aria-label="Profile options"><ChevronDown size={16} /></button></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumbs"><span>Academy</span><b>/</b><strong>{pageTitle}</strong></div></div>
          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(!searchOpen)}><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
            <div className="language-switch"><span>EN</span><span className="language-divider" /><span className="muted">తె</span></div>
          </div>
        </header>
        {searchOpen && <div className="search-panel"><Search size={18} /><input autoFocus placeholder="Search lessons, topics, tables, interview questions..." onKeyDown={(e) => e.key === 'Escape' && setSearchOpen(false)} /><kbd>ESC</kbd></div>}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="*" element={<ComingSoon title={pageTitle} />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="dashboard">
      <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR SAP JOURNEY STARTS HERE</div><h1>Build your future in <span>SAP FICO.</span></h1><p className="welcome-copy">A complete learning path from accounting basics to S/4HANA expertise.<br className="desktop-break" /> Learn at your pace, in English and Telugu.</p><div className="welcome-actions"><NavLink to="/learning-path" className="primary-button">Explore learning path <ArrowRight size={16} /></NavLink><button className="text-button"><Play size={15} /> How this academy works</button></div></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-core"><GraduationCap size={52} strokeWidth={1.2} /></div><div className="float-chip chip-top"><BookOpenCheck size={15} /> Learn</div><div className="float-chip chip-bottom"><Sparkles size={15} /> Grow with AI</div><div className="hero-glow" /></div></section>

      <section className="stats-grid" aria-label="Learning overview">
        <Stat icon={<Target size={18} />} label="Learning progress" value="0%" detail="Your journey is ready" />
        <Stat icon={<BookOpenCheck size={18} />} label="Lessons completed" value="0 / 102" detail="Start with the basics" />
        <Stat icon={<Clock3 size={18} />} label="Study time" value="0h 00m" detail="Your time will add up here" />
        <Stat icon={<Sparkles size={18} />} label="Current streak" value="0 days" detail="One lesson a day is enough" />
      </section>

      <section className="section-block"><div className="section-heading"><div><div className="eyebrow">A CLEAR ROADMAP</div><h2>Your learning path</h2><p>Follow the sequence. Every concept builds on what you learn before it.</p></div><NavLink className="subtle-link" to="/learning-path">View full roadmap <ArrowRight size={15} /></NavLink></div>
        <div className="module-grid">{modules.map((module) => <article className={`module-card ${module.color}`} key={module.title}><div className="module-card-top"><span className="module-number">{module.icon}</span><span className="module-tag">{module.tag}</span></div><h3>{module.title}</h3><p>{module.subtitle}</p><div className="module-meta"><span>{module.lessons} lessons planned</span><span>{module.progress}%</span></div><div className="progress-track"><span style={{ width: `${module.progress}%` }} /></div><div className="module-card-footer"><span>Not started</span><ArrowRight size={16} /></div></article>)}</div>
      </section>

      <section className="bottom-grid"><div className="next-card"><div className="next-icon"><GraduationCap size={20} /></div><div className="next-copy"><span className="eyebrow">RECOMMENDED FIRST STEP</span><h3>What is accounting?</h3><p>Understand how every business transaction is recorded before entering the world of SAP.</p><div className="next-meta"><span><BookOpenCheck size={14} /> 10 min read</span><span><Target size={14} /> Beginner</span><span className="telugu-pill">తెలుగు available</span></div></div><NavLink to="/learning-path" className="round-arrow" aria-label="Open first lesson"><ArrowRight size={19} /></NavLink></div>
        <div className="tip-card"><div className="tip-heading"><Sparkles size={16} /> A NOTE FOR BEGINNERS</div><h3>You don't need to know accounting to begin.</h3><p>We'll explain debit, credit, journal entries and every new SAP term from the ground up — with simple examples.</p><span className="tip-footer"><CheckCircle2 size={14} /> Beginner-friendly by design</span></div></section>
      <footer className="dashboard-footer"><span><Command size={13} /> Built for your personal learning journey</span><span>Phase 1 · Foundation preview</span></footer>
    </div>
  )
}

function Stat({ icon, label, value, detail }: { icon: ReactNode; label: string; value: string; detail: string }) {
  return <article className="stat-card"><div className="stat-icon">{icon}</div><div className="stat-label">{label}</div><strong>{value}</strong><span>{detail}</span></article>
}

function ComingSoon({ title }: { title: string }) {
  return <div className="coming-page"><div className="coming-icon"><GraduationCap size={28} /></div><div className="eyebrow">ACADEMY MODULE</div><h1>{title}</h1><p>This section is mapped in the curriculum and will be implemented in its planned development phase. The learning dashboard is available now.</p><NavLink to="/" className="primary-button">Back to dashboard <ArrowRight size={16} /></NavLink><div className="coming-note"><CheckCircle2 size={16} /> No placeholder lessons are being presented as completed content.</div></div>
}

export default function App() {
  return <AppShell />
}
