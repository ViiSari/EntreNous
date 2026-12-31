const SOCIAL_NAMES={who:'Qui de nous ?',sync:'Même longueur d’onde',prefer:'Tu préfères ?',known:'Me connais-tu vraiment ?',intruder:'L’Intrus',truth:'Vérité ou mensonge',alibi:'Alibi',story:'Histoire collective',improv:'Improvisation',invention:'Invention probable',caption:'Meilleure légende',telephone:'Téléphone dessiné',draw:'Dessin mystère',rule:'Devine la règle',author:'Qui a écrit ça ?',ten:'C’est un(e) 10, mais…',court:'Le tribunal de l’absurde',reverse:'La question à l’envers'};
const SOCIAL_MIN={rule:3,intruder:3,alibi:3,improv:2,telephone:3,author:3,court:3};
const isSocial=type=>Object.hasOwn(SOCIAL_NAMES,type);
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const socialPoints=(r,id,n=100)=>{const p=r.players.find(x=>x.id===id);if(p)grant(r,p,n)};
function drawData(v){if(!Array.isArray(v)||v.length>48)throw fail(400,'Dessin trop complexe.');let n=0;return v.map(line=>{if(!Array.isArray(line)||line.length<1||line.length>100)throw fail(400,'Trait invalide.');n+=line.length;if(n>450)throw fail(400,'Dessin trop complexe.');return line.map(p=>{if(!Array.isArray(p)||p.length!==2||!p.every(x=>Number.isInteger(x)&&x>=0&&x<=1000))throw fail(400,'Coordonnée invalide.');return p})})}
function socialStage(r,stage,eligible,t,seconds){const g=r.game,s=g.social;s.stage=stage;s.step++;s.eligible=eligible;s.entries={};g.deadline=(r.settings.timer||partyState(r).auto)?t+Math.max(seconds||0,r.settings.timer||45)*1000:null;}
function socialOpen(r,t){const g=r.game,q=current(r),ids=g.eligible.slice();const rotation=g.rotation.filter(x=>ids.includes(x));const act=rotation[g.index%rotation.length]||ids[0];g.actor=act;const s=g.social={stage:'',step:0,eligible:[],entries:{},ids,actor:act,pair:[],result:null,drawing:[],history:[],options:[],clues:[],captions:[],chains:[]};
 const others=ids.filter(x=>x!==act);
 if(g.type==='rule'&&g.ruleFormat===2)return openRule(r,t);
 switch(g.type){
 case 'who':s.options=ids.map(id=>({id,label:r.players.find(p=>p.id===id).name}));socialStage(r,'choose',ids,t);break;
 case 'prefer':s.options=q.a.map((label,i)=>({id:String(i),label}));socialStage(r,'choose',ids,t);break;
 case 'known':s.options=q.a.map((label,i)=>({id:String(i),label}));socialStage(r,'secret', [act],t);break;
 case 'sync':socialStage(r,'text',ids,t);break;
 case 'intruder':s.intruder=ids[randomInt(ids.length)];socialStage(r,'clue',ids,t,45);break;
 case 'truth':socialStage(r,'anecdote',[act],t,60);break;
 case 'alibi':s.pair=[act,others[0]];socialStage(r,'prep',s.pair,t,45);break;
 case 'story':s.storyOrder=rotation.length?rotation:ids;s.storyIndex=0;socialStage(r,'story',[s.storyOrder[0]],t,35);break;
 case 'improv':s.pair=[act,others[0]];socialStage(r,'perform',s.pair,t,60);break;
 case 'author':case 'reverse':case 'invention':case 'caption':socialStage(r,'text',ids,t,45);break;
 case 'ten':s.options=Array.from({length:11},(_,i)=>({id:String(i),label:String(i)+'/10'}));socialStage(r,'choose',ids,t);break;
 case 'court':s.pair=[act,others[0]];socialStage(r,'perform',s.pair,t,60);break;
 case 'telephone':s.chains=ids.map((id,i)=>({id,items:[{kind:'text',value:(g.telephonePrompts||g.cards.map(c=>c.text))[(g.index+i)%(g.telephonePrompts||g.cards).length]}]}));s.chainTurn=0;socialStage(r,'chainDraw',ids,t,60);break;
 case 'draw':socialStage(r,'guess',others,t,60);break;
 case 'rule':socialStage(r,'ruleGuess',others,t,60);break;
 }}
