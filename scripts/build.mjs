import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));const read=p=>fs.readFile(path.join(root,p),'utf8');
const files=await fs.readdir(path.join(root,'vendor/QRCode'));let modules='';for(const f of files){if(!f.endsWith('.js'))continue;const code=await read('vendor/QRCode/'+f);modules+=JSON.stringify('./'+f.slice(0,-3))+':function(module,exports,require){\n'+code+'\n},\n';}
const games=JSON.parse(await read('games.json'));games.quiz=JSON.parse(await read('questions.json'));for(const q of games.truefalse)q.a=['Vrai','Faux'];
const prefix='const BANKS='+JSON.stringify(games)+';\nconst QRMODULES={'+modules+'};\nconst QRCACHE={};function qrRequire(id){if(QRCACHE[id])return QRCACHE[id].exports;const m={exports:{}};QRCACHE[id]=m;QRMODULES[id](m,m.exports,qrRequire);return m.exports;}const QRCode=qrRequire("./index");\n';
const base=path.join(root,'supabase/functions/entre-nous');await fs.mkdir(base,{recursive:true});
await fs.writeFile(path.join(base,'bundle.js'),prefix+await read('server/card-validation.js')+'\n'+await read('server/social-engine.js')+'\n'+await read('server/party-engine.js')+'\n'+await read('server/party-extras.js')+'\n'+await read('server/admin-engine.js')+'\n'+await read('server/game-core.js'));
await fs.copyFile(path.join(root,'server/postgrest.js'),path.join(base,'postgrest.js'));
await fs.copyFile(path.join(root,'server/edge-entry.js'),path.join(base,'index.ts'));
await fs.copyFile(path.join(root,'server/card-validation.js'),path.join(root,'public/card-validation.js'));
console.log('Bundle Supabase indépendant généré.');
