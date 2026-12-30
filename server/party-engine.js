const PARTY_MODES=['mission','vote','challenge'];
const GAME_SEQUENCE=['quiz','mime','truefalse','estimate','taboo','riddle'];
function partyState(r){return r.party||(r.party={auto:false,fil:false,interval:5,due:null,stageAt:null,sequence:0,event:null,missions:{},revealedMissions:[],used:[],counter:0})}
const livePlayers=(r,t)=>r.players.filter(p=>online(p,t));
async function getBank(env,type){const rows=await env.DB.getCards(type);return rows.map(row=>({id:row.id,card:validateCard(type,row.card)}))}
async function drawParty(r,env,type){const p=partyState(r),bank=await getBank(env,type);if(!bank.length)throw fail(409,'Aucune carte active pour cette animation.');const available=bank.filter(x=>!p.used.includes(x.id)),item=shuffle(available.length?available:bank)[0];p.used.push(item.id);p.used=p.used.slice(-100);return item}
async function assignMissions(r,env,t){const p=partyState(r),targets=livePlayers(r,t).filter(x=>!p.missions[x.id]);if(!targets.length)return false;const cards=shuffle(await getBank(env,'mission'));if(!cards.length)throw fail(409,'Aucune mission active.');for(let i=0;i<targets.length;i++){const card=cards[i%cards.length];p.missions[targets[i].id]={id:random().slice(0,12),text:card.card.text,status:'assigned'};}return true}
async function startPartyEvent(r,env,type,t){const p=partyState(r);if(p.event)throw fail(409,'Une animation est déjà en cours.');if(!['vote','challenge'].includes(type))throw fail(400,'Animation inconnue.');const players=livePlayers(r,t);if(type==='vote'&&players.length<2)throw fail(409,'Au moins deux joueurs pour voter.');if(!players.length)throw fail(409,'Aucun joueur connecté.');const item=await drawParty(r,env,type);const e={id:random().slice(0,12),type,phase:'open',ends:t+(type==='vote'?45000:60000),eligible:players.map(x=>x.id),title:item.card.q||item.card.text};
 if(type==='vote'){e.options=item.card.kind==='players'?players.map(x=>({id:x.id,label:x.name})):item.card.a.map((label,i)=>({id:String(i),label}));e.votes={};}
 else{const target=players[randomInt(players.length)];e.target=target.id;e.targetName=target.name;}
 p.event=e;p.due=t+p.interval*60000;return true;
}
function closeVote(e,t){if(e.type!=='vote'||e.phase!=='open')return false;e.results=e.options.map(o=>({id:o.id,label:o.label,count:Object.values(e.votes).filter(v=>v===o.id).length}));e.submitted=Object.keys(e.votes).length;delete e.votes;e.phase='result';e.resultUntil=t+9000;return true}
function closeChallenge(r,e,success,t){if(e.type!=='challenge'||e.phase!=='open')return false;e.success=success===true&&t<e.ends;if(e.success){const target=r.players.find(p=>p.id===e.target);if(target)grant(r,target,50);}e.phase='result';e.resultUntil=t+9000;return true}
function partyView(r,player,t){const p=partyState(r),e=p.event,m=p.missions[player.id];let event=null;if(e){event={id:e.id,type:e.type,phase:e.phase,ends:e.ends,title:e.title,eligible:e.eligible.length,canVote:e.eligible.includes(player.id),target:e.target,targetName:e.targetName,success:e.phase==='result'?e.success:null};if(e.type==='vote'){event.options=e.options;event.count=e.phase==='open'?Object.keys(e.votes).length:e.submitted;event.voted=e.phase==='open'?Object.hasOwn(e.votes,player.id):false;event.results=e.phase==='result'?e.results:null}}
 const revealed=Object.entries(p.missions).filter(([id,m])=>m.status==='done'&&(p.revealedMissions||[]).includes(id)).map(([id,m])=>({name:r.players.find(x=>x.id===id)?.name||'Ancien joueur',text:m.text}));return {auto:p.auto,fil:p.fil,interval:p.interval,due:p.due,stageAt:p.stageAt,event,mission:m?{id:m.id,text:m.text,status:m.status}:null,completed:Object.values(p.missions).filter(x=>x.status==='done').length,revealed,assigned:Object.keys(p.missions).length}}
