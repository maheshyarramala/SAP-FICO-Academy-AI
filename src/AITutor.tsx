import { useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowUp, BookOpen, Bot, CheckCircle2, CircleAlert, LoaderCircle, RotateCcw, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { lessons, type Lesson } from './data/lessons'

type Language = 'en' | 'te'
type TutorMode = 'explain' | 'deep' | 'journal' | 'configuration' | 'troubleshoot' | 'interview'
type Message = { id: number; role: 'user' | 'assistant'; content: string; sources?: Lesson[] }
const endpoint = import.meta.env.VITE_AI_TUTOR_ENDPOINT || ''

const modeLabels: Record<TutorMode, {en:string;te:string;hint:string}> = {
  explain:{en:'Simple explanation',te:'సులభమైన వివరణ',hint:'Explain this topic for a beginner, step by step.'},
  deep:{en:'Detailed explanation',te:'వివరణాత్మకంగా',hint:'Give a structured, detailed explanation with concepts, process flow and examples.'},
  journal:{en:'Journal entries',te:'Journal Entries',hint:'Explain the accounting impact and show balanced debit and credit entries. State assumptions.'},
  configuration:{en:'Configuration guidance',te:'Configuration మార్గదర్శకం',hint:'Explain the configuration concept and edition differences. Do not invent IMG paths, transaction codes or app IDs.'},
  troubleshoot:{en:'Troubleshooting',te:'సమస్య పరిష్కారం',hint:'Help diagnose this SAP FICO issue. Ask for missing details and give safe checks before fixes.'},
  interview:{en:'Interview preparation',te:'Interview ప్రిపరేషన్',hint:'Teach the topic as an interview coach: key points, sample answer and one follow-up question.'},
}
const suggestions = [
  {en:'Explain the difference between a GL account and a reconciliation account.',te:'GL Account మరియు Reconciliation Account మధ్య తేడా వివరించండి.'},
  {en:'Show the journal entries for a vendor invoice and payment.',te:'Vendor Invoice మరియు Payment Journal Entries చూపించండి.'},
  {en:'Explain the Procure-to-Pay process in SAP S/4HANA.',te:'SAP S/4HANA లో Procure-to-Pay Process వివరించండి.'},
  {en:'What is the Universal Journal (ACDOCA)?',te:'Universal Journal (ACDOCA) అంటే ఏమిటి?'},
]
function retrieve(query: string): Lesson[] {
  const terms = query.toLowerCase().split(/[^a-z0-9\u0C00-\u0C7F]+/).filter(x=>x.length>2)
  return lessons.map(lesson=>{
    const haystack=[lesson.title,lesson.titleTe,lesson.module,lesson.subtitle,...lesson.objectives,...lesson.objectivesTe,...lesson.sections.flatMap(s=>[s.heading,...s.english,...s.telugu])].join(' ').toLowerCase()
    const score=terms.reduce((n,term)=>n+(haystack.includes(term)?1:0),0)
    return {lesson,score}
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.lesson)
}
function lessonContext(items: Lesson[], language: Language) {
 return items.map(l=>({id:l.id,title:l.title,titleTe:l.titleTe,module:l.module,edition:l.edition,status:l.status,sections:l.sections.slice(0,5).map(s=>({heading:s.heading,content:(language==='te'?s.telugu:s.english).slice(0,5)})),takeaways:language==='te'?l.keyTakeawaysTe:l.keyTakeaways,exercise:language==='te'?l.exerciseTe:l.exercise,sources:l.sources} ))
}
export default function AITutor({language}:{language:Language}) {
 const te=language==='te'
 const [mode,setMode]=useState<TutorMode>('explain')
 const [input,setInput]=useState('')
 const [messages,setMessages]=useState<Message[]>([])
 const [loading,setLoading]=useState(false)
 const [error,setError]=useState('')
 const [showSources,setShowSources]=useState(true)
 const scrollRef=useRef<HTMLDivElement>(null)
 const related=useMemo(()=>messages.length?retrieve(messages[messages.length-1].content):[],[messages])
 const send=async(text:string)=>{
  const question=text.trim(); if(!question||loading)return
  if(!endpoint){setError(te?'AI Tutor Backend ఇంకా Configure కాలేదు. Deployment Guide చూడండి.':'The AI Tutor backend is not configured yet. See the deployment guide.');return}
  const userMessage:Message={id:Date.now(),role:'user',content:question}
  const next=[...messages,userMessage]
  setMessages(next);setInput('');setError('');setLoading(true)
  const sources=retrieve(question)
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,language,mode,instructions:modeLabels[mode].hint,history:next.slice(-8).map(m=>({role:m.role,content:m.content.slice(0,5000)})),courseContext:lessonContext(sources,language)})})
   const payload=await response.json() as {answer?:string;error?:string}
   if(!response.ok)throw new Error(payload.error||'Tutor request failed. Please try again.')
   if(!payload.answer)throw new Error('The tutor returned an empty answer.')
   setMessages(current=>[...current,{id:Date.now()+1,role:'assistant',content:payload.answer||'',sources}])
   requestAnimationFrame(()=>scrollRef.current?.scrollTo({top:scrollRef.current.scrollHeight,behavior:'smooth'}))
  }catch(e){setError(e instanceof Error?e.message:'Unable to contact the AI Tutor. Check your connection and backend settings.');setMessages(current=>current.filter(m=>m.id!==userMessage.id))}
  finally{setLoading(false)}
 }
 const submit=(e:FormEvent)=>{e.preventDefault();void send(input)}
 return <div className="ai-tutor-page">
  <div className="page-intro"><div className="eyebrow"><Sparkles size={12}/> PERSONAL SAP LEARNING ASSISTANT</div><h1>{te?'మీ SAP FICO AI Tutor':'Your SAP FICO AI Tutor'}</h1><p>{te?'మీ పాఠ్యాంశాల ఆధారంగా SAP FI, CO, S/4HANA మరియు అకౌంటింగ్ సందేహాలకు సహాయం.':'Ask questions grounded in your Academy lessons. Learn accounting, SAP FI/CO, S/4HANA and implementation concepts.'}</p></div>
  <div className="tutor-layout">
   <aside className="tutor-side">
    <div className="tutor-side-card"><div className="tutor-avatar"><Bot size={22}/></div><strong>{te?'Academy Tutor':'Academy Tutor'}</strong><span className="tutor-status"><i/> {endpoint?(te?'Backend URL ఉంది':'Backend configured'):(te?'Backend Configure కాలేదు':'Backend not configured')}</span><p>{te?'మీ 54 పాఠాలు సంబంధిత సందర్భంగా ఉపయోగించబడతాయి.':'Relevant lessons from your 54-lesson curriculum are retrieved as context for each question.'}</p></div>
    <div className="tutor-mode-list"><span className="tutor-section-label">{te?'నేర్చుకునే విధానం':'LEARNING MODE'}</span>{(Object.keys(modeLabels) as TutorMode[]).map(k=><button key={k} className={mode===k?'active':''} onClick={()=>setMode(k)}><span>{te?modeLabels[k].te:modeLabels[k].en}</span>{mode===k&&<CheckCircle2 size={14}/>}</button>)}</div>
    <button className="tutor-clear" onClick={()=>{setMessages([]);setError('')}}><RotateCcw size={14}/>{te?'చాట్ క్లియర్ చేయండి':'Clear conversation'}</button>
   </aside>
   <section className="tutor-chat">
    <div className="tutor-chat-head"><div><strong>{te?'కొత్త సంభాషణ':'New conversation'}</strong><span>{te?'పాఠ్యాంశాల ఆధారిత సహాయం':'Curriculum-grounded assistance'}</span></div><span className="tutor-privacy"><ShieldCheck size={14}/> {te?'వ్యక్తిగత డేటా పంపవద్దు':'Avoid personal data'}</span></div>
    <div className="tutor-messages" ref={scrollRef}>
     {!messages.length?<div className="tutor-welcome"><div className="tutor-welcome-icon"><Sparkles size={24}/></div><h2>{te?'ఈరోజు ఏమి నేర్చుకోవాలి?':'What would you like to learn?'}</h2><p>{te?'ఒక ప్రశ్న అడగండి లేదా క్రింది అంశాలలో ఒకటి ఎంచుకోండి.':'Ask a question or start with one of these suggested topics.'}</p><div className="tutor-suggestions">{suggestions.map(s=><button key={s.en} onClick={()=>void send(te?s.te:s.en)}>{te?s.te:s.en}<ArrowUp size={13}/></button>)}</div></div>:messages.map(m=><article className={'tutor-message '+m.role} key={m.id}><div className="tutor-message-avatar">{m.role==='assistant'?<Bot size={16}/>:<UserRound size={16}/>}</div><div className="tutor-message-body"><span className="tutor-role">{m.role==='assistant'?'ACADEMY TUTOR':(te?'మీరు':'YOU')}</span><div className="tutor-message-text">{m.content}</div>{m.role==='assistant'&&m.sources?.length>0&&<div className="tutor-sources"><button onClick={()=>setShowSources(v=>!v)}><BookOpen size={13}/>{te?'సంబంధిత పాఠాలు':'Related Academy lessons'} ({m.sources.length})</button>{showSources&&m.sources.map(l=><a key={l.id} href={'/lesson/'+l.id}><span>{te?l.titleTe:l.title}</span><small>{l.module} · {l.status==='verified'?'Verified source content':'Draft learning content'}</small></a>)}</div>}</div></article>)}
     {loading&&<div className="tutor-loading"><LoaderCircle size={16}/>{te?'సమాధానం సిద్ధం చేస్తోంది...':'Tutor is preparing an answer...'}</div>}
    </div>
    {error&&<div className="tutor-error"><CircleAlert size={15}/>{error}</div>}
    <form className="tutor-composer" onSubmit={submit}><textarea value={input} onChange={e=>setInput(e.target.value)} maxLength={4000} rows={2} placeholder={te?'మీ SAP FICO ప్రశ్న ఇక్కడ టైప్ చేయండి...':'Ask anything about accounting, SAP FI/CO, configuration or processes...'} /><div className="tutor-composer-bottom"><span>{input.length}/4000 · {te?'మీ సందేశం AI Provider కు పంపబడుతుంది':'Your question is sent to the configured AI provider'}</span><button type="submit" disabled={!input.trim()||loading||!endpoint}><ArrowUp size={17}/></button></div></form>
   </section>
  </div>
  <div className="tutor-disclaimer"><ShieldCheck size={16}/><div><strong>{te?'విద్యా సహాయక సాధనం మాత్రమే':'Learning assistant, not an SAP system'}</strong><p>{te?'AI సమాధానాలు తప్పుగా ఉండవచ్చు. Configuration Paths, T-Codes, Fiori Apps మరియు Release-specific విషయాలను మీ SAP System మరియు Official SAP Help లో ధృవీకరించండి.':'AI can make mistakes. Verify configuration paths, transaction codes, Fiori apps, tax treatment and release-specific behaviour in your target SAP system and official SAP Help. No live SAP system is connected.'}</p></div></div>
 </div>
}
