export interface Env { YOUTUBE_API_KEY:string; ALLOWED_ORIGIN:string; RATE_LIMITER?:{limit:(options:{key:string})=>Promise<{success:boolean}>} }
type Body={query?:unknown;type?:unknown}
const json=(body:unknown,status=200,origin='')=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'}})
export default {async fetch(request:Request,env:Env):Promise<Response>{
const origin=request.headers.get('Origin')||''
if(!env.ALLOWED_ORIGIN||origin!==env.ALLOWED_ORIGIN)return json({error:'Origin not allowed.'},403,env.ALLOWED_ORIGIN||'null')
if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin'}})
if(request.method!=='POST')return json({error:'Method not allowed.'},405,origin)
if(!env.YOUTUBE_API_KEY)return json({error:'YouTube API key is not configured on the server.'},503,origin)
if(!env.RATE_LIMITER)return json({error:'Rate limiter is not configured.'},503,origin)
if(!request.headers.get('Content-Type')?.includes('application/json'))return json({error:'Content-Type must be application/json.'},415,origin)
const raw=await request.text();if(raw.length>2000)return json({error:'Request too large.'},413,origin)
let body:Body;try{body=JSON.parse(raw) as Body}catch{return json({error:'Invalid JSON.'},400,origin)}
if(typeof body.query!=='string'||!body.query.trim()||body.query.length>160)return json({error:'Enter a search query up to 160 characters.'},400,origin)
const type=body.type==='playlist'?'playlist':'video'
const allowed=await env.RATE_LIMITER.limit({key:request.headers.get('CF-Connecting-IP')||'unknown'})
if(!allowed.success)return json({error:'Search limit reached. Please wait before trying again.'},429,origin)
const cacheKey=new Request('https://youtube-academy-cache.local/'+encodeURIComponent(type)+'/'+encodeURIComponent(body.query.trim().toLowerCase()))
const cached=await caches.default.match(cacheKey)
if(cached){const data=await cached.json();return json(data,200,origin)}
const url=new URL('https://www.googleapis.com/youtube/v3/search')
url.searchParams.set('part','snippet');url.searchParams.set('q',body.query.trim());url.searchParams.set('type',type);url.searchParams.set('maxResults','8');url.searchParams.set('safeSearch','strict');url.searchParams.set('key',env.YOUTUBE_API_KEY)
const upstream=await fetch(url.toString())
const data=await upstream.json() as {items?:{id?:{videoId?:string;playlistId?:string};snippet?:{title?:string;description?:string;channelTitle?:string;thumbnails?:{high?:{url?:string};medium?:{url?:string};default?:{url?:string}}}}[];error?:{message?:string}}
if(!upstream.ok)return json({error:data.error?.message||'YouTube API failed. Check API enablement and quota.'},upstream.status===403?429:502,origin)
const items=(data.items||[]).flatMap(item=>{const id=type==='playlist'?item.id?.playlistId:item.id?.videoId;if(!id)return[];return[{id,kind:type,title:item.snippet?.title||'Untitled',description:item.snippet?.description||'',channel:item.snippet?.channelTitle||'YouTube channel',thumbnail:item.snippet?.thumbnails?.high?.url||item.snippet?.thumbnails?.medium?.url||item.snippet?.thumbnails?.default?.url||''}]})
const payload={items};await caches.default.put(cacheKey,new Response(JSON.stringify(payload),{headers:{'Cache-Control':'public, max-age=21600','Content-Type':'application/json'}}))
return json(payload,200,origin)
}}
