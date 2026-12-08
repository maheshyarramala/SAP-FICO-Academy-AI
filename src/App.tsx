import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Bell, BookOpenCheck, Bookmark, BookmarkCheck, CheckCircle2, ChevronDown, CircleHelp,
  Clock3, Command, GraduationCap, Menu, Play, Search, Sparkles, Target, X, Languages, Check,
} from 'lucide-react'
import { navigationGroups } from './data/navigation'
import { lessons, lessonModules, type Lesson } from './data/lessons'
import ScenarioLab from './ScenarioLab'
import AITutor from './AITutor'
import YouTubeAcademy from './YouTubeAcademy'
import InterviewPrep from './InterviewPrep'
import CareerCenter from './CareerCenter'
import { readLocalValue, writeLocalValue } from './storage'

type Language = 'en' | 'te'
type LearningState = { completed: string[]; bookmarks: string[]; notes: Record<string, string>; quizScores: Record<string, number> }
const STORAGE_KEY = 'sap-fico-academy-learning-v1'
const emptyLearning: LearningState = { completed: [], bookmarks: [], notes: {}, quizScores: {} }

function readLearning(): LearningState {
  try {
    const raw = readLocalValue(STORAGE_KEY)
    if (!raw) return emptyLearning
    const parsed = JSON.parse(raw) as Partial<LearningState>
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed.filter((id): id is string => typeof id === 'string') : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter((id): id is string => typeof id === 'string') : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes as Record<string, string> : {},
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores as Record<string, number> : {},
    }
  } catch { return emptyLearning }
}

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [language, setLanguage] = useState<Language>(() => readLocalValue('sap-fico-language') === 'te' ? 'te' : 'en')
  const [learning, setLearning] = useState<LearningState>(readLearning)
  const location = useLocation()
  const navigate = useNavigate()
  const pageTitle = useMemo(() => {
    for (const group of navigationGroups) {
      const item = group.items.find((entry) => entry.path === location.pathname)
      if (item) return item.label
    }
    if (location.pathname.startsWith('/lesson/')) return 'Lesson reader'
    return 'Dashboard'
  }, [location.pathname])

  useEffect(() => { writeLocalValue(STORAGE_KEY, JSON.stringify(learning)) }, [learning])
  useEffect(() => { writeLocalValue('sap-fico-language', language) }, [language])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen((open) => !open) }
      if (event.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const filteredLessons = lessons.filter((lesson) => {
    const q = searchTerm.trim().toLowerCase()
    return q && [lesson.title, lesson.titleTe, lesson.module, lesson.subtitle].join(' ').toLowerCase().includes(q)
  })
  const updateLearning = (updater: (current: LearningState) => LearningState) => setLearning((current) => updater(current))
  const toggleBookmark = (id: string) => updateLearning((current) => ({ ...current, bookmarks: current.bookmarks.includes(id) ? current.bookmarks.filter((item) => item !== id) : [...current.bookmarks, id] }))
  const completeLesson = (id: string) => updateLearning((current) => ({ ...current, completed: current.completed.includes(id) ? current.completed : [...current.completed, id] }))
  const saveNote = (id: string, note: string) => updateLearning((current) => ({ ...current, notes: { ...current.notes, [id]: note } }))
  const saveScore = (id: string, score: number) => updateLearning((current) => ({ ...current, quizScores: { ...current.quizScores, [id]: score } }))

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup"><div className="brand-mark"><GraduationCap size={21} /></div><div><strong>SAP FICO</strong><span>ACADEMY <i>AI</i></span></div><button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
        <div className="workspace-pill"><span className="status-dot" /> PERSONAL LEARNING SPACE <ChevronDown size={13} /></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigationGroups.map((group) => <section className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map((item) => { const Icon = item.icon; return <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>{item.path === '/ai-tutor' && <span className="nav-new">AI</span>}</NavLink> })}</section>)}
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>{language === 'en' ? 'New to SAP FICO?' : 'SAP FICO కొత్తగా నేర్చుకుంటున్నారా?'}</strong><p>{language === 'en' ? 'Start with accounting basics. No prior experience needed.' : 'అకౌంటింగ్ ప్రాథమికాలతో ప్రారంభించండి. ముందస్తు అనుభవం అవసరం లేదు.'}</p><NavLink to="/learning-path">{language === 'en' ? 'Explore learning path' : 'లెర్నింగ్ పాత్ చూడండి'} <ArrowRight size={13} /></NavLink></div><div className="profile-row"><div className="avatar">L</div><div className="profile-copy"><strong>My Learning</strong><span>Personal workspace</span></div><button className="icon-button" aria-label="Profile options"><ChevronDown size={16} /></button></div></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumbs"><span>Academy</span><b>/</b><strong>{pageTitle}</strong></div></div><div className="topbar-actions"><button className="search-trigger" onClick={() => setSearchOpen(!searchOpen)}><Search size={16} /><span>Search lessons...</span><kbd>⌘ K</kbd></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /></button><button className="language-switch language-button" onClick={() => setLanguage(language === 'en' ? 'te' : 'en')} aria-label="Switch language"><Languages size={14} /><span className={language === 'en' ? '' : 'muted'}>EN</span><span className="language-divider" /><span className={language === 'te' ? '' : 'muted'}>తె</span></button></div></header>
        {searchOpen && <div className="search-panel search-panel-expanded"><Search size={18} /><input autoFocus value={searchTerm} placeholder="Search available lessons..." onChange={(event) => setSearchTerm(event.target.value)} /><kbd onClick={() => setSearchOpen(false)}>ESC</kbd>{searchTerm.trim() && <div className="search-results">{filteredLessons.length ? filteredLessons.map((lesson) => <button key={lesson.id} onClick={() => { navigate(`/lesson/${lesson.id}`); setSearchOpen(false); setSearchTerm('') }}><span>{language === 'te' ? lesson.titleTe : lesson.title}</span><small>{lesson.module}</small></button>) : <p>No matching lessons yet.</p>}</div>}</div>}
        <div className="page-content"><Routes>
          <Route path="/" element={<Dashboard language={language} learning={learning} />} />
          <Route path="/learning-path" element={<LearningPath language={language} learning={learning} />} />
          <Route path="/courses" element={<LearningPath language={language} learning={learning} />} />
          <Route path="/lesson/:lessonId" element={<LessonPage language={language} learning={learning} toggleBookmark={toggleBookmark} completeLesson={completeLesson} saveNote={saveNote} saveScore={saveScore} />} />
          <Route path="/practice" element={<PracticePage language={language} learning={learning} />} />
          <Route path="/scenario-lab" element={<ScenarioLab language={language} />} />
          <Route path="/ai-tutor" element={<AITutor language={language} />} />
          <Route path="/videos" element={<YouTubeAcademy language={language} />} />
          <Route path="/interviews" element={<InterviewPrep language={language} />} />
          <Route path="/career" element={<CareerCenter language={language} />} />
          <Route path="/notes" element={<NotesPage language={language} learning={learning} />} />
          <Route path="*" element={<ComingSoon title={pageTitle} />} />
        </Routes></div>
      </main>
    </div>
  )
}

