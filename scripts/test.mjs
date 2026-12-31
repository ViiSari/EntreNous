import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFileSync} from 'node:fs';import worker from '../supabase/functions/entre-nous/bundle.js';import {SupabaseRepository} from '../server/postgrest.js';
const db=new DatabaseSync(':memory:');db.exec('CREATE TABLE rooms (code TEXT PRIMARY KEY, rev INTEGER NOT NULL, expires_at INTEGER NOT NULL,data TEXT NOT NULL); CREATE TABLE rates(key TEXT PRIMARY KEY,count INTEGER NOT NULL,expires_at INTEGER NOT NULL)');
const origin='https://entre-nous.example';
const seed={...JSON.parse(readFileSync(new URL('../games.json',import.meta.url))),quiz:JSON.parse(readFileSync(new URL('../questions.json',import.meta.url))),...JSON.parse(readFileSync(new URL('../party.json',import.meta.url))),...JSON.parse(readFileSync(new URL('../social.json',import.meta.url))),...JSON.parse(readFileSync(new URL('../cards-v0100.json',import.meta.url)))};
const stored=Object.fromEntries(Object.entries(seed).map(([m,cards])=>[m,cards.map((card,i)=>({id:crypto.randomUUID(),mode:m,card,active:true,revision:0}))]));
const originalNow=Date.now;let timeOffset=0;Date.now=()=>originalNow()+timeOffset;

