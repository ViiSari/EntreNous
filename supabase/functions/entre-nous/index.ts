import game from './bundle.js';
import {SupabaseRepository} from './postgrest.js';
import {WEB_ORIGIN} from './origin.js';
const origin=WEB_ORIGIN;
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'x-room-token,content-type,apikey,authorization','Vary':'Origin','Access-Control-Max-Age':'600'};
Deno.serve(async req=>{
  const requested=req.headers.get('origin');
  if(requested&&requested!==origin)return new Response('Origine non autorisée',{status:403});
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  const url=Deno.env.get('SUPABASE_URL');
  let modern;try{modern=JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')||'{}').default}catch{}
  let key=modern||Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  // New secret key may be configured manually as ENTRE_NOUS_SERVER_KEY if legacy keys are disabled.
  key=Deno.env.get('ENTRE_NOUS_SERVER_KEY')||key;
  try{
    const result=await game.fetch(req,{DB:new SupabaseRepository(url,key),WEB_ORIGIN:origin});
    const headers=new Headers(result.headers);for(const [k,v] of Object.entries(cors))headers.set(k,v);
    return new Response(result.body,{status:result.status,headers});
  }catch(e){console.error('Entre Nous configuration/runtime error');return new Response(JSON.stringify({error:'Serveur non configuré ou indisponible.'}),{status:503,headers:{'content-type':'application/json',...cors}})}
});
