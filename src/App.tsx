import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Bell, Bookmark, BookOpen, BookOpenCheck, Check,
  CheckCircle2, ChevronDown, Clock3, Command, GraduationCap, Languages,
  Menu, Play, Search, Sparkles, Target, X, CircleHelp, ListChecks,
} from 'lucide-react'
import { courses, getCourseLessons, getLesson, lessons, type Language, type Lesson } from './data/courses'
import { navigationGroups } from './data/navigation'

type SavedState = { completed: string[]; bookmarked: string[]; notes: Record<string,string>; quizScores: Record<string,number> }
const STORAGE_KEY = 'sap-fico-academy-learning-v1'
const emptyState: SavedState = { completed: [], bookmarked: [], notes: {}, quizScores: {} }

function readSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState
    const parsed = JSON.parse(raw) as Partial<SavedState>
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      bookmarked: Array.isArray(parsed.bookmarked) ? parsed.bookmarked : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    }
  } catch { return emptyState }
}

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem('sap-fico-language') === 'te' ? 'te' : 'en')
  const [saved, setSaved] = useState<SavedState>(readSavedState)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)) }, [saved])
  useEffect(() => { localStorage.setItem('sap-fico-language', language) }, [language])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true) }
      if (event.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const pageTitle = useMemo(() => {
    if (location.pathname.startsWith('/lesson/')) return 'Lesson'
    for (const group of navigationGroups) {
      const item = group.items.find((entry) => entry.path === location.pathname)
      if (item) return item.label
    }
    if (location.pathname.startsWith('/course/')) return 'Course'
    return 'Dashboard'
  }, [location.pathname])
  const searchResults = useMemo(() => {
    const term = query.trim().toLocaleLowerCase()
    if (!term) return []
    return lessons.filter((lesson) => [lesson.title.en, lesson.title.te, lesson.summary.en, lesson.summary.te, ...lesson.objectives.map(x => x.en), ...lesson.objectives.map(x => x.te)].join(' ').toLocaleLowerCase().includes(term)).slice(0,8)
  }, [query])

  const toggleComplete = (id: string) => setSaved(current => ({ ...current, completed: current.completed.includes(id) ? current.completed.filter(x => x !== id) : [...current.completed, id] }))
  const toggleBookmark = (id: string) => setSaved(current => ({ ...current, bookmarked: current.bookmarked.includes(id) ? current.bookmarked.filter(x => x !== id) : [...current.bookmarked, id] }))
  const updateNote = (id: string, note: string) => setSaved(current => ({ ...current, notes: { ...current.notes, [id]: note } }))
  const saveQuiz = (id: string, score: number) => setSaved(current => ({ ...current, quizScores: { ...current.quizScores, [id]: score } }))

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup"><div className="brand-mark"><GraduationCap size={21} /></div><div><strong>SAP FICO</strong><span>ACADEMY <i>AI</i></span></div><button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
        <div className="workspace-pill"><span className="status-dot" /> PERSONAL LEARNING SPACE <ChevronDown size={13} /></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigationGroups.map((group) => <section className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map((item) => { const Icon = item.icon; return <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={17} strokeWidth={1.8}/><span>{item.label}</span>{item.path === '/ai-tutor' && <span className="nav-new">AI</span>}</NavLink>})}</section>)}
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>New to SAP FICO?</strong><p>Start with accounting basics. No prior experience needed.</p><Link to="/learning-path">Explore learning path <ArrowRight size={13}/></Link></div><div className="profile-row"><div className="avatar">M</div><div className="profile-copy"><strong>My Learning</strong><span>Saved on this device</span></div><CheckCircle2 size={16} color="#58c79e"/></div></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumbs"><span>Academy</span><b>/</b><strong>{pageTitle}</strong></div></div><div className="topbar-actions"><button className="search-trigger" onClick={() => setSearchOpen(!searchOpen)}><Search size={16}/><span>Search lessons...</span><kbd>Ctrl K</kbd></button><div className="language-switch" role="group" aria-label="Language"><button className={language==='en'?'selected':''} onClick={() => setLanguage('en')}>EN</button><span className="language-divider"/><button className={language==='te'?'selected':''} onClick={() => setLanguage('te')}>తె</button></div></div></header>
        {searchOpen && <div className="search-overlay"><div className="search-panel"><Search size={18}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search accounting, SAP, debit, company code..."/><kbd>ESC</kbd><button className="icon-button" onClick={() => {setSearchOpen(false);setQuery('')}} aria-label="Close search"><X size={16}/></button></div>{query.trim() && <div className="search-results">{searchResults.length ? searchResults.map(lesson => <button key={lesson.id} onClick={() => {navigate(`/lesson/${lesson.id}`);setSearchOpen(false);setQuery('')}}><span className="search-result-icon"><BookOpen size={16}/></span><span><strong>{lesson.title[language]}</strong><small>{lesson.courseId==='accounting'?'Accounting Fundamentals':'SAP & ERP Foundations'} · {lesson.duration} min</small></span><ArrowRight size={15}/></button>) : <p>No lessons found. Try another keyword.</p>}</div>}</div>}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard language={language} saved={saved}/>}/>
            <Route path="/learning-path" element={<LearningPath language={language} saved={saved}/>}/>
            <Route path="/courses" element={<CourseLibrary language={language} saved={saved}/>}/>
            <Route path="/course/:courseId" element={<CoursePage language={language} saved={saved}/>}/>
            <Route path="/lesson/:lessonId" element={<LessonPage language={language} saved={saved} toggleComplete={toggleComplete} toggleBookmark={toggleBookmark} updateNote={updateNote} saveQuiz={saveQuiz}/>}/>
            <Route path="/practice" element={<PracticePage language={language} saved={saved}/>}/>
            <Route path="/notes" element={<NotesPage language={language} saved={saved} updateNote={updateNote}/>}/>
            <Route path="*" element={<ComingSoon title={pageTitle}/>}/>
          </Routes>
        </div>
      </main>
    </div>
  )
}