const env={WEB_ORIGIN:origin,DB:{
 async uploadCaption(path,bytes,mime){assert.ok(bytes.length>=12);assert.equal(mime,'video/mp4');this.captionPath=path},
 async signCaption(path){if(path!==this.captionPath)throw Error('missing');return 'https://storage.example/'+path},
 async getCards(m){return stored[m].filter(x=>x.active)},
 async listCards(m){return stored[m]},
 async addCard(m,card,active=true){const row={id:crypto.randomUUID(),mode:m,card,active,revision:0};stored[m].push(row);return row},
 async updateCard(id,rev,card,active){const r=Object.values(stored).flat().find(x=>x.id===id&&x.revision===rev);if(!r)return null;Object.assign(r,{card,active,revision:rev+1});return r},
 async authUser(token){return token==='good-token-abcdefghijklmnop'?{email:'admin@example.org',email_confirmed_at:'confirmed'}:token==='bad-token-abcdefghijklmnop'?{email:'intruder@example.org',email_confirmed_at:'confirmed'}:null},
 async isAdmin(email){return email==='admin@example.org'},
 async sendMagic(){return true},
 async ping(){db.prepare('SELECT code FROM rooms LIMIT 1').get();return true},
 async getRoom(code,t){return db.prepare('SELECT rev,data FROM rooms WHERE code=? AND expires_at>?').get(code,t)},
 async insertRoom(code,expires,data){return Boolean(db.prepare('INSERT OR IGNORE INTO rooms VALUES (?,0,?,?)').run(code,expires,data).changes)},
 async updateRoom(code,rev,expires,data){return Boolean(db.prepare('UPDATE rooms SET data=?,rev=rev+1,expires_at=? WHERE code=? AND rev=?').run(data,expires,code,rev).changes)},
 async deleteRoom(code,rev){return Boolean(db.prepare('DELETE FROM rooms WHERE code=? AND rev=?').run(code,rev).changes)},
 async cleanup(t){db.prepare('DELETE FROM rooms WHERE expires_at<=?').run(t);db.prepare('DELETE FROM rates WHERE expires_at<=?').run(t)},
 async incrementRate(key,expires){return db.prepare('INSERT INTO rates VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count').get(key,expires).count}
}};
async function req(path,data,token,expected=200,bearer=null){const res=await worker.fetch(new Request('https://backend.example/functions/v1/entre-nous'+path,{method:data===undefined?'GET':'POST',headers:{origin,...(data!==undefined?{'content-type':'application/json'}:{}),...(token?{'x-room-token':token}:{}),...(bearer?{authorization:'Bearer '+bearer}:{}),'cf-connecting-ip':'127.0.0.1'},body:data===undefined?undefined:JSON.stringify(data)}),env);const text=await res.text();assert.equal(res.status,expected,text);return res.headers.get('content-type').includes('json')?JSON.parse(text):text}
const state=t=>req('/api/state',undefined,t);
const completeRoulette=async(t)=>{const v=await state(t);assert.ok(v.party.roulette);timeOffset+=Math.max(1,v.party.roulette.end-Date.now()+1);return state(t)};
const act=async(t,type,extra={},expected=200)=>{let s=await state(t);return req('/api/action',{type,round:s.game?s.game.id+':'+(s.game.number-1):undefined,...extra},t,expected)};
const a=await req('/api/create',{name:'Alice',title:'Test'},null,201);const A=a.token;assert.match(a.state.code,/^\d{4}$/);assert.equal(a.state.lead,a.state.me);assert.match(await req('/api/qr?room='+a.state.code),/<svg/);
const b=await req('/api/join',{name:'Bob',code:a.state.code});const B=b.token;assert.equal(b.state.phase,'pending');assert.equal(b.state.players,undefined);assert.equal(b.state.invite,undefined);await req('/api/action',{type:'start',game:'quiz'},B,403);await act(A,'approve',{target:b.state.me});assert.equal((await state(B)).phase,'lobby');
const c=await req('/api/join',{name:'Claire',code:a.state.code});const C=c.token;await act(A,'approve',{target:c.state.me});
const denied=await req('/api/join',{name:'Refuse',code:a.state.code});await act(A,'reject',{target:denied.state.me});await req('/api/state',undefined,denied.token,401);
const other=await req('/api/create',{name:'Autre'},null,201);assert.notEqual(other.state.code,a.state.code);assert.equal(other.state.players.length,1);
await act(A,'lock',{value:true});await req('/api/join',{name:'Dan',code:a.state.code},null,403);await act(A,'lock',{value:false});
const oldKey=(await state(A)).inviteKey;
await act(A,'settings',{settings:{approval:false}});
const qrGuest=await req('/api/join',{name:'QR',code:a.state.code,key:oldKey});assert.equal(qrGuest.state.phase,'lobby');
await act(A,'kick',{target:qrGuest.state.me});await req('/api/state',undefined,qrGuest.token,401);
const keyNow=(await state(A)).inviteKey;assert.notEqual(keyNow,oldKey);
const stale=await req('/api/join',{name:'QR',code:a.state.code,key:oldKey});assert.equal(stale.state.phase,'pending');await act(A,'reject',{target:stale.state.me});
const codeOnly=await req('/api/join',{name:'Code',code:a.state.code});assert.equal(codeOnly.state.phase,'pending');await req('/api/action',{type:'leave'},codeOnly.token);
await act(B,'settings',{settings:{teams:2}},403);
await act(A,'settings',{settings:{teams:2,timer:30,rounds:5,event:'famille',title:'Famille'}});let s=await state(A);assert.equal(s.settings.teams,2);assert.equal(s.players.filter(p=>p.team===0).length,2);assert.equal(s.players.filter(p=>p.team===1).length,1);await act(B,'team',{team:0});await act(A,'balance');
await act(B,'start',{game:'quiz'},403);
s=await act(A,'start',{game:'quiz'});assert.equal(s.game.correct,null);assert.equal(s.game.total,5);assert.ok(s.game.deadline>Date.now());const bank=JSON.parse(readFileSync(new URL('../questions.json',import.meta.url),'utf8'));const correct=bank.find(x=>x.q===s.game.question).c;
const round=s.game.id+':0';
await Promise.all([req('/api/action',{type:'answer',round,answer:correct},A),req('/api/action',{type:'answer',round,answer:correct},B),req('/api/action',{type:'answer',round,answer:(correct+1)%4},C)]);
await act(A,'answer',{answer:correct},409);
await act(A,'transfer',{target:b.state.me});await act(A,'reveal',{},403);s=await act(B,'reveal');assert.equal(s.game.correct,correct);assert.equal(s.players.find(p=>p.id===a.state.me).score,100);assert.equal(s.players.find(p=>p.id===b.state.me).score,100);assert.equal(s.teamScores.reduce((a,b)=>a+b),200);
await act(B,'reveal',{},409);s=await act(B,'next');assert.equal(s.game.number,2);
await req('/api/action',{type:'answer',round,answer:0},A,409);
for(let i=2;i<=5;i++){await act(B,'reveal');await act(B,'next')}assert.equal((await state(B)).phase,'finished');
await act(B,'lobby');await act(B,'start',{game:'truefalse'});s=await state(A);assert.equal(s.game.choices.length,2);await act(B,'reveal');await act(B,'lobby');
await act(B,'start',{game:'mime'});let sa=await state(A),sb=await state(B),sc=await state(C);assert.equal([sa,sb,sc].filter(x=>x.game.word!==null).length,1);const actToken=sa.game.actor===sa.me?A:sb.game.actor===sb.me?B:C;const outsider=[A,B,C].find(t=>t!==actToken&&t!==B);if(outsider)await act(outsider,'judge',{success:true},403);s=await act(actToken,'judge',{success:true});assert.equal(s.game.outcome,'success');assert.ok(s.game.word);assert.equal((await state(B)).teamScores.reduce((a,b)=>a+b),300);await act(B,'lobby');
await act(B,'start',{game:'taboo'});let all=await Promise.all([state(A),state(B),state(C)]);assert.equal(all.filter(s=>s.game.ban.length===5).length,1);assert.equal(all.filter(s=>s.game.word===null&&s.game.ban.length===0).length,2);await act(B,'judge',{success:false});await act(B,'next');await act(B,'judge',{success:false});await act(B,'lobby');await act(B,'reset');assert.equal((await state(B)).teamScores.reduce((a,b)=>a+b),0);


const customQuiz={q:'Carte administrateur test',a:['Chat','Chien','Lapin','Poney'],c:2,ex:'Une carte globale.'};
await act(B,'start',{game:'quiz',source:'custom',custom:[customQuiz]},400);
await act(B,'start',{game:'quiz',source:'mixed',custom:[]},400);
await req('/api/admin/cards?mode=quiz',undefined,B,401);
await req('/api/admin/cards?mode=quiz',undefined,null,403,'bad-token-abcdefghijklmnop');
const admin='good-token-abcdefghijklmnop';
const mp4=new Uint8Array([0,0,0,24,102,116,121,112,105,115,111,109,0,0,0,0]);
async function uploadMedia(token,mime,body,expected){const r=await worker.fetch(new Request('https://backend.example/functions/v1/entre-nous/api/admin/caption-media',{method:'POST',headers:{origin,authorization:'Bearer '+token,'content-type':mime},body}),env);assert.equal(r.status,expected,await r.clone().text());return r.json();}
await uploadMedia('bad-token-abcdefghijklmnop','video/mp4',mp4,403);
await uploadMedia(admin,'video/mp4',new Uint8Array(20),400);
await uploadMedia(admin,'image/svg+xml',mp4,400);
const upload=await uploadMedia(admin,'video/mp4',mp4,201);assert.match(upload.media.path,/^[a-f0-9]{48}\.mp4$/);assert.equal(upload.media.kind,'video');
await req('/api/admin/cards',{mode:'caption',card:{text:'Test',media:{kind:'image',source:'builtin',path:'../../x'}},active:true},null,400,admin);
await req('/api/admin/cards',{mode:'caption',card:{text:'Sans média'},active:true},null,400,admin);
const addedVideo=await req('/api/admin/cards',{mode:'caption',card:{text:'Vidéo de test',media:upload.media},active:true},null,201,admin);
assert.equal((await req('/api/admin/cards?mode=caption',undefined,null,200,admin)).cards.find(x=>x.id===addedVideo.card.id).preview,upload.preview);