function Dashboard({ language, learning }: { language: Language; learning: LearningState }) {
  const done = learning.completed.length
  const percent = Math.round(done / lessons.length * 100)
  const next = lessons.find((lesson) => !learning.completed.includes(lesson.id)) ?? lessons[0]
  return <div className="dashboard">
    <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> {language === 'en' ? 'YOUR SAP JOURNEY STARTS HERE' : 'మీ SAP ప్రయాణం ఇక్కడ ప్రారంభం'}</div><h1>{language === 'en' ? <>Build your future in <span>SAP FICO.</span></> : <>మీ భవిష్యత్తును <span>SAP FICO</span>తో నిర్మించుకోండి.</>}</h1><p className="welcome-copy">{language === 'en' ? <>A beginner-first path from accounting basics to S/4HANA expertise.<br className="desktop-break" /> Learn at your pace, in English and Telugu.</> : <>అకౌంటింగ్ ప్రాథమికాల నుంచి S/4HANA నైపుణ్యం వరకు.<br className="desktop-break" /> మీ వేగంతో తెలుగు మరియు ఇంగ్లీష్‌లో నేర్చుకోండి.</>}</p><div className="welcome-actions"><NavLink to="/learning-path" className="primary-button">{language === 'en' ? 'Continue learning' : 'నేర్చుకోవడం కొనసాగించండి'} <ArrowRight size={16} /></NavLink><span className="text-button"><Play size={15} /> {language === 'en' ? 'Learn step by step' : 'దశలవారీగా నేర్చుకోండి'}</span></div></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-core"><GraduationCap size={52} strokeWidth={1.2} /></div><div className="float-chip chip-top"><BookOpenCheck size={15} /> Learn</div><div className="float-chip chip-bottom"><Sparkles size={15} /> Grow</div><div className="hero-glow" /></div></section>
    <section className="stats-grid" aria-label="Learning overview"><Stat icon={<Target size={18} />} label="Learning progress" value={`${percent}%`} detail={`${done} of ${lessons.length} lessons completed`} /><Stat icon={<BookOpenCheck size={18} />} label="Lessons completed" value={`${done} / ${lessons.length}`} detail="Saved on this device" /><Stat icon={<BookmarkCheck size={18} />} label="Bookmarked lessons" value={String(learning.bookmarks.length)} detail="Your revision list" /><Stat icon={<Sparkles size={18} />} label="Quiz attempts" value={String(Object.keys(learning.quizScores).length)} detail="Best scores saved locally" /></section>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">A CLEAR ROADMAP</div><h2>{language === 'en' ? 'Your learning path' : 'మీ అభ్యాస మార్గం'}</h2><p>{language === 'en' ? 'Start with the foundations. Each lesson builds on the previous one.' : 'ప్రాథమికాలతో ప్రారంభించండి. ప్రతి పాఠం ముందు పాఠంపై ఆధారపడి ఉంటుంది.'}</p></div><NavLink className="subtle-link" to="/learning-path">View full roadmap <ArrowRight size={15} /></NavLink></div>
      <div className="module-grid">{lessonModules.map((module, index) => { const moduleLessons = lessons.filter((lesson) => lesson.moduleId === module.id); const completed = moduleLessons.filter((lesson) => learning.completed.includes(lesson.id)).length; return <article className={`module-card ${index ? 'violet' : 'blue'}`} key={module.id}><div className="module-card-top"><span className="module-number">{String(index + 1).padStart(2, '0')}</span><span className="module-tag">{index === 0 ? 'START HERE' : 'COMING NEXT'}</span></div><h3>{language === 'te' ? module.titleTe : module.title}</h3><p>{language === 'te' ? module.descriptionTe : module.description}</p><div className="module-meta"><span>{moduleLessons.length} lessons available</span><span>{completed}/{moduleLessons.length}</span></div><div className="progress-track"><span style={{ width: `${moduleLessons.length ? completed / moduleLessons.length * 100 : 0}%` }} /></div><NavLink className="module-card-footer" to="/learning-path"><span>Open module</span><ArrowRight size={16} /></NavLink></article> })}</div>
    </section>
    <section className="bottom-grid"><div className="next-card"><div className="next-icon"><GraduationCap size={20} /></div><div className="next-copy"><span className="eyebrow">RECOMMENDED NEXT LESSON</span><h3>{language === 'te' ? next.titleTe : next.title}</h3><p>{next.subtitle}</p><div className="next-meta"><span><BookOpenCheck size={14} /> {next.minutes} min</span><span><Target size={14} /> Beginner</span><span className="telugu-pill">తెలుగు available</span></div></div><NavLink to={`/lesson/${next.id}`} className="round-arrow" aria-label="Open next lesson"><ArrowRight size={19} /></NavLink></div><div className="tip-card"><div className="tip-heading"><Sparkles size={16} /> A NOTE FOR BEGINNERS</div><h3>You do not need accounting experience.</h3><p>Learn the meaning first, practise with examples, and then connect each concept to SAP.</p><span className="tip-footer"><CheckCircle2 size={14} /> Your progress stays on this device</span></div></section>
    <footer className="dashboard-footer"><span><Command size={13} /> Personal learning workspace · Offline progress</span><span>Phase 2 · Learning core</span></footer>
  </div>
}