function Dashboard({language,saved}:{language:Language;saved:SavedState}) {
  const completed = saved.completed.length
  const percent = Math.round(completed / lessons.length * 100)
  const next = lessons.find(x => !saved.completed.includes(x.id)) ?? lessons[0]
  return <div className="dashboard">
    <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR SAP JOURNEY STARTS HERE</div><h1>Build your future in <span>SAP FICO.</span></h1><p className="welcome-copy">A beginner-first learning path from accounting basics to S/4HANA foundations.<br className="desktop-break"/> Learn in English and Telugu, at your own pace.</p><div className="welcome-actions"><Link to={`/lesson/${next.id}`} className="primary-button">Continue learning <ArrowRight size={16}/></Link><Link to="/learning-path" className="text-button"><Play size={15}/> View roadmap</Link></div></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><GraduationCap size={52} strokeWidth={1.2}/></div><div className="float-chip chip-top"><BookOpenCheck size={15}/> Learn</div><div className="float-chip chip-bottom"><Sparkles size={15}/> Grow with AI</div><div className="hero-glow"/></div></section>
    <section className="stats-grid"><Stat icon={<Target size={18}/>} label="Learning progress" value={`${percent}%`} detail={`${completed} of ${lessons.length} lessons completed`}/><Stat icon={<BookOpenCheck size={18}/>} label="Lessons available" value={String(lessons.length)} detail="Accounting + SAP foundations"/><Stat icon={<Bookmark size={18}/>} label="Bookmarked" value={String(saved.bookmarked.length)} detail="Your saved revision list"/><Stat icon={<ListChecks size={18}/>} label="Quiz attempts" value={String(Object.keys(saved.quizScores).length)} detail="Best scores saved on this device"/></section>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">YOUR FOUNDATION COURSES</div><h2>Start with the essentials</h2><p>Build a strong accounting base before moving into SAP configuration.</p></div><Link className="subtle-link" to="/courses">All courses <ArrowRight size={15}/></Link></div><div className="module-grid">{courses.map((course,index) => {const list=getCourseLessons(course.id);const done=list.filter(x=>saved.completed.includes(x.id)).length;return <article className={`module-card ${course.color}`} key={course.id}><div className="module-card-top"><span className="module-number">0{index+1}</span><span className="module-tag">{course.id==='accounting'?'START HERE':'FOUNDATION'}</span></div><h3>{course.title[language]}</h3><p>{course.subtitle[language]}</p><div className="module-meta"><span>{list.length} detailed lessons</span><span>{Math.round(done/list.length*100)}%</span></div><div className="progress-track"><span style={{width:`${done/list.length*100}%`}}/></div><Link className="module-card-footer" to={`/course/${course.id}`}><span>{done===list.length?'Completed':done?'In progress':'Start course'}</span><ArrowRight size={16}/></Link></article>})}</div></section>
    <section className="bottom-grid"><div className="next-card"><div className="next-icon"><GraduationCap size={20}/></div><div className="next-copy"><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h3>{next.title[language]}</h3><p>{next.summary[language]}</p><div className="next-meta"><span><Clock3 size={14}/> {next.duration} min</span><span><Target size={14}/> {next.level}</span><span className="telugu-pill">EN + తెలుగు</span></div></div><Link to={`/lesson/${next.id}`} className="round-arrow" aria-label="Open next lesson"><ArrowRight size={19}/></Link></div><div className="tip-card"><div className="tip-heading"><Sparkles size={16}/> LEARNING TIP</div><h3>Understand the accounting first.</h3><p>SAP automates business processes, but consultants must understand why a transaction creates a debit, credit, balance or report.</p><span className="tip-footer"><CheckCircle2 size={14}/> Learn the reason behind every posting</span></div></section>
    <footer className="dashboard-footer"><span><Command size={13}/> Progress and notes are stored locally in this browser</span><span>Phase 2 · Learning core</span></footer>
  </div>
}