const saved=await req('/api/admin/cards',{mode:'quiz',card:customQuiz,active:true},null,201,admin);assert.equal(saved.card.card.q,customQuiz.q);
await req('/api/admin/cards',{mode:'quiz',card:{...customQuiz,c:9}},null,400,admin);
const oldQuiz=stored.quiz;stored.quiz=[saved.card];
s=await act(B,'start',{game:'quiz'});assert.equal(s.game.question,customQuiz.q);assert.equal(s.game.correct,null);assert.equal((await state(other.token)).game,null);
const updated=await req('/api/admin/cards',{mode:'quiz',id:saved.card.id,revision:0,card:{...customQuiz,q:'Modifiée'},active:false},null,200,admin);assert.equal(updated.card.revision,1);assert.equal((await state(A)).game.question,customQuiz.q);
await req('/api/admin/cards',{mode:'quiz',id:saved.card.id,revision:0,card:customQuiz,active:true},null,409,admin);
await act(B,'reveal');await act(B,'lobby');await act(B,'start',{game:'quiz'},409);stored.quiz=oldQuiz;
const oldEst=stored.estimate;stored.estimate=[{id:'estimate1',active:true,card:{q:'Nombre secret de test ?',c:12.5,unit:'m',ex:'Résultat'}}];
s=await act(B,'start',{game:'estimate'});assert.equal(s.game.correct,null);assert.equal(s.game.unit,'m');
await act(A,'answer',{answer:12});await act(B,'answer',{answer:13});await act(C,'answer',{answer:20});s=await act(B,'reveal');assert.deepEqual(new Set(s.game.winners),new Set([a.state.me,b.state.me]));await act(B,'lobby');stored.estimate=oldEst;
await act(A,'mission_assign',{},403);s=await act(B,'mission_assign');const ma=(await state(A)).party.mission,mb=s.party.mission,mc=(await state(C)).party.mission;
assert.ok(ma.text&&mb.text&&mc.text);assert.notEqual(ma.id,mb.id);assert.ok(!JSON.stringify(s.party).includes(ma.text));assert.equal(s.party.assigned,3);
await act(B,'mission_done',{mission:ma.id},409);await act(A,'mission_done',{mission:ma.id});await act(A,'mission_done',{mission:ma.id},409);assert.equal((await state(B)).party.completed,1);assert.deepEqual((await state(B)).party.revealed,[]);s=await act(B,'mission_reveal');assert.equal(s.party.revealed[0].text,ma.text);
s=await act(B,'party_start',{event:'vote'});let e=s.party.event;assert.equal(e.results,null);assert.ok(!('votes' in e));await act(A,'party_vote',{event:e.id,option:e.options[0].id});await act(A,'party_vote',{event:e.id,option:e.options[1].id},409);s=await state(B);assert.equal(s.party.event.count,1);assert.equal(s.party.event.results,null);assert.equal(s.party.event.voted,false);
await act(B,'party_vote',{event:e.id,option:e.options[0].id});s=await act(C,'party_vote',{event:e.id,option:e.options[1].id});assert.equal(s.party.event.phase,'result');assert.equal(s.party.event.results.reduce((n,x)=>n+x.count,0),3);assert.ok(!('votes' in s.party.event));await act(B,'party_dismiss',{event:e.id});
s=await act(B,'party_start',{event:'challenge'});e=s.party.event;const target=e.target===a.state.me?A:e.target===b.state.me?B:C;const outsider2=[A,B,C].find(t=>t!==target&&t!==B);await act(outsider2,'party_challenge',{event:e.id,success:true},403);await act(target,'party_challenge',{event:e.id,success:true});await act(B,'party_challenge',{event:e.id,success:true},409);await act(B,'party_dismiss',{event:e.id});
// Interludes attendent une révélation ; seuls les scores explicitement publiés sont visibles.
assert.equal((await state(A)).teamScores,null);assert.ok((await state(A)).players.every(p=>!('score' in p)));
await act(A,'tv_enable',{},403);s=await act(B,'tv_enable');const tvPin=s.tv.pin;
assert.match(tvPin,/^\d{6}$/);assert.equal((await state(A)).tv,null);
await req('/api/tv/pair',{code:a.state.code,pin:tvPin==='000000'?'000001':'000000'},null,403);
const tv=(await req('/api/tv/pair',{code:a.state.code,pin:tvPin})).token;
const tvState=()=>req('/api/tv/state',undefined,tv);
await req('/api/state',undefined,tv,401);await req('/api/action',{type:'party_start',event:'ranking'},tv,401);
assert.equal((await tvState()).players.length,3);assert.ok(!('party' in await tvState()));assert.ok(!('invite' in await tvState()));
await act(B,'start',{game:'quiz'});await act(A,'party_start',{event:'ranking'},403);
s=await act(B,'party_start',{event:'vote'});assert.equal(s.party.event,null);assert.deepEqual(s.party.queue,['vote']);
s=await act(B,'party_start',{event:'ranking'});assert.deepEqual(s.party.queue,['vote','ranking']);assert.deepEqual((await state(A)).party.queue,[]);
assert.equal((await tvState()).event,null);assert.equal((await tvState()).game.correct,null);
s=await act(B,'reveal');assert.equal(s.party.event.type,'vote');assert.equal((await tvState()).event.type,'vote');
await act(B,'next',{},409);await act(B,'party_close_vote',{event:s.party.event.id});s=await act(B,'party_dismiss',{event:s.party.event.id});
assert.equal(s.party.event.type,'ranking');assert.equal((await state(A)).party.event.ranking.players.length,3);
assert.deepEqual((await tvState()).event.ranking,s.party.event.ranking);assert.equal((await state(A)).teamScores,null);
await act(B,'next',{},409);await act(B,'party_dismiss',{event:s.party.event.id});assert.equal((await tvState()).event,null);await act(B,'lobby');
await act(B,'start',{game:'mime'});assert.equal((await tvState()).game.word,null);await act(B,'judge',{success:false});assert.ok((await tvState()).game.word);await act(B,'lobby');
await act(B,'tv_disable');await req('/api/tv/state',undefined,tv,401);
for(const [event,rounds,timer,interval] of [['nouvel-an',5,30,3],['famille',5,60,10],['anniversaire',5,45,5],['amis',8,45,3]]){const r=await req('/api/create',{name:'Preset',event},null,201);assert.equal(r.state.settings.event,event);assert.equal(r.state.settings.rounds,rounds);assert.equal(r.state.settings.timer,timer);assert.equal(r.state.party.interval,interval);await act(r.token,'close');}
console.log('OK : interludes différés, ordre votes/classement, accès scores et TV privés, lecture seule, révocation, profils de soirée.');
await act(B,'party_auto',{value:true});timeOffset+=9000;s=await state(B);assert.ok(s.party.roulette);s=await completeRoulette(B);assert.equal(s.phase,'question');assert.equal(s.party.auto,true);const r=s.game.id+':0';await req('/api/action',{type:'answer',round:r,answer:0},A);await req('/api/action',{type:'answer',round:r,answer:0},B);await req('/api/action',{type:'answer',round:r,answer:0},C);s=await state(B);assert.equal(s.phase,'reveal');timeOffset+=8000;s=await state(B);assert.equal(s.game.number,2);
await act(B,'party_auto',{value:false});await act(B,'reveal');await act(B,'lobby');
await act(B,'party_fil',{value:true});await act(B,'party_interval',{value:3});for(let i=0;i<6;i++){timeOffset+=30000;await state(B);await state(A);await state(C)}s=await state(B);assert.equal(s.party.fil,true);assert.ok(s.party.event);assert.equal(s.party.event.type,'vote');
await act(B,'party_close_vote',{event:s.party.event.id});await act(B,'party_fil',{value:false});await act(B,'party_dismiss',{event:s.party.event.id});
console.log('OK : banque globale, admin uniquement, validation, contrôle de révision, partie existante inchangée, missions privées, votes agrégés, défi et animateur automatique.');

