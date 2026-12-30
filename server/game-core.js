const TTL=12*3600e3, ONLINE=48e3, HEARTBEAT=12e3;
const TEAM_NAMES=['Équipe Lune','Équipe Soleil','Équipe Étoile','Équipe Comète'];
const GAME_NAMES={...SOCIAL_NAMES,quiz:'Quiz',truefalse:'Vrai ou faux',mime:'Mimes',taboo:'Mots interdits',estimate:'Le juste nombre',riddle:'Devinettes'};
const now=()=>Date.now(), fail=(status,message)=>Object.assign(new Error(message),{status});
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
const randomInt=n=>{const a=new Uint32Array(1);const max=2**32-2**32%n;do{crypto.getRandomValues(a)}while(a[0]>=max);return a[0]%n};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clean=(v,max=24)=>String(v??'').trim().replace(/\s+/g,' ').slice(0,max);
const name=v=>{const n=clean(v);if(!n)throw fail(400,'Choisis un prénom.');return n};
const online=(p,t)=>t-p.seen<ONLINE;
const isActing=g=>g==='mime'||g==='taboo';
const freshPlayer=(n,code,t)=>({id:random().slice(0,12),token:code+'.'+random(),name:n,seen:t,score:0,team:null});
function repairLead(r,t){const p=r.players.find(p=>p.id===r.lead);if(p&&online(p,t))return false;const next=r.players.find(p=>online(p,t));if(next&&r.lead!==next.id){r.lead=next.id;return true}return false}
function assignTeams(r,t){const count=r.settings.teams;if(!count){for(const p of r.players)p.team=null;return}const active=r.players.filter(p=>online(p,t));for(const p of active)if(!Number.isInteger(p.team)||p.team>=count||p.team<0)p.team=null;for(const p of active.filter(p=>p.team===null)){const sizes=Array.from({length:count},(_,i)=>active.filter(x=>x.team===i).length);p.team=sizes.indexOf(Math.min(...sizes))}}
const current=r=>r.game?(r.game.cards||BANKS[r.game.type])[r.game.order[r.game.index]]:null;
function openRound(r,t){const g=r.game;g.answers={};g.eligible=r.players.filter(p=>online(p,t)).map(p=>p.id);g.deadline=(r.settings.timer||partyState(r).auto)?t+(r.settings.timer||45)*1000:null;g.outcome=null;g.revealedAt=null;g.winners=[];g.actor=null;if(isActing(g.type)){const rotation=g.rotation.filter(id=>g.eligible.includes(id));g.actor=rotation.length?rotation[g.index%rotation.length]:g.eligible[0];}r.phase='question';if(isSocial(g.type))socialOpen(r,t)}
function grant(r,p,pts){p.score+=pts;if(r.settings.teams&&p.team!==null)r.teamScores[p.team]=(r.teamScores[p.team]||0)+pts}
async function startGame(r,type,t,env,theme='all'){if(!GAME_SEQUENCE.includes(type)&&!isSocial(type))throw fail(400,'Jeu inconnu.');if(type==='quiz'&&theme!=='all'&&!Object.hasOwn(QUIZ_THEMES,theme))throw fail(400,'Thème inconnu.');if(type!=='quiz')theme='all';const pack=r.settings.pack||'classic',active=r.players.filter(p=>online(p,t));if((isActing(type)||isSocial(type))&&active.length<(SOCIAL_MIN[type]||2))throw fail(409,'Il faut au moins '+(SOCIAL_MIN[type]||2)+' participants pour ce jeu.');const bank=type==='rule'?Array.from({length:r.settings.rounds},()=>({card:{text:'Règle libre choisie par la table'}})):await getBank(env,type,pack,theme);if(!bank.length)throw fail(409,'Aucune carte active pour ce jeu et ce pack. Essaie un autre pack ou thème.');const allCards=shuffle(bank.map(x=>x.card)),selected=allCards.slice(0,r.settings.rounds);
 if(type==='caption'){for(const card of selected)if(card.media){try{card.mediaUrl=await captionURL(env,card.media)}catch{throw fail(409,'Un média de la banque est indisponible.')}}}
 assignTeams(r,t);r.game={id:random().slice(0,12),type,pack,theme,index:0,cards:selected,...(type==='rule'?{ruleFormat:2,ruleDuration:120}:{}),...(type==='telephone'?{telephonePrompts:allCards.slice(0,30).map(c=>c.text)}:{}),order:selected.map((_,i)=>i),rotation:type==='rule'?shuffle(active.map(p=>p.id)):active.map(p=>p.id),answers:{},eligible:[],actor:null,deadline:null,outcome:null};openRound(r,t)}