function Stat({icon,label,value,detail}:{icon:ReactNode;label:string;value:string;detail:string}){return <article className="stat-card"><div className="stat-icon">{icon}</div><div className="stat-label">{label}</div><strong>{value}</strong><span>{detail}</span></article>}

function LearningPath({language,saved}:{language:Language;saved:SavedState}){
 return <div className="content-page"><PageIntro eyebrow="STEP-BY-STEP ROADMAP" title="Your learning path" description="Follow this sequence. Accounting concepts come first; SAP concepts build on top of them."/><div className="roadmap-list">{courses.map((course,index)=>{const list=getCourseLessons(course.id);const done=list.filter(x=>saved.completed.includes(x.id)).length;return <section className="roadmap-course" key={course.id}><div className="roadmap-index">{String(index+1).padStart(2,'0')}</div><div className="roadmap-main"><div className="roadmap-heading"><div><span className="eyebrow">{index===0?'PHASE 1 · ACCOUNTING':'PHASE 2 · ERP FOUNDATIONS'}</span><h2>{course.title[language]}</h2><p>{course.subtitle[language]}</p></div><span className="roadmap-count">{done}/{list.length} complete</span></div><div className="progress-track"><span style={{width:`${done/list.length*100}%`}}/></div><div className="roadmap-lessons">{list.map(lesson=><Link to={`/lesson/${lesson.id}`} key={lesson.id} className="roadmap-lesson"><span className={`lesson-status ${saved.completed.includes(lesson.id)?'done':''}`}>{saved.completed.includes(lesson.id)?<Check size={13}/>:lesson.order}</span><span>{lesson.title[language]}</span><small>{lesson.duration} min</small><ArrowRight size={14}/></Link>)}</div></div></section>})}</div></div>
}

function CourseLibrary({language,saved}:{language:Language;saved:SavedState}){
 return <div className="content-page"><PageIntro eyebrow="COURSE LIBRARY" title="Learn in the right order" description="Every available lesson includes English and Telugu explanations, examples, exercises and knowledge checks."/><div className="library-grid">{courses.map(course=>{const list=getCourseLessons(course.id);const done=list.filter(x=>saved.completed.includes(x.id)).length;return <Link className="library-card" to={`/course/${course.id}`} key={course.id}><div className={`library-icon ${course.color}`}><BookOpen size={22}/></div><span className="eyebrow">{course.id==='accounting'?'BEGINNER ACCOUNTING':'SAP FOUNDATIONS'}</span><h2>{course.title[language]}</h2><p>{course.subtitle[language]}</p><div className="library-meta"><span>{list.length} lessons</span><span>{done} completed</span></div><div className="progress-track"><span style={{width:`${done/list.length*100}%`}}/></div><div className="library-action">Open course <ArrowRight size={15}/></div></Link>})}</div><div className="content-notice"><CheckCircle2 size={17}/> Content status is tracked honestly. Planned advanced modules are not presented as completed lessons.</div></div>
}

