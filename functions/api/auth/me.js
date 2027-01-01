
import {json,session} from '../_utils.js';
export async function onRequestGet({request,env}){const s=await session(request,env);return s?json({authenticated:true}):json({error:'Unauthorised'},401)}
