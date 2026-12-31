// Shared card protocol for the editor and server. All values are rebuilt, never spread from input.
const text=(s,n)=>{if(typeof s!=='string')throw Error('Texte invalide.');const v=s.trim();if(!v||v.length>n)throw Error('Texte vide ou trop long (maximum '+n+').');return v};
const optional=(s,n)=>s==null||s===''?'':text(s,n);
const QUIZ_THEMES={histoire:'Histoire',geographie:'Géographie',sciences:'Sciences et nature',sport:'Sport',arts:'Arts et littérature',pop:'Cinéma, séries et pop culture',cuisine:'Cuisine et gastronomie',insolite:'Insolite et divers'};
const PACK_LABELS={classic:'Classique',trash:'Trash',mixed:'Mélangé'};
function validateCard(type,raw){
 const card=validateCardContent(type,raw);
 if(raw.pack!==undefined){if(!['classic','trash'].includes(raw.pack))throw Error('Pack invalide.');card.pack=raw.pack;}
 if(type==='quiz'&&raw.theme!==undefined){if(!Object.hasOwn(QUIZ_THEMES,raw.theme))throw Error('Thème de quiz invalide.');card.theme=raw.theme;}
 if(type==='caption'&&raw.prompt!=null&&raw.prompt!=='')card.prompt=text(raw.prompt,240);
 return card;
}
function validateCardContent(type,raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Carte invalide.');
 if(type==='quiz'||type==='riddle'){
  if(!Array.isArray(raw.a)||raw.a.length!==4||!Number.isInteger(raw.c)||raw.c<0||raw.c>3)throw Error('Quatre réponses et une bonne réponse sont nécessaires.');
  const a=raw.a.map(x=>text(x,100));if(new Set(a.map(x=>x.toLocaleLowerCase('fr'))).size!==4)throw Error('Les quatre réponses doivent être différentes.');
  return {q:text(raw.q,240),a,c:raw.c,ex:optional(raw.ex,300)};
 }
 if(type==='truefalse'){if(![0,1].includes(raw.c))throw Error('Choisis vrai ou faux.');return {q:text(raw.q,240),a:['Vrai','Faux'],c:raw.c,ex:optional(raw.ex,300)}}
 if(type==='estimate'){if(typeof raw.c!=='number'||!Number.isFinite(raw.c)||Math.abs(raw.c)>1e12)throw Error('Indique un nombre valide (maximum 1 000 milliards).');return {q:text(raw.q,240),c:raw.c,unit:optional(raw.unit,30),ex:optional(raw.ex,300)}}
 if(type==='mime')return {word:text(raw.word,100)};
 if(type==='taboo'){if(!Array.isArray(raw.ban)||raw.ban.length!==5)throw Error('Cinq mots interdits sont nécessaires.');const word=text(raw.word,100),ban=raw.ban.map(x=>text(x,60));if(new Set([word,...ban].map(x=>x.toLocaleLowerCase('fr'))).size!==6)throw Error('Le mot et les mots interdits doivent être différents.');return {word,ban}}
 if(type==='mission'||type==='challenge')return {text:text(raw.text,240)};
 if(type==='vote'){const q=text(raw.q,240);if(raw.kind==='players')return {q,kind:'players'};if(raw.kind!=='choices'||!Array.isArray(raw.a)||raw.a.length<2||raw.a.length>4)throw Error('Choisis 2 à 4 options ou les participants.');const a=raw.a.map(x=>text(x,100));if(new Set(a.map(x=>x.toLocaleLowerCase('fr'))).size!==a.length)throw Error('Les options doivent être différentes.');return {q,kind:'choices',a}}
 if(['prefer','known'].includes(type)){if(!Array.isArray(raw.a)||raw.a.length<2||raw.a.length>4)throw Error('2 à 4 choix.');const a=raw.a.map(x=>text(x,100));if(new Set(a.map(x=>x.toLowerCase())).size!==a.length)throw Error('Choix différents nécessaires.');return {q:text(raw.q,240),a}}
 if(['who','sync','author'].includes(type))return {q:text(raw.q,240)};
 if(type==='intruder'){const word=text(raw.word,100),other=text(raw.other,100);if(word.toLowerCase()===other.toLowerCase())throw Error('Deux mots différents.');return {word,other}}
 if(type==='draw')return {word:text(raw.word,100)};
 if(type==='rule')return {text:text(raw.text,240),rule:text(raw.rule,240)};
 if(type==='alibi')return {text:text(raw.text,240),q:text(raw.q,240)};
 if(type==='caption'){
  const caption={text:text(raw.text,240)};
  if(raw.media!=null){
   const m=raw.media;
   if(!m||typeof m!=='object'||!['builtin','upload'].includes(m.source)||!['image','video'].includes(m.kind)||typeof m.path!=='string')throw Error('Média invalide.');
   const ok=m.source==='builtin'?/^caption-(0[1-9]|1[0-2])\.webp$/.test(m.path)&&m.kind==='image':/^[a-f0-9]{48}\.(jpg|png|webp|mp4|webm)$/.test(m.path)&&((m.kind==='video')===/\.(mp4|webm)$/.test(m.path));
   if(!ok)throw Error('Fichier média non autorisé.');
   caption.media={kind:m.kind,source:m.source,path:m.path};
  }
  return caption;
 }
 if(type==='reverse'){if(!Number.isSafeInteger(raw.number)||Math.abs(raw.number)>1e12)throw Error('Nombre invalide.');return {number:raw.number,ex:optional(raw.ex,300)}}
 if(['truth','story','improv','invention','telephone','ten','court'].includes(type))return {text:text(raw.text,240)};
 throw Error('Mode inconnu.');
}