function CoursePage({language,saved}:{language:Language;saved:SavedState}){
 const {courseId=''}=useParams();const course=courses.find(x=>x.id===courseId);const list=getCourseLessons(courseId)
 if(!course)return <NotFound/>
 const done=list.filter(x=>saved.completed.includes(x.id)).length
 return <div className="content-page"><Link to="/courses" className="back-link"><ArrowLeft size={15}/> All courses</Link><div className="course-hero"><div className="eyebrow">COURSE · {course.id==='accounting'?'BEGINNER':'FOUNDATION'}</div><h1>{course.title[language]}</h1><p>{course.subtitle[language]}</p><div className="course-hero-meta"><span><BookOpen size={15}/> {list.length} lessons</span><span><Clock3 size={15}/> {list.reduce((n,x)=>n+x.duration,0)} min total</span><span><CheckCircle2 size={15}/> {done} completed</span></div><div className="progress-track"><span style={{width:`${done/list.length*100}%`}}/></div></div><div className="lesson-list">{list.map(lesson=><LessonRow key={lesson.id} lesson={lesson} language={language} completed={saved.completed.includes(lesson.id)} bookmarked={saved.bookmarked.includes(lesson.id)}/>)}</div></div>
}

function LessonRow({lesson,language,completed,bookmarked}:{lesson:Lesson;language:Language;completed:boolean;bookmarked:boolean}){
 return <Link to={`/lesson/${lesson.id}`} className="lesson-row"><span className={`lesson-status ${completed?'done':''}`}>{completed?<Check size={14}/>:String(lesson.order).padStart(2,'0')}</span><div className="lesson-row-copy"><strong>{lesson.title[language]}</strong><span>{lesson.summary[language]}</span></div><div className="lesson-row-meta">{bookmarked&&<Bookmark size={14}/>}<span>{lesson.duration} min</span><ArrowRight size={16}/></div></Link>
}

