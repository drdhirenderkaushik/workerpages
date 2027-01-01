
const enc=new TextEncoder();
function b64u(bytes){return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64u(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function key(secret){return crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])}
export async function sign(value,secret){const payload=b64u(enc.encode(JSON.stringify(value)));const sig=b64u(await crypto.subtle.sign('HMAC',await key(secret),enc.encode(payload)));return payload+'.'+sig}
export async function verify(token,secret){try{const [p,s]=token.split('.');const ok=await crypto.subtle.verify('HMAC',await key(secret),unb64u(s),enc.encode(p));if(!ok)return null;return JSON.parse(new TextDecoder().decode(unb64u(p)))}catch{return null}}
export async function session(request,env){const cookie=request.headers.get('Cookie')||'';const m=cookie.match(/(?:^|;\s*)dk_admin=([^;]+)/);if(!m)return null;const data=await verify(decodeURIComponent(m[1]),env.SESSION_SECRET||'');if(!data||data.exp<Date.now())return null;return data}
export function json(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers}})}
export function slugOk(s){return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s||'')}
export function cleanPost(p){return {id:p.id,title:p.title,slug:p.slug,category:p.category,focus_keyword:p.focus_keyword,excerpt:p.excerpt,meta_description:p.meta_description,image_url:p.image_url,content_html:p.content_html,status:p.status,published_at:p.published_at,created_at:p.created_at,updated_at:p.updated_at}}