function Stat({ icon, label, value, detail }: { icon: ReactNode; label: string; value: string; detail: string }) { return <article className="stat-card"><div className="stat-icon">{icon}</div><div className="stat-label">{label}</div><strong>{value}</strong><span>{detail}</span></article> }

function LearningPath({ language, learning }: { language: Language; learning: LearningState }) {
  return <div className="learning-page"><div className="page-intro"><div className="eyebrow">BEGINNER → ADVANCED</div><h1>{language === 'te' ? 'మీ SAP FICO లెర్నింగ్ పాత్' : 'Your learning path'}</h1><p>{language === 'te' ? 'అకౌంటింగ్ ప్రాథమికాల నుంచి ప్రారంభించి SAP ప్రక్రియలకు పునాది నిర్మించుకోండి.' : 'Build your foundation in the right order, starting with accounting before moving into SAP processes.'}</p><div className="path-progress"><div><strong>{learning.completed.length} / {lessons.length}</strong><span> lessons completed</span></div><div className="progress-track"><span style={{ width: `${learning.completed.length / lessons.length * 100}%` }} /></div></div></div>
    {lessonModules.map((module, index) => { const moduleLessons = lessons.filter((lesson) => lesson.moduleId === module.id); return <section className="path-module" key={module.id}><div className="path-module-heading"><span className="module-number">{String(index + 1).padStart(2, '0')}</span><div><h2>{language === 'te' ? module.titleTe : module.title}</h2><p>{language === 'te' ? module.descriptionTe : module.description}</p></div><span className="module-count">{moduleLessons.length} lessons</span></div>{moduleLessons.length ? <div className="lesson-list">{moduleLessons.map((lesson, lessonIndex) => <LessonRow key={lesson.id} lesson={lesson} language={language} complete={learning.completed.includes(lesson.id)} index={lessonIndex} />)}</div> : <div className="module-locked"><Clock3 size={16} /> Detailed SAP & ERP lessons are scheduled for the next content release.</div>}</section> })}
  </div>
}