// Devine la règle is a spoken group game, independent of stored question cards.
const RULE_TIMES=[30,60,90,120,180,300];
function openRule(r,t){
 const g=r.game,s=g.social,ids=s.ids,order=[...g.rotation.filter(id=>ids.includes(id)),...ids.filter(id=>!g.rotation.includes(id))];
 if(order.length<3){s.ruleMode=true;s.table=[];s.investigators=[];s.duration=120;return finishSocial(r,t,{title:'Il faut au moins trois participants'});}
 const n=Math.floor(order.length/2),offset=(g.index*n)%order.length;
 s.ruleMode=true;s.investigators=Array.from({length:n},(_,i)=>order[(offset+i)%order.length]);s.table=order.filter(id=>!s.investigators.includes(id));
 s.duration=g.ruleDuration||120;s.ruleText=null;s.stage='ruleSetup';s.step=1;s.eligible=s.table.slice();s.entries={};g.actor=null;g.deadline=null;
}
function finishRule(r,t,found,cancelled=false){const g=r.game,s=g.social;
 if(!cancelled)for(const id of (found?s.investigators:s.table))socialPoints(r,id,100);
 finishSocial(r,t,{title:cancelled?'Manche annulée':found?'Les enquêteurs ont trouvé !':'Temps écoulé : la table gagne !',detail:cancelled?null:'La règle était : '+s.ruleText});
}
function ruleAction(r,p,b,t){const g=r.game,s=g.social,table=s.table.includes(p.id);
 if(!['rule_set','rule_start','rule_found','rule_cancel','rule_edit'].includes(b.type))throw fail(400,'Utilise les commandes de Devine la règle.');
 if(b.type==='rule_cancel'){leader(r,p);finishRule(r,t,false,true);return true;}
 if(!table)throw fail(403,'Seuls les joueurs autour de la table peuvent faire cela.');
 if(b.type==='rule_set'){
  if(s.stage!=='ruleSetup')throw fail(409,'La règle a déjà été choisie.');
  const v=b.value;if(!v||typeof v.text!=='string'||!v.text.trim()||v.text.length>500||!RULE_TIMES.includes(v.duration))throw fail(400,'Choisis une règle et une durée valides.');
  s.ruleText=clean(v.text,500);s.duration=v.duration;g.ruleDuration=v.duration;
  s.stage='ruleReturn';s.step++;s.eligible=s.table.slice();g.deadline=null;return true;
 }
 if(b.type==='rule_edit'){if(s.stage!=='ruleReturn')throw fail(409,'La recherche a déjà commencé.');s.stage='ruleSetup';s.step++;return true;}
 if(b.type==='rule_start'){if(s.stage!=='ruleReturn'||!s.ruleText)throw fail(409,'Choisis d’abord une règle.');s.stage='rulePlay';s.step++;g.deadline=t+s.duration*1000;return true;}
 if(b.type==='rule_found'){if(s.stage!=='rulePlay')throw fail(409,'La recherche n’a pas commencé.');if(t>=g.deadline)throw fail(409,'Temps écoulé.');finishRule(r,t,true);return true;}
 throw fail(400,'Action inconnue.');
}
function ruleView(r,p,t){const g=r.game,s=g.social,tv=p.id==='tv',reveal=r.phase!=='question',table=!tv&&s.table.includes(p.id),investigator=!tv&&s.investigators.includes(p.id),role=table?'table':investigator?'investigator':'spectator';
 let title='',hint='';
 if(reveal){title='Devine la règle';}
 else if(s.stage==='ruleSetup'){title=tv?'Préparation de la règle':table?'Reste autour de la table':investigator?'Éloigne-toi de la table':'Préparation de la règle';hint=table?'Mettez-vous d’accord à voix basse sur une règle. Saisissez-la ensemble sur un seul téléphone.':investigator?'Ne regarde pas les autres écrans. Attends le signal pour revenir.':'Les enquêteurs s’éloignent pendant que la table choisit sa règle.';}
 else if(s.stage==='ruleReturn'){title=table?'Faites revenir les enquêteurs':investigator?'Tu peux revenir à la table !':'Les enquêteurs peuvent revenir';hint=table?'Lance le chronomètre quand tout le monde est de retour.':investigator?'Le chrono va bientôt démarrer.':'Le chronomètre démarre au signal de la table.';}
 else {title=tv?'Trouvez la règle !':table?'Respecte la règle secrète':investigator?'À toi de trouver la règle !':'Trouvez la règle !';hint=table?'Réponds aux questions en respectant la règle. Valide dès que les enquêteurs l’ont trouvée.':investigator?'Pose des questions, observe les réactions et propose la règle à voix haute.':'Posez des questions et observez les réactions de la table.';}
 return {ruleGame:true,stage:s.stage,step:s.step,title,hint,secret:!reveal&&table?s.ruleText:null,previous:null,options:[],clues:[],drawing:null,result:reveal?s.result:null,canSubmit:!reveal&&table,submitted:false,actor:false,received:0,expected:0,role,table:s.table.map(id=>person(r,id)),investigators:s.investigators.map(id=>person(r,id)),duration:s.duration,durations:table&&!reveal&&s.stage==='ruleSetup'?RULE_TIMES:[]};
}
const person=(r,id)=>r.players.find(p=>p.id===id)?.name||'Ancien joueur';
function tally(s){return s.options.map(o=>({label:o.label,count:Object.values(s.entries).filter(v=>v===o.id).length}));}
function choicesFrom(s,entries){s.options=shuffle(Object.entries(entries).map(([id,label])=>({id:random().slice(0,12),label,author:id}))); }
function finishSocial(r,t,result){const g=r.game;g.social.result=result;g.social.stage='result';g.deadline=null;g.revealedAt=t;r.phase='reveal';remember(r,t,result);}
function advanceSocial(r,t){const g=r.game,s=g.social,q=current(r),e=s.entries,others=s.ids.filter(x=>x!==s.actor);
 switch(g.type){
 case 'who':case 'prefer':return finishSocial(r,t,{title:'Les choix du groupe',rows:tally(s)});
 case 'sync':{const groups=Object.create(null);for(const [id,v] of Object.entries(e)){const k=norm(v);if(!k)continue;(groups[k]??={label:v,ids:[]}).ids.push(id)}const rows=Object.values(groups).sort((a,b)=>b.ids.length-a.ids.length);for(const row of rows)for(const id of row.ids)if(row.ids.length>1)socialPoints(r,id,Math.min(100,(row.ids.length-1)*25));return finishSocial(r,t,{title:'Réponses communes',rows:rows.map(x=>({label:x.label,count:x.ids.length}))});}
 case 'known':if(s.stage==='secret'){if(e[s.actor]===undefined)return finishSocial(r,t,{title:'Manche passée'});s.secret=e[s.actor];return socialStage(r,'predict',others,t)}for(const [id,v] of Object.entries(e))if(v===s.secret)socialPoints(r,id);return finishSocial(r,t,{title:person(r,s.actor)+' a choisi : '+s.options.find(o=>o.id===s.secret)?.label,rows:tally(s)});
 case 'intruder':if(s.stage==='clue'){s.clues=Object.entries(e).map(([id,value])=>({name:person(r,id),value}));s.options=s.ids.map(id=>({id,label:person(r,id)}));return socialStage(r,'suspect',s.ids,t)}{const rows=tally(s);const most=Math.max(0,...rows.map(x=>x.count));const caught=most>0&&s.options.filter((o,i)=>rows[i].count===most).length===1&&rows[s.options.findIndex(o=>o.id===s.intruder)]?.count===most;if(caught){for(const [id,v] of Object.entries(e))if(v===s.intruder&&id!==s.intruder)socialPoints(r,id)}else socialPoints(r,s.intruder);return finishSocial(r,t,{title:(caught?'Intrus démasqué : ':'Intrus échappé : ')+person(r,s.intruder),detail:'Mots : '+q.word+' / '+q.other,rows});}
 case 'truth':if(s.stage==='anecdote'){if(!e[s.actor])return finishSocial(r,t,{title:'Manche passée'});s.secret=e[s.actor].truth;s.anecdote=e[s.actor].text;s.options=[{id:'true',label:'Vérité'},{id:'false',label:'Mensonge'}];return socialStage(r,'verdict',others,t)}for(const [id,v] of Object.entries(e))if(v===s.secret)socialPoints(r,id);return finishSocial(r,t,{title:s.secret==='true'?'C’était vrai !':'C’était inventé !',detail:s.anecdote,rows:tally(s)});
 case 'alibi':if(s.stage==='prep')return socialStage(r,'alibiAnswer',s.pair,t,60);if(s.stage==='alibiAnswer'){s.clues=s.pair.map(id=>({name:person(r,id),value:e[id]||'Pas de réponse'}));s.options=[{id:'yes',label:'Alibi cohérent'},{id:'no',label:'Contradiction'}];return socialStage(r,'alibiVote',s.ids.filter(id=>!s.pair.includes(id)),t)}{const rows=tally(s);if(rows[0].count>rows[1].count)for(const id of s.pair)socialPoints(r,id);return finishSocial(r,t,{title:rows[0].count>rows[1].count?'Alibi convaincant !':'Alibi non validé',rows,lines:s.clues.map(x=>x.name+' : '+x.value)});}
 case 'story':{const id=s.storyOrder[s.storyIndex];if(e[id])s.history.push({name:person(r,id),value:e[id]});s.storyIndex++;if(s.storyIndex<s.storyOrder.length)return socialStage(r,'story',[s.storyOrder[s.storyIndex]],t,35);return finishSocial(r,t,{title:'Notre histoire',lines:[q.text,...s.history.map(x=>x.value)]});}
 case 'improv':if(s.stage==='perform'){s.options=[{id:'yes',label:'Défi réussi'},{id:'no',label:'On passe'}];return socialStage(r,'applause',s.ids,t)}{const rows=tally(s);if(rows[0].count>=rows[1].count&&rows[0].count>0)for(const id of s.pair)socialPoints(r,id);return finishSocial(r,t,{title:'Applaudissements pour les acteurs !',rows});}
 case 'author':{if(s.stage==='text'){s.authored=shuffle(Object.entries(e).map(([id,label])=>({id,label})));s.authorIndex=0;s.authorResults=[];s.authorScores={};if(!s.authored.length)return finishSocial(r,t,{title:'Aucune réponse'});}else{const a=s.authored[s.authorIndex];let n=0;for(const [id,v] of Object.entries(e))if(v===a.id){s.authorScores[id]=(s.authorScores[id]||0)+100;n++;}s.authorResults.push(a.label+' — '+person(r,a.id)+' · '+n+' bonne(s) réponse(s)');s.authorIndex++;}if(s.authorIndex>=s.authored.length){for(const [id,n] of Object.entries(s.authorScores))socialPoints(r,id,n);return finishSocial(r,t,{title:'Les auteurs révélés',lines:s.authorResults});}s.options=s.ids.map(id=>({id,label:person(r,id)}));return socialStage(r,'authorGuess',s.ids.filter(id=>id!==s.authored[s.authorIndex].id),t);}
 case 'ten':{const votes=Object.values(e).map(Number);return finishSocial(r,t,{title:votes.length?'Note moyenne : '+(votes.reduce((a,b)=>a+b,0)/votes.length).toFixed(1)+'/10':'Aucun vote',detail:q.text,rows:tally(s)});}
 case 'court':if(s.stage==='perform'){s.options=[{id:'defense',label:'Défense · '+person(r,s.pair[0])},{id:'accusation',label:'Accusation · '+person(r,s.pair[1])}];return socialStage(r,'jury',s.ids.filter(id=>!s.pair.includes(id)),t);}else{const rows=tally(s);const winner=rows[0].count===rows[1].count?-1:rows[0].count>rows[1].count?0:1;if(winner>=0)socialPoints(r,s.pair[winner]);return finishSocial(r,t,{title:winner<0?'Égalité !':'Le jury donne raison à '+rows[winner].label,detail:q.text,rows});}
 case 'reverse':case 'invention':case 'caption':if(s.stage==='text'){choicesFrom(s,e);if(!s.options.length)return finishSocial(r,t,{title:'Aucune proposition'});return socialStage(r,'creativeVote',s.ids,t)}{const rows=tally(s),max=Math.max(0,...rows.map(x=>x.count));s.options.forEach((o,i)=>{if(max>0&&rows[i].count===max)socialPoints(r,o.author)});return finishSocial(r,t,{title:'Les propositions du groupe',detail:g.type==='reverse'?'Nombre : '+q.number+(q.ex?' · Exemple : '+q.ex:''):undefined,rows:rows.map((x,i)=>({...x,label:x.label+' — '+person(r,s.options[i].author)}))});}
 case 'telephone':{const n=s.ids.length;for(let i=0;i<n;i++){const id=s.ids[(i+s.chainTurn)%n],kind=s.stage==='chainDraw'?'drawing':'text';s.chains[i].items.push({kind,value:e[id]??(kind==='drawing'?[]:'(passé)'),name:person(r,id)})}s.chainTurn++;if(s.chainTurn<3)return socialStage(r,s.chainTurn%2===0?'chainDraw':'chainText',s.ids,t,60);return finishSocial(r,t,{title:'Les chaînes révélées',chains:s.chains.map(x=>x.items)});}
 case 'draw':{const winners=Object.entries(e).filter(([,v])=>norm(v)===norm(q.word));for(const [id] of winners)socialPoints(r,id);if(winners.length)socialPoints(r,s.actor);return finishSocial(r,t,{title:'Le dessin représentait : '+q.word,detail:winners.length?winners.map(([id])=>person(r,id)).join(', ')+' · Bonne réponse !':'Personne n’a trouvé.',drawing:s.drawing});}
 case 'rule':if(s.stage==='ruleGuess'){choicesFrom(s,e);if(!s.options.length)return finishSocial(r,t,{title:'La règle était : '+q.rule});return socialStage(r,'ruleJudge',[s.actor],t)}{const selected=e[s.actor];const winner=s.options.find(x=>x.id===selected)?.author;if(winner)socialPoints(r,winner);return finishSocial(r,t,{title:'La règle était : '+q.rule,detail:winner?person(r,winner)+' · Bonne réponse !':'Personne n’a trouvé.',lines:s.options.map(x=>x.label)});}
 }}