function LessonPage({language,saved,toggleComplete,toggleBookmark,updateNote,saveQuiz}:{language:Language;saved:SavedState;toggleComplete:(id:string)=>void;toggleBookmark:(id:string)=>void;updateNote:(id:string,note:string)=>void;saveQuiz:(id:string,score:number)=>void}){
 const {lessonId=''}=useParams();const lesson=getLesson(lessonId);const navigate=useNavigate();const [answers,setAnswers]=useState<Record<number,number>>({});const [submitted,setSubmitted]=useState(false)
 useEffect(()=>{setAnswers({});setSubmitted(false)},[lessonId])
 if(!lesson)return <NotFound/>
 const course=courses.find(x=>x.id===lesson.courseId)!;const list=getCourseLessons(lesson.courseId);const index=list.findIndex(x=>x.id===lesson.id);const previous=list[index-1];const next=list[index+1];const completed=saved.completed.includes(lesson.id);const score=lesson.quiz.filter((q,i)=>answers[i]===q.answer).length
 const submitQuiz=()=>{setSubmitted(true);saveQuiz(lesson.id,Math.round(score/lesson.quiz.length*100))}
 return <article className="lesson-page"><Link to={`/course/${lesson.courseId}`} className="back-link"><ArrowLeft size={15}/> {course.title[language]}</Link><div className="lesson-header"><div className="eyebrow">{course.id==='accounting'?'ACCOUNTING FUNDAMENTALS':'SAP & ERP FOUNDATIONS'} · LESSON {lesson.order}</div><h1>{lesson.title[language]}</h1><p>{lesson.summary[language]}</p><div className="lesson-meta"><span><Clock3 size={15}/>{lesson.duration} min</span><span><Target size={15}/>{lesson.level}</span><span><Languages size={15}/> English + Telugu</span></div><div className="lesson-actions"><button className={`secondary-button ${saved.bookmarked.includes(lesson.id)?'is-saved':''}`} onClick={()=>toggleBookmark(lesson.id)}><Bookmark size={15}/>{saved.bookmarked.includes(lesson.id)?'Bookmarked':'Bookmark'}</button><button className={`primary-button ${completed?'completed-button':''}`} onClick={()=>toggleComplete(lesson.id)}>{completed?<CheckCircle2 size={16}/>:<Check size={16}/>} {completed?'Completed — mark again':'Mark as completed'}</button></div></div>
 <section className="lesson-panel"><div className="panel-heading"><span className="eyebrow">WHAT YOU WILL LEARN</span></div><ul className="objective-list">{lesson.objectives.map((x,i)=><li key={i}><CheckCircle2 size={16}/>{x[language]}</li>)}</ul></section>
 <div className="lesson-body">{lesson.sections.map((section,i)=><section className="lesson-section" key={i}><h2>{section.heading[language]}</h2>{section.paragraphs.map((p,j)=><p key={j}>{p[language]}</p>)}{section.bullets&&<ul>{section.bullets.map((b,j)=><li key={j}>{b[language]}</li>)}</ul>}</section>)}</div>
 <section className="example-panel"><div className="eyebrow">WORKED BUSINESS EXAMPLE</div><h2>{lesson.example.title[language]}</h2><ol>{lesson.example.steps.map((step,i)=><li key={i}><span>{i+1}</span><p>{step[language]}</p></li>)}</ol>{lesson.entries&&<div className="entry-table-wrap"><table className="entry-table"><thead><tr><th>Transaction</th><th>Debit</th><th>Credit</th><th>Amount</th></tr></thead><tbody>{lesson.entries.map((entry,i)=><tr key={i}><td>{entry.description[language]}</td><td>{entry.debit}</td><td>{entry.credit}</td><td>{entry.amount}</td></tr>)}</tbody></table></div>}</section>
 {lesson.editionNote&&<div className="edition-note"><CircleHelp size={17}/><div><strong>Edition and release note</strong><p>{lesson.editionNote[language]}</p></div></div>}
 <section className="lesson-panel practice-panel"><div className="eyebrow">YOUR TURN · PRACTICE</div><h2>Apply what you learned</h2><ol>{lesson.practice.map((p,i)=><li key={i}>{p[language]}</li>)}</ol></section>
 <section className="quiz-panel"><div className="eyebrow">KNOWLEDGE CHECK</div><h2>Quick quiz</h2><p className="quiz-intro">Choose the best answer. Submit to see explanations and your score.</p>{lesson.quiz.map((q,i)=><div className="quiz-question" key={i}><h3>{i+1}. {q.prompt[language]}</h3><div className="quiz-options">{q.options.map((option,j)=><button key={j} disabled={submitted} className={`quiz-option ${submitted&&j===q.answer?'correct':submitted&&answers[i]===j?'incorrect':answers[i]===j?'chosen':''}`} onClick={()=>setAnswers(prev=>({...prev,[i]:j}))}><span>{String.fromCharCode(65+j)}</span>{option[language]}{submitted&&j===q.answer&&<CheckCircle2 size={16}/>}</button>)}</div>{submitted&&<div className="quiz-explanation"><strong>{answers[i]===q.answer?'Correct':'Review this point'}</strong><p>{q.explanation[language]}</p></div>}</div>)}<div className="quiz-footer">{submitted?<><div className="quiz-score">Your score: <strong>{score}/{lesson.quiz.length} ({Math.round(score/lesson.quiz.length*100)}%)</strong></div><button className="secondary-button" onClick={()=>{setAnswers({});setSubmitted(false)}}>Try again</button></>:<button className="primary-button" disabled={Object.keys(answers).length!==lesson.quiz.length} onClick={submitQuiz}>Submit answers <ArrowRight size={15}/></button>}</div>{saved.quizScores[lesson.id]!==undefined&&<p className="saved-score">Best saved attempt: {saved.quizScores[lesson.id]}%</p>}</section>
 <section className="notes-panel"><div className="eyebrow">PERSONAL REVISION NOTES</div><h2>My notes for this lesson</h2><textarea value={saved.notes[lesson.id]??''} onChange={e=>updateNote(lesson.id,e.target.value)} placeholder="Write your own summary, doubts or interview points here..."/><span>Automatically saved in this browser.</span></section>
 <section className="interview-panel"><div className="eyebrow">INTERVIEW PREPARATION</div><h2>How to explain this in an interview</h2>{lesson.interview.map((item,i)=><details key={i}><summary>{item.question[language]}</summary><p>{item.answer[language]}</p></details>)}</section>
 <section className="source-panel"><div className="eyebrow">FURTHER READING</div><h2>Learning sources</h2><p>Use these references to deepen your understanding. SAP configuration details must be checked for your exact edition and release.</p>{lesson.sources.map(source=><a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label} <ArrowRight size={13}/></a>)}</section>
 <div className="lesson-navigation">{previous?<button className="secondary-button" onClick={()=>navigate(`/lesson/${previous.id}`)}><ArrowLeft size={15}/> Previous lesson</button>:<span/>}{next?<button className="primary-button" onClick={()=>navigate(`/lesson/${next.id}`)}>Next lesson <ArrowRight size={15}/></button>:<Link className="primary-button" to="/learning-path">Back to roadmap <ArrowRight size={15}/></Link>}</div>
 </article>
}

