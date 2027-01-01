
import {json,sign} from '../_utils.js';
export async function onRequestPost({request,env}){if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET)return json({error:'Admin secrets are not configured.'},503);let body={};try{body=await request.json()}catch{};if(body.password!==env.ADMIN_PASSWORD)return json({error:'Incorrect password.'},401);const token=await sign({role:'admin',exp:Date.now()+8*60*60*1000},env.SESSION_SECRET);return json({ok:true},200,{'Set-Cookie':`dk_admin=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`})}