function LessonRow({ lesson, language, complete, index }: { lesson: Lesson; language: Language; complete: boolean; index: number }) {
  return <NavLink to={`/lesson/${lesson.id}`} className="lesson-row"><span className={`lesson-index ${complete ? 'done' : ''}`}>{complete ? <Check size={15} /> : String(index + 1).padStart(2, '0')}</span><span className="lesson-row-copy"><strong>{language === 'te' ? lesson.titleTe : lesson.title}</strong><small>{lesson.subtitle}</small></span><span className="lesson-duration"><Clock3 size={13} /> {lesson.minutes} min</span><span className={`lesson-status ${complete ? 'completed' : ''}`}>{complete ? 'Completed' : 'Start lesson'}</span><ArrowRight size={16} /></NavLink>
}

function LessonPage({ language, learning, toggleBookmark, completeLesson, saveNote, saveScore }: { language: Language; learning: LearningState; toggleBookmark: (id: string) => void; completeLesson: (id: string) => void; saveNote: (id: string, note: string) => void; saveScore: (id: string, score: number) => void }) {
  const { lessonId = '' } = useParams()
  const lesson = lessons.find((item) => item.id === lessonId)
  const te = language === 'te'
  const [selected, setSelected] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [note, setNote] = useState('')
  const navigate = useNavigate()
  useEffect(() => { setSelected({}); setSubmitted(false); setNote(lesson ? learning.notes[lesson.id] ?? '' : '') }, [lessonId, learning.notes, lesson])
  if (!lesson) return <div className="coming-page"><h1>Lesson not found</h1><NavLink to="/learning-path" className="primary-button">Back to learning path</NavLink></div>
  const bookmarked = learning.bookmarks.includes(lesson.id)
  const completed = learning.completed.includes(lesson.id)
  const nextLesson = lessons[lessons.findIndex((item) => item.id === lesson.id) + 1]
  return <article className="lesson-page">
    <div className="lesson-topline"><NavLink to="/learning-path" className="back-link"><ArrowLeft size={15} /> Learning path</NavLink><div className="lesson-actions"><button className={`outline-button ${bookmarked ? 'selected' : ''}`} onClick={() => toggleBookmark(lesson.id)}>{bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}{bookmarked ? 'Saved' : 'Bookmark'}</button><span className="edition-chip">{lesson.moduleId === "sap-foundations" ? "SAP S/4HANA foundation" : lesson.moduleId === "fi" ? "SAP FI" : lesson.moduleId === "co" ? "SAP CO" : lesson.moduleId === "s4-advanced" ? "S/4HANA advanced" : lesson.moduleId === "configuration" ? "Configuration Academy" : lesson.moduleId === "processes" ? "End-to-End Processes" : "Accounting foundation"}</span></div></div>
    <header className="lesson-header"><div className="eyebrow">{lesson.module.toUpperCase()} · {lesson.level.toUpperCase()}</div><h1>{te ? lesson.titleTe : lesson.title}</h1><p>{lesson.subtitle}</p><div className="lesson-meta"><span><Clock3 size={14} /> {lesson.minutes} min read</span><span><Languages size={14} /> English + తెలుగు</span><span className={`status-chip status-${lesson.status}`}>{lesson.status.replace('-', ' ')}</span></div></header>
    <section className="objectives-card"><h2>{te ? 'ఈ పాఠం లక్ష్యాలు' : 'What you will learn'}</h2><ul>{(te ? lesson.objectivesTe : lesson.objectives).map((objective) => <li key={objective}><CheckCircle2 size={15} />{objective}</li>)}</ul></section>
    <div className="lesson-content">{lesson.sections.map((section) => <section className="lesson-section" key={section.heading}><h2>{section.heading}</h2><div className="bilingual-block"><div><span className="language-label">ENGLISH</span>{section.english.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="telugu-content"><span className="language-label">తెలుగు</span>{section.telugu.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div></section>)}</div>
    <section className="takeaways-card"><h2>{te ? 'ముఖ్యమైన అంశాలు' : 'Key takeaways'}</h2><ul>{(te ? lesson.keyTakeawaysTe : lesson.keyTakeaways).map((item) => <li key={item}>{item}</li>)}</ul></section>
    <section className="exercise-card"><div className="eyebrow">PRACTICAL EXERCISE</div><h2>{te ? 'మీ వంతు' : 'Try it yourself'}</h2><p>{te ? lesson.exerciseTe : lesson.exercise}</p></section>
    <Quiz lesson={lesson} language={language} selected={selected} setSelected={setSelected} submitted={submitted} setSubmitted={setSubmitted} onScore={(value) => saveScore(lesson.id, value)} />
    <section className="notes-card"><div><h2>My lesson notes</h2><p>Private to this browser on this device.</p></div><textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Write your own explanation, questions or examples..." /><button className="outline-button" onClick={() => saveNote(lesson.id, note)}>Save notes</button></section>
    <div className="lesson-complete-bar"><div>{completed ? <><CheckCircle2 size={18} /> <span><strong>Lesson completed</strong><small>Your progress is saved on this device.</small></span></> : <><BookOpenCheck size={18} /> <span><strong>Finished this lesson?</strong><small>Mark it complete to update your learning progress.</small></span></>}</div><button className="primary-button" onClick={() => { completeLesson(lesson.id); if (nextLesson) navigate(`/lesson/${nextLesson.id}`); else navigate('/learning-path') }}>{completed ? (nextLesson ? 'Next lesson' : 'Back to path') : 'Mark as complete'} <ArrowRight size={15} /></button></div>
    <section className="source-list"><strong>Further reading</strong>{lesson.sources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label} <ArrowRight size={12} /></a>)}<small>Content status: {lesson.status}. {lesson.edition} Verify technical and statutory details against current authoritative sources before using in a live SAP project.</small></section>
  </article>
}

