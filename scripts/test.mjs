import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFileSync} from 'node:fs';import worker from '../supabase/functions/entre-nous/bundle.js';import {SupabaseRepository} from '../server/postgrest.js';
const db=new DatabaseSync(':memory:');db.exec('CREATE TABLE rooms (code TEXT PRIMARY KEY, rev INTEGER NOT NULL, expires_at INTEGER NOT NULL,data TEXT NOT NULL); CREATE TABLE rates(key TEXT PRIMARY KEY,count INTEGER NOT NULL,expires_at INTEGER NOT NULL)');
const origin='https://entre-nous.example';
const env={WEB_ORIGIN:origin,DB:{
 async ping(){db.prepare('SELECT code FROM rooms LIMIT 1').get();return true},
 async getRoom(code,t){return db.prepare('SELECT rev,data FROM rooms WHERE code=? AND expires_at>?').get(code,t)},
 async insertRoom(code,expires,data){return Boolean(db.prepare('INSERT OR IGNORE INTO rooms VALUES (?,0,?,?)').run(code,expires,data).changes)},
 async updateRoom(code,rev,expires,data){return Boolean(db.prepare('UPDATE rooms SET data=?,rev=rev+1,expires_at=? WHERE code=? AND rev=?').run(data,expires,code,rev).changes)},
 async deleteRoom(code,rev){return Boolean(db.prepare('DELETE FROM rooms WHERE code=? AND rev=?').run(code,rev).changes)},
 async cleanup(t){db.prepare('DELETE FROM rooms WHERE expires_at<=?').run(t);db.prepare('DELETE FROM rates WHERE expires_at<=?').run(t)},
 async incrementRate(key,expires){return db.prepare('INSERT INTO rates VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count').get(key,expires).count}
}};
async function req(path,data,token,expected=200){const res=await worker.fetch(new Request('https://backend.example/functions/v1/entre-nous'+path,{method:data===undefined?'GET':'POST',headers:{origin,...(data!==undefined?{'content-type':'application/json'}:{}),...(token?{'x-room-token':token}:{}),'cf-connecting-ip':'127.0.0.1'},body:data===undefined?undefined:JSON.stringify(data)}),env);const text=await res.text();assert.equal(res.status,expected,text);return res.headers.get('content-type').includes('json')?JSON.parse(text):text}
const state=t=>req('/api/state',undefined,t);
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
await act(B,'start',{game:'mime'});let sa=await state(A),sb=await state(B),sc=await state(C);assert.equal([sa,sb,sc].filter(x=>x.game.word!==null).length,1);const actToken=sa.game.actor===sa.me?A:sb.game.actor===sb.me?B:C;const outsider=[A,B,C].find(t=>t!==actToken&&t!==B);if(outsider)await act(outsider,'judge',{success:true},403);s=await act(actToken,'judge',{success:true});assert.equal(s.game.outcome,'success');assert.ok(s.game.word);assert.equal(s.teamScores.reduce((a,b)=>a+b),300);await act(B,'lobby');
await act(B,'start',{game:'taboo'});let all=await Promise.all([state(A),state(B),state(C)]);assert.equal(all.filter(s=>s.game.ban.length===5).length,1);assert.equal(all.filter(s=>s.game.word===null&&s.game.ban.length===0).length,2);await act(B,'judge',{success:false});await act(B,'next');await act(B,'judge',{success:false});await act(B,'lobby');await act(B,'reset');assert.equal((await state(A)).teamScores.reduce((a,b)=>a+b),0);

const customQuiz={q:'Quel est notre animal de famille ?',a:['Chat','Chien','Lapin','Poney'],c:2,ex:'Une carte personnelle.'};
await act(A,'start',{game:'quiz',source:'custom',custom:[customQuiz]},403);
await act(B,'start',{game:'quiz',source:'custom',custom:[{...customQuiz,c:9}]},400);
await act(B,'start',{game:'quiz',source:'custom',custom:[]},400);
s=await act(B,'start',{game:'quiz',source:'custom',custom:[customQuiz]});assert.equal(s.game.total,1);assert.equal(s.game.question,customQuiz.q);assert.equal(s.game.correct,null);assert.equal((await state(A)).game.correct,null);assert.equal((await state(other.token)).game,null);
await act(A,'answer',{answer:2});s=await act(B,'reveal');assert.equal(s.game.correct,2);await act(B,'next');await act(B,'lobby');
for(const [type,card] of [['truefalse',{q:'Test privé',c:0}],['mime',{word:'Danser en famille'}],['taboo',{word:'Fête',ban:['Gâteau','Bougie','Invité','Musique','Danse']}]]){
 s=await act(B,'start',{game:type,source:'custom',custom:[card]});if(type==='truefalse'){assert.equal(s.game.question,card.q);await act(B,'reveal')}else{const states=await Promise.all([state(A),state(B),state(C)]);assert.equal(states.filter(x=>x.game.word===card.word).length,1);await act(B,'judge',{success:false})}await act(B,'lobby')
}
assert.equal((await req('/api/health')).database,'ok');
console.log('OK : cartes personnalisées des quatre modes, validation, droits, confidentialité et lecture DB de santé.');

