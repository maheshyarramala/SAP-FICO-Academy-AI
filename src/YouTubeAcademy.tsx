import { useEffect, useState, type FormEvent } from 'react'
import { Bookmark, BookmarkCheck, CheckCircle2, Clock3, ExternalLink, ListVideo, LoaderCircle, Play, Search, Youtube } from 'lucide-react'
import { readLocalValue, writeLocalValue } from './storage'
type Language='en'|'te'
type Kind='video'|'playlist'
type Item={id:string;kind:Kind;title:string;description:string;channel:string;thumbnail:string}
type Saved={watched:string[];saved:Item[];notes:Record<string,string>}
const STORE='sap-fico-youtube-academy-v1'
const endpoint=import.meta.env.VITE_YOUTUBE_API_ENDPOINT||''
const topics=[
{id:'accounting',en:'Accounting Basics',te:'అకౌంటింగ్ ప్రాథమికాలు',query:'accounting fundamentals debit credit journal entries'},
{id:'s4',en:'SAP S/4HANA Overview',te:'SAP S/4HANA పరిచయం',query:'SAP S/4HANA finance overview'},
{id:'gl',en:'General Ledger',te:'General Ledger',query:'SAP S4HANA FI general ledger accounting'},
{id:'ap',en:'Accounts Payable & Receivable',te:'AP & AR',query:'SAP S4HANA accounts payable accounts receivable'},
{id:'aa',en:'Asset Accounting',te:'Asset Accounting',query:'SAP S4HANA asset accounting'},
{id:'bank',en:'Bank Accounting',te:'Bank Accounting',query:'SAP S4HANA bank accounting reconciliation'},
{id:'co',en:'Controlling (CO)',te:'Controlling (CO)',query:'SAP S4HANA controlling cost center profit center'},
{id:'config',en:'Configuration',te:'Configuration',query:'SAP S4HANA FI configuration learning'},
{id:'process',en:'End-to-End Processes',te:'End-to-End Processes',query:'SAP S4HANA procure to pay order to cash record to report'},
{id:'interview',en:'Interview Preparation',te:'Interview Preparation',query:'SAP FICO consultant interview questions scenarios'}]
const tracks=[
{id:'start',title:'Start SAP FICO from zero',te:'SAP FICO ప్రాథమికాల నుంచి ప్రారంభించండి',desc:'Accounting foundations, ERP concepts and S/4HANA finance.',topic:'accounting'},
{id:'fi',title:'Become confident in SAP FI',te:'SAP FI లో నైపుణ్యం పొందండి',desc:'GL, AP/AR, assets, banking and financial close.',topic:'gl'},
{id:'co',title:'Learn SAP Controlling',te:'SAP Controlling నేర్చుకోండి',desc:'Cost centres, profit centres, allocations and costing.',topic:'co'},
{id:'config',title:'Consultant configuration track',te:'Consultant Configuration Track',desc:'Configuration concepts and edition differences.',topic:'config'},
{id:'process',title:'Integrated business processes',te:'Integrated Business Processes',desc:'Purchasing, sales, inventory, finance and close.',topic:'process'},
{id:'career',title:'Prepare for SAP FICO interviews',te:'SAP FICO Interview Preparation',desc:'Revise concepts and practise consultant questions.',topic:'interview'}]
function readSaved():Saved{try{const v=JSON.parse(readLocalValue(STORE)||'{}') as Partial<Saved>;return{watched:Array.isArray(v.watched)?v.watched:[],saved:Array.isArray(v.saved)?v.saved.filter((x):x is Item=>!!x&&typeof x.id==='string'&&typeof x.title==='string'):[],notes:v.notes&&typeof v.notes==='object'?v.notes:{}}}catch{return{watched:[],saved:[],notes:{}}}}
export default function YouTubeAcademy({language}:{language:Language}){
const te=language==='te',[topic,setTopic]=useState('accounting'),[query,setQuery]=useState(''),[kind,setKind]=useState<Kind>('video'),[items,setItems]=useState<Item[]>([]),[selected,setSelected]=useState<Item|null>(null),[saved,setSaved]=useState<Saved>(readSaved),[loading,setLoading]=useState(false),[error,setError]=useState(''),[searched,setSearched]=useState(false),[onlySaved,setOnlySaved]=useState(false)
useEffect(()=>{writeLocalValue(STORE,JSON.stringify(saved))},[saved])
const current=topics.find(t=>t.id===topic)||topics[0]
const shown=onlySaved?saved.saved:items
const direct='https://www.youtube.com/results?search_query='+encodeURIComponent(query||current.query)
async function search(q:string,type:Kind=kind){if(!q.trim())return;setLoading(true);setError('');setItems([]);setSelected(null);setSearched(true);setOnlySaved(false)
if(!endpoint){setError(te?'YouTube API ఇంకా Configure కాలేదు. నేరుగా YouTube Search ఉపయోగించండి.':'YouTube API is not configured. Use the direct YouTube Search link below.');setLoading(false);return}
try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:q,type})});const data=await r.json() as {items?:Item[];error?:string};if(!r.ok)throw new Error(data.error||'YouTube search failed');setItems(data.items||[]);if(!(data.items||[]).length)setError('No results found. Try direct YouTube search.')}catch(e){setError(e instanceof Error?e.message:'Unable to search YouTube.')}finally{setLoading(false)}}
function submit(e:FormEvent){e.preventDefault();void search(query)}
function toggleWatched(id:string){setSaved(v=>({...v,watched:v.watched.includes(id)?v.watched.filter(x=>x!==id):[...v.watched,id]}))}
function toggleSaved(item:Item){setSaved(v=>({...v,saved:v.saved.some(x=>x.id===item.id)?v.saved.filter(x=>x.id!==item.id):[item,...v.saved]}))}
function choose(id:string){const t=topics.find(x=>x.id===id);if(t){setTopic(id);setQuery(t.query);void search(t.query,'video')}}
const embed=selected?(selected.kind==='playlist'?'https://www.youtube-nocookie.com/embed/videoseries?list=':'https://www.youtube-nocookie.com/embed/')+encodeURIComponent(selected.id):''
return <div className="youtube-page">
<div className="page-intro"><div className="eyebrow"><Youtube size={13}/> VIDEO LEARNING LIBRARY</div><h1>{te?'SAP FICO YouTube Academy':'YouTube Academy'}</h1><p>{te?'SAP FICO అంశాల వారీగా వీడియోలు కనుగొనండి, చూడండి, సేవ్ చేయండి మరియు అభ్యాసాన్ని ట్రాక్ చేయండి.':'Discover SAP FICO videos by topic, watch learning content, save useful videos and track your progress.'}</p></div>
<section className="video-hero"><div><span className="video-kicker">YOUR VIDEO LEARNING PATH</span><h2>{te?'చూడండి. నేర్చుకోండి. ప్రాక్టీస్ చేయండి.':'Watch. Learn. Practise.'}</h2><p>Videos complement your Academy lessons, from accounting basics to implementation topics.</p></div><div className="video-hero-icon"><Youtube size={42}/></div></section>
<section className="video-path-section"><div className="video-section-head"><div><span className="eyebrow">CURATED LEARNING TRACKS</span><h2>{te?'అభ్యాస ప్లేలిస్టులు':'Curated learning tracks'}</h2></div><span>{tracks.length} tracks</span></div><div className="video-path-grid">{tracks.map(t=><button key={t.id} className="video-path-card" onClick={()=>choose(t.topic)}><span className="video-path-icon"><ListVideo size={18}/></span><strong>{te?t.te:t.title}</strong><p>{t.desc}</p><span className="video-path-action">Find videos <ExternalLink size={12}/></span></button>)}</div></section>
<section className="video-explore"><div className="video-section-head"><div><span className="eyebrow">EXPLORE BY TOPIC</span><h2>{te?'మీ అంశాన్ని ఎంచుకోండి':'Explore SAP FICO topics'}</h2></div></div>
<div className="video-topic-chips">{topics.map(t=><button key={t.id} className={topic===t.id?'active':''} onClick={()=>choose(t.id)}>{te?t.te:t.en}</button>)}</div>
<form className="video-search-form" onSubmit={submit}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search SAP FICO videos, topics or channels..." maxLength={160}/><select value={kind} onChange={e=>setKind(e.target.value as Kind)}><option value="video">Videos</option><option value="playlist">Playlists</option></select><button type="submit" disabled={!query.trim()||loading}>{loading?<LoaderCircle size={16}/>:<Search size={16}/>} Search</button></form>
<div className="video-search-meta"><button className={onlySaved?'active':''} onClick={()=>setOnlySaved(v=>!v)}><BookmarkCheck size={14}/>Saved items ({saved.saved.length})</button><span>{endpoint?'YouTube Data API endpoint configured':'Direct YouTube search fallback available'}</span></div>
{error&&<div className="video-notice">{error} <a href={direct} target="_blank" rel="noreferrer">Open YouTube Search <ExternalLink size={12}/></a></div>}
{loading&&<div className="video-empty"><LoaderCircle className="spin" size={22}/>Searching videos...</div>}
{!loading&&shown.length>0&&<div className="video-results-grid">{shown.map(item=><article className="video-result-card" key={item.id}><button className="video-thumb" onClick={()=>setSelected(item)}><img src={item.thumbnail} alt="" loading="lazy"/><span><Play size={18} fill="currentColor"/></span><i>{item.kind.toUpperCase()}</i></button><div className="video-result-copy"><strong>{item.title}</strong><span>{item.channel}</span><p>{item.description}</p><div><button onClick={()=>setSelected(item)}><Play size={13}/>Watch</button><button aria-label="Save" onClick={()=>toggleSaved(item)}>{saved.saved.some(x=>x.id===item.id)?<BookmarkCheck size={15}/>:<Bookmark size={15}/>}</button>{item.kind==='video'&&<button aria-label="Mark watched" onClick={()=>toggleWatched(item.id)}>{saved.watched.includes(item.id)?<CheckCircle2 size={15}/>:<Clock3 size={15}/>}</button>}</div></div></article>)}</div>}
{!loading&&searched&&!shown.length&&<div className="video-empty">No items to display. Try another search.</div>}
{!searched&&<div className="video-empty"><Youtube size={25}/><strong>Choose a topic or search above</strong><span>Results appear here. Direct YouTube search is available if API setup is pending.</span></div>}
{selected&&<div className="video-player-panel"><div className="video-player-head"><div><strong>{selected.title}</strong><span>{selected.channel}</span></div><button onClick={()=>setSelected(null)}>Close</button></div><div className="video-player-frame"><iframe src={embed} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="video-player-actions"><button onClick={()=>toggleWatched(selected.id)}><CheckCircle2 size={14}/>{saved.watched.includes(selected.id)?'Marked watched':'Mark as watched'}</button><button onClick={()=>toggleSaved(selected)}><Bookmark size={14}/>{saved.saved.some(x=>x.id===selected.id)?'Saved':'Save for later'}</button></div><label className="video-notes-label">My notes<textarea value={saved.notes[selected.id]||''} onChange={e=>setSaved(v=>({...v,notes:{...v.notes,[selected.id]:e.target.value}}))} placeholder="Write your key takeaways from this video..." rows={3}/></label></div>}
</section><div className="video-disclaimer"><Youtube size={17}/><div><strong>External YouTube content</strong><p>Videos are hosted by their publishers. The Academy does not own or verify every third-party video. Check the channel, publication date, SAP edition and release before relying on configuration instructions.</p></div></div>
</div>}
