
const $=id=>document.getElementById(id);let posts=[];
async function api(path,opts={}){const r=await fetch('/api'+path,{...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw new Error(d.error||'Request failed');return d}
function msg(id,t,err=false){$(id).innerHTML=`<div class="notice ${err?'error':''}">${t}</div>`}
async function check(){try{await api('/auth/me');$('login-box').classList.add('hidden');$('dashboard').classList.remove('hidden');await load()}catch{$('login-box').classList.remove('hidden');$('dashboard').classList.add('hidden')}}
$('login-form').onsubmit=async e=>{e.preventDefault();try{await api('/auth/login',{method:'POST',body:JSON.stringify({password:$('password').value})});$('password').value='';await check()}catch(x){msg('login-message',x.message,true)}};
$('logout').onclick=async()=>{await api('/auth/logout',{method:'POST'});location.reload()};
$('refresh').onclick=load;
async function load(){try{posts=await api('/posts?all=1');$('posts-list').innerHTML=posts.map(p=>`<div class="admin-row"><div><b>${esc(p.title)}</b><br><small>${esc(p.category||'Article')} · ${p.status} · /${esc(p.slug)}</small></div><div style="display:flex;gap:7px;flex-wrap:wrap"><button class="btn secondary" onclick="editPost('${p.id}')">Edit</button><button class="btn secondary" onclick="togglePost('${p.id}')">${p.status==='published'?'Unpublish':'Publish'}</button><button class="btn danger" onclick="deletePost('${p.id}')">Delete</button></div></div>`).join('')||'<p>No posts yet.</p>'}catch(e){msg('status',e.message,true)}}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
window.editPost=id=>{const p=posts.find(x=>x.id===id);if(!p)return;$('post-id').value=p.id;$('title').value=p.title;$('slug').value=p.slug;$('category').value=p.category||'';$('keyword').value=p.focus_keyword||'';$('excerpt').value=p.excerpt||'';$('meta').value=p.meta_description||'';$('image').value=p.image_url||'';$('content').value=p.content_html||'';$('status-select').value=p.status;$('editor-title').textContent='Edit article';window.scrollTo({top:0,behavior:'smooth'})};
window.togglePost=async id=>{const p=posts.find(x=>x.id===id);try{await api('/posts/'+id,{method:'PATCH',body:JSON.stringify({status:p.status==='published'?'draft':'published'})});await load()}catch(e){msg('status',e.message,true)}};
window.deletePost=async id=>{if(!confirm('Delete this article permanently?'))return;try{await api('/posts/'+id,{method:'DELETE'});await load()}catch(e){msg('status',e.message,true)}};
$('reset').onclick=()=>{$('post-form').reset();$('post-id').value='';$('editor-title').textContent='Create new article'};
$('title').oninput=()=>{if(!$('post-id').value)$('slug').value=$('title').value.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')};
$('post-form').onsubmit=async e=>{e.preventDefault();try{let image=$('image').value.trim();const file=$('image-file').files[0];if(file){const fd=new FormData();fd.append('file',file);const up=await fetch('/api/upload',{method:'POST',body:fd});const ud=await up.json();if(!up.ok)throw new Error(ud.error||'Image upload failed');image=ud.url}
const data={title:$('title').value,slug:$('slug').value,category:$('category').value,focus_keyword:$('keyword').value,excerpt:$('excerpt').value,meta_description:$('meta').value,image_url:image,content_html:$('content').value,status:$('status-select').value};
const id=$('post-id').value;await api('/posts'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify(data)});msg('status','Article saved successfully.');$('reset').click();await load()}catch(x){msg('status',x.message,true)}};
check();