function Quiz({ lesson, language, selected, setSelected, submitted, setSubmitted, onScore }: { lesson: Lesson; language: Language; selected: Record<number, number>; setSelected: (value: Record<number, number>) => void; submitted: boolean; setSubmitted: (value: boolean) => void; onScore: (value: number) => void }) {
  const te = language === 'te'
  const score = lesson.quiz.filter((question, index) => selected[index] === question.answer).length
  return <section className="quiz-card"><div className="eyebrow">KNOWLEDGE CHECK</div><h2>{te ? 'మీ అవగాహనను పరీక్షించుకోండి' : 'Check your understanding'}</h2><p>{te ? 'ప్రతి ప్రశ్నకు ఒక సమాధానం ఎంచుకోండి.' : 'Choose one answer for each question. You can review the explanations after submitting.'}</p>{lesson.quiz.map((question, index) => <div className="quiz-question" key={question.question}><h3>{index + 1}. {te ? question.questionTe : question.question}</h3><div className="quiz-options">{(te ? question.optionsTe : question.options).map((option, optionIndex) => { const isCorrect = submitted && optionIndex === question.answer; const isWrong = submitted && selected[index] === optionIndex && optionIndex !== question.answer; return <button key={option} disabled={submitted} className={`quiz-option ${selected[index] === optionIndex ? 'chosen' : ''} ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`} onClick={() => setSelected({ ...selected, [index]: optionIndex })}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>{option}{isCorrect && <Check size={15} />}</button> })}</div>{submitted && <div className="quiz-explanation"><strong>{selected[index] === question.answer ? 'Correct' : 'Review this concept'}</strong><p>{te ? question.explanationTe : question.explanation}</p></div>}</div>)}<div className="quiz-footer">{submitted ? <><strong>Score: {score} / {lesson.quiz.length}</strong><button className="outline-button" onClick={() => { setSelected({}); setSubmitted(false) }}>Try again</button></> : <button className="primary-button" disabled={Object.keys(selected).length !== lesson.quiz.length} onClick={() => { setSubmitted(true); onScore(Math.round(score / lesson.quiz.length * 100)) }}>Submit answers <ArrowRight size={15} /></button>}</div></section>
}

