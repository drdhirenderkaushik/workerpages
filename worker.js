import * as login from './functions/api/auth/login.js';
import * as logout from './functions/api/auth/logout.js';
import * as me from './functions/api/auth/me.js';
import * as posts from './functions/api/posts.js';
import * as post from './functions/api/posts/[id].js';
import * as upload from './functions/api/upload.js';
import * as content from './functions/api/content.js';
import * as media from './functions/media/[...key].js';
import * as sitemap from './functions/sitemap.xml.js';
const routes={'/api/auth/login':login,'/api/auth/logout':logout,'/api/auth/me':me,'/api/posts':posts,'/api/upload':upload,'/api/content':content,'/sitemap.xml':sitemap};
export default{async fetch(request,env){
const path=new URL(request.url).pathname;let mod=routes[path],params={},m;
if(!mod&&(m=path.match(/^\/api\/posts\/([^/]+)$/))){mod=post;params={id:decodeURIComponent(m[1])}}
if(!mod&&path.startsWith('/media/')){mod=media;params={key:decodeURIComponent(path.slice(7))}}
if(!mod)return env.ASSETS.fetch(request);
const method=request.method[0]+request.method.slice(1).toLowerCase();
const handler=mod['onRequest'+method]||mod.onRequest;
if(!handler)return new Response('Method not allowed',{status:405});
try{return await handler({request,env,params})}catch(e){console.error(e);return Response.json({error:'Server error. Check the D1 database setup.'},{status:500})}
}}