function PracticePage({language,saved}:{language:Language;saved:SavedState}){
 const questions=lessons.flatMap(lesson=>lesson.quiz.map((q,i)=>({lesson,q,index:i})))
 return <div className="content-page"><PageIntro eyebrow="REVISION WORKSPACE" title="Practice & quiz review" description="Revisit the knowledge checks from your completed lessons. Open a lesson to retake its quiz and review explanations."/><div className="practice-summary"><div><strong>{Object.keys(saved.quizScores).length}</strong><span>Lessons with saved quiz scores</span></div><div><strong>{saved.completed.length}</strong><span>Lessons completed</span></div><div><strong>{questions.length}</strong><span>Questions currently authored</span></div></div><div className="practice-list">{lessons.map(lesson=><Link key={lesson.id} to={`/lesson/${lesson.id}`} className="practice-row"><span className="practice-row-icon"><ListChecks size={17}/></span><span><strong>{lesson.title[language]}</strong><small>{lesson.quiz.length} questions · {lesson.courseId==='accounting'?'Accounting':'SAP foundations'}</small></span><span className="practice-score">{saved.quizScores[lesson.id]===undefined?'Not attempted':`${saved.quizScores[lesson.id]}% best`}</span><ArrowRight size={15}/></Link>)}</div></div>
}

function NotesPage({language,saved,updateNote}:{language:Language;saved:SavedState;updateNote:(id:string,note:string)=>void}){
 const noted=lessons.filter(x=>(saved.notes[x.id]??'').trim().length>0)
 return <div className="content-page"><PageIntro eyebrow="YOUR PERSONAL KNOWLEDGE BASE" title="My lesson notes" description="Your notes are stored locally in this browser. Use them for revision and interview preparation."/><div className="notes-index">{(noted.length?noted:lessons.filter(x=>saved.bookmarked.includes(x.id))).map(lesson=><div className="note-card" key={lesson.id}><div><span className="eyebrow">{lesson.courseId==='accounting'?'ACCOUNTING':'SAP FOUNDATIONS'}</span><h3>{lesson.title[language]}</h3></div><textarea value={saved.notes[lesson.id]??''} onChange={e=>updateNote(lesson.id,e.target.value)} placeholder="Add your revision notes..."/><Link to={`/lesson/${lesson.id}`}>Open lesson <ArrowRight size={13}/></Link></div>)}{!noted.length&&!saved.bookmarked.length&&<div className="empty-state"><NotebookEmpty/><h3>No notes yet</h3><p>Open any lesson and add your own revision notes. It will appear here.</p><Link to="/courses" className="primary-button">Browse lessons <ArrowRight size={15}/></Link></div>}</div></div>
}

function NotebookEmpty(){return <div className="empty-book"><BookOpen size={26}/></div>}
function PageIntro({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){return <div className="page-intro"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>}
function NotFound(){return <div className="empty-state"><h2>Lesson not found</h2><p>This lesson may have moved. Return to the course library.</p><Link to="/courses" className="primary-button">Course library <ArrowRight size={15}/></Link></div>}
function ComingSoon({title}:{title:string}){return <div className="coming-page"><div className="coming-icon"><GraduationCap size={28}/></div><div className="eyebrow">PLANNED ACADEMY MODULE</div><h1>{title}</h1><p>This section is on the curriculum roadmap but is not implemented yet. The current release contains real bilingual accounting and SAP foundation lessons, quizzes, bookmarks and local notes.</p><Link to="/" className="primary-button">Back to dashboard <ArrowRight size={16}/></Link><div className="coming-note"><CheckCircle2 size={16}/> Planned features are not shown as completed content.</div></div>}

export default function App(){return <AppShell/>}