function PracticePage({ language, learning }: { language: Language; learning: LearningState }) {
  return <div className="learning-page"><div className="page-intro"><div className="eyebrow">PRACTICE & REVIEW</div><h1>{language === 'te' ? 'అభ్యాసం మరియు క్విజ్‌లు' : 'Practice & quizzes'}</h1><p>Review the concepts you have studied. Your best score for each lesson is stored locally.</p></div><div className="practice-grid">{lessons.map((lesson) => <div className="practice-card" key={lesson.id}><div><span className="eyebrow">{lesson.module}</span><h3>{language === 'te' ? lesson.titleTe : lesson.title}</h3><p>{lesson.quiz.length} questions · {learning.quizScores[lesson.id] !== undefined ? `Best score: ${learning.quizScores[lesson.id]}%` : 'Not attempted yet'}</p></div><NavLink to={`/lesson/${lesson.id}`} className="outline-button">Open quiz <ArrowRight size={14} /></NavLink></div>)}</div></div>
}


function NotesPage({ language, learning }: { language: Language; learning: LearningState }) {
  const noteLessons = lessons.filter((lesson) => (learning.notes[lesson.id] ?? '').trim().length > 0)
  const bookmarkedLessons = lessons.filter((lesson) => learning.bookmarks.includes(lesson.id))
  return <div className="learning-page"><div className="page-intro"><div className="eyebrow">YOUR PERSONAL REVISION SPACE</div><h1>{language === 'te' ? 'నా నోట్స్ మరియు బుక్‌మార్క్‌లు' : 'My notes & bookmarks'}</h1><p>{language === 'te' ? 'మీ నోట్స్ మరియు సేవ్ చేసిన పాఠాలు ఈ బ్రౌజర్‌లోనే నిల్వ ఉంటాయి.' : 'Your lesson notes and saved lessons stay in this browser on this device.'}</p></div>
    <section className="notes-page-section"><h2>{language === 'te' ? 'సేవ్ చేసిన పాఠాలు' : 'Bookmarked lessons'} <span>{bookmarkedLessons.length}</span></h2>{bookmarkedLessons.length ? bookmarkedLessons.map((lesson) => <NavLink className="saved-lesson-row" key={lesson.id} to={'/lesson/' + lesson.id}><BookmarkCheck size={16}/><span>{language === 'te' ? lesson.titleTe : lesson.title}</span><ArrowRight size={15}/></NavLink>) : <p className="notes-empty">No bookmarked lessons yet. Use the Bookmark button inside a lesson to save it here.</p>}</section>
    <section className="notes-page-section"><h2>{language === 'te' ? 'నా లెసన్ నోట్స్' : 'Lesson notes'} <span>{noteLessons.length}</span></h2>{noteLessons.length ? noteLessons.map((lesson) => <article className="saved-note-card" key={lesson.id}><div><strong>{language === 'te' ? lesson.titleTe : lesson.title}</strong><NavLink to={'/lesson/' + lesson.id}>Open lesson <ArrowRight size={12}/></NavLink></div><p>{learning.notes[lesson.id]}</p></article>) : <p className="notes-empty">No notes yet. Open a lesson, write your revision notes and save them to see them here.</p>}</section>
    <div className="content-notice"><CheckCircle2 size={16}/> Notes and bookmarks are stored locally. They do not sync to another browser or device yet.</div>
  </div>
}

function ComingSoon({ title }: { title: string }) { return <div className="coming-page"><div className="coming-icon"><GraduationCap size={28} /></div><div className="eyebrow">ACADEMY MODULE</div><h1>{title}</h1><p>This section is mapped in the curriculum and will be implemented in its planned development phase. The Accounting Fundamentals lessons, learning path and quizzes are now available.</p><NavLink to="/" className="primary-button">Back to dashboard <ArrowRight size={16} /></NavLink><div className="coming-note"><CheckCircle2 size={16} /> Planned features are not presented as completed content.</div></div> }

export default function App() { return <AppShell /> }