const estimateCard={q:'Nombre secret de test ?',c:12.5,unit:'m',ex:'Résultat'};
await act(B,'start',{game:'estimate',source:'custom',custom:[{...estimateCard,c:'12.5'}]},400);
s=await act(B,'start',{game:'estimate',source:'custom',custom:[estimateCard]});assert.equal(s.game.correct,null);assert.equal(s.game.unit,'m');assert.deepEqual(s.game.winners,[]);
const before=Object.fromEntries(s.players.map(p=>[p.id,p.score]));
await act(A,'answer',{answer:12},200);await act(B,'answer',{answer:13},200);await act(C,'answer',{answer:20},200);assert.equal((await state(C)).game.correct,null);
s=await act(B,'reveal');assert.equal(s.game.correct,12.5);assert.deepEqual(new Set(s.game.winners),new Set([a.state.me,b.state.me]));assert.equal(s.players.find(p=>p.id===a.state.me).score,before[a.state.me]+100);assert.equal(s.players.find(p=>p.id===c.state.me).score,before[c.state.me]);await act(B,'reveal',{},409);await act(B,'lobby');
s=await act(B,'start',{game:'estimate',source:'custom',custom:[estimateCard]});s=await act(B,'reveal');assert.deepEqual(s.game.winners,[]);await act(B,'lobby');
s=await act(B,'start',{game:'riddle',source:'custom',custom:[customQuiz]});assert.equal(s.game.choices.length,4);assert.equal(s.game.correct,null);await act(B,'reveal');await act(B,'lobby');
s=await act(B,'start',{game:'quiz',source:'mixed',custom:[customQuiz]});assert.equal(s.game.total,5);const mixed=[];for(let i=0;i<5;i++){mixed.push((await state(B)).game.question);await act(B,'reveal');await act(B,'next')}assert.equal(mixed.filter(q=>q===customQuiz.q).length,1);assert.equal(new Set(mixed).size,5);await act(B,'lobby');
console.log('OK : estimations décimales, égalités, manche sans réponse, scores uniques, devinettes, mélange des cartes sans répétition dans une partie.');
await act(B,'leave');s=await state(A);assert.equal(s.lead,s.me);assert.equal(s.players.length,2);assert.equal((await req('/api/health')).version,'0.5.0');assert.ok(readFileSync(new URL('../public/sw.js',import.meta.url),'utf8').includes('entre-nous-shell-0.5.0'));assert.ok(JSON.parse(readFileSync(new URL('../public/manifest.webmanifest',import.meta.url),'utf8')).icons.some(x=>x.src==='/icon-512.png'));for(const path of ['icon-192.png','icon-512.png'])assert.deepEqual([...readFileSync(new URL('../public/'+path,import.meta.url)).slice(0,8)],[137,80,78,71,13,10,26,10]);await act(A,'close');await req('/api/state',undefined,C,404);
console.log('OK : invités sans compte, demandes en attente sans données de salon, acceptation, refus, expulsion, rotation du QR, code toujours validé, fermeture, manifest et icônes PWA, salons isolés, QR, accès authentifié, verrouillage, paramètres, équipes, réponses simultanées, scores, relais, quiz complet, vrai/faux, mimes et mots interdits (mots masqués), contrôle des droits et réinitialisation.');

// Tests des requêtes HTTP PostgREST et de la comparaison de révision.
const calls=[];const mock=async(u,opt)=>{calls.push({u,opt});return new Response(JSON.stringify(u.includes('/rpc/')?2:opt.method==='GET'?[{rev:3,data:'{}'}]:opt.method==='PATCH'?[]:[{code:'0001'}]))};const repo=new SupabaseRepository('https://db.example','sb_secret_dummy',mock);assert.deepEqual(await repo.getRoom('0001',100),{rev:3,data:'{}'});assert.equal(await repo.insertRoom('0001',1000,'{}'),true);assert.equal(await repo.updateRoom('0001',3,1000,'{}'),false);assert.equal(await repo.deleteRoom('0001',3),true);assert.equal(await repo.incrementRate('aa',1000),2);assert.ok(calls[2].u.includes('rev=eq.3'));assert.equal(calls[2].opt.headers.apikey,'sb_secret_dummy');assert.equal(calls[2].opt.headers.authorization,undefined);assert.equal(JSON.parse(calls[2].opt.body).rev,4);console.log('OK : adaptateur PostgREST et contrôle de concurrence par révision.');