// Each of the fourteen added games exercises all stages, TV projection and action authorization.
const tokens=[A,B,C];s=await act(B,'tv_enable');const tv2=(await req('/api/tv/pair',{code:a.state.code,pin:s.tv.pin})).token;
const getTV=()=>req('/api/tv/state',undefined,tv2);
const submitSocial=async (token,value)=>{const v=await state(token);return act(token,'social_submit',{step:v.game.social.step,value})};
for(const mode of Object.keys(JSON.parse(readFileSync(new URL('../social.json',import.meta.url))))){
 if(mode==='rule')continue;
 s=await act(B,'start',{game:mode});assert.ok(s.game.social,mode);assert.equal(s.game.type,mode);
 let n=0;
 while((await state(B)).phase==='question'){
  assert.ok(++n<=40,mode+' stuck');const all=await Promise.all(tokens.map(state)),g=all[0].game,step=g.social.step,stage=g.social.stage,sv=(await getTV()).game.social;
  if(mode==='caption'){assert.ok(g.social.media);assert.deepEqual(sv.media,g.social.media);assert.ok(all.every(x=>x.game.social.media.url===sv.media.url));}
  assert.equal(sv.secret,null,mode);assert.equal(sv.previous,null,mode);assert.equal(sv.canSubmit,false,mode);
  if(['intruder','draw','rule','alibi'].includes(mode))assert.ok(all.some(x=>x.game.social.secret),mode);
  if(mode==='intruder'&&stage==='clue')assert.equal(new Set(all.map(x=>x.game.social.secret)).size,2);
  if(mode==='draw'&&stage==='guess'){const actor=all.findIndex(x=>x.game.social.actor);assert.equal(all.filter(x=>x.game.social.secret).length,1);await act(tokens[(actor+1)%3],'social_draw',{step,value:[[[1,2]]]},403);await act(tokens[actor],'social_draw',{step,value:[[[10,20],[100,200]]]});assert.deepEqual((await getTV()).game.social.drawing,[[[10,20],[100,200]]]);await submitSocial(tokens[(actor+1)%3],all[actor].game.social.secret);continue}
  for(let i=0;i<tokens.length;i++){
   const v=await state(tokens[i]);if(v.phase!=='question'||v.game.social.step!==step)break;const x=v.game.social;if(!x.canSubmit||x.submitted)continue;
   let value='Réponse '+i;
   if(x.options.length)value=x.options[0].id;
   if(stage==='anecdote')value={text:'Une anecdote de test',truth:'true'};
   if(stage==='chainDraw')value=[[[1,2],[3,4]]];
   if(['prep','perform'].includes(stage))value='ready';
   await submitSocial(tokens[i],value);
  }
  const after=await state(B);if(after.phase==='question'&&after.game.social.step===step)await act(B,'social_advance',{step});
 }
 s=await state(B);assert.ok(s.game.social.result,mode);assert.equal((await getTV()).game.social.result.title,s.game.social.result.title);
 if(mode==='caption')assert.deepEqual((await getTV()).game.social.media,s.game.social.media);
 if(mode==='telephone'){assert.equal(s.game.social.result.chains.length,3);assert.ok(s.game.social.result.chains.every(x=>x.length===4));}
 await act(B,'lobby');
}
const captionBank=stored.caption;stored.caption=[addedVideo.card];s=await act(B,'start',{game:'caption'});assert.equal(s.game.social.media.kind,'video');assert.equal(s.game.social.media.url,upload.preview);assert.deepEqual((await getTV()).game.social.media,s.game.social.media);for(let j=0;j<4&&(await state(B)).phase==='question';j++){const v=await state(B);await act(B,'social_advance',{step:v.game.social.step})}await act(B,'lobby');stored.caption=captionBank;
// New physical Devine la règle: no card dependency, no deadline until all return, private group permissions.
const formerRuleBank=stored.rule;stored.rule=[];s=await act(B,'start',{game:'rule'});
const roleStates=()=>Promise.all(tokens.map(state));
const ruleCall=async(token,type,value,status=200)=>{const v=await state(token);return act(token,type,{step:v.game.social.step,value},status)};
let roles=await roleStates(),tableTokens=tokens.filter((_,i)=>roles[i].game.social.role==='table'),investigatorTokens=tokens.filter((_,i)=>roles[i].game.social.role==='investigator');
assert.equal(tableTokens.length,2);assert.equal(investigatorTokens.length,1);assert.equal(s.game.deadline,null);
const freeRule='Répondre uniquement avec des rimes inventées Z9SECRET';
await ruleCall(investigatorTokens[0],'rule_set',{text:freeRule,duration:90},403);
await ruleCall(tableTokens[0],'rule_set',{text:freeRule,duration:13},400);
await act(B,'party_auto',{value:true});
for(let i=0;i<4;i++){timeOffset+=20000;await roleStates();}
assert.equal((await state(B)).game.social.stage,'ruleSetup');assert.equal((await state(B)).game.deadline,null);
await ruleCall(tableTokens[0],'rule_set',{text:freeRule,duration:90});
for(const t of tableTokens)assert.equal((await state(t)).game.social.secret,freeRule);
for(const t of investigatorTokens)assert.ok(!JSON.stringify(await state(t)).includes('Z9SECRET'));
assert.ok(!JSON.stringify(await getTV()).includes('Z9SECRET'));assert.equal((await getTV()).game.deadline,null);
await ruleCall(investigatorTokens[0],'rule_start',undefined,403);
await ruleCall(tableTokens[0],'rule_edit');assert.equal((await state(tableTokens[1])).game.social.secret,freeRule);
await ruleCall(tableTokens[1],'rule_set',{text:freeRule,duration:90});
await ruleCall(tableTokens[0],'rule_start');const begun=await state(B);assert.equal(begun.game.social.stage,'rulePlay');assert.ok(begun.game.deadline-Date.now()>89000);
assert.ok(!JSON.stringify(await getTV()).includes('Z9SECRET'));await ruleCall(investigatorTokens[0],'rule_found',undefined,403);
const beforeWin=(await state(B)).players.map(x=>({id:x.id,score:x.score}));await ruleCall(tableTokens[1],'rule_found');
assert.equal((await state(B)).phase,'reveal');assert.ok((await getTV()).game.social.result.detail.includes('Z9SECRET'));
const afterWin=(await state(B)).players;assert.equal(afterWin.reduce((n,x)=>n+x.score,0)-beforeWin.reduce((n,x)=>n+x.score,0),100);
await act(B,'party_auto',{value:false});await act(B,'next');roles=await roleStates();
const newInvestigator=tokens.filter((_,i)=>roles[i].game.social.role==='investigator');assert.notEqual(newInvestigator[0],investigatorTokens[0]);tableTokens=tokens.filter((_,i)=>roles[i].game.social.role==='table');
await ruleCall(tableTokens[0],'rule_set',{text:'Faire une grimace',duration:30});assert.ok(!JSON.stringify(await state(newInvestigator[0])).includes('Faire une grimace'));await ruleCall(tableTokens[0],'rule_start');
const beforeTimeout=(await state(B)).players.reduce((n,x)=>n+x.score,0);
timeOffset+=31000;s=await state(B);assert.equal(s.phase,'reveal');assert.match(s.game.social.result.title,/Temps écoulé/);assert.equal(s.players.reduce((n,x)=>n+x.score,0)-beforeTimeout,200);
await act(B,'next');roles=await roleStates();assert.equal(new Set([investigatorTokens[0],newInvestigator[0],tokens.find((_,i)=>roles[i].game.social.role==='investigator')]).size,3);
const thirdInvestigator=tokens.find((_,i)=>roles[i].game.social.role==='investigator'),thirdTable=tokens.find((_,i)=>roles[i].game.social.role==='table');await ruleCall(thirdTable,'rule_set',{text:'Secret tiers Z9PRIVATE',duration:60});assert.ok(!JSON.stringify(await state(thirdInvestigator)).includes('Z9PRIVATE'));if(thirdInvestigator===B)assert.equal((await state(B)).game.social.secret,null);await ruleCall(B,'rule_cancel');assert.equal((await state(B)).game.social.result.title,'Manche annulée');await act(B,'lobby');stored.rule=formerRuleBank;
console.log('OK : Devine la règle physique, groupes tournants, règle libre, secret même animateur/TV, délai choisi, départ manuel et expiration.');
// Stop a game from any phase, without resetting the room, scores or TV.
const beforeStop=await state(B),scoresBeforeStop=beforeStop.players.map(x=>[x.id,x.score]);
s=await act(B,'start',{game:'quiz'});const stopped=s.game.id,oldRound=stopped+':0';
await act(A,'stop_game',{gameId:stopped},403);
await act(B,'stop_game',{gameId:'stale'},409);
await act(A,'answer',{answer:0});
await act(B,'party_auto',{value:true});
await act(B,'party_start',{event:'ranking'});
s=await act(B,'stop_game',{gameId:stopped});assert.equal(s.phase,'lobby');assert.equal(s.game,null);assert.equal(s.party.auto,false);assert.equal(s.party.stageAt,null);assert.deepEqual(s.players.map(x=>[x.id,x.score]),scoresBeforeStop);assert.equal(s.code,beforeStop.code);assert.equal(s.inviteKey,beforeStop.inviteKey);
assert.equal((await state(A)).phase,'lobby');assert.equal((await getTV()).game,null);
await req('/api/action',{type:'answer',round:oldRound,answer:0},A,409);
s=await state(B);assert.equal(s.party.event.type,'ranking');await act(B,'party_dismiss',{event:s.party.event.id});
timeOffset+=12000;assert.equal((await state(B)).phase,'lobby');await state(A);await state(C);
s=await act(B,'start',{game:'caption'});const captionId=s.game.id;
await submitSocial(A,'Une légende non terminée');await act(B,'stop_game',{gameId:captionId});assert.equal((await state(A)).game,null);assert.equal((await getTV()).phase,'lobby');
s=await act(B,'start',{game:'rule'});const ruleId=s.game.id;await act(B,'stop_game',{gameId:ruleId});assert.equal((await state(C)).game,null);
s=await act(B,'start',{game:'mime'});const mimeId=s.game.id;await act(B,'judge',{success:true});const revealedScore=(await state(B)).players.map(x=>[x.id,x.score]);
await act(B,'party_start',{event:'vote'});s=await state(B);const eventId=s.party.event.id;
s=await act(B,'stop_game',{gameId:mimeId});assert.equal(s.phase,'lobby');assert.equal(s.party.event.id,eventId);assert.deepEqual(s.players.map(x=>[x.id,x.score]),revealedScore);assert.equal((await getTV()).event.id,eventId);
await act(B,'party_close_vote',{event:eventId});await act(B,'party_dismiss',{event:eventId});
s=await act(B,'start',{game:'estimate'});const finalGame=s.game.id;
await act(B,'stop_game',{gameId:stopped},409);
for(let i=0;i<s.game.total;i++){await act(B,'reveal');await act(B,'next')}
assert.equal((await state(B)).phase,'finished');await act(B,'stop_game',{gameId:finalGame});assert.equal((await state(B)).phase,'lobby');
console.log('OK : arrêt immédiat par le présentateur, toutes phases, scores conservés, TV et animations maintenues, auto en pause et actions périmées refusées.');
const packs=JSON.parse(readFileSync(new URL('../packs-v095.json',import.meta.url)));
const families={culture:['quiz','truefalse','estimate','riddle'],complicite:['who','sync','prefer','known'],bluff:['intruder','truth','alibi','rule'],creative:['mime','taboo','story','improv','invention','caption','telephone','draw']};
for(const modes of Object.values(families))assert.equal(packs.filter(x=>modes.includes(x.mode)&&x.card.pack==='trash').length,50);
for(const row of packs)stored[row.mode].push({id:crypto.randomUUID(),mode:row.mode,card:row.card,active:true,revision:0});
const snapshots=()=>JSON.parse(db.prepare('select data from rooms where code=?').get(a.state.code).data).game.cards;
assert.equal((await state(B)).settings.pack,'classic');
await act(A,'settings',{settings:{pack:'trash'}},403);
await act(B,'settings',{settings:{pack:'bogus'}},400);
await act(B,'start',{game:'quiz',theme:'not-a-theme'},400);
const themes=['histoire','geographie','sciences','sport','arts','pop','cuisine','insolite'];
for(const pack of ['classic','trash','mixed']){
 await act(B,'settings',{settings:{pack}});
 for(const theme of [...themes,'all']){
  s=await act(B,'start',{game:'quiz',theme});
  assert.equal(s.game.theme,theme);assert.equal(s.game.pack,pack);
  for(const card of snapshots()){assert.ok(pack==='mixed'||(card.pack||'classic')===pack);assert.ok(theme==='all'||(card.theme||'insolite')===theme);}
  await act(B,'stop_game',{gameId:s.game.id});
 }
}
await act(B,'settings',{settings:{pack:'trash'}});
for(const type of Object.values(families).flat().filter(x=>x!=='rule'&&x!=='quiz')){
 s=await act(B,'start',{game:type});
 assert.ok(snapshots().every(c=>c.pack==='trash'),type);
 if(type==='caption'){assert.ok(s.game.social.media.url);assert.ok(snapshots().every(c=>c.prompt));}
 await act(B,'stop_game',{gameId:s.game.id});
}
await act(B,'settings',{settings:{pack:'classic'}});
for(const type of ['who','truth','caption','mime','truefalse','estimate','riddle']){
 s=await act(B,'start',{game:type});assert.ok(snapshots().every(c=>c.pack!=='trash'));await act(B,'stop_game',{gameId:s.game.id});
}
const tagged=await req('/api/admin/cards',{mode:'quiz',card:{q:'Test pack',a:['1','2','3','4'],c:0,theme:'sport',pack:'trash'},active:true},null,201,admin);assert.equal(tagged.card.card.pack,'trash');assert.equal(tagged.card.card.theme,'sport');
await req('/api/admin/cards',{mode:'quiz',card:{q:'Test pack',a:['1','2','3','4'],c:0,theme:'bogus',pack:'trash'},active:true},null,400,admin);
console.log('OK : 200 cartes Trash réparties par famille, 64 nouvelles cartes classiques, filtres quiz et packs validés, protection du pack classique et administration.');
// v0.10.0 — full multiplayer paths for the four new games and tools.
const newTokens=[A,B,C];
const sendSocial=async(token,value)=>{const v=await state(token);return act(token,'social_submit',{step:v.game.social.step,value})};
for(const type of ['author','ten','court','reverse']){
 s=await act(B,'start',{game:type});
 if(type==='author'){
  for(let i=0;i<3;i++)await sendSocial(newTokens[i],'Réponse secrète '+i);
  for(let j=0;j<3;j++){const v=await state(B);assert.equal(v.game.social.stage,'authorGuess');assert.equal(v.game.social.result,null);const views=await Promise.all(newTokens.map(state));for(let i=0;i<3;i++)if(views[i].game.social.canSubmit)await sendSocial(newTokens[i],views[i].game.social.options[0].id);}
 }else if(type==='ten'){for(const token of newTokens)await sendSocial(token,'8');}
 else if(type==='court'){const views=await Promise.all(newTokens.map(state));for(let i=0;i<3;i++)if(views[i].game.social.canSubmit)await sendSocial(newTokens[i],'ready');const jury=await Promise.all(newTokens.map(state));for(let i=0;i<3;i++)if(jury[i].game.social.canSubmit)await sendSocial(newTokens[i],'defense');}
 else {for(let i=0;i<3;i++)await sendSocial(newTokens[i],'Question '+i+' ?');for(const token of newTokens){const v=await state(token);assert.equal(v.game.social.options.length,2);await sendSocial(token,v.game.social.options[0].id);}}
 s=await state(B);assert.equal(s.phase,'reveal',type);assert.ok(s.game.social.result);await act(B,'stop_game',{gameId:s.game.id});
}
const memories=await req('/api/memories',undefined,C);assert.ok(memories.memories.length>=4);await req('/api/memories',undefined,denied.token,401);
await act(B,'settings',{settings:{buzzer:true,jokers:true}});
s=await act(B,'start',{game:'quiz'});assert.equal(s.game.canAnswer,false);await act(A,'answer',{answer:0},409);await act(A,'joker',{value:'hint'});assert.equal((await state(A)).game.hiddenChoices.length,2);assert.equal((await state(C)).game.hiddenChoices.length,0);await act(A,'joker',{value:'hint'},409);await act(A,'joker',{value:'double'});await act(A,'buzz');await act(C,'buzz',{},409);const buzzerCorrect=snapshots()[0].c;await act(A,'answer',{answer:buzzerCorrect});assert.equal((await state(B)).phase,'reveal');await act(B,'stop_game',{gameId:s.game.id});
s=await act(B,'start',{game:'quiz'});await act(B,'party_start',{event:'nextgame'});assert.equal((await state(A)).party.event,null);await act(B,'reveal');s=await state(B);assert.equal(s.party.event.type,'nextgame');const elected=s.party.event.options[0];for(const token of newTokens)await act(token,'party_vote',{event:s.party.event.id,option:elected.id});s=await state(B);assert.equal(s.party.nextGame.id,elected.id);assert.equal(s.party.event.winner,elected.label);await act(B,'party_dismiss',{event:s.party.event.id});await act(B,'stop_game',{gameId:s.game.id});s=await act(B,'start_random');assert.equal(s.party.roulette.options[s.party.roulette.winner].id,elected.id);assert.deepEqual((await state(A)).party.roulette,s.party.roulette);assert.deepEqual((await getTV()).roulette,s.party.roulette);assert.equal(s.game,null);s=await completeRoulette(B);assert.equal(s.game.type,elected.id);await act(B,'stop_game',{gameId:s.game.id});
s=await act(B,'party_plan',{value:{categories:['culture'],duration:30,jokers:true,buzzer:false,memories:true,nextgame:true}});assert.equal(s.party.plan.active,true);assert.equal(s.party.auto,true);s=await act(B,'start_random');assert.ok(s.party.roulette);s=await completeRoulette(B);assert.ok(['quiz','truefalse','estimate','riddle'].includes(s.game.type));await act(B,'party_plan_stop');await act(B,'stop_game',{gameId:s.game.id});assert.equal((await state(A)).party.plan.active,false);
console.log('OK : nouveaux jeux, secrets, votes de jeu différés, roulette, jokers individuels, buzzer, carnet et soirée personnalisée.');