async function partyAction(r,p,b,t,env){const s=partyState(r),e=s.event;
 switch(b.type){
 case 'party_auto':leader(r,p);s.auto=b.value===true;s.stageAt=s.auto?t+8000:null;if(s.auto&&r.phase==='reveal'&&!r.game.revealedAt)r.game.revealedAt=t;if(s.auto&&r.phase==='question'&&!r.game.deadline)r.game.deadline=t+(r.settings.timer||45)*1000;return true;
 case 'party_fil':leader(r,p);s.fil=b.value===true;if(s.fil){s.due=t+s.interval*60000;await assignMissions(r,env,t)}else s.due=null;return true;
 case 'party_interval':leader(r,p);if(![3,5,10].includes(b.value))throw fail(400,'Intervalle invalide.');s.interval=b.value;if(s.fil)s.due=t+s.interval*60000;return true;
 case 'mission_assign':leader(r,p);await assignMissions(r,env,t);return true;
 case 'mission_done':case 'mission_pass':{const m=s.missions[p.id];if(!m||m.id!==b.mission||m.status!=='assigned')throw fail(409,'Mission déjà traitée ou introuvable.');m.status=b.type==='mission_done'?'done':'passed';if(m.status==='done')grant(r,p,50);return true}
 case 'mission_reveal':leader(r,p);s.revealedMissions=Object.entries(s.missions).filter(([,m])=>m.status==='done').map(([id])=>id);return true;
 case 'party_start':leader(r,p);await startPartyEvent(r,env,b.event,t);return true;
 case 'party_vote':if(!e||e.id!==b.event||e.type!=='vote'||e.phase!=='open'||t>=e.ends||!e.eligible.includes(p.id))throw fail(409,'Ce vote est terminé ou indisponible.');if(Object.hasOwn(e.votes,p.id))throw fail(409,'Vote déjà enregistré.');if(!e.options.some(x=>x.id===b.option))throw fail(400,'Option invalide.');e.votes[p.id]=b.option;if(Object.keys(e.votes).length===e.eligible.length)closeVote(e,t);return true;
 case 'party_close_vote':leader(r,p);if(!e||e.id!==b.event||!closeVote(e,t))throw fail(409,'Vote déjà terminé.');return true;
 case 'party_challenge':if(!e||e.id!==b.event||e.type!=='challenge'||e.phase!=='open')throw fail(409,'Défi terminé.');if(p.id!==e.target&&p.id!==r.lead)throw fail(403,'Seul le joueur désigné ou le présentateur peut valider.');closeChallenge(r,e,b.success===true,t);return true;
 case 'party_dismiss':leader(r,p);if(!e||e.id!==b.event||e.phase!=='result')throw fail(409,'Animation encore en cours.');s.event=null;s.stageAt=t+5000;return true;
 }return false;
}
async function partyTick(r,env,t){const p=partyState(r);let changed=false;const e=p.event;
 if(e?.phase==='open'&&t>=e.ends){if(e.type==='vote')closeVote(e,t);else closeChallenge(r,e,false,t);changed=true;}
 if(p.event?.phase==='result'&&(p.auto||p.fil)&&t>=p.event.resultUntil){p.event=null;p.stageAt=t+5000;changed=true;}
 if(p.event)return changed;
 if(p.fil&&p.due&&t>=p.due&&r.phase!=='question'){try{await startPartyEvent(r,env,p.counter%2===0?'vote':'challenge',t);p.counter++;await assignMissions(r,env,t);return true}catch(e){if(!e.status||e.status>=500)throw e;p.due=t+p.interval*60000;changed=true;}}
 if(!p.auto)return changed;
 const g=r.game;
 if(r.phase==='question'&&g){if(!g.deadline){g.deadline=t+(r.settings.timer||45)*1000;changed=true;}if(isActing(g.type)){if(t>=g.deadline){g.outcome='pass';g.revealedAt=t;r.phase='reveal';changed=true;}}else if(t>=g.deadline||g.eligible.every(id=>Object.hasOwn(g.answers,id)||!r.players.some(x=>x.id===id&&online(x,t)))){scoreRound(r,t);changed=true;}}
 else if(r.phase==='reveal'&&g&&!g.revealedAt){g.revealedAt=t;changed=true;}else if(r.phase==='reveal'&&g&&t>=g.revealedAt+7000){if(g.index+1>=g.order.length){r.phase='finished';p.stageAt=t+10000;}else{g.index++;openRound(r,t);}changed=true;}
 else if(['lobby','finished'].includes(r.phase)&&livePlayers(r,t).length>=2){if(!p.stageAt){p.stageAt=t+8000;changed=true;}else if(t>=p.stageAt){for(let i=0;i<GAME_SEQUENCE.length;i++){const type=GAME_SEQUENCE[p.sequence++%GAME_SEQUENCE.length];try{await startGame(r,type,t,env);p.stageAt=null;return true}catch(e){if(e.status!==409)throw e;}}p.stageAt=t+30000;changed=true;}}
 return changed;
}