function scoreRound(r,t){const g=r.game;if(g.type==='estimate'){const answered=r.players.filter(x=>Object.hasOwn(g.answers,x.id));const min=Math.min(...answered.map(x=>Math.abs(g.answers[x.id]-current(r).c)));g.winners=answered.filter(x=>Math.abs(Math.abs(g.answers[x.id]-current(r).c)-min)<=1e-9).map(x=>x.id);for(const x of answered)if(g.winners.includes(x.id))grant(r,x,100)}else for(const x of r.players)if(g.answers[x.id]===current(r).c)grant(r,x,100);r.phase='reveal';g.revealedAt=t}
function leader(r,p){if(r.lead!==p.id)throw fail(403,'Seul le présentateur peut faire cela.')}
function roundGuard(r,b){if(!r.game||b.round!==r.game.id+':'+r.game.index)throw fail(409,'La manche a changé.')}
function initRoom(r){if(!Object.hasOwn(PACK_LABELS,r.settings.pack))r.settings.pack='classic';if(!Array.isArray(r.pending))r.pending=[];if(!r.inviteKey)r.inviteKey=random();if(typeof r.settings.approval!=='boolean')r.settings.approval=true;const ps=partyState(r);if(r.phase==='question'&&ps.event){if(!ps.queue.includes(ps.event.type))ps.queue.unshift(ps.event.type);ps.event=null;}return r}
function view(r,p,origin,t){initRoom(r);if(r.pending.some(x=>x.id===p.id))return {code:r.code,me:p.id,phase:'pending',serverTime:t};const g=r.game,q=current(r),revealed=['reveal','finished'].includes(r.phase);let game=null;if(g&&q){const acting=isActing(g.type),canSee=acting&&(g.actor===p.id||revealed);game={id:g.id,type:g.type,name:GAME_NAMES[g.type]+(g.type==='quiz'&&g.theme&&g.theme!=='all'?' · '+QUIZ_THEMES[g.theme]:''),pack:g.pack||'classic',theme:g.theme||'all',number:g.index+1,total:g.order.length,actor:g.actor,deadline:g.deadline,expired:!!g.deadline&&t>=g.deadline,eligible:g.eligible.length,answered:Object.hasOwn(g.answers,p.id),canAnswer:g.eligible.includes(p.id),count:Object.keys(g.answers).length,myAnswer:g.answers[p.id]??null,question:acting?null:q.q,choices:acting?null:q.a||[],unit:g.type==='estimate'?q.unit||'':null,winners:g.type==='estimate'&&revealed?g.winners||[]:[],correct:!acting&&revealed?q.c:null,explanation:!acting&&revealed?q.ex:null,word:canSee?q.word:null,ban:canSee?q.ban||[]:[],outcome:g.outcome};if(isSocial(g.type)){game={...game,question:null,choices:[],word:null,ban:[],correct:null,explanation:null,social:socialView(r,p,t)};}}
return {code:r.code,title:r.title,invite:origin+'/?room='+r.code+'&key='+r.inviteKey,inviteKey:r.inviteKey,pending:r.lead===p.id?r.pending.map(x=>({id:x.id,name:x.name})):[],me:p.id,lead:r.lead,creator:r.creator,locked:r.locked,settings:r.settings,teamScores:r.lead===p.id?r.teamScores:null,tv:r.lead===p.id&&r.tv?{pin:r.tv.pin,url:origin+'/tv.html'}:null,teamNames:TEAM_NAMES,players:r.players.map(x=>({id:x.id,name:x.name,team:x.team,...(r.lead===p.id?{score:x.score}:{}),online:online(x,t)})),phase:r.phase,game,party:partyView(r,p,t),serverTime:t}}
function makeRoom(code,n,title,t,event){const p=freshPlayer(n,code,t);event=Object.hasOwn(PRESETS,event)?event:'libre';const preset=PRESETS[event];return {code,title,creator:p.id,lead:p.id,locked:false,inviteKey:random(),pending:[],players:[p],settings:{event,teams:0,rounds:preset.rounds,timer:preset.timer,approval:true,pack:'classic'},teamScores:[0,0,0,0],phase:'lobby',game:null,party:{...partyState({}),interval:preset.interval}}}
async function rate(env,req,type,t){const span=type==='create'||type==='admin-login'?600000:60000;const bucket=Math.floor(t/span),ip=req.headers.get('cf-connecting-ip')||'shared';const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(type+'|'+bucket+'|'+ip));const key=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');const count=await env.DB.incrementRate(key,(bucket+1)*span);if(count>(type==='admin-login'?3:type==='create'?12:type==='tv-pair'?12:60))throw fail(429,'Trop de tentatives. Réessaie dans quelques instants.')}
async function getRow(env,code,t){const row=await env.DB.getRoom(code,t);if(!row)throw fail(404,'Salon introuvable ou expiré.');return row}
async function mutate(env,code,t,fn){for(let i=0;i<8;i++){const row=await getRow(env,code,t),raw=JSON.parse(row.data),needsUpgrade=!raw.inviteKey||!Array.isArray(raw.pending)||typeof raw.settings.approval!=='boolean'||!raw.party,r=initRoom(raw),out=await fn(r);if(out.readOnly&&!needsUpgrade)return out;if(out.remove){if(await env.DB.deleteRoom(code,row.rev))return out;continue;}if(await env.DB.updateRoom(code,row.rev,t+TTL,JSON.stringify(r)))return out;}throw fail(409,'Plusieurs actions simultanées. Réessaie.')}
function auth(req){const token=req.headers.get('x-room-token')||'';if(!/^\d{4}\.[0-9a-f]{48}$/.test(token))throw fail(401,'Session manquante.');return {code:token.slice(0,4),token}}
function player(r,a,includePending=false){const p=r.players.find(x=>x.token===a.token)||(includePending?r.pending.find(x=>x.token===a.token):null);if(!p)throw fail(401,'Session terminée ou invitation refusée.');return p}
async function jsonBody(req){const len=Number(req.headers.get('content-length')||0);if(len>65536)throw fail(413,'Requête trop volumineuse.');const s=await req.text();if(new TextEncoder().encode(s).length>65536)throw fail(413,'Requête trop volumineuse.');try{const v=JSON.parse(s||'{}');if(!v||typeof v!=='object'||Array.isArray(v))throw Error();return v}catch{throw fail(400,'Requête invalide.')}}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function qrResponse(url){const qr=new QRCode(-1,1);qr.addData(url);qr.make();const n=qr.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+d+'" fill="#171323"/></svg>',{headers:{'content-type':'image/svg+xml','cache-control':'no-store'}})}
async function action(r,p,b,t,env){
 if(await partyAction(r,p,b,t,env))return {};
 if(socialAction(r,p,b,t)){await flushQueue(r,env,t);return {};}
 const g=r.game;switch(b.type){
 case 'tv_enable':leader(r,p);r.tv={pin:String(randomInt(1000000)).padStart(6,'0'),key:random()};break;
 case 'tv_disable':leader(r,p);r.tv=null;break;
 case 'transfer':{leader(r,p);const next=r.players.find(x=>x.id===b.target&&x.id!==p.id&&online(x,t));if(!next)throw fail(400,'Choisis un autre joueur connecté.');r.lead=next.id;break}
 case 'lock':leader(r,p);r.locked=!!b.value;break;
 case 'approve':{leader(r,p);const target=r.pending.find(x=>x.id===b.target);if(!target)throw fail(404,'Demande introuvable.');if(r.players.length>=30)throw fail(409,'Le salon est complet.');r.pending=r.pending.filter(x=>x.id!==target.id);target.seen=t;r.players.push(target);assignTeams(r,t);break}
 case 'reject':leader(r,p);r.pending=r.pending.filter(x=>x.id!==b.target);break;
 case 'kick':{leader(r,p);const target=r.players.find(x=>x.id===b.target);if(!target||target.id===p.id)throw fail(400,'Ce joueur ne peut pas être retiré.');r.players=r.players.filter(x=>x.id!==target.id);r.inviteKey=random();break}
 case 'close':leader(r,p);return {remove:true,left:true};
 case 'settings':leader(r,p);if(r.phase!=='lobby')throw fail(409,'Retourne au salon pour changer les règles.');{
 const s=b.settings||{}, teams=[0,2,3,4].includes(s.teams)?s.teams:r.settings.teams;
 if(teams!==r.settings.teams&&(r.players.some(x=>x.score>0)||r.teamScores.some(x=>x>0)))throw fail(409,'Le format ne peut plus changer après des points. Réinitialise les scores.');
 if(s.pack!==undefined&&!Object.hasOwn(PACK_LABELS,s.pack))throw fail(400,'Pack inconnu.');const previousEvent=r.settings.event;r.settings={pack:s.pack??r.settings.pack??'classic',event:['libre','nouvel-an','famille','amis','anniversaire'].includes(s.event)?s.event:r.settings.event,teams,rounds:[5,8,10,12].includes(s.rounds)?s.rounds:r.settings.rounds,timer:[0,30,45,60,90].includes(s.timer)?s.timer:r.settings.timer,approval:typeof s.approval==='boolean'?s.approval:r.settings.approval};
 if(previousEvent!==r.settings.event){const ps=partyState(r);ps.interval=PRESETS[r.settings.event].interval;ps.sequence=0;if(ps.fil)ps.due=t+ps.interval*60000;}
 if(teams!==0)assignTeams(r,t);else for(const x of r.players)x.team=null;
 if(typeof s.title==='string'&&clean(s.title,40))r.title=clean(s.title,40);break}
 case 'team':{if(r.phase!=='lobby'||!r.settings.teams)throw fail(409,'Les équipes se choisissent au salon.');const target=b.target?r.players.find(x=>x.id===b.target):p;if(!target)throw fail(404,'Joueur introuvable.');if(target.id!==p.id)leader(r,p);if(target.score>0)throw fail(409,'Le joueur a déjà des points. Réinitialise les scores pour changer son équipe.');if(!Number.isInteger(b.team)||b.team<0||b.team>=r.settings.teams)throw fail(400,'Équipe invalide.');target.team=b.team;break}
 case 'balance':leader(r,p);if(r.phase!=='lobby')throw fail(409,'Retourne au salon.');if(r.players.some(x=>x.score>0))throw fail(409,'Réinitialise les scores pour rééquilibrer.');for(const x of r.players)x.team=null;assignTeams(r,t);break;
 case 'reset':leader(r,p);if(r.phase!=='lobby')throw fail(409,'Retourne au salon.');for(const x of r.players)x.score=0;r.teamScores=[0,0,0,0];break;
 case 'start':leader(r,p);interludeGuard(r);if(!['lobby','finished'].includes(r.phase))throw fail(409,'Une partie est déjà en cours.');if(b.custom!==undefined||(b.source!==undefined&&b.source!=='default'))throw fail(400,'Seules les cartes globales sont autorisées.');await startGame(r,b.game,t,env,b.theme??'all');break;
 case 'answer':roundGuard(r,b);if(r.phase!=='question'||isSocial(g.type)||isActing(g.type)||!g.eligible.includes(p.id))throw fail(409,'Tu pourras jouer à la prochaine question.');if(g.deadline&&t>=g.deadline)throw fail(409,'Le temps est écoulé.');if(Object.hasOwn(g.answers,p.id))throw fail(409,'Réponse déjà envoyée.');if(g.type==='estimate'){if(typeof b.answer!=='number'||!Number.isFinite(b.answer)||Math.abs(b.answer)>1e12)throw fail(400,'Nombre invalide.')}else if(!Number.isInteger(b.answer)||b.answer<0||b.answer>=current(r).a.length)throw fail(400,'Réponse invalide.');g.answers[p.id]=b.answer;break;
 case 'reveal':leader(r,p);roundGuard(r,b);if(r.phase!=='question'||isSocial(g.type)||isActing(g.type))throw fail(409,'Manche déjà terminée.');scoreRound(r,t);break;
 case 'judge':roundGuard(r,b);if(r.phase!=='question'||!isActing(g.type))throw fail(409,'Manche déjà terminée.');if(p.id!==g.actor&&p.id!==r.lead)throw fail(403,'Seul le joueur actif ou le présentateur peut valider.');{
 const expired=g.deadline&&t>=g.deadline;g.outcome=b.success===true&&!expired?'success':'pass';const actor=r.players.find(x=>x.id===g.actor);if(actor&&g.outcome==='success')grant(r,actor,100);r.phase='reveal';g.revealedAt=t;break}
 case 'next':leader(r,p);interludeGuard(r);roundGuard(r,b);if(r.phase!=='reveal')throw fail(409,'Termine d’abord la manche.');if(g.index+1>=g.order.length){r.phase='finished';partyState(r).stageAt=t+10000;}else{g.index++;openRound(r,t);}break;
 case 'stop_game':{
  leader(r,p);if(!g||r.phase==='lobby'||b.gameId!==g.id)throw fail(409,'Ce jeu n’est plus en cours.');
  // Stop the game only, not the room or independent party events. Disable
  // automatic game chaining until the presenter explicitly restarts it.
  r.phase='lobby';r.game=null;const ps=partyState(r);ps.auto=false;ps.stageAt=null;
  return {};
 }
 case 'lobby':leader(r,p);interludeGuard(r);if(r.phase==='question')throw fail(409,'Termine d’abord la manche.');r.phase='lobby';r.game=null;partyState(r).stageAt=t+8000;break;
 case 'leave':r.players=r.players.filter(x=>x.id!==p.id);if(!r.players.length)return {remove:true};repairLead(r,t);return {left:true};
 default:throw fail(400,'Action inconnue.');
 }await flushQueue(r,env,t);return {};
}
export default {async fetch(req,env){try{
 const url=new URL(req.url),path=url.pathname.replace(/^\/(functions\/v1\/)?entre-nous(?=\/|$)/,''),t=now(),origin=env.WEB_ORIGIN||url.origin;if(req.headers.get('origin')&&req.headers.get('origin')!==origin)throw fail(403,'Origine non autorisée.');
 if(path.startsWith('/api/admin/'))return await adminRoute(req,env,path,url,origin,t);
 if(req.method==='GET'&&path==='/api/health'){await env.DB.ping();return json({ok:true,version:'0.9.5',backend:'supabase',database:'ok'});}
 if(req.method==='GET'&&path==='/api/qr'){const code=url.searchParams.get('room'),key=url.searchParams.get('key');if(!/^\d{4}$/.test(code))throw fail(400,'Code invalide.');return qrResponse(origin+'/?room='+code+(/^[0-9a-f]{48}$/.test(key||'')?'&key='+key:''))}
 if(req.method==='POST'&&path==='/api/tv/pair'){
  const b=await jsonBody(req),code=String(b.code||''),pin=String(b.pin||'');await rate(env,req,'tv-pair',t);
  if(!/^\d{4}$/.test(code)||!/^\d{6}$/.test(pin))throw fail(400,'Codes invalides.');
  const row=await env.DB.getRoom(code,t),r=row?JSON.parse(row.data):null;
  if(!r?.tv||r.tv.pin!==pin)throw fail(403,'Codes TV invalides ou affichage désactivé.');
  return json({token:code+'.'+r.tv.key});}
 if(req.method==='GET'&&path==='/api/tv/state'){
  const a=auth(req),row=await getRow(env,a.code,t),r=initRoom(JSON.parse(row.data));
  if(!r.tv||a.token!==r.code+'.'+r.tv.key)throw fail(401,'Affichage TV désactivé.');
  const v=view(r,{id:'tv'},origin,t),g=v.game,e=v.party.event;
  return json({code:v.code,title:v.title,theme:v.settings.event,phase:v.phase,serverTime:t,lead:v.players.find(p=>p.id===v.lead)?.name,players:v.players.map(p=>({name:p.name,online:p.online})),game:g?{type:g.type,name:g.name,number:g.number,total:g.total,actor:v.players.find(p=>p.id===g.actor)?.name,deadline:g.deadline,count:g.count,eligible:g.eligible,question:g.question,choices:g.choices,unit:g.unit,correct:g.correct,explanation:g.explanation,word:g.word,outcome:g.outcome,social:g.social}:null,event:e?{id:e.id,type:e.type,phase:e.phase,title:e.title,ends:e.ends,options:e.options?.map(o=>({label:o.label})),count:e.count,eligible:e.eligible,results:e.results?.map(o=>({label:o.label,count:o.count})),targetName:e.targetName,success:e.success,ranking:e.ranking}:null});}
 if(req.method==='POST'&&path==='/api/create'){
  const b=await jsonBody(req),n=name(b.name),title=clean(b.title,40)||'Soirée entre nous';await rate(env,req,'create',t);
  await env.DB.cleanup(t);
  for(let i=0;i<20;i++){const code=String(randomInt(10000)).padStart(4,'0'),r=makeRoom(code,n,title,t,b.event),p=r.players[0];if(await env.DB.insertRoom(code,t+TTL,JSON.stringify(r)))return json({token:p.token,state:view(r,p,origin,t)},201)}throw fail(503,'Impossible de réserver un code. Réessaie.')}
 if(req.method==='POST'&&path==='/api/join'){
  const b=await jsonBody(req),n=name(b.name),code=String(b.code||'');if(!/^\d{4}$/.test(code))throw fail(400,'Le code doit contenir 4 chiffres.');await rate(env,req,'join',t);
  const out=await mutate(env,code,t,r=>{if(r.locked)throw fail(403,'Le salon est verrouillé par le présentateur.');if(r.players.length>=30)throw fail(409,'Ce salon est complet.');r.pending=r.pending.filter(x=>t-x.seen<120000);if(r.pending.length>=30)throw fail(429,'Trop de demandes en attente.');if([...r.players,...r.pending].some(x=>x.name.toLocaleLowerCase('fr')===n.toLocaleLowerCase('fr')))throw fail(409,'Ce prénom est déjà utilisé.');const p=freshPlayer(n,code,t);if(!r.settings.approval&&b.key===r.inviteKey){r.players.push(p);assignTeams(r,t);repairLead(r,t)}else r.pending.push(p);return {token:p.token,state:view(r,p,origin,t)}});return json(out)}
 if(req.method==='GET'&&path==='/api/state'){
  const a=auth(req);const out=await mutate(env,a.code,t,async r=>{const p=player(r,a,true),heart=t-p.seen>=HEARTBEAT;if(heart)p.seen=t;const pending=r.pending.some(x=>x.id===p.id),changed=pending?false:repairLead(r,t),partyChanged=pending?false:await partyTick(r,env,t);return {readOnly:!heart&&!changed&&!partyChanged,state:view(r,p,origin,t)}});return json(out.state)}
 if(req.method==='POST'&&path==='/api/action'){
  const a=auth(req),b=await jsonBody(req);const out=await mutate(env,a.code,t,async r=>{const p=player(r,a,true);p.seen=t;if(r.pending.some(x=>x.id===p.id)){if(b.type!=='leave')throw fail(403,'En attente de validation.');r.pending=r.pending.filter(x=>x.id!==p.id);return {left:true}}repairLead(r,t);const out=await action(r,p,b,t,env);if(out.remove)return {remove:true,left:true};if(out.left)return out;return {state:view(r,p,origin,t)}});return json(out.left?{left:true}:out.state)}
 throw fail(404,'Page introuvable.');
 }catch(e){if(!e.status)console.error('Entre Nous backend error:',e.message);return json({error:e.status?e.message:'Erreur du serveur. Réessaie.'},e.status||500)}}};