// Regression: one connected player, shared timeline, host-only cancellation,
// no active question before the end, timer starts after the reveal.
const solo=await req('/api/create',{name:'Solo'},null,201);const ST=solo.token;
await act(ST,'settings',{settings:{timer:30}});
let spin=await act(ST,'start_random');assert.equal(spin.phase,'lobby');assert.equal(spin.game,null);
const draw=spin.party.roulette;assert.ok(draw);assert.ok(draw.end>draw.spinEnd&&draw.spinEnd>draw.start);
assert.ok(draw.options.every(o=>['quiz','truefalse','estimate','riddle'].includes(o.id)));
assert.equal(draw.options.length,4);assert.deepEqual(Object.keys(draw).sort(),['end','id','options','spinEnd','start','winner'].sort());
await act(ST,'start_random',{},409);await act(ST,'start',{game:'quiz'},409);await act(ST,'settings',{settings:{timer:0}},409);
timeOffset+=Math.max(1,draw.spinEnd-Date.now()+1);spin=await state(ST);assert.equal(spin.game,null);assert.equal(spin.party.roulette.id,draw.id);
spin=await completeRoulette(ST);assert.equal(spin.phase,'question');assert.equal(spin.party.roulette,null);assert.equal(spin.game.type,draw.options[draw.winner].id);assert.ok(spin.game.deadline-Date.now()>29000);await act(ST,'stop_game',{gameId:spin.game.id});
const nextDraw=await act(ST,'start_random');await act(ST,'cancel_roulette',{rouletteId:nextDraw.party.roulette.id});timeOffset+=10000;spin=await state(ST);assert.equal(spin.game,null);assert.equal(spin.party.roulette,null);
await act(ST,'close');
// Starting a multiplayer-only game via roulette, then losing players cancels safely.
await state(A);await state(B);await state(C);
await act(B,'party_plan',{value:{categories:['bluff'],games:['court'],duration:30}});
spin=await act(B,'start_random');assert.equal(spin.party.roulette.options[spin.party.roulette.winner].id,'court');
await act(A,'cancel_roulette',{rouletteId:spin.party.roulette.id},403);
await act(B,'cancel_roulette',{rouletteId:spin.party.roulette.id});
assert.equal((await state(C)).party.roulette,null);
console.log('OK : roulette solo, transition serveur synchronisée téléphone et TV, résultat élu, démarrage différé du chrono, annulation et refus des doubles départs.');
await act(B,'tv_disable');
console.log('OK : 14 nouveaux jeux, tous les cycles, dessins, rôle privé, résultats TV et autorisations.');
await act(B,'leave');s=await state(A);assert.equal(s.lead,s.me);assert.equal(s.players.length,2);assert.equal((await req('/api/health')).version,'0.10.1');assert.ok(readFileSync(new URL('../public/sw.js',import.meta.url),'utf8').includes('entre-nous-shell-0.10.1'));assert.ok(JSON.parse(readFileSync(new URL('../public/manifest.webmanifest',import.meta.url),'utf8')).icons.some(x=>x.src==='/icon-512.png'));for(const path of ['icon-192.png','icon-512.png'])assert.deepEqual([...readFileSync(new URL('../public/'+path,import.meta.url)).slice(0,8)],[137,80,78,71,13,10,26,10]);await act(A,'close');await req('/api/state',undefined,C,404);
console.log('OK : invités sans compte, demandes en attente sans données de salon, acceptation, refus, expulsion, rotation du QR, code toujours validé, fermeture, manifest et icônes PWA, salons isolés, QR, accès authentifié, verrouillage, paramètres, équipes, réponses simultanées, scores, relais, quiz complet, vrai/faux, mimes et mots interdits (mots masqués), contrôle des droits et réinitialisation.');

// Tests des requêtes HTTP PostgREST et de la comparaison de révision.
const calls=[];const mock=async(u,opt)=>{calls.push({u,opt});return new Response(JSON.stringify(u.includes('/rpc/')?2:opt.method==='GET'?[{rev:3,data:'{}'}]:opt.method==='PATCH'?[]:[{code:'0001'}]))};const repo=new SupabaseRepository('https://db.example','sb_secret_dummy',mock);assert.deepEqual(await repo.getRoom('0001',100),{rev:3,data:'{}'});assert.equal(await repo.insertRoom('0001',1000,'{}'),true);assert.equal(await repo.updateRoom('0001',3,1000,'{}'),false);assert.equal(await repo.deleteRoom('0001',3),true);assert.equal(await repo.incrementRate('aa',1000),2);assert.ok(calls[2].u.includes('rev=eq.3'));assert.equal(calls[2].opt.headers.apikey,'sb_secret_dummy');assert.equal(calls[2].opt.headers.authorization,undefined);assert.equal(JSON.parse(calls[2].opt.body).rev,4);console.log('OK : adaptateur PostgREST et contrôle de concurrence par révision.');