// Run with Playwright available: node scripts/test-focus.mjs
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const {chromium,devices}=createRequire(import.meta.url)('playwright');
const root=new URL('../public/',import.meta.url);
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://localhost').pathname;
 const file=path==='/'?'index.html':path.slice(1);
 const data=await readFile(new URL(file,root));
 res.setHeader('content-type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':file.endsWith('.svg')?'image/svg+xml':'application/octet-stream');res.end(data);
 }catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({...devices['Pixel 7'],serviceWorkers:'block'});
 await page.route('https://ddwfyrbtvxywdhthmogz.supabase.co/**',r=>r.fulfill({status:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg"/>'}));
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.waitForSelector('#entry');
 async function typing(selector,word){
  const field=page.locator(selector);await field.fill('');await field.focus();
  await page.evaluate(sel=>{window.originalField=document.querySelector(sel);window.blurCount=0;originalField.addEventListener('blur',()=>window.blurCount++)},selector);
  for(const char of word){
   await page.keyboard.insertText(char);
   await page.evaluate(()=>{if(state){const s=structuredClone(state);s.serverTime=Date.now();if(s.game?.social)s.game.social.received++;if(s.game?.type==='estimate')s.game.count++;s.pending=s.pending?.length?[]:[{id:'p',name:'Invité'}];applyState(s)}else render()});
   assert.equal(await page.evaluate(()=>document.activeElement===originalField&&originalField.isConnected),true,'focus lost after '+char);
  }
  assert.equal(await field.inputValue(),word);assert.equal(await page.evaluate(()=>blurCount),0);
 }
 await typing('#entry [name=name]','Élodie');
 await typing('#entry [name=title]','Soirée en famille');
 await page.getByRole('button',{name:'Rejoindre',exact:true}).click();
 await typing('#entry [name=code]','1234');
 const fixture={code:'1234',me:'a',lead:'a',phase:'lobby',title:'Test',locked:false,inviteKey:'test',pending:[],players:[{id:'a',name:'Alice',online:true,score:0,team:null},{id:'b',name:'Bob',online:true,score:0,team:null}],settings:{event:'libre',rounds:5,timer:60,teams:0,approval:true},teamNames:[],game:null,party:null,serverTime:Date.now()};
 await page.evaluate(s=>applyState(s),fixture);
 await page.getByRole('button',{name:'Modifier',exact:true}).click();
 await typing('#settings-form [name=title]','Nouvel An 2027');
 await page.locator('#settings-form [name=event]').selectOption('amis');
 assert.equal(await page.locator('#settings-form [name=rounds]').inputValue(),'8');
 assert.equal(await page.locator('#settings-form [name=timer]').inputValue(),'45');
 await page.getByRole('button',{name:'Annuler',exact:true}).click();
 const common={id:'g',name:'Meilleure légende',type:'caption',number:1,total:5,deadline:Date.now()+60000,count:0,eligible:2,canAnswer:true,answered:false,expired:false};
 const social={step:1,stage:'text',title:'Meilleure légende',hint:'Écris ta légende',options:[],expected:2,received:0,canSubmit:true,submitted:false,media:{kind:'image',url:'/caption-media/caption-01.webp',alt:'Chat'}};
 await page.evaluate(s=>applyState(s),{...fixture,phase:'question',game:{...common,social}});
 await typing('#social-form textarea','Le chat est roi !');
 await page.locator('#social-form textarea').evaluate(e=>e.setSelectionRange(3,3));
 await page.keyboard.insertText('petit ');
 await page.evaluate(()=>applyState({...state,pending:[],serverTime:Date.now()}));
 assert.equal(await page.locator('#social-form textarea').inputValue(),'Le petit chat est roi !');
 assert.equal(await page.locator('#social-form textarea').evaluate(e=>e.selectionStart),9);
 assert.equal(await page.evaluate(()=>document.activeElement===originalField),true);
 // A real stage transition must discard the previous form, not preserve stale input.
 await page.evaluate(()=>applyState({...state,game:{...state.game,social:{...state.game.social,step:2,stage:'text',received:0}},serverTime:Date.now()}));
 assert.equal(await page.locator('#social-form textarea').inputValue(),'');
 assert.equal(await page.evaluate(()=>originalField.isConnected),false);
 await page.evaluate(s=>applyState(s),{...fixture,phase:'question',game:{...common,id:'est',type:'estimate',name:'Le juste nombre',question:'Combien ?',unit:'',myAnswer:null,winners:[]}});
 await typing('#estimate-form input','12345');
 await page.evaluate(s=>applyState(s),{...fixture,phase:'question',game:{...common,id:'rule',type:'rule',name:'Devine la règle',social:{...social,ruleGame:true,role:'table',stage:'ruleSetup',duration:120,durations:[60,120,180],table:['Alice'],investigators:['Bob'],media:null}}});
 await typing('#social-form textarea','Répondre en rimes');
 console.log('OK : saisie mobile continue, focus et identité DOM, curseur, accents, panel entrant/sortant, paramètres, numérique, changement de manche et règle libre.');
}finally{await browser?.close();server.close()}