function socialComplete(r,t){const s=r.game.social;return s.eligible.every(id=>Object.hasOwn(s.entries,id)||!r.players.some(p=>p.id===id&&online(p,t)))}
function socialAction(r,p,b,t){const g=r.game,s=g?.social;if(!s||!isSocial(g.type))return false;const ruleControl=g.type==='rule'&&s.ruleMode;if(!['social_submit','social_advance','social_draw','rule_set','rule_start','rule_found','rule_cancel','rule_edit'].includes(b.type))return false;roundGuard(r,b);if(r.phase!=='question'||b.step!==s.step)throw fail(409,'Étape terminée.');if(ruleControl)return ruleAction(r,p,b,t);if(b.type.startsWith('rule_'))throw fail(400,'Action indisponible.');if(b.type==='social_advance'){leader(r,p);advanceSocial(r,t);return true}
 if(g.deadline&&t>=g.deadline)throw fail(409,'Temps écoulé.');
 if(b.type==='social_draw'){if(g.type!=='draw'||s.actor!==p.id)throw fail(403,'Seul le dessinateur peut dessiner.');s.drawing=drawData(b.value);return true}
 if(!s.eligible.includes(p.id))throw fail(403,'Ce n’est pas ton tour.');
 if(Object.hasOwn(s.entries,p.id)&&s.stage!=='guess')throw fail(409,'Réponse déjà envoyée.');
 let v=b.value;switch(s.stage){
 case 'choose':case 'secret':case 'predict':case 'suspect':case 'verdict':case 'alibiVote':case 'applause':case 'creativeVote':case 'authorGuess':case 'jury':case 'ruleJudge':
 if(typeof v!=='string'||(!s.options.some(o=>o.id===v)&&!(s.stage==='ruleJudge'&&v==='none')))throw fail(400,'Choix invalide.');if(s.stage==='creativeVote'&&s.options.some(o=>o.id===v&&o.author===p.id))throw fail(400,'Vote pour quelqu’un d’autre.');break;
 case 'prep':case 'perform':if(v!=='ready')throw fail(400,'Choix invalide.');break;
 case 'anecdote':if(!v||!['true','false'].includes(v.truth)||typeof v.text!=='string'||!v.text.trim()||v.text.length>500)throw fail(400,'Anecdote invalide.');v={text:clean(v.text,500),truth:v.truth};break;
 case 'chainDraw':v=drawData(v);break;
 default:if(typeof v!=='string'||!v.trim()||v.length>500)throw fail(400,'Réponse invalide.');v=clean(v,500);break;
 }
 s.entries[p.id]=v;
 // Drawing guesses can be retried until the correct word or host closes.
 if(s.stage==='guess'){if(norm(v)===norm(current(r).word)){advanceSocial(r,t);}return true}
 if(socialComplete(r,t))advanceSocial(r,t);return true;
}
function socialView(r,p,t){const g=r.game,s=g.social;if(g.type==='rule'&&s.ruleMode)return ruleView(r,p,t);const q=current(r),tv=p.id==='tv',reveal=r.phase!=='question',can=!tv&&s.eligible.includes(p.id),actor=s.actor===p.id;let title=q.q||q.text||SOCIAL_NAMES[g.type],hint='',secret=null,previous=null,options=[],drawing=null,clues=[];
 switch(g.type){
 case 'who':case 'prefer':case 'known':options=s.options; if(g.type==='known'){title='Que choisirait '+person(r,s.actor)+' ? '+q.q;hint=s.stage==='secret'?'Le joueur désigné répond secrètement.':'Devine son choix.';}break;
 case 'sync':hint='Écris la réponse qui sera la plus populaire.';break;
 case 'intruder':title='Donne un indice sans révéler ton mot';if(!tv&&!reveal&&s.ids.includes(p.id))secret=p.id===s.intruder?q.other:q.word;if(s.stage==='suspect'){title='Qui est l’intrus ?';clues=s.clues;options=s.options}break;
 case 'truth':title=s.stage==='anecdote'?'Raconte une anecdote vraie ou inventée : '+q.text:s.anecdote;options=s.options;hint='À '+person(r,s.actor)+' de raconter.';break;
 case 'alibi':title=s.stage==='prep'?'Les suspects préparent leur alibi':s.stage==='alibiAnswer'?q.q:'Les alibis sont-ils cohérents ?';hint=s.pair.map(id=>person(r,id)).join(' et ');if(!tv&&s.pair.includes(p.id)&&!reveal)secret=q.text;if(s.stage==='alibiVote'){clues=s.clues;options=s.options;}break;
 case 'story':title='À '+person(r,s.storyOrder[s.storyIndex]||s.actor)+' de poursuivre l’histoire';if(can)previous=s.history.at(-1)?.value||q.text;break;
 case 'improv':title=q.text;hint='À '+s.pair.map(id=>person(r,id)).join(' et ')+' de jouer !';options=s.options;break;
 case 'author':if(s.stage==='authorGuess'&&s.authored[s.authorIndex]){title='Qui a écrit « '+s.authored[s.authorIndex].label+' » ?';options=s.options.filter(o=>tv||o.id!==p.id);hint='Devine l’auteur de cette réponse.';}else hint='Réponds anonymement. Les autres devront deviner qui a écrit quoi.';break;
 case 'ten':title='C’est un(e) 10, mais… '+q.text;options=s.options;hint='Quelle note lui donnes-tu ? Vote anonyme.';break;
 case 'court':title=q.text;hint='Défense : '+person(r,s.pair[0])+' · Accusation : '+person(r,s.pair[1])+' · '+(s.stage==='perform'?'Plaidez à voix haute, puis validez.':'Le jury vote pour le plaidoyer le plus convaincant.');options=s.options;break;
 case 'reverse':title='Nombre : '+q.number;hint=s.stage==='text'?'Invente une question dont la réponse est ce nombre.':'Vote pour la question la plus convaincante ou drôle.';options=s.options;break;
 case 'invention':case 'caption':options=s.options;hint=s.stage==='text'?'Propose une réponse créative.':'Vote pour ta proposition préférée.';if(g.type==='caption'&&q.mediaUrl){title='Meilleure légende';hint=s.stage==='text'?(q.prompt||'Invente une légende pour cette scène.'):'Vote pour ta légende préférée.';}break;
 case 'telephone':title=s.stage==='chainDraw'?'Dessine la phrase en secret':'Décris le dessin en secret';if(can&&!reveal){const i=(s.ids.indexOf(p.id)-s.chainTurn+s.ids.length)%s.ids.length;previous=s.chains[i]?.items.at(-1)}break;
 case 'draw':title=person(r,s.actor)+' dessine !';if(actor&&!reveal)secret=q.word;drawing=s.drawing;hint='Trouve le mot dessiné.';break;
 case 'rule':title='Devine la règle cachée';hint=q.text;if(actor&&!reveal)secret=q.rule;options=s.stage==='ruleJudge'&&actor?s.options:[];if(actor&&s.stage==='ruleJudge')options=[...options,{id:'none',label:'Aucune bonne réponse'}];break;
 }
 // Only current action's options; do not expose authors before result; TV never receives secret options.
 if(g.type==='known'&&s.stage==='secret'&&!actor)options=[];if(g.type==='rule'&&tv)options=[];
 if(s.stage==='creativeVote'&&!tv)options=options.filter(o=>o.author!==p.id);
 const visibleOptions=options.map(o=>({id:o.id,label:o.label}));
 return {stage:s.stage,step:s.step,title,hint,...(g.type==='caption'&&q.mediaUrl?{media:{kind:q.media.kind,url:q.mediaUrl,alt:q.text}}:{}),secret:tv?null:secret,previous:tv?null:previous,options:visibleOptions,clues,drawing,result:reveal?s.result:null,canSubmit:can,submitted:Object.hasOwn(s.entries,p.id),actor,received:Object.keys(s.entries).length,expected:s.eligible.length};
}
